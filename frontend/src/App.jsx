
import { useEffect, useState } from "react";
import {
  Link,
  NavLink,
  Route,
  Routes,
  useLocation,
} from "react-router-dom";

import { motion } from "motion/react";

import {
  Brain,
  Moon,
  Sun,
  ArrowRight,
  Github,
  Linkedin,
  ScanLine,
  ShieldCheck,
  Activity,
  Cpu,
  Layers,
  Upload,
  Image,
  Sparkles,
  Microscope,
  CheckCircle2,
  Clock3,
  Network,
  Zap,
  FlaskConical,
} from "lucide-react";

import Scan from "./pages/Scan.jsx";
import About from "./pages/About.jsx";

// Animation configuration
const fadeUp = {
  hidden: { opacity: 0, y: 35 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: "easeOut" },
  },
};

const stagger = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.12 },
  },
};

// Reusable scroll animation
function Reveal({ children, className = "", delay = 0 }) {
  return (
    <motion.div
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.15 }}
      transition={{ delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

// Section heading
function SectionHeading({ tag, title, description }) {
  return (
    <div className="mb-12 text-center">
      <span className="mb-4 inline-flex items-center gap-2 rounded-full bg-blue-50 px-4 py-2 text-xs font-semibold text-blue-600 dark:bg-blue-500/10 dark:text-blue-400">
        <Sparkles size={14} />
        {tag}
      </span>

      <h2 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white md:text-4xl">
        {title}
      </h2>

      <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-slate-500 dark:text-slate-400 md:text-base">
        {description}
      </p>
    </div>
  );
}

// Main landing page
function Landing() {
  const models = [
    {
      name: "Custom CNN",
      category: "Deep Learning",
      status: "Completed",
      accuracy: 93.19,
      description:
        "A convolutional neural network designed to extract spatial features from MRI images and classify brain tumor categories.",
      icon: Brain,
    },
    {
      name: "Vision Transformer",
      category: "Transformer",
      status: "Completed",
      accuracy: 81.44,
      description:
        "Uses self-attention mechanisms to understand global relationships and visual patterns across MRI images.",
      icon: Network,
    },
    {
      name: "MobileNetV3",
      category: "Transfer Learning",
      status: "Completed",
      accuracy: 94.06,
      description:
        "A lightweight pretrained architecture evaluated for efficient MRI image classification.",
      icon: Cpu,
    },
    {
      name: "Feature Fusion",
      category: "Feature-Level Ensemble",
      status: "Completed",
      accuracy: 94.38,
      description:
        "Combines feature representations from CNN, Vision Transformer and MobileNetV3 for classification.",
      icon: Layers,
    },
    {
      name: "Hybrid Fusion + Ensemble",
      category: "Hybrid Ensemble",
      status: "Completed",
      accuracy: 94.31,
      description:
        "Combines feature-fusion predictions with individual model probabilities using learnable weights.",
      icon: Network,
    },
  ];

  const workflow = [
    {
      number: "01",
      title: "MRI Upload",
      description: "Upload a brain MRI image for analysis.",
      icon: Upload,
    },
    {
      number: "02",
      title: "Preprocessing",
      description: "Resize, normalize and prepare the image.",
      icon: Image,
    },
    {
      number: "03",
      title: "Model Inference",
      description: "The trained deep learning model processes the image.",
      icon: Cpu,
    },
    {
      number: "04",
      title: "Prediction",
      description: "Display predicted class and confidence score.",
      icon: Activity,
    },
  ];

  return (
    <main>
      {/* HERO SECTION */}
      <section className="relative overflow-hidden px-5 pb-24 pt-20 md:pt-28">
        <div className="pointer-events-none absolute -left-32 top-10 h-80 w-80 rounded-full bg-blue-400/10 blur-[100px]" />
        <div className="pointer-events-none absolute -right-32 top-20 h-80 w-80 rounded-full bg-violet-400/10 blur-[100px]" />

        <div className="wrap relative mx-auto grid max-w-6xl items-center gap-14 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white px-4 py-2 text-xs font-semibold text-blue-600 shadow-sm dark:border-blue-900 dark:bg-slate-900 dark:text-blue-400">
              <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-500" />
              AI & Deep Learning Research Project
            </span>

            <h1 className="mt-7 text-5xl font-extrabold leading-tight tracking-tight text-slate-900 dark:text-white md:text-6xl">
              Intelligent
              <span className="block bg-gradient-to-r from-blue-600 to-violet-600 bg-clip-text text-transparent">
                MRI Analysis
              </span>
              for Brain Research.
            </h1>

            <p className="mt-6 max-w-xl text-base leading-8 text-slate-600 dark:text-slate-400">
              Exploring the capabilities of Deep Learning and Vision
              Transformers for brain MRI image classification through
              an experimental AI research platform.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <Link
                to="/scan"
                className="group inline-flex items-center gap-3 rounded-xl bg-blue-600 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-blue-600/20 transition hover:-translate-y-1 hover:bg-blue-700"
              >
                Explore MRI Scan
                <ArrowRight
                  size={17}
                  className="transition group-hover:translate-x-1"
                />
              </Link>

              <a
                href="https://github.com/LK-Prajapati07"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-6 py-3.5 text-sm font-semibold text-slate-700 transition hover:border-blue-300 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
              >
                <Github size={18} />
                GitHub
              </a>
            </div>

            <div className="mt-12 flex flex-wrap gap-8 border-t border-slate-200 pt-7 dark:border-slate-800">
              <div>
                <p className="text-xl font-bold text-slate-900 dark:text-white">
                  CNN
                </p>
                <p className="mt-1 text-xs text-slate-500">Deep Learning</p>
              </div>
              <div>
                <p className="text-xl font-bold text-slate-900 dark:text-white">
                  ViT
                </p>
                <p className="mt-1 text-xs text-slate-500">Transformer</p>
              </div>
              <div>
                <p className="text-xl font-bold text-slate-900 dark:text-white">
                  AI
                </p>
                <p className="mt-1 text-xs text-slate-500">Research</p>
              </div>
            </div>
          </motion.div>

          {/* HERO VISUAL */}
          <motion.div
            initial={{ opacity: 0, scale: 0.85, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.2 }}
            className="relative mx-auto w-full max-w-lg"
          >
            <div className="rounded-3xl border border-slate-200 bg-white p-4 shadow-2xl shadow-blue-900/10 dark:border-slate-800 dark:bg-slate-900">
              <div className="flex items-center justify-between border-b border-slate-100 pb-4 dark:border-slate-800">
                <div className="flex items-center gap-2">
                  <ScanLine size={18} className="text-blue-600" />
                  <span className="text-sm font-semibold">
                    MRI Research Preview
                  </span>
                </div>
                <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs text-emerald-600 dark:bg-emerald-500/10">
                  Research
                </span>
              </div>

              <div className="relative mt-4 overflow-hidden rounded-2xl bg-slate-950">
                <img
                  src="https://images.unsplash.com/photo-1559757175-0eb30cd8c063?w=900"
                  alt="Medical brain scan research visualization"
                  className="h-72 w-full object-cover opacity-80"
                />

                <motion.div
                  animate={{ y: [0, 250, 0] }}
                  transition={{
                    duration: 4,
                    repeat: Infinity,
                    ease: "linear",
                  }}
                  className="absolute left-0 top-0 h-0.5 w-full bg-blue-400 shadow-[0_0_20px_5px_rgba(59,130,246,0.6)]"
                />

                <div className="absolute bottom-4 left-4 rounded-lg border border-white/20 bg-slate-950/70 px-4 py-3 backdrop-blur">
                  <p className="text-xs text-slate-300">
                    AI Research Environment
                  </p>
                  <p className="mt-1 text-sm font-semibold text-white">
                    MRI Image Analysis
                  </p>
                </div>
              </div>

              <div className="mt-4 grid grid-cols-2 gap-3">
                <div className="rounded-xl bg-blue-50 p-4 dark:bg-blue-500/10">
                  <Brain className="mb-2 text-blue-600" size={20} />
                  <p className="text-sm font-bold">CNN Architecture</p>
                  <p className="mt-1 text-xs text-slate-500">
                    Spatial features
                  </p>
                </div>

                <div className="rounded-xl bg-violet-50 p-4 dark:bg-violet-500/10">
                  <Network className="mb-2 text-violet-600" size={20} />
                  <p className="text-sm font-bold">Vision Transformer</p>
                  <p className="mt-1 text-xs text-slate-500">
                    Global attention
                  </p>
                </div>
              </div>
            </div>

            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 3, repeat: Infinity }}
              className="absolute -right-5 -top-7 rounded-xl border border-slate-200 bg-white p-3 shadow-xl dark:border-slate-700 dark:bg-slate-900"
            >
              <ShieldCheck className="text-emerald-500" size={25} />
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ABOUT THE PROJECT */}
      <section className="bg-white px-5 py-24 dark:bg-slate-900/50">
        <div className="wrap mx-auto max-w-6xl">
          <SectionHeading
            tag="ABOUT THE RESEARCH"
            title="Understanding MRI through AI"
            description="A research-oriented platform exploring how different deep learning architectures can identify patterns in brain MRI images."
          />

          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid gap-6 md:grid-cols-3"
          >
            {[
              {
                icon: Microscope,
                title: "Medical Imaging",
                desc: "Working with MRI datasets and exploring image classification techniques.",
              },
              {
                icon: Brain,
                title: "Deep Learning",
                desc: "Experimenting with CNN and transformer-based architectures.",
              },
              {
                icon: FlaskConical,
                title: "Model Research",
                desc: "Comparing architectures, evaluating metrics and investigating ensemble learning.",
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.title}
                  variants={fadeUp}
                  whileHover={{ y: -7 }}
                  className="rounded-2xl border border-slate-100 bg-slate-50 p-7 transition dark:border-slate-800 dark:bg-slate-900"
                >
                  <div className="mb-5 inline-flex rounded-xl bg-blue-100 p-3 text-blue-600 dark:bg-blue-500/10 dark:text-blue-400">
                    <Icon size={25} />
                  </div>
                  <h3 className="text-lg font-bold">{item.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-slate-500 dark:text-slate-400">
                    {item.desc}
                  </p>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* MODELS SECTION */}
      <section id="models" className="px-5 py-24">
        <div className="wrap mx-auto max-w-6xl">
          <SectionHeading
            tag="MODEL LABORATORY"
            title="Exploring AI Architectures"
            description="Different architectures are being trained and evaluated to understand their performance on MRI image classification."
          />

          <div className="grid gap-6 sm:grid-cols-2">
            {models.map((model, index) => {
              const Icon = model.icon;
              const completed = model.status === "Completed";

              return (
                <Reveal key={model.name} delay={index * 0.08}>
                  <motion.div
                    whileHover={{ y: -6 }}
                    className="h-full rounded-2xl border border-slate-200 bg-white p-7 shadow-sm transition hover:shadow-xl hover:shadow-blue-900/5 dark:border-slate-800 dark:bg-slate-900"
                  >
                    <div className="flex items-start justify-between">
                      <div className="rounded-xl bg-blue-50 p-3 text-blue-600 dark:bg-blue-500/10 dark:text-blue-400">
                        <Icon size={26} />
                      </div>

                      <span
                        className={`rounded-full px-3 py-1.5 text-xs font-semibold ${completed
                            ? "bg-emerald-50 text-emerald-600 dark:bg-emerald-500/10"
                            : "bg-amber-50 text-amber-600 dark:bg-amber-500/10"
                          }`}
                      >
                        {model.status}
                      </span>
                    </div>

                    <p className="mt-6 text-xs font-semibold uppercase tracking-wider text-blue-600">
                      {model.category}
                    </p>

                    <h3 className="mt-2 text-xl font-bold">
                      {model.name}
                    </h3>

                    <p className="mt-3 text-sm leading-7 text-slate-500 dark:text-slate-400">
                      {model.description}
                    </p>
                    <div className="mt-4 flex items-center justify-between rounded-xl bg-blue-50 px-4 py-3 dark:bg-blue-500/10">
                      <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                        Test Accuracy
                      </span>

                      <span className="text-lg font-bold text-blue-600 dark:text-blue-400">
                        {model.accuracy}%
                      </span>
                    </div>

                    <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-5 text-xs dark:border-slate-800">
                      <span className="text-slate-400">
                        NeuroScan Research
                      </span>
                      <span className="flex items-center gap-1 font-semibold text-blue-600">
                        {completed ? (
                          <>
                            <CheckCircle2 size={15} /> Trained
                          </>
                        ) : (
                          <>
                            <Clock3 size={15} /> In Pipeline
                          </>
                        )}
                      </span>
                    </div>
                  </motion.div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* WORKFLOW */}
      <section className="bg-white px-5 py-24 dark:bg-slate-900/50">
        <div className="wrap mx-auto max-w-6xl">
          <SectionHeading
            tag="SYSTEM WORKFLOW"
            title="How NeuroScan Works"
            description="An overview of the proposed image classification pipeline, from image input to model prediction."
          />

          <div className="grid gap-5 md:grid-cols-4">
            {workflow.map((step, index) => {
              const Icon = step.icon;

              return (
                <Reveal key={step.number} delay={index * 0.1}>
                  <motion.div
                    whileHover={{ scale: 1.035 }}
                    className="relative h-full rounded-2xl border border-slate-200 bg-slate-50 p-6 dark:border-slate-800 dark:bg-slate-900"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-bold text-blue-600">
                        {step.number}
                      </span>
                      <Icon className="text-blue-600" size={24} />
                    </div>

                    <h3 className="mt-8 text-lg font-bold">
                      {step.title}
                    </h3>

                    <p className="mt-3 text-sm leading-7 text-slate-500 dark:text-slate-400">
                      {step.description}
                    </p>

                    {index !== 3 && (
                      <ArrowRight
                        className="absolute -right-4 top-1/2 z-10 hidden -translate-y-1/2 text-blue-400 md:block"
                        size={20}
                      />
                    )}
                  </motion.div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* RESEARCH GOALS */}
      <section className="px-5 py-24">
        <div className="wrap mx-auto max-w-5xl">
          <Reveal>
            <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-blue-700 via-blue-600 to-violet-700 p-8 text-white shadow-xl md:p-14">
              <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full border-[35px] border-white/10" />

              <div className="relative max-w-2xl">
                <span className="text-xs font-bold uppercase tracking-widest text-blue-200">
                  Future Research
                </span>

                <h2 className="mt-5 text-3xl font-bold md:text-4xl">
                  Beyond Individual Models.
                </h2>

                <p className="mt-5 text-sm leading-8 text-blue-100 md:text-base">
                  Investigating feature fusion and ensemble learning
                  techniques to understand whether combining CNN and
                  Transformer representations can improve classification
                  performance.
                </p>

                <div className="mt-8 flex flex-wrap gap-3">
                  <span className="rounded-lg border border-white/20 bg-white/10 px-4 py-2 text-xs">
                    Feature Fusion
                  </span>
                  <span className="rounded-lg border border-white/20 bg-white/10 px-4 py-2 text-xs">
                    Ensemble Learning
                  </span>
                  <span className="rounded-lg border border-white/20 bg-white/10 px-4 py-2 text-xs">
                    Model Evaluation
                  </span>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* CTA */}
      <section className="px-5 pb-24">
        <Reveal>
          <div className="mx-auto max-w-4xl text-center">
            <Brain className="mx-auto mb-5 text-blue-600" size={38} />

            <h2 className="text-3xl font-bold md:text-4xl">
              Explore the Research Platform
            </h2>

            <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-slate-500 dark:text-slate-400">
              Explore the experimental MRI classification interface and
              learn about the architectures behind NeuroScan.
            </p>

            <Link
              to="/scan"
              className="mt-8 inline-flex items-center gap-3 rounded-xl bg-blue-600 px-7 py-4 text-sm font-semibold text-white transition hover:-translate-y-1 hover:bg-blue-700"
            >
              Open Scan Interface <ArrowRight size={18} />
            </Link>
          </div>
        </Reveal>
      </section>
    </main>
  );
}

export default function App() {
  const [dark, setDark] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
  }, [dark]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [pathname]);

  const link = ({ isActive }) =>
    `transition-colors duration-200 ${isActive
      ? "font-semibold text-blue-600"
      : "text-slate-600 hover:text-blue-600 dark:text-slate-300"
    }`;

  return (
    <div className="min-h-screen overflow-hidden bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      {/* NAVBAR */}
     
<nav className="sticky top-0 z-50 border-b border-slate-200/70 bg-white/85 backdrop-blur-2xl transition-colors duration-300 dark:border-slate-800/80 dark:bg-slate-950/85">
  <div className="wrap mx-auto flex flex-wrap items-center justify-between gap-4 px-5 py-3">

    {/* LOGO */}
    <Link
      to="/"
      className="group flex items-center gap-3"
    >
      <div className="relative flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-600 to-violet-600 text-white shadow-lg shadow-blue-600/20 transition duration-300 group-hover:rotate-6 group-hover:scale-105">
        <Brain size={23} />
        <span className="absolute -right-1 -top-1 h-3 w-3 rounded-full border-2 border-white bg-emerald-400 dark:border-slate-950" />
      </div>

      <div>
        <p className="text-lg font-extrabold tracking-tight text-slate-900 dark:text-white">
          Neuro<span className="text-blue-600">Scan</span>
        </p>
        <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-slate-400">
          AI Research Platform
        </p>
      </div>
    </Link>

    {/* NAVIGATION */}
    <div className="flex items-center gap-1 rounded-2xl border border-slate-200/80 bg-slate-100/70 p-1 dark:border-slate-800 dark:bg-slate-900/70">

      <NavLink
        end
        to="/"
        className={({ isActive }) =>
          `rounded-xl px-4 py-2 text-sm font-semibold transition-all duration-200 ${
            isActive
              ? "bg-white text-blue-600 shadow-sm dark:bg-slate-800 dark:text-blue-400"
              : "text-slate-500 hover:text-blue-600 dark:text-slate-400 dark:hover:text-blue-400"
          }`
        }
      >
        Home
      </NavLink>

      <NavLink
        to="/scan"
        className={({ isActive }) =>
          `rounded-xl px-4 py-2 text-sm font-semibold transition-all duration-200 ${
            isActive
              ? "bg-white text-blue-600 shadow-sm dark:bg-slate-800 dark:text-blue-400"
              : "text-slate-500 hover:text-blue-600 dark:text-slate-400 dark:hover:text-blue-400"
          }`
        }
      >
        Scan
      </NavLink>

      <NavLink
        to="/about"
        className={({ isActive }) =>
          `rounded-xl px-4 py-2 text-sm font-semibold transition-all duration-200 ${
            isActive
              ? "bg-white text-blue-600 shadow-sm dark:bg-slate-800 dark:text-blue-400"
              : "text-slate-500 hover:text-blue-600 dark:text-slate-400 dark:hover:text-blue-400"
          }`
        }
      >
        About
      </NavLink>
    </div>

    {/* THEME TOGGLE */}
    <button
      onClick={() => setDark((prev) => !prev)}
      aria-label="Toggle dark mode"
      className="group flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-600 shadow-sm transition-all duration-300 hover:border-blue-300 hover:bg-blue-50 hover:text-blue-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:border-blue-500 dark:hover:bg-blue-500/10 dark:hover:text-blue-400"
    >
      {dark ? (
        <Sun size={19} className="transition-transform duration-300 group-hover:rotate-45" />
      ) : (
        <Moon size={19} className="transition-transform duration-300 group-hover:-rotate-12" />
      )}
    </button>

  </div>
</nav>


      {/* PAGE ROUTES */}
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/scan" element={<Scan />} />
        <Route path="/about" element={<About />} />
        <Route path="*" element={<Landing />} />
      </Routes>

      {/* FOOTER */}
      <footer className="border-t border-slate-200 bg-white px-5 py-12 dark:border-slate-800 dark:bg-slate-900">
        <div className="wrap mx-auto max-w-6xl">
          <div className="grid gap-10 md:grid-cols-2">
            <div>
              <Link to="/" className="flex items-center gap-2 text-lg font-bold">
                <Brain className="text-blue-600" />
                NeuroScan
              </Link>

              <p className="mt-4 max-w-md text-sm leading-7 text-slate-500 dark:text-slate-400">
                An experimental AI research platform focused on brain
                MRI image classification using Deep Learning and
                Transformer architectures.
              </p>
            </div>

            <div className="md:text-right">
              <h3 className="font-semibold">Developer</h3>

              <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
                Developed by Lalit Kumar
              </p>

              <div className="mt-4 flex gap-4 md:justify-end">
                <a
                  href="https://github.com/LK-Prajapati07"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub profile"
                  className="rounded-lg border border-slate-200 p-3 transition hover:border-blue-500 hover:text-blue-600 dark:border-slate-700"
                >
                  <Github size={19} />
                </a>

                <a
                  href="https://linkedin.com/in/lalitprajapati07/"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn profile"
                  className="rounded-lg border border-slate-200 p-3 transition hover:border-blue-500 hover:text-blue-600 dark:border-slate-700"
                >
                  <Linkedin size={19} />
                </a>
              </div>
            </div>
          </div>

          <div className="mt-10 border-t border-slate-200 pt-6 text-center text-xs leading-6 text-slate-500 dark:border-slate-800">
            © {new Date().getFullYear()} NeuroScan. Student Research Project.
            <br />
            This platform is not a medical device and does not provide
            medical diagnosis. Predictions are experimental and must not
            be used for clinical decisions.
          </div>
        </div>
      </footer>
    </div>
  );
}
