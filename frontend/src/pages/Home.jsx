import { Link } from "react-router-dom";
import { Activity, Brain, Bone, Eye, HeartPulse, ScanLine, Upload, Cpu, FileText, MousePointerClick } from "lucide-react";

const MODULES = [
  [
    Brain,
    "Brain MRI",
    "Classification of glioma, meningioma, pituitary tumor and no tumor.",
    true,
  ],
  [
    ScanLine,
    "Kidney CT Scan",
    "Experimental classification of kidney conditions using CT images.",
    false,
  ],
  [
    Eye,
    "Eye Imaging",
    "Future research on retinal image classification and eye disease screening.",
    false,
  ],
  [
    ScanLine,
    "Chest CT Scan",
    "Future research on chest imaging and lung condition classification.",
    false,
  ],
  [
    HeartPulse,
    "ECG Analysis",
    "Future exploration of ECG signal classification and rhythm analysis.",
    false,
  ],
  [
    Bone,
    "Bone X-ray",
    "Future exploration of bone image classification and fracture detection.",
    false,
  ],
];
const STEPS = [
  [MousePointerClick, "Open the scanner", "Pick the Brain MRI module."],
  [Upload, "Upload an image", "Add one MRI slice as JPG or PNG."],
  [Cpu, "AI analysis", "The CNN scores all four classes."],
  [FileText, "Get the report", "Read the scores and download them."],
];

export default function Home() {
  return (
    <main>
      <header className="bg-gradient-to-b from-blue-100 to-transparent py-24 text-center dark:from-blue-950">
        <div className="wrap">
          <h1 className="mx-auto max-w-3xl text-4xl font-bold leading-tight md:text-6xl">AI-assisted reading for brain MRI scans</h1>
          <p className="mx-auto mt-5 max-w-xl text-slate-600 dark:text-slate-300">Upload a scan and see how a convolutional neural network scores it.</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link to="/scan" className="btn">Start a scan</Link>
            <Link to="/about" className="rounded-xl border border-blue-600 px-6 py-3 font-semibold text-blue-600">See the model</Link>
          </div>
          <dl className="mt-14 grid grid-cols-3 gap-4">
            {[["93.5%", "test accuracy"], ["4", "classes"], ["25", "training epochs"]].map(([n, l]) => (
              <div key={l}><dt className="text-2xl font-bold md:text-4xl">{n}</dt><dd className="text-sm text-slate-500">{l}</dd></div>
            ))}
          </dl>
        </div>
      </header>

      <section className="wrap py-16">
        <h2 className="title">Diagnostic modules</h2>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {MODULES.map(([Icon, name, text, live]) => (
            <article key={name} className={`card ${live ? "border-blue-500! shadow-lg" : "opacity-70"}`}>
              <div className="flex justify-between">
                <Icon className="text-blue-600" size={32} />
                <span className={`rounded-full px-3 py-1 text-xs font-semibold ${live ? "bg-green-100 text-green-800" : "bg-slate-200 text-slate-700"}`}>{live ? "Live" : "Coming soon"}</span>
              </div>
              <h3 className="mt-4 text-lg font-semibold">{name}</h3>
              <p className="mt-2 text-sm text-slate-500">{text}</p>
              {live && <Link to="/scan" className="mt-4 inline-block font-semibold text-blue-600">Open scanner</Link>}
            </article>
          ))}
        </div>
      </section>

      <section className="wrap py-16">
        <h2 className="title">How it works</h2>
        <ol className="grid gap-5 md:grid-cols-4">
          {STEPS.map(([Icon, t, d], i) => (
            <li key={t} className="card">
              <Icon className="text-blue-600" />
              <h3 className="mt-4 font-semibold">{i + 1}. {t}</h3>
              <p className="mt-2 text-sm text-slate-500">{d}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="wrap">
        <div className="rounded-3xl bg-blue-600 p-10 text-center text-white">
          <h2 className="text-3xl font-bold">Try it with an MRI image</h2>
          <Link to="/scan" className="mt-6 inline-block rounded-xl bg-white px-6 py-3 font-semibold text-blue-700">Start a scan</Link>
        </div>
      </section>
    </main>
  );
}
