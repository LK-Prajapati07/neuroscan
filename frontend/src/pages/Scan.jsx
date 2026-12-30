
import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import jsPDF from "jspdf";
import {
  Download,
  Loader2,
  UploadCloud,
  Brain,
  Image as ImageIcon,
  X,
  ScanLine,
  CheckCircle2,
  AlertCircle,
  Activity,
  FileImage,
  Sparkles,
  RefreshCw,
  Network,
  Cpu,
} from "lucide-react";

const API = import.meta.env.VITE_API_URL || "http://localhost:8000";

const NAMES = {
  glioma: "Glioma",
  meningioma: "Meningioma",
  notumor: "No Tumor",
  pituitary: "Pituitary Tumor",
};

const MODELS = [
  {
    id: "cnn",
    name: "CNN",
    description: "Convolutional Neural Network",
    accuracy: "93.50%",
    icon: Brain,
  },
  {
    id: "vit",
    name: "Vision Transformer",
    description: "Transformer Architecture",
    accuracy: "81.19%",
    icon: Network,
  },
  {
    id: "mobilenet",
    name: "MobileNetV3",
    description: "Transfer Learning",
    accuracy: "94.06%",
    icon: Cpu,
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 25 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" },
  },
};

export default function Scan() {
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState("");
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [dragging, setDragging] = useState(false);

  // Selected model
  const [selectedModel, setSelectedModel] = useState("cnn");

  const inputRef = useRef(null);

  // Create and clean up image preview URL
  useEffect(() => {
    if (!file) {
      setPreview("");
      return;
    }

    const url = URL.createObjectURL(file);
    setPreview(url);

    return () => URL.revokeObjectURL(url);
  }, [file]);

  // Handle image selection
  const pick = (selectedFile) => {
    if (!selectedFile || busy) return;

    if (!["image/jpeg", "image/png"].includes(selectedFile.type)) {
      setError("Please upload a JPG or PNG image.");
      return;
    }

    if (selectedFile.size > 10 * 1024 * 1024) {
      setError("Image size must be less than 10 MB.");
      return;
    }

    setFile(selectedFile);
    setResult(null);
    setError("");
  };

  // Handle model selection
  const selectModel = (model) => {
    if (busy) return;

    setSelectedModel(model);
    setResult(null);
    setError("");
  };

  // Remove selected image
  const removeFile = () => {
    if (busy) return;

    setFile(null);
    setResult(null);
    setError("");

    if (inputRef.current) {
      inputRef.current.value = "";
    }
  };

  // Send image and selected model to FastAPI
  async function analyze() {
    if (!file || busy) return;

    setBusy(true);
    setError("");
    setResult(null);

    try {
      const body = new FormData();

      body.append("file", file);
      body.append("model", selectedModel);

      const res = await fetch(`${API}/api/predict`, {
        method: "POST",
        body,
      });

      let data;

      try {
        data = await res.json();
      } catch {
        throw new Error("Invalid response received from the server.");
      }

      if (!res.ok) {
        throw new Error(
          typeof data.detail === "string"
            ? data.detail
            : "Image analysis failed. Please try again."
        );
      }

      if (
        !data.prediction ||
        !Array.isArray(data.scores) ||
        !data.scores.every(
          (s) =>
            typeof s.label === "string" &&
            typeof s.score === "number" &&
            Number.isFinite(s.score) &&
            s.score >= 0 &&
            s.score <= 1
        ) ||
        typeof data.confidence !== "number" ||
        !Number.isFinite(data.confidence) ||
        data.confidence < 0 ||
        data.confidence > 1 ||
        !NAMES[data.prediction] ||
        !data.scores.some((s) => s.label === data.prediction)
      ) {
        throw new Error("The server returned an unexpected prediction format.");
      }

      setResult({
        ...data,
        model: selectedModel,
      });
    } catch (e) {
      setError(
        e instanceof TypeError
          ? "Cannot connect to the server. Make sure the backend is running."
          : e.message
      );
    } finally {
      setBusy(false);
    }
  }

  // Download prediction report
  // Download prediction report as PDF
  function download() {
  if (!result || !file) return;

  const doc = new jsPDF();
  const W = doc.internal.pageSize.getWidth();
  const H = doc.internal.pageSize.getHeight();
  const M = 15; // margin
  const CW = W - M * 2; // content width

  const C = {
    navy: [15, 23, 42],
    primary: [37, 99, 235],
    dark: [30, 41, 59],
    muted: [100, 116, 139],
    border: [226, 232, 240],
    soft: [248, 250, 252],
    tint: [239, 246, 255],
    white: [255, 255, 255],
  };

  const modelName =
    MODELS.find((m) => m.id === result.model)?.name || result.model;
  const predicted = NAMES[result.prediction] || result.prediction;
  const now = new Date();
  const reportId = `NS-${now.getTime().toString(36).toUpperCase()}`;

  const text = (value, x, y, { size = 10, bold = false, color = C.dark, ...opts } = {}) => {
    doc.setFont("helvetica", bold ? "bold" : "normal");
    doc.setFontSize(size);
    doc.setTextColor(...color);
    doc.text(value, x, y, opts);
  };

  const box = (x, y, w, h, fill, stroke) => {
    doc.setFillColor(...fill);
    if (stroke) {
      doc.setDrawColor(...stroke);
      doc.setLineWidth(0.3);
    }
    doc.roundedRect(x, y, w, h, 3, 3, stroke ? "FD" : "F");
  };

  const section = (title, y) => {
    doc.setFillColor(...C.primary);
    doc.rect(M, y - 4.5, 1.5, 6, "F");
    text(title, M + 5, y, { size: 13, bold: true });
  };

  // ---------- Header ----------
  doc.setFillColor(...C.navy);
  doc.rect(0, 0, W, 36, "F");
  doc.setFillColor(...C.primary);
  doc.rect(0, 36, W, 2, "F");

  text("NEUROSCAN", M, 18, { size: 22, bold: true, color: C.white });
  text("MRI Analysis Report", M, 27, { size: 11, color: [191, 219, 254] });
  text(`Report ID: ${reportId}`, W - M, 18, { size: 9, color: C.white, align: "right" });
  text(now.toLocaleString(), W - M, 27, { size: 9, color: [191, 219, 254], align: "right" });

  // ---------- Scan details ----------
  box(M, 46, CW, 28, C.soft, C.border);
  text("FILE NAME", M + 7, 56, { size: 8, bold: true, color: C.muted });
  text("MODEL", M + 108, 56, { size: 8, bold: true, color: C.muted });

  const fit = (value, width) => {
    doc.setFont("helvetica", "normal");
    doc.setFontSize(10);
    const lines = doc.splitTextToSize(String(value), width);
    if (lines.length <= 2) return lines;
    return [lines[0], `${lines[1].slice(0, -3)}...`];
  };
  text(fit(file.name, 92), M + 7, 63);
  text(fit(modelName, 65), M + 108, 63);

  // ---------- Prediction card ----------
  box(M, 82, CW, 40, C.tint, [191, 219, 254]);
  text("PREDICTED CLASS", M + 8, 94, { size: 9, bold: true, color: C.primary });

  doc.setFont("helvetica", "bold");
  doc.setFontSize(18);
  const nameLines = doc.splitTextToSize(String(predicted), 108).slice(0, 2);
  text(nameLines, M + 8, 106, { size: 18, bold: true });

  box(W - M - 56, 88, 50, 28, C.primary);
  text(`${(result.confidence * 100).toFixed(1)}%`, W - M - 31, 102, {
    size: 20, bold: true, color: C.white, align: "center",
  });
  text("Model confidence", W - M - 31, 110, { size: 8, color: C.white, align: "center" });

  // ---------- Probabilities (highest first) ----------
  section("Class Probabilities", 138);
  let y = 150;

  [...result.scores]
    .sort((a, b) => b.score - a.score)
    .forEach((s) => {
      if (y > H - 30) {
        doc.addPage();
        y = 25;
      }
      const top = s.label === result.prediction;
      const score = Math.min(1, Math.max(0, s.score));

      text(String(NAMES[s.label] || s.label), M, y, { bold: top });
      text(`${(score * 100).toFixed(1)}%`, W - M, y, {
        bold: top, color: top ? C.primary : C.dark, align: "right",
      });

      box(M, y + 3, CW, 4, C.border);
      if (score > 0) {
        doc.setFillColor(...(top ? C.primary : [148, 163, 184]));
        const barW = Math.max(1, CW * score);
        const r = Math.min(2, barW / 2);
        doc.roundedRect(M, y + 3, barW, 4, r, r, "F");
      }
      y += 16;
    });

  // ---------- Disclaimer ----------
  doc.setFont("helvetica", "normal");
  doc.setFontSize(9);
  const disclaimer = doc.splitTextToSize(
    "NeuroScan is an educational and experimental AI research project. Predictions may be incorrect and must not be used for clinical decisions or treatment. The confidence score is the model's output, not a measure of diagnostic certainty. Consult a qualified radiologist for medical interpretation.",
    CW - 16
  );
  const boxH = 18 + disclaimer.length * 4.5;

  y += 4;
  if (y + boxH > H - 22) {
    doc.addPage();
    y = 25;
  }
  box(M, y, CW, boxH, [255, 251, 235], [245, 158, 11]);
  text("Research Disclaimer", M + 8, y + 9, { size: 11, bold: true, color: [180, 83, 9] });
  text(disclaimer, M + 8, y + 16, { size: 9, color: [120, 53, 15] });

  // ---------- Footer on every page ----------
  const pages = doc.getNumberOfPages();
  for (let i = 1; i <= pages; i++) {
    doc.setPage(i);
    doc.setDrawColor(...C.border);
    doc.setLineWidth(0.3);
    doc.line(M, H - 16, W - M, H - 16);
    text("Generated by NeuroScan | Experimental AI Research", M, H - 9, {
      size: 8, color: C.muted,
    });
    text(`Page ${i} of ${pages}`, W - M, H - 9, { size: 8, color: C.muted, align: "right" });
  }

  const baseName = file.name.replace(/\.[^.]+$/, "").replace(/[^\w-]+/g, "_");
  doc.save(`NeuroScan-Report-${baseName}.pdf`);
}

  const confidence = result
    ? (result.confidence * 100).toFixed(1)
    : "0.0";

  const selectedModelName =
    MODELS.find((m) => m.id === selectedModel)?.name;

  return (
    <main className="min-h-screen px-5 pb-24 pt-12">
      <div className="mx-auto max-w-6xl">

        {/* PAGE HEADER */}
        <motion.div
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          className="mb-12 text-center"
        >
          <span className="inline-flex items-center gap-2 rounded-full bg-blue-50 px-4 py-2 text-xs font-semibold text-blue-600 dark:bg-blue-500/10 dark:text-blue-400">
            <Sparkles size={15} />
            AI IMAGE ANALYSIS
          </span>

          <h1 className="mt-5 text-4xl font-extrabold tracking-tight md:text-5xl">
            Brain MRI Scanner
          </h1>

          <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-slate-500 dark:text-slate-400 md:text-base">
            Upload a brain MRI image and explore the experimental
            classification output generated by our deep learning model.
          </p>
        </motion.div>

        {/* MAIN CONTENT */}
        <div className="grid items-start gap-8 lg:grid-cols-2">

          {/* UPLOAD PANEL */}
          <motion.section
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            transition={{ delay: 0.15 }}
            className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 md:p-8"
          >
            <div className="mb-7 flex items-center gap-3">
              <div className="rounded-xl bg-blue-50 p-3 text-blue-600 dark:bg-blue-500/10 dark:text-blue-400">
                <UploadCloud size={23} />
              </div>

              <div>
                <h2 className="font-bold">Upload MRI Image</h2>
                <p className="mt-1 text-xs text-slate-500">
                  Select an image for analysis
                </p>
              </div>
            </div>

            {/* MODEL SELECTION */}
            <div className="mb-7">
              <div className="mb-4 flex items-center justify-between">
                <div>
                  <h3 className="text-sm font-bold">Select AI Model</h3>
                  <p className="mt-1 text-xs text-slate-500">
                    Choose a model for MRI classification
                  </p>
                </div>

                <span className="rounded-lg bg-blue-50 px-3 py-1.5 text-xs font-semibold text-blue-600 dark:bg-blue-500/10 dark:text-blue-400">
                  {MODELS.length} Models
                </span>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                {MODELS.map((model) => {
                  const Icon = model.icon;
                  const active = selectedModel === model.id;

                  return (
                    <button
                      key={model.id}
                      type="button"
                      disabled={busy}
                      onClick={() => selectModel(model.id)}
                      aria-pressed={active}
                      className={`rounded-xl border p-4 text-left transition-all duration-200 disabled:cursor-not-allowed disabled:opacity-60 ${active
                          ? "border-blue-500 bg-blue-50 ring-1 ring-blue-500 dark:bg-blue-500/10"
                          : "border-slate-200 bg-slate-50 hover:border-blue-300 dark:border-slate-700 dark:bg-slate-950"
                        }`}
                    >
                      <div className="mb-3 flex items-center justify-between">
                        <div
                          className={`rounded-lg p-2 ${active
                              ? "bg-blue-600 text-white"
                              : "bg-slate-200 text-slate-600 dark:bg-slate-800 dark:text-slate-300"
                            }`}
                        >
                          <Icon size={19} />
                        </div>

                        {active && (
                          <CheckCircle2
                            size={18}
                            className="text-blue-600"
                          />
                        )}
                      </div>

                      <p className="text-sm font-bold">{model.name}</p>

                      <p className="mt-1 min-h-8 text-[10px] leading-4 text-slate-500">
                        {model.description}
                      </p>

                      <div className="mt-3 border-t border-slate-200 pt-3 dark:border-slate-700">
                        <p className="text-[10px] text-slate-500">
                          Test Accuracy
                        </p>
                        <p className="mt-1 text-sm font-bold text-blue-600 dark:text-blue-400">
                          {model.accuracy}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>

              <p className="mt-3 text-[10px] leading-5 text-slate-400">
                Reported experimental benchmark values. Performance depends
                on the evaluation dataset and testing conditions.
              </p>
            </div>

            {/* DROP ZONE */}
            <div
              onDragOver={(e) => {
                e.preventDefault();
                if (!busy) setDragging(true);
              }}
              onDragLeave={(e) => {
                if (!e.currentTarget.contains(e.relatedTarget)) {
                  setDragging(false);
                }
              }}
              onDrop={(e) => {
                e.preventDefault();
                setDragging(false);
                pick(e.dataTransfer.files[0]);
              }}
              onClick={() => {
                if (!busy) inputRef.current?.click();
              }}
              className={`relative grid min-h-80 cursor-pointer place-items-center overflow-hidden rounded-2xl border-2 border-dashed p-4 text-center transition-all duration-300 ${dragging
                  ? "border-blue-500 bg-blue-50 dark:bg-blue-500/10"
                  : "border-slate-300 bg-slate-50 hover:border-blue-400 hover:bg-blue-50/50 dark:border-slate-700 dark:bg-slate-950 dark:hover:bg-blue-500/5"
                }`}
            >
              {preview ? (
                <AnimatePresence mode="wait">
                  <motion.div
                    key={preview}
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    className="relative w-full"
                  >
                    <img
                      src={preview}
                      alt="Selected brain MRI scan"
                      className="mx-auto max-h-64 w-full rounded-xl object-contain"
                    />

                    <div className="mt-4 flex items-center justify-center gap-2 text-sm font-semibold text-emerald-600">
                      <CheckCircle2 size={17} />
                      Image selected successfully
                    </div>
                  </motion.div>
                </AnimatePresence>
              ) : (
                <div className="pointer-events-none">
                  <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-100 text-blue-600 dark:bg-blue-500/10 dark:text-blue-400">
                    <UploadCloud size={32} />
                  </div>

                  <h3 className="text-base font-bold">
                    Drop your MRI image here
                  </h3>

                  <p className="mt-2 text-sm text-slate-500">
                    or click to browse files
                  </p>

                  <span className="mt-5 inline-block rounded-lg border border-slate-200 bg-white px-4 py-2 text-xs font-medium text-slate-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300">
                    Browse Images
                  </span>
                </div>
              )}

              <input
                ref={inputRef}
                type="file"
                accept="image/jpeg,image/png"
                className="hidden"
                disabled={busy}
                onChange={(e) => {
                  pick(e.target.files[0]);
                  e.target.value = "";
                }}
              />
            </div>

            {/* FILE INFORMATION */}
            <AnimatePresence>
              {file && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="mt-5 flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-700 dark:bg-slate-950"
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <FileImage className="shrink-0 text-blue-600" size={22} />

                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold">
                        {file.name}
                      </p>
                      <p className="mt-1 text-xs text-slate-500">
                        {(file.size / 1024 / 1024).toFixed(2)} MB
                      </p>
                    </div>
                  </div>

                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      removeFile();
                    }}
                    disabled={busy}
                    aria-label="Remove image"
                    className="rounded-lg p-2 text-slate-400 transition hover:bg-red-50 hover:text-red-500 disabled:opacity-40"
                  >
                    <X size={19} />
                  </button>
                </motion.div>
              )}
            </AnimatePresence>

            {/* ANALYZE BUTTON */}
            <button
              onClick={analyze}
              disabled={!file || busy}
              className="mt-6 flex w-full items-center justify-center gap-3 rounded-xl bg-blue-600 px-6 py-4 text-sm font-bold text-white shadow-lg shadow-blue-600/20 transition hover:-translate-y-0.5 hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:translate-y-0"
            >
              {busy ? (
                <>
                  <Loader2 className="animate-spin" size={19} />
                  Analyzing MRI...
                </>
              ) : (
                <>
                  <ScanLine size={19} />
                  Analyze with {selectedModelName}
                  <Sparkles size={17} />
                </>
              )}
            </button>

            {/* LOADING STATE */}
            <AnimatePresence>
              {busy && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="mt-5 rounded-xl bg-blue-50 p-4 dark:bg-blue-500/10"
                >
                  <div className="flex items-center gap-3">
                    <Activity className="animate-pulse text-blue-600" size={20} />
                    <div>
                      <p className="text-sm font-semibold text-blue-700 dark:text-blue-400">
                        Processing MRI image
                      </p>
                      <p className="mt-1 text-xs text-slate-500">
                        Running {selectedModelName} inference...
                      </p>
                    </div>
                  </div>

                  <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-blue-200 dark:bg-slate-700">
                    <motion.div
                      className="h-full w-1/3 rounded-full bg-blue-600"
                      animate={{ x: ["-100%", "300%"] }}
                      transition={{
                        duration: 1.3,
                        repeat: Infinity,
                        ease: "linear",
                      }}
                    />
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* ERROR MESSAGE */}
            <AnimatePresence>
              {error && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="mt-5 flex gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-red-700 dark:border-red-900 dark:bg-red-500/10 dark:text-red-400"
                >
                  <AlertCircle className="mt-0.5 shrink-0" size={20} />
                  <p className="text-sm leading-6">{error}</p>
                </motion.div>
              )}
            </AnimatePresence>

            <p className="mt-5 text-center text-xs text-slate-400">
              Supported formats: JPG and PNG
            </p>
          </motion.section>

          {/* RESULT PANEL */}
          <motion.section
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            transition={{ delay: 0.25 }}
            aria-live="polite"
            className="min-h-[450px] rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 md:p-8"
          >
            <div className="mb-7 flex items-center gap-3">
              <div className="rounded-xl bg-violet-50 p-3 text-violet-600 dark:bg-violet-500/10 dark:text-violet-400">
                <Brain size={23} />
              </div>

              <div>
                <h2 className="font-bold">Analysis Results</h2>
                <p className="mt-1 text-xs text-slate-500">
                  Model prediction and confidence
                </p>
              </div>
            </div>

            <AnimatePresence mode="wait">
              {!result ? (
                <motion.div
                  key="empty"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="grid min-h-72 place-items-center text-center"
                >
                  <div>
                    <div className="mx-auto mb-5 flex h-20 w-20 items-center justify-center rounded-3xl bg-slate-100 text-slate-400 dark:bg-slate-800">
                      <ImageIcon size={36} />
                    </div>

                    <h3 className="font-semibold text-slate-700 dark:text-slate-200">
                      No analysis available
                    </h3>

                    <p className="mx-auto mt-2 max-w-xs text-sm leading-7 text-slate-500">
                      Upload an MRI image and click Analyze to see the
                      model prediction here.
                    </p>
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  key="result"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.5 }}
                >
                  {/* PREDICTION */}
                  <div className="rounded-2xl bg-gradient-to-br from-blue-50 to-violet-50 p-6 dark:from-blue-500/10 dark:to-violet-500/10">
                    <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-blue-600 dark:text-blue-400">
                      <CheckCircle2 size={16} />
                      Prediction generated
                    </div>

                    <h3 className="mt-4 text-2xl font-extrabold md:text-3xl">
                      {NAMES[result.prediction] || result.prediction}
                    </h3>

                    <div className="mt-5 flex items-end justify-between">
                      <div>
                        <p className="text-xs text-slate-500">
                          Model confidence
                        </p>
                        <p className="mt-1 text-3xl font-bold text-blue-600">
                          {confidence}%
                        </p>
                      </div>

                      <Brain className="text-blue-500" size={35} />
                    </div>

                    {/* MODEL USED */}
                    <div className="mt-5 border-t border-blue-200/70 pt-4 dark:border-slate-700">
                      <p className="text-xs text-slate-500">Model Used</p>
                      <p className="mt-1 text-sm font-bold text-blue-700 dark:text-blue-400">
                        {MODELS.find((m) => m.id === result.model)?.name ||
                          result.model}
                      </p>
                    </div>
                  </div>

                  {/* CLASS PROBABILITIES */}
                  <div className="mt-8">
                    <h3 className="mb-5 flex items-center gap-2 font-bold">
                      <Activity className="text-blue-600" size={19} />
                      Class Probabilities
                    </h3>

                    <div className="space-y-6">
                      {result.scores.map((s, index) => (
                        <div key={s.label}>
                          <div className="mb-2 flex justify-between gap-3 text-sm">
                            <span className="font-medium">
                              {NAMES[s.label] || s.label}
                            </span>

                            <span className="font-bold tabular-nums text-blue-600">
                              {(s.score * 100).toFixed(1)}%
                            </span>
                          </div>

                          <div className="h-2.5 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                            <motion.div
                              initial={{ width: 0 }}
                              animate={{
                                width: `${s.score * 100}%`,
                              }}
                              transition={{
                                duration: 0.8,
                                delay: index * 0.12,
                                ease: "easeOut",
                              }}
                              className="h-full rounded-full bg-gradient-to-r from-blue-600 to-violet-500"
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* DOWNLOAD */}
                  <button
                    onClick={download}
                    className="mt-8 flex w-full items-center justify-center gap-3 rounded-xl border border-blue-200 bg-blue-50 px-5 py-4 text-sm font-bold text-blue-700 transition hover:bg-blue-100 dark:border-blue-900 dark:bg-blue-500/10 dark:text-blue-400 dark:hover:bg-blue-500/20"
                  >
                    <Download size={19} />
                    Download Analysis Report
                  </button>

                  <button
                    onClick={removeFile}
                    disabled={busy}
                    className="mt-3 flex w-full items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold text-slate-500 transition hover:bg-slate-100 hover:text-blue-600 dark:hover:bg-slate-800"
                  >
                    <RefreshCw size={16} />
                    Start New Analysis
                  </button>

                  <p className="mt-5 text-center text-xs leading-6 text-slate-500">
                    Experimental research output only. This result is
                    not a medical diagnosis. Consult a qualified
                    radiologist for medical interpretation.
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.section>
        </div>

        {/* DISCLAIMER */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-8 flex items-start gap-3 rounded-2xl border border-amber-200 bg-amber-50 p-5 dark:border-amber-900 dark:bg-amber-500/5"
        >
          <AlertCircle className="mt-0.5 shrink-0 text-amber-600" size={20} />

          <div>
            <h3 className="text-sm font-bold text-amber-800 dark:text-amber-400">
              Research Disclaimer
            </h3>

            <p className="mt-1 text-xs leading-6 text-amber-700 dark:text-amber-500">
              NeuroScan is an educational and experimental AI research
              project. Predictions may be incorrect and must not be
              used for clinical decisions or treatment.
            </p>
          </div>
        </motion.div>

      </div>
    </main>
  );
}
