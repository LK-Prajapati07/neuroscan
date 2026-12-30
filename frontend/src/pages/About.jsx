
import { motion } from "motion/react";

import {
  Brain,
  Cpu,
  Database,
  Settings2,
  BarChart3,
  Layers,
  Microscope,
  Network,
  CheckCircle2,
  FlaskConical,
  Activity,
  BookOpen,
  GitCompareArrows,
} from "lucide-react";

const ROWS = [
  ["Architecture", "Custom CNN with four convolution blocks"],
  ["Input", "128 × 128 grayscale (CNN and ViT)"],
  ["MobileNetV3 input", "224 × 224 grayscale"],
  ["Dataset", "Brain Tumor MRI Dataset (Kaggle)"],
  ["Classification classes", "Glioma, Meningioma, No Tumor, Pituitary"],
  ["Optimizer", "AdamW"],
  ["Learning rate", "0.0001 (CNN experiment)"],
  ["CNN training epochs", "25"],
  ["CNN standalone test accuracy", "93.50%"],
  ["ViT standalone test accuracy", "81.19%"],
  ["Final benchmark test images", "1,600 (400 per class)"],
];

const models = [
  {
    name: "Convolutional Neural Network",
    short: "CNN",
    accuracy: "93.50%",
    description:
      "A custom CNN architecture with four convolution blocks that extracts hierarchical spatial features from MRI images.",
    icon: Brain,
    status: "Experimental result",
    color: "blue",
  },
  {
    name: "Vision Transformer",
    short: "ViT",
    accuracy: "81.19%",
    description:
      "A transformer-based architecture that divides MRI images into patches and uses self-attention to learn relationships between image regions.",
    icon: Network,
    status: "Experimental result",
    color: "violet",
  },
  {
    name: "MobileNetV3",
    short: "MobileNetV3",
    accuracy: "94.06%",
    description:
      "A transfer learning approach using a MobileNetV3 backbone for brain MRI image classification.",
    icon: Cpu,
    status: "Experimental result",
    color: "blue",
  },
  {
    name: "Feature Fusion",
    short: "Feature Fusion",
    accuracy: "94.38%",
    description:
      "Combines feature representations extracted from CNN, Vision Transformer and MobileNetV3 into a shared classification head.",
    icon: GitCompareArrows,
    status: "Experimental result",
    color: "violet",
  },
  {
    name: "Hybrid Fusion + Ensemble",
    short: "Hybrid Ensemble",
    accuracy: "94.31%",
    description:
      "Combines feature-level fusion with learnable weighted probabilities from the individual CNN, ViT and MobileNetV3 classifiers.",
    icon: Layers,
    status: "Experimental result",
    color: "blue",
  },
];

const blocks = [
  {
    number: "01",
    title: "Convolution Block 1",
    description:
      "Two Conv2D layers with 32 output channels, BatchNorm and ReLU, followed by MaxPool. Output: 32 × 64 × 64.",
  },
  {
    number: "02",
    title: "Convolution Block 2",
    description:
      "Two Conv2D layers with 64 output channels, BatchNorm and ReLU, followed by MaxPool. Output: 64 × 32 × 32.",
  },
  {
    number: "03",
    title: "Convolution Block 3",
    description:
      "Two Conv2D layers with 128 output channels, BatchNorm and ReLU, followed by MaxPool. Output: 128 × 16 × 16.",
  },
  {
    number: "04",
    title: "Convolution Block 4",
    description:
      "Two Conv2D layers with 256 output channels, BatchNorm and ReLU, followed by MaxPool. Output: 256 × 8 × 8.",
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 25 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: "easeOut" },
  },
};

