
import io
import threading
from pathlib import Path

import torch
import torch.nn as nn
import torch.nn.functional as F
import timm

from PIL import Image, UnidentifiedImageError
from torchvision import transforms

from fastapi import FastAPI, File, Form, HTTPException, UploadFile
from fastapi.middleware.cors import CORSMiddleware


# ============================================================
# 1. CONFIGURATION
# ============================================================

BASE_DIR = Path(__file__).resolve().parent
ARTIFACTS_DIR = BASE_DIR / "artifacts"

DEVICE = torch.device("cuda" if torch.cuda.is_available() else "cpu")

CLASSES = [
    "glioma",
    "meningioma",
    "notumor",
    "pituitary"
]

MODEL_PATHS = {
    "cnn": ARTIFACTS_DIR / "best_brain_tumor_cnn.pth",
    "vit": ARTIFACTS_DIR / "VIT.pth",
    "mobilenet": ARTIFACTS_DIR / "fine_tune_mobilenetv3.pth"
}

MODEL_NAMES = {
    "cnn": "Custom CNN",
    "vit": "Vision Transformer",
    "mobilenet": "MobileNetV3"
}

MAX_FILE_SIZE = 10 * 1024 * 1024


# ============================================================
# 2. CNN ARCHITECTURE
# Notebook: CNN model
# ============================================================

def block(in_channels, out_channels):

    return [
        nn.Conv2d(
            in_channels,
            out_channels,
            kernel_size=3,
            padding=1,
            bias=False
        ),

        nn.BatchNorm2d(out_channels),
        nn.ReLU(inplace=True),

        nn.Conv2d(
            out_channels,
            out_channels,
            kernel_size=3,
            padding=1,
            bias=False
        ),

        nn.BatchNorm2d(out_channels),
        nn.ReLU(inplace=True),

        nn.MaxPool2d(2, 2)
    ]


class CNN(nn.Module):

    def __init__(self, num_classes=4):

        super().__init__()

        self.features = nn.Sequential(

            *block(1, 32),
            *block(32, 64),
            *block(64, 128),
            *block(128, 256)

        )

        self.classifier = nn.Sequential(

            nn.AdaptiveAvgPool2d((2, 2)),
            nn.Flatten(),

            nn.Linear(1024, 256),
            nn.ReLU(inplace=True),

            nn.Dropout(0.3),

            nn.Linear(256, num_classes)

        )

    def forward(self, x):

        x = self.features(x)

        return self.classifier(x)


# ============================================================
# 3. VISION TRANSFORMER
# Notebook: VisionTransformer
# ============================================================

