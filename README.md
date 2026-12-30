# NeuroScan – Setup & Installation Guide

## 1. Download the Trained Model

After completing model training in your Jupyter Notebook or Google Colab, download the generated model file:

**Model file:** `best_brain_tumor_cnn.pth`

Run the following code in Google Colab:

```python
from google.colab import files
files.download("best_brain_tumor_cnn.pth")
```

Once downloaded, place the model file inside the `backend/` directory.

## 2. Start the Backend

Open your first terminal and navigate to the backend directory:

```bash
cd backend
```

Create and activate a virtual environment:

```bash
python -m venv venv
venv\Scripts\activate
```

For macOS/Linux:

```bash
source venv/bin/activate
```

Install the required dependencies:

```bash
pip install -r requirements.txt
```

Start the FastAPI development server:

```bash
uvicorn main:app --reload
```

**Backend API:** http://localhost:8000

**API Documentation:** http://localhost:8000/docs

## 3. Start the Frontend

Open a second terminal and navigate to the frontend directory:

```bash
cd frontend
```

Install the required packages:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open the application in your browser:

**Frontend:** http://localhost:5173

## 4. Deployment Configuration

Before deploying NeuroScan, configure the following:

1. Set the `VITE_API_URL` environment variable to your deployed backend API URL.
2. Update the `allow_origins` configuration in `backend/main.py` to include your deployed frontend URL.
3. Ensure the trained `.pth` model file is available to the backend.
4. Deploy the frontend and backend separately using their respective hosting platforms.

**Note:** GitHub Pages supports static frontend hosting only. The FastAPI backend must be deployed separately on a server that supports Python applications.

---

**NeuroScan is now ready for local development and deployment.**