function Reveal({ children, delay = 0, className = "" }) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.15 }}
      variants={fadeUp}
      transition={{ delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

function SectionHeading({ tag, title, description }) {
  return (
    <div className="mb-10">
      <span className="text-xs font-bold uppercase tracking-widest text-blue-600">
        {tag}
      </span>

      <h2 className="mt-3 text-2xl font-bold md:text-3xl">
        {title}
      </h2>

      <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-500 dark:text-slate-400">
        {description}
      </p>
    </div>
  );
}

export default function About() {
  return (
    <main className="min-h-screen px-5 pb-24 pt-12">
      <div className="mx-auto max-w-6xl">

        {/* HERO */}
        <motion.section
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="relative overflow-hidden rounded-3xl border border-slate-200 bg-white p-8 shadow-sm dark:border-slate-800 dark:bg-slate-900 md:p-14"
        >
          <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-blue-500/10 blur-3xl" />

          <div className="relative max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full bg-blue-50 px-4 py-2 text-xs font-semibold text-blue-600 dark:bg-blue-500/10 dark:text-blue-400">
              <Microscope size={15} />
              MODEL RESEARCH & DOCUMENTATION
            </span>

            <h1 className="mt-7 text-4xl font-extrabold tracking-tight md:text-5xl">
              Understanding the
              <span className="block text-blue-600">
                Model Architecture.
              </span>
            </h1>

            <p className="mt-6 text-sm leading-8 text-slate-500 dark:text-slate-400 md:text-base">
              NeuroScan explores brain MRI image classification
              through deep learning architectures. This research
              compares a custom Convolutional Neural Network,
              Vision Transformer and MobileNetV3, followed by
              feature-level fusion and hybrid ensemble learning
              to investigate their classification performance.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <span className="rounded-lg bg-slate-100 px-4 py-2 text-xs font-semibold dark:bg-slate-800">
                Deep Learning
              </span>
              <span className="rounded-lg bg-slate-100 px-4 py-2 text-xs font-semibold dark:bg-slate-800">
                Computer Vision
              </span>
              <span className="rounded-lg bg-slate-100 px-4 py-2 text-xs font-semibold dark:bg-slate-800">
                MRI Classification
              </span>
              <span className="rounded-lg bg-slate-100 px-4 py-2 text-xs font-semibold dark:bg-slate-800">
                Ensemble Learning
              </span>
            </div>
          </div>
        </motion.section>

        {/* MODEL OVERVIEW */}
        <section className="mt-24">
          <SectionHeading
            tag="MODEL OVERVIEW"
            title="Experimental Model Comparison"
            description="Multiple neural network architectures and fusion approaches were trained and evaluated using the brain MRI dataset."
          />

          <div className="grid gap-6 md:grid-cols-2">
            {models.map((model, index) => {
              const Icon = model.icon;

              return (
                <Reveal key={model.short} delay={index * 0.12}>
                  <motion.div
                    whileHover={{ y: -6 }}
                    className="h-full rounded-2xl border border-slate-200 bg-white p-7 shadow-sm transition hover:shadow-lg dark:border-slate-800 dark:bg-slate-900"
                  >
                    <div className="flex items-center justify-between">
                      <div className="rounded-xl bg-blue-50 p-3 text-blue-600 dark:bg-blue-500/10 dark:text-blue-400">
                        <Icon size={27} />
                      </div>

                      <span className="rounded-full bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-600 dark:bg-emerald-500/10">
                        {model.status}
                      </span>
                    </div>

                    <p className="mt-6 text-xs font-bold uppercase tracking-wider text-blue-600">
                      {model.short}
                    </p>

                    <h3 className="mt-2 text-xl font-bold">
                      {model.name}
                    </h3>

                    <p className="mt-3 text-sm leading-7 text-slate-500 dark:text-slate-400">
                      {model.description}
                    </p>

                    <div className="mt-7 border-t border-slate-100 pt-5 dark:border-slate-800">
                      <p className="text-xs text-slate-500">
                        Test accuracy
                      </p>

                      <p className="mt-2 text-3xl font-extrabold text-blue-600">
                        {model.accuracy}
                      </p>
                    </div>
                  </motion.div>
                </Reveal>
              );
            })}
          </div>
        </section>

        {/* ARCHITECTURE */}
        <section className="mt-24">
          <SectionHeading
            tag="CNN ARCHITECTURE"
            title="How the CNN processes MRI images"
            description="The custom CNN uses four convolution blocks to progressively extract spatial features from input images before passing them to the classification head."
          />

          <Reveal>
            <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 md:p-9">

              <div className="mb-7 flex items-center gap-3">
                <Brain className="text-blue-600" size={24} />
                <h3 className="font-bold">
                  Convolutional Feature Extraction
                </h3>
              </div>

              <div className="space-y-3">
                <div className="rounded-xl border border-blue-200 bg-blue-50 p-4 text-center dark:border-blue-900 dark:bg-blue-500/10">
                  <p className="font-bold text-blue-700 dark:text-blue-400">
                    Input MRI Image
                  </p>
                  <p className="mt-1 text-xs text-slate-500">
                    1 × 128 × 128
                  </p>
                </div>

                {blocks.map((block) => (
                  <div key={block.number}>
                    <div className="flex justify-center">
                      <div className="h-5 w-px bg-blue-300" />
                    </div>

                    <div className="flex items-center gap-4 rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-700 dark:bg-slate-950">
                      <span className="text-sm font-bold text-blue-600">
                        {block.number}
                      </span>

                      <div>
                        <p className="text-sm font-bold">
                          {block.title}
                        </p>
                        <p className="mt-1 text-xs text-slate-500">
                          {block.description}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}

                <div className="flex justify-center">
                  <div className="h-5 w-px bg-blue-300" />
                </div>

                <div className="rounded-xl border border-violet-200 bg-violet-50 p-4 text-center dark:border-violet-900 dark:bg-violet-500/10">
                  <p className="font-bold text-violet-700 dark:text-violet-400">
                    Adaptive Average Pooling
                  </p>
                  <p className="mt-1 text-xs text-slate-500">
                    256 × 8 × 8 → 256 × 2 × 2
                  </p>
                </div>

                <div className="flex justify-center">
                  <div className="h-5 w-px bg-blue-300" />
                </div>

                <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 text-center dark:border-slate-700 dark:bg-slate-950">
                  <p className="font-bold">
                    Flatten + Fully Connected Layers
                  </p>
                  <p className="mt-1 text-xs text-slate-500">
                    1024 → 256 → 4
                  </p>
                  <p className="mt-1 text-xs text-slate-500">
                    ReLU + Dropout (0.3)
                  </p>
                </div>

                <div className="flex justify-center">
                  <div className="h-5 w-px bg-blue-300" />
                </div>

                <div className="rounded-xl border border-violet-200 bg-violet-50 p-4 text-center dark:border-violet-900 dark:bg-violet-500/10">
                  <p className="font-bold text-violet-700 dark:text-violet-400">
                    Final Classification Layer
                  </p>
                  <p className="mt-1 text-xs text-slate-500">
                    4 class scores: Glioma, Meningioma, No Tumor, Pituitary
                  </p>
                </div>
              </div>

              <p className="mt-6 text-xs leading-6 text-slate-500">
                Architecture and tensor dimensions are based on
                the implemented CNN class in the training notebook.
              </p>
            </div>
          </Reveal>
        </section>

        {/* CONFIGURATION */}
        <section className="mt-24">
          <SectionHeading
            tag="TRAINING CONFIGURATION"
            title="Model Specifications"
            description="The following table documents the dataset and experimental configuration used in the training notebook."
          />

          <Reveal>
            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900">
              <div className="flex items-center gap-3 border-b border-slate-200 p-5 dark:border-slate-800">
                <Settings2 className="text-blue-600" size={22} />
                <h3 className="font-bold">
                  Training Parameters
                </h3>
              </div>

              <dl className="px-5 md:px-7">
                {ROWS.map(([key, value]) => (
                  <div
                    key={key}
                    className="grid gap-2 border-b border-slate-100 py-5 last:border-0 dark:border-slate-800 md:grid-cols-3"
                  >
                    <dt className="text-sm font-semibold text-slate-600 dark:text-slate-300">
                      {key}
                    </dt>

                    <dd className="text-sm leading-6 text-slate-500 dark:text-slate-400 md:col-span-2">
                      {value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </Reveal>
        </section>

        {/* COMPARISON */}
        <section className="mt-24">
          <SectionHeading
            tag="PERFORMANCE ANALYSIS"
            title="Comparison of all model approaches"
            description="Final unseen test benchmark using the same test set of 1,600 MRI images."
          />

          <Reveal>
            <div className="rounded-2xl border border-slate-200 bg-white p-7 shadow-sm dark:border-slate-800 dark:bg-slate-900 md:p-9">
              <div className="space-y-8">

                {[
                  ["CNN", 93.19, "blue"],
                  ["Vision Transformer", 81.44, "violet"],
                  ["MobileNetV3", 94.06, "blue"],
                  ["Feature Fusion", 94.38, "violet"],
                  ["Hybrid Fusion + Ensemble", 94.31, "blue"],
                ].map(([name, accuracy, color], index) => (
                  <div key={name}>
                    <div className="mb-3 flex justify-between gap-3 text-sm">
                      <span className="font-semibold">
                        {name}
                      </span>
                      <span className="font-bold text-blue-600">
                        {accuracy.toFixed(2)}%
                      </span>
                    </div>

                    <div className="h-4 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${accuracy}%` }}
                        viewport={{ once: true }}
                        transition={{
                          duration: 1.1,
                          delay: index * 0.12,
                        }}
                        className={`h-full rounded-full ${
                          color === "violet"
                            ? "bg-violet-500"
                            : "bg-blue-600"
                        }`}
                      />
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-9 rounded-xl bg-blue-50 p-5 dark:bg-blue-500/10">
                <div className="flex items-center gap-2 text-sm font-bold text-blue-700 dark:text-blue-400">
                  <BarChart3 size={19} />
                  Experimental observation
                </div>

                <p className="mt-2 text-sm leading-7 text-slate-600 dark:text-slate-400">
                  Feature Fusion achieved the highest recorded
                  accuracy of 94.38%, followed by Hybrid Fusion
                  + Ensemble at 94.31%. The fusion approaches
                  combine representations and predictions from
                  multiple architectures. These results describe
                  this particular experiment and do not establish
                  universal model superiority.
                </p>
              </div>
            </div>
          </Reveal>
        </section>

        {/* FUTURE RESEARCH */}
        <section className="mt-24">
          <Reveal>
            <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-blue-700 to-violet-700 p-8 text-white md:p-12">
              <div className="absolute -right-16 -top-16 h-64 w-64 rounded-full border-[35px] border-white/10" />

              <div className="relative">
                <span className="text-xs font-bold uppercase tracking-widest text-blue-200">
                  FUTURE RESEARCH
                </span>

                <h2 className="mt-5 text-3xl font-bold">
                  Improving Multi-Model Learning
                </h2>

                <p className="mt-4 max-w-2xl text-sm leading-8 text-blue-100">
                  After exploring CNN, ViT, MobileNetV3,
                  feature fusion and hybrid ensemble learning,
                  further research can investigate more efficient
                  architectures, generalization and robust
                  evaluation on diverse MRI datasets.
                </p>

                <div className="mt-8 grid gap-4 sm:grid-cols-3">
                  {[
                    ["01", "EfficientNet"],
                    ["02", "Model Generalization"],
                    ["03", "Robust Evaluation"],
                  ].map(([number, name]) => (
                    <div
                      key={number}
                      className="rounded-xl border border-white/20 bg-white/10 p-4 backdrop-blur"
                    >
                      <p className="text-xs text-blue-200">
                        {number}
                      </p>
                      <p className="mt-2 text-sm font-bold">
                        {name}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>
        </section>

        {/* DISCLAIMER */}
        <div className="mt-12 rounded-2xl border border-amber-200 bg-amber-50 p-5 dark:border-amber-900 dark:bg-amber-500/5">
          <div className="flex gap-3">
            <Activity className="mt-1 shrink-0 text-amber-600" size={20} />

            <div>
              <h3 className="text-sm font-bold text-amber-800 dark:text-amber-400">
                Research Disclaimer
              </h3>

              <p className="mt-2 text-xs leading-7 text-amber-700 dark:text-amber-500">
                This project is developed for educational and
                experimental research purposes. Model predictions
                are not medical diagnoses and should not be used
                for clinical decisions.
              </p>
            </div>
          </div>
        </div>

      </div>
    </main>
  );
}
