#!/usr/bin/env node
/**
 * Génère les PDF (CV, lettre) à partir des sources HTML de cv/ via Chrome headless.
 *
 *   node scripts/build_cv.cjs                       → CV par défaut
 *   node scripts/build_cv.cjs --lettre              → lettre par défaut
 *   node scripts/build_cv.cjs --html cv/lettre.html --out ~/lettre.pdf
 *   node scripts/build_cv.cjs ~/cv.pdf              → CV vers un chemin personnalisé
 */
const { execFileSync } = require("child_process");
const fs = require("fs");
const os = require("os");
const path = require("path");

const root = path.join(__dirname, "..");

const DEFAULTS = {
  cv: {
    html: path.join(root, "cv", "cv.html"),
    out: path.join(root, "cv", "dist", "CV_Koffi_Levis_Akalete.pdf"),
  },
  lettre: {
    html: path.join(root, "cv", "lettre.html"),
    out: path.join(root, "cv", "dist", "Lettre_de_motivation_AlfajarSoft.pdf"),
  },
};

// ── Analyse des arguments ──────────────────────────────────
const argv = process.argv.slice(2);
let doc = "cv";
let htmlArg = null;
let outArg = null;

for (let i = 0; i < argv.length; i++) {
  const arg = argv[i];
  if (arg === "--lettre") {
    doc = "lettre";
  } else if (arg === "--cv") {
    doc = "cv";
  } else if (arg === "--html" || arg === "-i") {
    htmlArg = argv[++i];
  } else if (arg.startsWith("--html=")) {
    htmlArg = arg.slice("--html=".length);
  } else if (arg === "--out" || arg === "-o") {
    outArg = argv[++i];
  } else if (arg.startsWith("--out=")) {
    outArg = arg.slice("--out=".length);
  } else if (!arg.startsWith("-")) {
    // Rétro-compatibilité : un chemin .pdf en positionnel = sortie
    if (/\.pdf$/i.test(arg)) outArg = arg;
    else htmlArg = arg;
  }
}

const html = path.resolve(htmlArg || DEFAULTS[doc].html);
const out = path.resolve(outArg || DEFAULTS[doc].out);

if (!fs.existsSync(html)) {
  console.error("Source HTML introuvable :", html);
  process.exit(1);
}

// ── Localisation de Chrome/Chromium ────────────────────────
const CHROME_CANDIDATES = [
  process.env.CHROME_PATH,
  "google-chrome",
  "google-chrome-stable",
  "chromium",
  "chromium-browser",
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
].filter(Boolean);

const chrome = CHROME_CANDIDATES.find((bin) => {
  try {
    execFileSync(bin, ["--version"], { stdio: "ignore" });
    return true;
  } catch {
    return false;
  }
});

if (!chrome) {
  console.error("Chrome/Chromium introuvable. Définis CHROME_PATH.");
  process.exit(1);
}

fs.mkdirSync(path.dirname(out), { recursive: true });

execFileSync(
  chrome,
  [
    "--headless",
    "--disable-gpu",
    "--no-sandbox",
    "--no-pdf-header-footer",
    "--virtual-time-budget=4000",
    `--print-to-pdf=${out}`,
    `file://${html}`,
  ],
  { stdio: "ignore" }
);

console.log(
  `${path.basename(out)} généré :`,
  out.replace(os.homedir(), "~")
);
