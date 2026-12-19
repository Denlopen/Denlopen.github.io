// Single source of truth for facts shown on the site.
// Every figure here comes from the resume or the public repos; do not add unverified claims.

export const person = {
  name: 'Ahmad Danish Farhan',
  fullName: 'Ahmad Danish Farhan Ahmad Zawani',
  email: 'hello@danishfarhan.dev',
  linkedin: 'https://www.linkedin.com/in/ahmad-danish-farhan',
  github: 'https://github.com/Denlopen',
  resume: '/files/Ahmad_Danish_Farhan_Resume.pdf',
  location: 'Bangi, Selangor, Malaysia',
  status: 'Open to banking & fintech internships · 6 months from Aug 2027',
  statement: 'Machine learning for fraud detection.',
  statementRest: "Software that's tested before it's trusted. Computer Science, Data Science track at UKM.",
};

export const mailto = `mailto:${person.email}?subject=${encodeURIComponent('Internship enquiry')}`;

export type Hue = 'mint' | 'peach' | 'lilac' | 'sky' | 'butter';

export interface Project {
  slug: string;
  hue: Hue;
  name: string;
  claim: string;
  figure: string;
  figureLabel: string;
  summary: string;
  why: string;
  repo: string;
  /** Private repo: show "code on request" instead of a link. */
  repoPrivate?: boolean;
  /** Data and code not public under project terms: no repo CTA at all. */
  repoConfidential?: boolean;
  stack: string;
}

export const projects: Project[] = [
  {
    slug: 'fraud-detection',
    hue: 'mint',
    name: 'Credit card fraud detection',
    claim: 'Catches fraud without blocking real customers.',
    figure: '24',
    figureLabel: 'false alarms on 56,746 test transactions, against 1,158 and 1,404 for the other models',
    summary:
      'Led a 3-person team comparing Logistic Regression, XGBoost and a neural network on 284,807 card transactions, only 0.17% of them fraud. The tuned XGBoost model reached AUC-PR 0.81.',
    why: 'Fewer false alarms means fewer genuine customers with a frozen card.',
    repo: 'https://github.com/Denlopen/credit-card-fraud-detection',
    stack: 'Python · XGBoost · scikit-learn · Keras',
  },
  {
    slug: 'cikgu-pay',
    hue: 'peach',
    name: 'Cikgu Pay',
    claim: "Invoices that are checked before they're sent.",
    figure: '7',
    figureLabel: 'releases of billing software a working tutor uses every month',
    summary:
      'A Windows app for private tutors that makes PDF invoices and lesson summaries and tracks who has paid. It checks every invoice before saving, backs up daily, and runs a self-test that exports PDFs and re-checks the totals.',
    why: 'Real users, real money, and safeguards against costly mistakes.',
    repo: 'https://github.com/Denlopen/cikgu-pay',
    stack: 'JavaScript · Rust (Tauri)',
  },
  {
    slug: 'siftr',
    hue: 'lilac',
    name: 'siftr',
    claim: 'AI that asks first, and keeps an audit trail.',
    figure: '477',
    figureLabel: 'offline tests behind an AI file organiser that never acts alone',
    summary:
      'Sorts files through a cheap-first chain: your rules, then extension rules, then a local AI model. Nothing moves without approval, the model never chooses a real path, and every move is journaled before it happens so it can be fully undone.',
    why: 'Approvals, controls and an audit trail: the way banks run systems.',
    repo: 'https://github.com/Denlopen/siftr',
    stack: 'Python · FastAPI · Ollama · pytest',
  },
  {
    slug: 'llm-server',
    hue: 'sky',
    name: 'LLM server on a 3 GB GPU',
    claim: 'Measured, not guessed.',
    figure: '2×',
    figureLabel: 'faster prompt reading on a GPU too old for current CUDA',
    summary:
      'Turned an old GTX 1050 laptop into an always-on AI server: a user-space CUDA 12 toolchain, llama.cpp built for the card, and a 64K-token context fitted into 3 GB. A full-context correctness check caught the fastest setup returning gibberish, so it was rejected.',
    why: 'Verifying results before trusting them.',
    repo: 'https://github.com/Denlopen/l340-ai-node',
    stack: 'CUDA · llama.cpp · Linux · systemd · Python',
  },
  {
    slug: 'corpus-pipeline',
    hue: 'mint',
    name: 'WaRiSAN Melayu corpus',
    claim: 'Training data you can trace back to the source.',
    figure: '37,399',
    figureLabel: 'corpus rows re-derived from the raw files and matched exactly',
    summary:
      'Cleaned and labeled the DBP magazine corpus for WaRiSAN Melayu, the UKM-led national Malay-language LLM project: strip page markers, normalize text, tag every row, export article-level training data. Every row was re-derived from the raw sources and compared — all matched, metadata unchanged.',
    why: 'A model is only as good as its data; verified inputs are the basis of trust.',
    repo: '',
    repoConfidential: true,
    stack: 'Python · JSONL · data QA',
  },
  {
    slug: 'huecast',
    hue: 'butter',
    name: 'Huecast',
    claim: 'A file sent through light, checked on arrival.',
    figure: '3',
    figureLabel: 'QR codes in every frame, one per colour of light',
    summary:
      'Built in a team of 4 for the ILMUcode: Jom Bina Hackathon. A screen streams a file as colour QR codes and a phone camera rebuilds it, with no network or pairing. I built the engine on open-source QR and fountain-code libraries; a teammate designed the page.',
    why: 'Nothing is accepted until its checksum matches.',
    repo: 'https://github.com/mannnfiqq/huecast',
    stack: 'JavaScript · WebAssembly · Web Workers · Web Crypto',
  },
  {
    slug: 'heygoo',
    hue: 'peach',
    name: 'heygoo',
    claim: 'Use an AI chatbot without handing it personal data.',
    figure: '7',
    figureLabel: 'kinds of personal data swapped for placeholders before a prompt leaves the machine',
    summary:
      'A command-line tool that drives the Gemini web app through a browser, so scripts and AI agents can use it. Emails, phone numbers, IC numbers, card numbers, amounts, links and IP addresses are replaced locally, and the real values are put back into the reply on my machine. It also keeps Google accounts in separate profiles and spots usage limits and when they reset.',
    why: 'Customer data stays inside, the way banks treat personal data.',
    repo: 'https://github.com/Denlopen/heygoo',
    repoPrivate: true,
    stack: 'Python · Playwright · regex',
  },
];

export const highlights = [
  { figure: '3.81', label: "CGPA at UKM, Dean's Honour every semester so far (4 of 4)" },
  { figure: 'RM15.7K', label: 'managed as MAD Club Treasurer; closed 2025/26 up 14%' },
  { figure: 'IBM Z', label: 'Xplore Advanced: hands-on with the mainframes banks run on', accent: true },
  { figure: '476', label: 'English-to-Malay translations for open-source software' },
];

export const skills = [
  { group: 'Data & ML', items: 'Python, SQL, pandas, NumPy, scikit-learn, XGBoost, TensorFlow/Keras, Jupyter' },
  { group: 'Systems', items: 'IBM Z, Linux, Bash, CUDA, systemd, Google Cloud' },
  { group: 'Software', items: 'Java, C, C#, JavaScript, PHP, FastAPI, Tauri, pytest, Git' },
  {
    group: 'Certifications',
    items: 'IBM Z Xplore Advanced, Cisco Intro to Cybersecurity, Linux Foundation LFS101, Google Cloud Fundamentals, freeCodeCamp Data Analysis with Python, Hugging Face AI Agents',
  },
];