class VisionTransformer(nn.Module):

    def __init__(
        self,
        img_size=128,
        patch_size=16,
        in_channels=1,
        num_classes=4,
        embed_dim=256,
        depth=4,
        num_heads=8,
        mlp_ratio=4.0,
        dropout=0.1
    ):

        super().__init__()

        self.num_patches = (img_size // patch_size) ** 2

        # Patch embedding
        self.patch_embed = nn.Conv2d(
            in_channels,
            embed_dim,
            kernel_size=patch_size,
            stride=patch_size
        )

        # CLS token
        self.cls_token = nn.Parameter(
            torch.zeros(1, 1, embed_dim)
        )

        # Positional embedding
        self.pos_embed = nn.Parameter(
            torch.zeros(1, 1 + self.num_patches, embed_dim)
        )

        self.pos_drop = nn.Dropout(p=dropout)

        # Transformer encoder
        encoder_layer = nn.TransformerEncoderLayer(
            d_model=embed_dim,
            nhead=num_heads,
            dim_feedforward=int(embed_dim * mlp_ratio),
            dropout=dropout,
            activation="gelu",
            batch_first=True,
            norm_first=True
        )

        self.transformer_encoder = nn.TransformerEncoder(
            encoder_layer,
            num_layers=depth
        )

        # Classification head
        self.norm = nn.LayerNorm(embed_dim)

        self.head = nn.Linear(
            embed_dim,
            num_classes
        )

    def forward(self, x):

        batch_size = x.shape[0]

        # Patch embedding
        x = self.patch_embed(x)

        # Flatten patches
        x = x.flatten(2).transpose(1, 2)

        # Add CLS token
        cls_tokens = self.cls_token.expand(
            batch_size,
            -1,
            -1
        )

        x = torch.cat(
            (cls_tokens, x),
            dim=1
        )

        # Positional embedding
        x = x + self.pos_embed

        x = self.pos_drop(x)

        # Transformer
        x = self.transformer_encoder(x)

        # CLS token
        x = self.norm(x[:, 0])

        return self.head(x)


# ============================================================
# 4. MODEL REGISTRY
# ============================================================

def create_model(model_name):

    if model_name == "cnn":

        return CNN(num_classes=4)

    elif model_name == "vit":

        return VisionTransformer(
            img_size=128,
            patch_size=16,
            in_channels=1,
            num_classes=4,
            embed_dim=256,
            depth=4,
            num_heads=8,
            mlp_ratio=4.0,
            dropout=0.1
        )

    elif model_name == "mobilenet":

        return timm.create_model(
            "mobilenetv3_large_100",
            pretrained=False,
            in_chans=1,
            num_classes=4,
            drop_rate=0.3
        )

    raise ValueError("Unknown model selected.")


# ============================================================
# 5. ON-DEMAND MODEL LOADING + CACHING
# ============================================================

loaded_models = {}

model_lock = threading.Lock()


def get_model(model_name):

    # Already loaded?
    if model_name in loaded_models:

        return loaded_models[model_name]

    # Avoid duplicate loading
    with model_lock:

        if model_name in loaded_models:

            return loaded_models[model_name]

        checkpoint_path = MODEL_PATHS[model_name]

        if not checkpoint_path.is_file():

            raise HTTPException(
                status_code=503,
                detail=f"Checkpoint not found: {checkpoint_path.name}"
            )

        try:

            print(f"[NeuroScan] Loading {MODEL_NAMES[model_name]}...")

            # Create architecture
            model = create_model(model_name)

            # Load checkpoint
            state_dict = torch.load(
                checkpoint_path,
                map_location=DEVICE,
                weights_only=True
            )

            # Strict matching: architecture must match checkpoint
            model.load_state_dict(
                state_dict,
                strict=True
            )

            model = model.to(DEVICE)

            model.eval()

            # Cache model
            loaded_models[model_name] = model

            print(
                f"[NeuroScan] {MODEL_NAMES[model_name]} loaded successfully."
            )

            return model

        except HTTPException:
            raise

        except Exception as error:

            print(
                f"[NeuroScan] Model loading error: {error}"
            )

            raise HTTPException(
                status_code=500,
                detail=(
                    f"Unable to load {MODEL_NAMES[model_name]}. "
                    "Check checkpoint architecture and dependencies."
                )
            )


# ============================================================
# 6. IMAGE PREPROCESSING
# Notebook: eval_transform
# ============================================================

def get_preprocessing(model_name):

    image_size = (
        224 if model_name == "mobilenet" else 128
    )

    return transforms.Compose([

        transforms.Grayscale(
            num_output_channels=1
        ),

        transforms.Resize(
            (image_size, image_size)
        ),

        transforms.ToTensor(),

        transforms.Normalize(
            mean=[0.5],
            std=[0.5]
        )

    ])


# ============================================================
# 7. IMAGE VALIDATION
# ============================================================

def validate_image(data):

    try:

        image = Image.open(
            io.BytesIO(data)
        )

        image.load()

        return image.convert("RGB")

    except (
        UnidentifiedImageError,
        OSError,
        ValueError
    ):

        raise HTTPException(
            status_code=400,
            detail="Invalid image. Upload a valid JPG or PNG."
        )


# ============================================================
# 8. PREDICTION SERVICE
# ============================================================

def predict_image(image, model_name):

    # Get selected model
    model = get_model(model_name)

    # Apply model-specific preprocessing
    preprocess = get_preprocessing(model_name)

    input_tensor = preprocess(
        image
    ).unsqueeze(0).to(DEVICE)

    try:

        with torch.inference_mode():

            logits = model(input_tensor)

            probabilities = F.softmax(
                logits,
                dim=1
            )[0]

            probabilities = probabilities.cpu().tolist()

        # Class probabilities
        scores = [

            {
                "label": class_name,
                "score": float(probability)
            }

            for class_name, probability in zip(
                CLASSES,
                probabilities
            )

        ]

        # Highest probability first
        scores.sort(
            key=lambda item: item["score"],
            reverse=True
        )

        return {

            "model": model_name,

            "prediction": scores[0]["label"],

            "confidence": scores[0]["score"],

            "scores": scores

        }

    except Exception as error:

        print(
            f"[NeuroScan] Prediction error: {error}"
        )

        raise HTTPException(
            status_code=500,
            detail="Prediction failed. Please try again."
        )


# ============================================================
# 9. FASTAPI APPLICATION
# ============================================================

app = FastAPI(

    title="NeuroScan API",

    description="Brain MRI Classification using Deep Learning",

    version="1.0.0"

)


# ============================================================
# 10. CORS
# ============================================================

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173",
        "https://lk-prajapati07.github.io",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# ============================================================
# 11. ROOT ENDPOINT
# ============================================================

@app.get("/")
def root():

    return {

        "message": "Welcome to NeuroScan API",

        "status": "running"

    }


# ============================================================
# 12. HEALTH CHECK
# ============================================================

@app.get("/api/health")
def health():

    return {

        "status": "healthy",

        "device": str(DEVICE),

        "available_models": list(MODEL_PATHS.keys()),

        "loaded_models": list(loaded_models.keys())

    }


# ============================================================
# 13. PREDICTION ENDPOINT
# ============================================================

@app.post("/api/predict")
def predict(

    file: UploadFile = File(...),

    model: str = Form(...)

):

    # Validate model
    if model not in MODEL_PATHS:

        raise HTTPException(
            status_code=400,
            detail="Select cnn, vit or mobilenet."
        )

    # Validate extension
    extension = Path(
        file.filename or ""
    ).suffix.lower()

    if extension not in [".jpg", ".jpeg", ".png"]:

        raise HTTPException(
            status_code=400,
            detail="Only JPG and PNG files are supported."
        )

    # Read file with size restriction
    data = file.file.read(
        MAX_FILE_SIZE + 1
    )

    if len(data) > MAX_FILE_SIZE:

        raise HTTPException(
            status_code=413,
            detail="Image must be smaller than 10 MB."
        )

    if not data:

        raise HTTPException(
            status_code=400,
            detail="Uploaded image is empty."
        )

    # Decode image
    image = validate_image(data)

    # Run prediction
    result = predict_image(
        image,
        model
    )

    return result
