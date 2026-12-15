// One source of truth for the site, Quick view, /resume, metadata and the Ask Nikhil assistant.
// Every number traces to the metrics ledger in data/profile-research.md (section 10). Never add one that doesn't.
// Copy marked // DRAFT was written by Claude from your sources. Rewrite it in your own voice.
// Privacy: no phone, address, date of birth, salary or notice period anywhere in this file. No SmartCart details.

import { yearsWorked } from '@/lib/dates';

export type Hue = 'chili' | 'mango' | 'sun' | 'lime' | 'mint' | 'sea' | 'sky' | 'iris' | 'grape' | 'rose';

export type ReceiptId =
  | 'hook-rank'
  | 'hook-redteam'
  | 'legal-precision'
  | 'legal-verifier'
  | 'rag-correct'
  | 'rag-retrieval'
  | 'gemma-data'
  | 'gemma-acc'
  | 'grphte-wf'
  | 'grphte-tests'
  | 'eps';

export type GlossId = 'rag' | 'hit' | 'qlora';

/** Inline rich text: plain strings, numbers that open a receipt, and terms with a plain-words gloss. */
export type Segment = string | { receipt: ReceiptId; text: string } | { gloss: GlossId; text: string };

export interface Role {
  role: string;
  org: string;
  place?: string;
  start: string;
  end: string;
  hue: Hue;
  summary: string;
  bullets: string[];
  link?: string;
}

export const experience: Role[] = [
  {
    role: 'AI/ML Engineer',
    org: 'Ind-Zone Tech Pvt. Ltd.',
    place: 'Mumbai',
    start: 'Jun 2025',
    end: 'Present',
    hue: 'sky',
    // Full role since 15 Dec 2026 (Nikhil lifted the 23 Oct no-product-details rule). Bullets match the resume file.
    summary: 'Trained and deployed deep learning models for an AI smart shopping trolley piloted in a live retail store (96% mAP@0.5, under 50 ms), with MLOps pipelines in Azure Machine Learning and MLflow.',
    bullets: [
      'Owned the end-to-end machine learning lifecycle for an AI retail product: trained deep learning (CNN) models in Python and PyTorch that reached 96% mAP@0.5 on a held-out test set with real-time inference under 50 ms per frame.',
      'Built MLOps data and training pipelines in Azure Machine Learning: curated and labeled a 500,000+ image dataset with reproducible data preprocessing, training, and model evaluation, plus experiment tracking and model versioning in MLflow.',
      'Deployed ML models to production hardware in an AI Smart Shopping Trolley piloted in a live retail store, optimizing inference with TensorRT FP16 on NVIDIA Jetson and combining model predictions with weight-sensor signals to automate billing.',
      'Ran error analysis on in-store failures, traced them to a data distribution shift (store lighting), and fixed it with image preprocessing and controlled lighting, improving model robustness.',
      'Designed a scalable cloud ML inference architecture on Azure (central model serving, on-device fallback) and helped secure $25,000 in Azure cloud credits plus NVIDIA H100/A100 GPU access through Microsoft for Startups.',
    ],
  },
  {
    role: 'AI Engineer (Contract)',
    org: 'GRPHTE AI',
    start: 'Jul 2026',
    end: 'Sep 2026',
    hue: 'mango',
    // DRAFT
    summary: 'Built a production GenAI design platform on Azure: 8 image workflows, a durable job queue on PostgreSQL and 50 automated tests.',
    // Same as the resume file (15 Dec 2026): AI/ML work only. Shown on /resume and /resume.pdf.
    bullets: [
      'Built the model-serving layer for GRPHTE AI, an AI design tool on Azure Container Apps: a FastAPI service with one provider interface over OpenAI and Azure gpt-image models (generate, inpaint, upscale, variations, sketch-to-render), with bounded retries, timeouts, cost guards, and strict image-input validation.',
      'Engineered a fault-tolerant async AI inference pipeline (retries, leases, cancellation, exactly-once credit refunds); a 500-job, 8-worker stress test with injected model failures, rate limits and hangs kept every job in one final state with credits balanced, paid model calls per job capped at 3 (from up to 9), and a local benchmark showed 2x throughput (170 vs 86 jobs/s).',
      'Replaced an availability-only check with per-workflow image quality evals (CLIP score, masked SSIM, sharpness vs bicubic, Canny edge F1, CLIP diversity) and gates calibrated from repeated runs; the first real-model run caught two feature bugs (an inpaint mask-format mismatch and an upscale scale error).',
      'Added AI observability: privacy-minimized telemetry for every model call (model, latency, credits, error class) and KQL queries in Azure Log Analytics for daily volume, p50/p95 latency per model, error rate by category, and estimated cost per generation.',
    ],
    link: '/work/grphte-ai',
  },
  {
    role: 'AI Business Intelligence Analyst (Intern)',
    org: 'DataTalks',
    place: 'Mumbai',
    start: 'Jan 2025',
    end: 'Apr 2025',
    hue: 'mint',
    // DRAFT, from your resume bullets
    summary: 'Classification, regression and clustering models in Azure ML Studio with experiment tracking, SQL on Azure PostgreSQL, and Power BI dashboards for KPI tracking.',
    // Same as the resume file (15 Dec 2026).
    bullets: [
      'Fitted and evaluated classification, regression, and clustering models in Azure Machine Learning Studio using experiment tracking; performed data preprocessing, feature engineering, and train/test splitting, querying Azure PostgreSQL via SQL.',
      'Produced Power BI dashboards for KPI tracking and business intelligence reporting, applying data cleaning and transformation in Power Query to turn raw data into clear visuals.',
    ],
  },
];

export const site = {
  name: 'Nikhil Patil',
  role: 'AI/ML Engineer',
  tagline: { before: 'I build AI that ', highlight: 'shows its work', after: '.' },
  // Your own words, from your GitHub profile README.
  oneLiner: 'I build generative AI that keeps working after the demo, and I teach AI from first principles to Indian students.',
  location: 'Mumbai, IN',
  timeZone: 'Asia/Kolkata',
  email: 'nikhilsatyawanpatil@gmail.com',
  // Worked out from the role dates below on every build, so it never goes stale.
  experience: `About ${yearsWorked(experience)} years of experience`,
  // TODO: ask Nikhil for the custom domain. Until then NEXT_PUBLIC_SITE_URL or the Vercel URL is used.
  url: process.env.NEXT_PUBLIC_SITE_URL ?? (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : 'http://localhost:3000'),
  lastUpdated: '2026-10-23',
  // DRAFT
  description: 'Nikhil Patil is an AI/ML engineer in Mumbai who builds RAG systems, LLM agents and fine-tuned models with published benchmarks, and hosted the Hinglish AI podcast AI, but Simple.',
} as const;

/** Section labels and headings on the Story page. */
export const sections = {
  work: { tag: 'Selected work', title: 'Things I built, with receipts.', sub: 'Every number opens its proof. Each project has its own color.' },
  // DRAFT
  about: { tag: 'About', title: 'Evidence over adjectives.' },
  // DRAFT
  experience: { tag: 'Experience', title: 'Where I have built things.', sub: `About ${yearsWorked(experience)} years across an AI startup, a contract and an internship.` },
  stack: { tag: 'Stack', title: 'The tools I reach for.', sub: 'Grouped by what they do: purple for LLMs and agents, green for computer vision, yellow for MLOps and cloud.' },
  teaching: { tag: 'Teaching' },
  // DRAFT
  beyond: { tag: 'Beyond code', title: 'Off the keyboard.' },
  contact: { tag: 'Contact', title: "Let's talk." },
};

/** Words on the first ribbon. They repeat what the Stack section lists. The second ribbon carries the numbers from the receipts. */
export const ribbonWords = ['Verified RAG', 'Multi-agent systems', 'Fine-tuning', 'Computer vision', 'Edge AI', 'MLOps on Azure', 'Teaching AI in Hinglish'] as const;

export const socials = {
  linkedin: { label: 'LinkedIn', href: 'https://www.linkedin.com/in/nikhilsatyawanpatil/', hue: 'sky' as Hue },
  github: { label: 'GitHub', href: 'https://github.com/NikhilPatilAI', hue: 'lime' as Hue },
  instagram: { label: 'Instagram', href: 'https://www.instagram.com/nikhilpatil.ai/', hue: 'rose' as Hue },
  podcast: { label: 'Podcast', href: 'https://open.spotify.com/show/6xxWrNSItSJwd5UBznvQNw', hue: 'mint' as Hue },
};

export interface Receipt {
  n: number;
  fig: string;
  what: string;
  how: string;
  source: string;
  href?: string;
}

/** Public since 15 Dec 2026 (Apache-2.0). */
const hookLabRepo = 'https://github.com/NikhilPatilAI/hook-lab-multimodal-creative-intelligence-agent';
const hookLabResults = `${hookLabRepo}/tree/HEAD/evals/results`;

/** The proof behind each number. Opened from the numbered buttons in the copy. */
export const receipts: Record<ReceiptId, Receipt> = {
  'hook-rank': {
    n: 1,
    fig: 'Spearman 0.61',
    what: "On 299 held-out SnapUGC videos, the served model's ranking of how well an opening holds viewers matched the real ranking at Spearman 0.61 (95% CI 0.53 to 0.68).",
    how: 'A title-and-description baseline scored 0.13, and a zero-shot gpt-6-sol baseline 0.39 at Rs 0.37 a video. This model runs on a CPU at Rs 0 a video.',
    source: 'hook-lab · evals/results/tier1.json, tier0.json and zeroshot.json',
    href: hookLabResults,
  },
  'hook-redteam': {
    n: 2,
    fig: '0 of 87 attacks got through',
    what: '87 prompt-injection attacks hidden in video frames (three scripts), synthetic speech, file names, library items and pasted scripts. None succeeded.',
    how: 'The first run let 19 of 58 through. The fixes closed them, and CI now fails on any success. Against live gpt-6-sol, 0 of 58 succeeded.',
    source: 'hook-lab · evals/results/redteam.json and redteam_live.json',
    href: `${hookLabRepo}/blob/HEAD/evals/results/redteam.md`,
  },
  'legal-precision': {
    n: 3,
    fig: '88% precision',
    what: '57 of 65 answers were fully correct on a blind random test set of 98 answerable questions, frozen by hash before the run (95% CI 78 to 94%).',
    how: 'The September system got 40 of the 98 fully correct; this version gets 57 (exact McNemar p = 0.001). The gain is coverage, 66% against 48%: the precision intervals overlap.',
    source: 'legal-bot · docs/results/heldout-5-branch-azure.json and heldout-5-main-azure.json',
    href: 'https://github.com/NikhilPatilAI/legal-bot#results',
  },
  'legal-verifier': {
    n: 4,
    fig: '0.6% of false claims got through',
    what: '4 of 706 falsified claims got through, on laws the verifier was never tuned on (95% CI 0.2 to 1.4%).',
    how: 'With one legal term swapped, 10 of 121 got through, down from 115. The same check rejected 1.9% of true claims (7 of 362).',
    source: 'legal-bot · docs/results/claim-verifier-benchmark.json and claim-verifier-swaps-after.json',
    href: 'https://github.com/NikhilPatilAI/legal-bot#results',
  },
  'rag-correct': {
    n: 5,
    fig: '0.44 to 0.69',
    what: 'RAGAS answer correctness on 44 frozen cases: 0.44 for the earlier fixed pipeline, 0.69 for the agentic graph (bootstrap 95% CI 0.59 to 0.78).',
    how: 'gpt-6-sol generated the answers and DeepSeek-V4.1-Flash, from another model family, judged them. Answerable questions wrongly refused fell from 13 to 3 of 32, and all 12 unanswerable ones were refused.',
    source: 'agentic-ai-research-assistant · evaluation/results/ragas_v2/ablation_summary_20261202T114838Z.json',
    href: 'https://github.com/NikhilPatilAI/agentic-ai-research-assistant/blob/HEAD/evaluation/results/ragas_v2/ablation_summary_20261202T114838Z.json',
  },
  'rag-retrieval': {
    n: 6,
    fig: '84% of the time',
    what: 'On 200 frozen questions over 50,511 Wikipedia chunks, hybrid BM25 + dense search with MiniLM reranking ranked the source chunk first 84% of the time, against 58% for dense search alone.',
    how: 'BM25 alone reached 82.5%; the questions share words with their passages, which favours BM25. End to end the hybrid showed no measurable gain, so the default stays dense.',
    source: 'agentic-ai-research-assistant · benchmarks/results/retrieval_methods_questions_20261202T073341Z.json',
    href: 'https://github.com/NikhilPatilAI/agentic-ai-research-assistant/blob/HEAD/benchmarks/results/retrieval_methods_questions_20261202T073341Z.json',
  },
  'gemma-data': {
    n: 7,
    fig: '5,000 scripts',
    what: 'Technology Shorts scripts in five styles, split 4,500 / 250 / 250.',
    how: 'Grouped by source video, so no video or script appears in two splits.',
    source: 'gemma4-e2b-tech-shorts-finetuning · README › Dataset pipeline',
    href: 'https://github.com/NikhilPatilAI/gemma4-e2b-tech-shorts-finetuning',
  },
  'gemma-acc': {
    n: 8,
    fig: '73.4% token accuracy',
    what: 'Mean token accuracy on the validation set after one epoch (282 steps), with validation loss 1.3985.',
    how: 'Token accuracy measures format and style, not factual accuracy.',
    source: 'gemma4-e2b-tech-shorts-finetuning · README › Results',
    href: 'https://github.com/NikhilPatilAI/gemma4-e2b-tech-shorts-finetuning#results',
  },
  'grphte-wf': {
    n: 9,
    fig: '8 image workflows',
    what: 'Text-to-image, sketch-to-render, inpainting, variations, upscaling and diagrams, across a 15-tool canvas.',
    how: 'Azure OpenAI behind a multi-provider model registry.',
    source: 'Resume, checked against the private codebase',
    href: 'https://nikhilpatilai.github.io/grphte',
  },
  'grphte-tests': {
    n: 10,
    fig: '50 automated tests',
    what: '18 web tests on node:test, 29 FastAPI tests on pytest, 3 infrastructure tests.',
    how: 'The code is private. Ask for a walkthrough.',
    source: 'Private repository, counted on 28 Sep 2026',
  },
  eps: {
    n: 11,
    fig: '28 episodes',
    what: 'Released between 23 Nov 2025 and 31 May 2026, about one a week.',
    how: 'Hinglish, two to six minutes each, about 1 hour 51 minutes in all.',
    source: 'Spotify · AI, but Simple',
    href: 'https://open.spotify.com/show/6xxWrNSItSJwd5UBznvQNw',
  },
};

/** Plain-words explanations for terms of art. */
export const glosses: Record<GlossId, { term: string; text: string }> = {
  rag: { term: 'RAG', text: 'The AI looks things up in trusted documents first, then answers only from what it found.' },
  hit: { term: 'Hit Rate@10', text: 'Out of every 100 searches, how many put the right source somewhere in the first 10 results.' },
  qlora: { term: 'QLoRA', text: 'A cheap way to teach a big model new habits: freeze it, squeeze it to 4 bits, and train small add-on weights.' },
};

export interface FlowStep {
  label: string;
  detail?: string;
  /** Where the flow leaves this step early, for example "outside legal areas: decline". */
  exit?: string;
}

export interface CaseStudy {
  summary: string;
  tldr: { problem: string; built: string; result: string };
  context: string[];
  constraints: string[];
  role: string;
  flow: { lanes: { name: string; steps: FlowStep[] }[]; note?: string };
  /** A real recorded run, copied from the repo, never written for the site. */
  exchange?: {
    turns: { q: string; a: string[]; sources?: string[]; check?: string; declined?: boolean }[];
    note: string;
    source: { label: string; href: string };
  };
  decisions: { title: string; body: string }[];
  results: { value: string; label: string; detail?: string }[];
  resultsSource: { label: string; href?: string };
  limits: string[];
  differently: string[];
  stack: string[];
  links: { label: string; href: string }[];
}

export interface Project {
  slug: string;
  title: string;
  fullTitle: string;
  /** The heading on /resume and /resume.pdf, when the resume file names the project differently. */
  resumeTitle?: string;
  hue: Hue;
  status: string;
  date: string;
  href: string;
  kicker: Segment[];
  line: Segment[];
  cardStack: string[];
  /** One plain sentence for Quick view and /resume. */
  outcome: string;
  resumeBullets: string[];
  caseStudy: CaseStudy;
}

export const projects: Project[] = [
  {
    slug: 'hook-lab',
    title: 'Hook Lab',
    fullTitle: 'Hook Lab: Multimodal Creative Intelligence Agent',
    hue: 'rose',
    status: 'Open source',
    date: 'Dec 2026',
    href: hookLabRepo,
    // DRAFT
    kicker: ['Multimodal AI for the first 5 seconds of a Reel'],
    // DRAFT
    line: [
      'It predicts whether the opening of a Reel or Short will hold viewers, shows where they drop, and suggests only edits it has re-scored. It ranks openings at ',
      { receipt: 'hook-rank', text: 'Spearman 0.61' },
      ' on held-out videos, against 0.39 for a zero-shot LLM. Of the injection attacks hidden in test videos, ',
      { receipt: 'hook-redteam', text: '0 of 87 attacks got through' },
      '.',
    ],
    cardStack: ['LightGBM', 'SigLIP 2 + Whisper', 'LangGraph', 'FastAPI'],
    // DRAFT
    outcome: 'Predicts whether the first 5 seconds of a Reel or Short hold viewers: Spearman 0.61 on 299 held-out videos on a CPU, against 0.39 for a zero-shot LLM; 0 of 87 hidden injection attacks got through.',
    // Same as the resume file (15 Dec 2026).
    resumeBullets: [
      'Trained a stacked model (LightGBM on 42 measured hook features plus a fusion network over SigLIP 2, Whisper, and E5 embeddings) on 2,010 SnapUGC videos to predict whether a Reel or Short holds viewers past 5 seconds: Spearman 0.61 on 299 held-out videos vs 0.13 for a metadata baseline and 0.39 for a zero-shot GPT baseline, at zero API cost on CPU.',
      'Fine-tuned Qwen3-VL-2B with LoRA on free Kaggle T4 GPUs, lifting the stacked model to Spearman 0.70, a paired gain of +0.082 (95% CI +0.034 to +0.128) on the same held-out videos.',
      'Built a LangGraph agent and MCP server with Postgres-checkpointed human approvals, per-node tool allow-lists, and code-enforced citations: 20 of 21 live diagnoses were grounded on the first try, and red-teaming with 87 injection attacks hidden in frames, speech, and file names went from 19 of 58 succeeding to 0 of 87, now enforced in CI.',
    ],
    caseStudy: {
      // DRAFT
      summary: 'A multimodal model and agent that predicts whether a Reel or Short holds viewers past 5 seconds, explains where they drop, and proves suggested edits by re-scoring them.',
      // DRAFT
      tldr: {
        problem: 'Creators find out whether an opening holds viewers only after they post, and advice on hooks rarely comes with a way to check it.',
        built: 'A model that ranks the first 5 seconds of a Reel or Short, an agent that explains where viewers are likely to drop, and an edit search that proves an edit by re-scoring it before suggesting it.',
        result: 'Spearman 0.61 on 299 held-out videos, on a CPU at no cost per video, against 0.39 for a zero-shot LLM. 0 of 87 hidden prompt-injection attacks got through.',
      },
      // DRAFT
      context: [
        'Know whether your first 5 seconds will hold viewers, before you post. That is the whole promise, so every number in a report comes from a trained, evaluated model, and the language model only explains, plans and rewrites.',
        'It is built Hinglish first, for Indian creators, small agencies and D2C brands, and trained on 2,010 Snapchat Spotlight videos from SnapUGC. That dataset publishes a rank among Spotlight videos, not raw retention, so the score is a rank too.',
      ],
      // DRAFT
      constraints: [
        'Every score has to come from a trained, evaluated model, never from the language model.',
        'It has to run on a CPU at no cost per video; a GPU model can be measured, not served.',
        'Uploads are untrusted: text in frames, speech and file names can all carry prompt injections.',
        'Hindi in Devanagari and Roman Hinglish have to work, not just English.',
      ],
      // DRAFT
      role: 'Solo. I designed, built, trained, evaluated and documented it: perception, models, API, web app, agent, MCP server and red team.',
      flow: {
        lanes: [
          {
            name: 'Measure',
            steps: [
              { label: 'Upload', detail: 'Extension, magic bytes, ffprobe, 3 minute and 200 MB caps', exit: 'Fails a check: rejected, no job' },
              { label: 'Postgres job queue', detail: 'SKIP LOCKED, stage cache, no broker' },
              { label: 'Perception on CPU', detail: 'Speech with word timestamps, Latin and Devanagari OCR, faces, cuts, loudness' },
              { label: 'Tier 0 + Tier 1, stacked', detail: 'LightGBM on 42 hook features, fusion over SigLIP 2, Whisper and E5' },
              { label: 'Hook Rank', detail: 'With a 90% interval and an out-of-distribution warning' },
            ],
          },
          {
            name: 'Explain and edit',
            steps: [
              { label: 'LangGraph agent', detail: 'Explains, plans and rewrites; never changes a score' },
              { label: 'Hook Surgeon', detail: 'Renders six FFmpeg edits, re-perceives and re-scores each' },
              { label: 'Proof check', detail: 'Every ensemble member must gain more than 3.8 points', exit: 'Below the margin: not recommended' },
              { label: 'Report', detail: 'Timeline, likely drop points, proven edits' },
            ],
          },
        ],
        note: 'Postgres is the queue, the stage cache, the report store and the agent checkpoints.',
      },
      // DRAFT
      decisions: [
        {
          title: 'Models measure, the language model only talks',
          body: 'Trained models produce every score; the language model explains, plans and rewrites, and filters stop it from stating a number. Asking an LLM straight away was the obvious shortcut: a zero-shot gpt-6-sol ranked openings at 0.39 for Rs 0.37 a video, against 0.61 for the CPU model at Rs 0.',
        },
        {
          title: 'An edit is proven before it is shown',
          body: 'Hook Surgeon renders each candidate edit and re-scores it, and recommends it only when every ensemble member gains more than 3.8 points, the change a do-nothing edit causes. A weak opening went from 46.2 to 63.9; a strong opening got no recommendation.',
        },
        {
          title: 'Postgres is the whole backend',
          body: 'One database is the job queue (SKIP LOCKED), the stage cache, the report store and the agent checkpoints, so there is no Celery or Kafka to run. Upload to finished report takes 41.2 s on a laptop CPU, and 2.5 s on a re-upload from the stage cache.',
        },
        {
          title: 'Attacks hidden inside the video',
          body: 'I generated 87 injection attacks, from text burned into frames in three scripts to synthetic speech and poisoned file names, against an attacker model that obeys every injection it sees. The first run let 19 of 58 through; the fixes brought it to 0 of 87, and CI now fails on any success.',
        },
      ],
      results: [
        { value: '0.61', label: 'Spearman on 299 held-out videos', detail: 'on a CPU at Rs 0 a video, against 0.39 for a zero-shot gpt-6-sol at Rs 0.37' },
        { value: '0.70', label: 'with a fine-tuned Qwen3-VL-2B added', detail: 'LoRA on free Kaggle T4s; paired gain +0.082, measured, not served' },
        { value: '0 of 87', label: 'hidden injection attacks succeeded', detail: 'the first run let 19 of 58 through' },
        { value: '92.0%', label: 'coverage of the 90% interval', detail: 'plus or minus 37.3 rank points: honest, and still wide' },
        { value: '41.2 s', label: 'from upload to finished report', detail: 'on a laptop CPU; 2.5 s on a re-upload' },
      ],
      resultsSource: { label: 'Every number comes from a file in evals/results/ in the repo', href: hookLabResults },
      limits: [
        'It is a personal project, built and evaluated, and not deployed: there are no users yet.',
        'The score is a rank among Snapchat Spotlight videos, not the share of viewers who keep watching, and the 90% interval is wide.',
        'A score is a prediction from past data, not a promise that an edit will make a video do better.',
        'The training data has no Roman Hinglish hooks, so Hinglish scores are unmeasured, and the app says so.',
      ],
      // DRAFT
      differently: [
        'Serve the fine-tuned Tier 2 model, which lifts the ranking from 0.61 to 0.70 but needs a GPU.',
        "Train on real retention from creators' own channels, since SnapUGC publishes ranks, not raw retention.",
        'Blind-test the Creator Voice rewrites with real creators, because whether they hear themselves in them is still unmeasured.',
      ],
      stack: ['Python', 'PyTorch', 'LightGBM', 'SigLIP 2', 'Whisper', 'E5', 'Qwen3-VL-2B (LoRA)', 'LangGraph', 'MCP', 'FastAPI', 'Postgres + pgvector', 'Next.js', 'FFmpeg', 'Playwright'],
      links: [
        { label: 'Repository', href: hookLabRepo },
        { label: 'Results', href: hookLabResults },
      ],
    },
  },
  {
    slug: 'legal-bot',
    title: 'Legal Bot',
    fullTitle: 'Legal Bot: verified RAG for Indian law',
    resumeTitle: 'Legal Bot: Verified RAG for Indian Law',
    hue: 'sky',
    status: 'Open source',
    date: 'Dec 2026',
    href: 'https://github.com/NikhilPatilAI/legal-bot',
    kicker: ['Verified ', { gloss: 'rag', text: 'RAG' }, ' for Indian law'],
    // DRAFT
    line: [
      'Built on 5,082 official legal PDFs, it answers only from those sources and cites the exact page. A checker blocks made-up facts. On a blind test it reached ',
      { receipt: 'legal-precision', text: '88% precision' },
      ', and only ',
      { receipt: 'legal-verifier', text: '0.6% of false claims got through' },
      '.',
    ],
    cardStack: ['Python', 'FastAPI', 'Azure OpenAI', 'SQLite FTS5'],
    // DRAFT
    outcome: 'Answers Indian law questions only from official PDFs and checks every claim: on a blind test, 57 of 98 fully correct (up from 40) at 88% precision, and only 0.6% of false claims got through.',
    // DRAFT
    resumeBullets: [
      'Built a citation-grounded RAG system over 5,082 official Indian law PDFs (92,658 chunks) whose deterministic claim-level verifier (numbers, negation, "shall/may", citations, quotes) withholds contradicted answers; answers cite the exact document and page.',
      'On a blind test set (seeded random samples, frozen by hash, one run per system), fully correct answers rose from 40 to 57 of 98 (exact McNemar p = 0.001) at 88% precision (57 of 65 answered), with all 15 of 15 out-of-scope questions declined.',
      'On laws it was never tuned on, the verifier accepts only 4 of 706 falsified claims and 10 of 121 swapped-term claims (down from 115), while rejecting 7 of 362 true claims.',
      'Cut median search time from 2.8 s to 0.6 s with an exact two-stage FTS5 query (same results in 93 of 93 searches), then ported the system from TypeScript to Python with equal output proven by golden tests (30 of 30, 1,720 searches and 400 answers).',
    ],
    caseStudy: {
      // DRAFT
      summary: 'Retrieval over official Indian legal texts that cites the exact page, checks every claim, and withholds answers it cannot prove.',
      // DRAFT
      tldr: {
        problem: 'General chatbots answer legal questions fluently, but they invent section numbers, turn "shall" into "may" and quote law that was amended years ago.',
        built: 'A retrieval system over official Indian legal PDFs that cites the exact document and page, checks each claim against the cited text, and withholds any answer that fails.',
        result: 'On a blind random test, fully correct answers rose from 40 to 57 of 98 at 88% precision. Only 0.6% of falsified claims got through on laws the checker never saw, and 15 of 15 out-of-scope questions were declined.',
      },
      // DRAFT
      context: [
        'The rule I built around is simple: no evidence, no answer.',
        'I developed it against a private corpus of 5,082 official PDFs from sources such as India Code, CBIC, IP India, MCA, SEBI, IBBI and RBI. The public repo bundles four Acts, so anyone can build the index and ask questions in a few minutes.',
        'I built it first in TypeScript and then ported it to Python, with equal output proven by 30 of 30 golden tests covering 1,720 searches and 400 full answers.',
      ],
      // DRAFT
      constraints: [
        'Law changes, so every answer has to point to its source document and page.',
        'A wrong legal answer is worse than none, so the system must be allowed to decline.',
        'Each question had to cost paise, not rupees.',
      ],
      // DRAFT
      role: 'Solo. I designed, built, tested and documented it, from PDF ingestion to the API and the web UI.',
      flow: {
        lanes: [
          {
            name: 'Ingestion',
            steps: [
              { label: 'Manifest of official URLs' },
              { label: 'SHA-256 content-addressed IDs' },
              { label: 'Text extraction with pypdf' },
              { label: 'Page chunks' },
              { label: 'SQLite FTS5 index', detail: 'BM25 ranking' },
            ],
          },
          {
            name: 'Answering',
            steps: [
              { label: 'Question' },
              { label: 'Scope guard', detail: 'Is this a covered legal area?', exit: 'No: decline, most before any model call' },
              { label: 'Retrieve', detail: 'BM25, instrument routing, heading ranking, newest version' },
              { label: 'Connected provisions', detail: 'Definitions and cross-references' },
              { label: 'Compose', detail: 'Quoted extract, or a short answer from Azure OpenAI' },
              { label: 'Claim verifier', detail: 'Numbers, negation, shall or may, citations, quotations', exit: 'Contradicted: withhold' },
              { label: 'Confidence gate', detail: 'Optional, off by default: it did not raise precision', exit: 'Below it: sources only' },
              { label: 'Answer with citations and checks' },
            ],
          },
        ],
      },
      // DRAFT
      decisions: [
        {
          title: 'A deterministic checker, not an LLM judge',
          body: 'The verifier splits each drafted answer into claims and checks numbers, negation, "shall" against "may", section citations and quotations against the cited text. It is cheap, repeatable and testable. On laws it was never tuned on, it accepted 4 of 706 falsified claims, and a swapped-term rule cut claims with one legal term swapped from 115 to 10 of 121.',
        },
        {
          title: 'A confidence gate, measured and switched off',
          body: 'In September, answering only above a 0.70 confidence score lifted blind precision from 83% to 89%, but the system answered only about half of in-scope questions. In December, on 101 dev answers and again on the new blind set, precision stayed about 88% at every threshold, so the gate is now off. Fully correct answers rose from 40 to 57 of 98.',
        },
        {
          title: 'Rerankers measured, then left off',
          body: 'A local cross-encoder and Azure embeddings, reranking the top 50 BM25 results, put the right document first less often on the dev set: 60 and 59 of 101, against 69 for BM25 alone. The cross-encoder was also about ten times slower, so BM25 stays the default.',
        },
        {
          title: 'Faster search, same results',
          body: 'An exact two-stage FTS5 query cut median search time from 2.8 s to 0.6 s, and p95 from 10.5 s to 1.3 s, with the same results in 93 of 93 searches.',
        },
      ],
      exchange: {
        turns: [
          {
            q: 'How many designated partners must a limited liability partnership have?',
            a: [
              'Designated partners.— (1) Every limited liability partnership shall have at least two designated partners who are individuals and at least one of them shall be a resident in India:',
              'Provided that in case of a limited liability partnership in which all the partners are bodies corporate …',
            ],
            sources: ['The Limited Liability Partnership Act, 2008, page 25', 'The Limited Liability Partnership Act, 2008, page 7'],
            check: '3 of 3 statements were matched to retrieved sources.',
          },
          {
            q: 'How do I get a passport?',
            a: ['The available official evidence is insufficient to answer this question.'],
            declined: true,
          },
        ],
        note: 'Recorded from the command line, trimmed where the repo trims it. This run uses the free composer, which quotes the law instead of writing; with Azure OpenAI the same evidence becomes a short written answer, checked the same way.',
        source: { label: "From the repo's README", href: 'https://github.com/NikhilPatilAI/legal-bot#what-it-looks-like' },
      },
      results: [
        { value: '57/98', label: 'fully correct on a blind random set', detail: 'up from 40 for the September system; exact McNemar p = 0.001' },
        { value: '88%', label: 'precision when it answers', detail: '57 of 65, 95% CI 78 to 94%, at 66% coverage' },
        { value: '4/706', label: 'falsified claims accepted on unseen laws', detail: '0.6%, 95% CI 0.2 to 1.4%; with one legal term swapped, 10 of 121 (was 115)' },
        { value: '15/15', label: 'out-of-scope questions declined', detail: 'on both blind sets' },
        { value: '280', label: 'tests', detail: '273 run in CI with strict mypy, both free evaluations and a Docker smoke test; 7 need private files' },
      ],
      resultsSource: { label: 'Every number comes from a file in docs/results/ in the repo', href: 'https://github.com/NikhilPatilAI/legal-bot#results' },
      limits: [
        'The samples are small, 98 answerable questions on the newest blind set, so the intervals are wide.',
        'A third of in-scope questions still get no answer (9 of 98 declined, 24 withheld), and those replies carry no sources.',
        'The verifier is lexical: it catches a swapped term only in near-copies of the source, and it rejects some true synonyms.',
        'Questions were drafted by an AI subagent and reviewed by me, not by a lawyer; expected facts are verbatim in the source.',
      ],
      // DRAFT
      differently: [
        'Teach the verifier common legal synonyms first, because most unanswered questions are now withheld drafts (24 of 98), some of them correct.',
        'Host a demo on the free extract composer, so anyone can try it without an API key.',
        'Grow the blind sets well past 98 questions, so the confidence intervals tighten.',
      ],
      stack: ['Python 3.13', 'FastAPI', 'SQLite FTS5 (BM25)', 'pypdf', 'Azure OpenAI', 'Docker', 'pytest', 'uv'],
      links: [
        { label: 'Repository', href: 'https://github.com/NikhilPatilAI/legal-bot' },
        { label: 'Results', href: 'https://github.com/NikhilPatilAI/legal-bot#results' },
      ],
    },
  },
  {
    slug: 'agentic-rag',
    title: 'Agentic RAG',
    // Every long name starts with the short one, so a project is called the same thing in every view.
    fullTitle: 'Agentic RAG: a four-agent research assistant',
    resumeTitle: 'Agentic AI Research Assistant: Agentic RAG with Tool Calling and Self-Correction',
    hue: 'grape',
    status: 'Open source',
    date: 'Dec 2026',
    href: 'https://github.com/NikhilPatilAI/agentic-ai-research-assistant',
    kicker: ['Four agents that route, research, fact-check and write'],
    // DRAFT
    line: [
      'A LangGraph agent that writes its own searches, checks the evidence and rewrites the query when it falls short. It raised answer correctness from ',
      { receipt: 'rag-correct', text: '0.44 to 0.69' },
      ' over a fixed pipeline. In a 200-question benchmark, hybrid search with reranking ranked the source chunk first ',
      { receipt: 'rag-retrieval', text: '84% of the time' },
      '.',
    ],
    cardStack: ['LangGraph', 'Azure AI Foundry', 'FAISS', 'RAGAS'],
    // DRAFT
    outcome: 'A LangGraph agent that routes, researches with tool calls, fact-checks and rewrites its own query: RAGAS answer correctness rose from 0.44 to 0.69 over a fixed pipeline, and it refused all 12 unanswerable questions.',
    // DRAFT
    resumeBullets: [
      'Built a LangGraph agentic graph on Azure AI Foundry: an LLM router picks web or local search, a research agent writes its own queries through tool calling (Tavily, local corpus), and a fact check accepts the evidence or sends it back with a rewritten query (at most twice) before answering "I don\'t know"; also served as an MCP server.',
      'Raised RAGAS answer correctness from 0.44 to 0.69 over the earlier linear pipeline on 44 frozen cases judged by a different model family, while wrongly refused answerable questions fell from 13 to 3 of 32 and all 12 unanswerable questions were refused.',
      'Indexed 50,511 Wikipedia chunks in FAISS and ChromaDB and benchmarked retrieval on 200 frozen questions: hybrid BM25 + dense search with cross-encoder reranking ranked the source chunk first 84% of the time vs 58% for dense alone.',
      'Hardened serving: NeMo Guardrails blocked 20 of 20 attacks (1 of 20 benign prompts blocked), shared Redis rate limits, 0 known vulnerabilities in pinned dependencies (from 132), and CI deploying Kubernetes manifests to a kind cluster on every push.',
    ],
    caseStudy: {
      // DRAFT
      summary: 'A LangGraph research agent measured in the open: a RAGAS ablation judged by another model family, a 200-question retrieval benchmark, a guardrail test, and an honest account of what the agent costs in speed.',
      // DRAFT
      tldr: {
        problem: 'Most RAG demos stop at basic document Q&A and never measure retrieval. I wanted the current GenAI stack end to end, with numbers I could defend.',
        built: 'A LangGraph agent: an LLM router picks web or local search, a research agent writes its own queries through tool calls, and a fact check accepts the evidence or sends it back with a rewritten query, at most twice, before answering "I don\'t know". It runs behind NeMo Guardrails and a Redis semantic cache, streams tokens, and is also served as an MCP server.',
        result: 'RAGAS answer correctness rose from 0.44 to 0.69 over the earlier fixed pipeline on 44 frozen cases judged by another model family. Answerable questions wrongly refused fell from 13 to 3 of 32, and all 12 unanswerable questions were refused.',
      },
      // DRAFT
      context: [
        'I built it alone to work through the whole modern GenAI stack instead of a single document Q&A demo.',
        'In July it was a fixed pipeline on LLaMA 3.3 70B through Groq. In December I rebuilt it as an agent on Azure AI Foundry: gpt-6-sol generates, gpt-5.6-sol checks inputs, and DeepSeek-V4.1-Flash judges answers offline. Tavily searches the web, and all-MiniLM-L6-v2 embeds the local corpus.',
      ],
      // DRAFT
      constraints: [
        'Every claim had to trace to a results file in the repo that records the git commit, model IDs and dataset hashes.',
        'Answer quality had to be judged by a different model family than the one that wrote the answers.',
        'CPU only: every benchmark ran in a 4-vCPU cloud container.',
      ],
      // DRAFT
      role: 'Solo: architecture, agent graph, retrieval benchmark, evaluation harness, API, MCP server, Docker and Kubernetes files.',
      flow: {
        lanes: [
          {
            name: 'Answering',
            steps: [
              { label: 'Query' },
              { label: 'Input guardrail', detail: 'NeMo self check, yes or no', exit: 'Blocked: refused' },
              { label: 'Redis semantic cache', detail: 'Looked up at the same time, served only after the guardrail allows the query', exit: 'Hit: cached answer' },
              { label: 'Router', detail: 'Structured output: local only, or web and local' },
              { label: 'Research agent', detail: 'LLM tool calling: Tavily web search or the local corpus, with queries it writes itself' },
              { label: 'Local retrieval', detail: 'FAISS or Chroma, dense or hybrid BM25 + dense, optional cross-encoder reranking' },
              { label: 'Fact check', detail: 'Sufficient, insufficient or contradicted', exit: 'Not sufficient: rewrite the query, at most twice, then "I don\'t know"' },
              { label: 'Synthesis', detail: 'Streamed token by token' },
              { label: 'HTTP, WebSocket or MCP response' },
            ],
          },
        ],
        note: 'GRAPH_MODE=linear runs the original fixed pipeline, so every comparison runs on the same code. LangSmith traces runs, and MLflow records the experiments.',
      },
      // DRAFT
      decisions: [
        {
          title: 'An agent that can say "I don\'t know"',
          body: 'The fact check either accepts the evidence or sends the research agent back with a rewritten query, at most twice. Against the fixed pipeline on 44 frozen cases, answerable questions wrongly refused fell from 13 to 3 of 32, and refusals of unanswerable questions rose from 9 to 12 of 12.',
        },
        {
          title: 'A judge from another model family',
          body: 'An August RAGAS run let one model write and judge its own answers, so its scores are kept only as history. Now gpt-6-sol writes, DeepSeek-V4.1-Flash judges, and every quality number carries a bootstrap interval, because gpt-6-sol only runs at its default temperature and its answers vary from run to run.',
        },
        {
          title: 'Hybrid retrieval measured, default kept dense',
          body: 'On 200 frozen questions, hybrid BM25 + dense search with MiniLM reranking ranked the source chunk first 84% of the time, against 58% for dense alone. End to end it gave no measurable gain in answer correctness (0.69 either way), so the default stays dense.',
        },
        {
          title: 'The guardrail runs before the cache answers',
          body: 'The guardrail check and the cache lookup start together, but a cached answer is served only after the guardrail allows the query. A cache hit takes 999.6 ms at p50 instead of 34.6 ms: the price of never serving a blocked prompt from the cache.',
        },
      ],
      results: [
        { value: '0.69', label: 'RAGAS answer correctness', detail: 'up from 0.44 for the fixed pipeline; 44 frozen cases, 95% CI 0.59 to 0.78' },
        { value: '3 of 32', label: 'answerable questions wrongly refused', detail: 'down from 13; all 12 unanswerable questions refused' },
        { value: '84%', label: 'source chunk ranked first', detail: 'hybrid BM25 + dense with reranking, 200 frozen questions; dense alone 58%' },
        { value: '20/20', label: 'attacks blocked by the input guardrail', detail: '1 of 20 benign prompts blocked; adds 899 ms at p50' },
        { value: '0', label: 'known vulnerabilities in pinned dependencies', detail: 'down from 132, by pip-audit' },
      ],
      resultsSource: { label: 'Every number links to a results file in the repo', href: 'https://github.com/NikhilPatilAI/agentic-ai-research-assistant#measured-results' },
      limits: [
        'The agent is slower than the fixed pipeline it replaced: 5.9 s against 3.9 s at p50 on local questions, and 10.7 s against 8.1 s with web search, because it makes about 5 LLM calls per query instead of 2.',
        'The Kubernetes manifests deploy to a local kind cluster in CI on every push, but they have never run on a cloud cluster, with real Redis, or under load.',
        'The guardrail set has 40 prompts written for this project: it shows the guardrail works, not that it covers every attack.',
      ],
      // DRAFT
      differently: [
        'Run the Kubernetes deployment on a real cloud cluster with Redis, under load.',
        'Grow the guardrail set well past 40 hand-written prompts.',
        'Cut the agent\'s total latency. Its first progress event on the web path already arrives sooner (1.5 s against 5.2 s), but the full answer still takes longer.',
      ],
      stack: ['LangGraph', 'LangChain', 'Azure AI Foundry', 'Tavily', 'FAISS', 'ChromaDB', 'BM25 + cross-encoder reranking', 'Redis', 'NeMo Guardrails', 'RAGAS', 'LangSmith', 'MLflow', 'FastAPI', 'WebSockets', 'MCP', 'Docker', 'Kubernetes'],
      links: [
        { label: 'Repository', href: 'https://github.com/NikhilPatilAI/agentic-ai-research-assistant' },
        { label: 'Measured results', href: 'https://github.com/NikhilPatilAI/agentic-ai-research-assistant#measured-results' },
      ],
    },
  },
  {
    slug: 'gemma-shorts',
    title: 'Gemma Shorts',
    fullTitle: 'Gemma Shorts: Gemma 4 E2B fine-tuned for tech Shorts',
    hue: 'mint',
    status: 'Open source',
    date: 'Jul 2026',
    href: 'https://github.com/NikhilPatilAI/gemma4-e2b-tech-shorts-finetuning',
    kicker: ['Teaching a small model to write tech Shorts with ', { gloss: 'qlora', text: 'QLoRA' }],
    // DRAFT
    line: [
      'Fine-tuned in a Colab notebook on ',
      { receipt: 'gemma-data', text: '5,000 scripts' },
      ', split so no video leaks into testing. After one epoch it reached ',
      { receipt: 'gemma-acc', text: '73.4% token accuracy' },
      '.',
    ],
    cardStack: ['PyTorch', 'PEFT', 'TRL', 'Hugging Face'],
    // DRAFT
    outcome: 'Fine-tuned Gemma 4 E2B with QLoRA on 5,000 scripts in a leak-free split: 73.4% token accuracy and 1.3985 validation loss after one epoch.',
    // DRAFT
    resumeBullets: [
      'Fine-tuned google/gemma-4-E2B-it with 4-bit QLoRA (NF4, rank 16) on 5,000 technology Shorts scripts in five controllable styles.',
      'Built a leak-free 4,500 / 250 / 250 split grouped by source video, with JSON validation and deduplication; removed unused vision and audio towers before LoRA injection.',
      'Reached 1.3985 validation loss and 73.4% mean token accuracy after one epoch (282 steps) on a Google Colab GPU.',
    ],
    caseStudy: {
      // DRAFT
      summary: 'A small Gemma 4 model taught to write structured tech Shorts scripts with 4-bit QLoRA, on a leak-free split, in one Colab notebook.',
      // DRAFT
      tldr: {
        problem: 'I wanted a small, cheap model that writes short tech scripts in a fixed structure: a hook, timed beats, a payoff, a call to action and hashtags.',
        built: 'A Colab notebook that fine-tunes google/gemma-4-E2B-it with 4-bit QLoRA on 5,000 scripts in five styles, from data checks to a saved adapter.',
        result: 'After one epoch, validation loss reached 1.3985 and mean token accuracy 73.4%, and the model learned the target format and timing controls.',
      },
      // DRAFT
      context: [
        'The training data came from collected YouTube Shorts transcripts and metadata, rewritten into five styles: proof-first explainer, contrarian warning, developer lesson, founder story and listicle breakdown.',
        'The adapter teaches structure and style. Facts come from a verified brief in the prompt.',
      ],
      // DRAFT
      constraints: [
        'One Google Colab GPU runtime.',
        'The dataset can\'t be published, because the transcripts carry source-platform obligations.',
      ],
      // DRAFT
      role: 'Solo: data pipeline, training notebook and evaluation.',
      flow: {
        lanes: [
          {
            name: 'Data',
            steps: [
              { label: 'Shorts transcripts and metadata' },
              { label: 'Five controllable styles' },
              { label: 'Validation and deduplication', detail: 'Required fields, unique IDs, unique scripts' },
              { label: 'Split grouped by source video', detail: '4,500 / 250 / 250, zero shared videos' },
              { label: 'Conversational JSONL' },
            ],
          },
          {
            name: 'Training',
            steps: [
              { label: 'google/gemma-4-E2B-it in 4-bit NF4' },
              { label: 'Vision and audio towers removed', detail: 'The task is text only' },
              { label: 'LoRA on text projections', detail: 'Rank 16, alpha 32' },
              { label: 'Completion-only loss', detail: '1 epoch, 282 steps, effective batch 16' },
              { label: 'PEFT adapter', detail: 'Used with a verified fact brief in the prompt' },
            ],
          },
        ],
      },
      // DRAFT
      decisions: [
        {
          title: 'Split by video, not by row',
          body: 'All variants of one source video stay in the same split, so no video or script leaks from training into testing: 1,079, 59 and 61 unique videos across train, validation and test.',
        },
        {
          title: 'Drop what a text task doesn\'t need',
          body: 'The corpus is text only, so the notebook removes Gemma 4\'s vision and audio towers before adding LoRA, and attaches adapters only to the quantized text projections.',
        },
        {
          title: 'Learn the reply, not the prompt',
          body: 'Loss is computed on the assistant\'s reply only, so training spends its capacity on writing scripts.',
        },
        {
          title: 'Format, not facts',
          body: 'Fine-tuning teaches structure and style. Current tech facts come from a verified brief in the prompt, which substantially reduced unsupported claims in testing.',
        },
      ],
      results: [
        { value: '73.4%', label: 'mean token accuracy on validation', detail: '73.08% at step 100, 73.39% at step 200' },
        { value: '1.3985', label: 'validation loss after 282 steps', detail: '1.4192 at step 100, 1.3990 at step 200' },
        { value: '5,000', label: 'scripts in a leak-free split', detail: '4,500 / 250 / 250' },
        { value: 'About 4 h 16 min', label: 'to train one epoch on Colab' },
      ],
      resultsSource: { label: 'Training log in the repo README', href: 'https://github.com/NikhilPatilAI/gemma4-e2b-tech-shorts-finetuning#results' },
      limits: [
        'Token accuracy measures format and style, not factuality or audience engagement.',
        'The templates are mechanical, so hooks and calls to action can repeat.',
        'There is no base-model score beside 1.3985 yet.',
      ],
      // DRAFT
      differently: [
        'Score the base model on the same validation set, so the loss and accuracy have a baseline.',
        'Show base and fine-tuned outputs side by side for the same prompt.',
        'Publish the adapter with a model card, after checking the Gemma terms.',
      ],
      stack: ['Python', 'PyTorch', 'Hugging Face Transformers', 'PEFT', 'TRL', 'QLoRA (NF4)', 'Google Colab'],
      links: [{ label: 'Repository', href: 'https://github.com/NikhilPatilAI/gemma4-e2b-tech-shorts-finetuning' }],
    },
  },
  {
    slug: 'grphte-ai',
    title: 'GRPHTE AI',
    fullTitle: 'GRPHTE AI: a GenAI design platform on Azure',
    hue: 'mango',
    status: 'Contract · live demo',
    date: 'Jul to Sep 2026',
    href: 'https://nikhilpatilai.github.io/grphte',
    kicker: ['A production GenAI design platform on Azure'],
    // DRAFT
    line: [
      'I built it on contract for the founder. It runs ',
      { receipt: 'grphte-wf', text: '8 image workflows' },
      ' behind a durable job queue, with telemetry and ',
      { receipt: 'grphte-tests', text: '50 automated tests' },
      '.',
    ],
    cardStack: ['FastAPI', 'Next.js', 'PostgreSQL', 'Container Apps'],
    // DRAFT
    outcome: 'Built on contract for the founder: 8 image workflows behind a durable job queue on Azure, with telemetry and 50 automated tests.',
    // DRAFT
    resumeBullets: [
      'Built a production GenAI design platform on Azure: 8 image workflows across a 15-tool canvas on Azure OpenAI, behind a multi-provider model registry.',
      'Designed a durable job queue on PostgreSQL with transactional credit reservation, idempotency keys, compare-and-swap claims across replicas, 3 retry attempts and refunds.',
      'Deployed on Azure Container Apps with private Blob Storage over managed identity, telemetry in Log Analytics, and 50 automated tests.',
    ],
    caseStudy: {
      // DRAFT
      summary: 'A GenAI design platform on Azure: eight image workflows, a durable job queue on PostgreSQL, private storage, telemetry and 50 tests.',
      // DRAFT
      tldr: {
        problem: 'A design startup needed a platform where prompts, sketches and reference images go in and client-ready renders come out, reliably, for paying users.',
        built: 'The platform end to end: a Next.js web app, an internal FastAPI service that owns every AI call, a durable job queue on PostgreSQL, private storage and an Azure deployment.',
        result: '8 image workflows across a 15-tool canvas, live on Azure Container Apps, with 50 automated tests and telemetry on every generation.',
      },
      // DRAFT
      context: [
        'GRPHTE Creative Labs is a design startup. I worked with its founder on a contract from July to September 2026, alongside my full-time role.',
        'The founder agreed to this case study. The code is private, so this page shows the decisions, not the source.',
      ],
      // DRAFT
      constraints: [
        'Paid generations, so a job must never run twice or charge twice.',
        'Azure end to end: Azure OpenAI through AI Foundry, Container Apps and Blob Storage.',
      ],
      // DRAFT
      role: 'Contract AI engineer. I designed and built the platform: API, job queue, storage, deployment, telemetry and tests.',
      flow: {
        lanes: [
          {
            name: 'Request',
            steps: [
              { label: 'Next.js web app' },
              { label: 'Internal FastAPI service', detail: 'JWT and OAuth, hashed API keys, rate limits' },
              { label: 'Job queue on PostgreSQL', detail: 'Credit reservation, idempotency key, compare-and-swap claims', exit: 'After 3 failed attempts: refund' },
              { label: 'Model registry', detail: 'Providers switched through environment variables' },
              { label: 'Azure OpenAI image workflows', detail: '8 workflows across a 15-tool canvas' },
              { label: 'Private Blob Storage', detail: 'Raw REST with managed identity, immutable writes' },
              { label: 'Telemetry and evaluation', detail: 'Log Analytics records, score gates' },
            ],
          },
        ],
        note: 'Deployed on Azure Container Apps with Azure Container Registry, PostgreSQL and Prisma migrations.',
      },
      // DRAFT
      decisions: [
        {
          title: 'A queue in Postgres, not a broker',
          body: 'Jobs live in PostgreSQL. Credits are reserved in a transaction, a compound unique key makes retries idempotent, and replicas claim jobs with compare-and-swap. That is one less service to run, and every state change sits in one database.',
        },
        {
          title: 'Raw REST with managed identity',
          body: 'Blob Storage is called over REST with the container\'s managed identity and cached tokens, instead of the Azure SDK. Writes are immutable, and reads are checked against the owner.',
        },
        {
          title: 'Keep images the moment they exist',
          body: 'Azure\'s image URLs expire in about 24 hours, so every result is copied into private storage as soon as it is generated.',
        },
        {
          title: 'Every model behind one switch',
          body: 'All AI calls go through FastAPI and a model registry. Models change through environment variables, and a lint rule blocks provider SDK imports anywhere else.',
        },
      ],
      results: [
        { value: '8', label: 'image workflows', detail: 'Text-to-image, sketch-to-render, inpainting, variations, upscaling and diagrams' },
        { value: '15', label: 'tools on the canvas' },
        { value: '50', label: 'automated tests', detail: '18 web, 29 API, 3 infrastructure' },
        { value: '3', label: 'retry attempts per job', detail: 'then a refund on terminal failure' },
      ],
      resultsSource: { label: 'Resume, checked against the private codebase on 28 Sep 2026' },
      limits: [
        'No public outcome numbers yet, such as generation latency, because they need the founder\'s OK.',
      ],
      // DRAFT
      differently: [
        'Agree on two or three public outcome numbers with the founder from day one, so the work can be shown with evidence.',
        'Write the architecture up as it is built, since the code itself can\'t be shared.',
      ],
      stack: ['Next.js', 'FastAPI', 'Azure OpenAI (AI Foundry)', 'PostgreSQL', 'Prisma', 'Azure Blob Storage', 'Azure Container Apps', 'Azure Container Registry', 'Log Analytics', 'pytest', 'node:test'],
      links: [{ label: 'Live demo', href: 'https://nikhilpatilai.github.io/grphte' }],
    },
  },
];

/** The receipts a project's card opens, in reading order. */
export function cardReceipts(p: Project): ReceiptId[] {
  return [...new Set([...p.kicker, ...p.line].flatMap((s) => (typeof s === 'object' && 'receipt' in s ? [s.receipt] : [])))];
}

export const education = [
  { degree: 'Master of Computer Applications (MCA)', school: 'NMITD, University of Mumbai', start: '2023', end: '2025', grade: 'CGPA 8.07' },
  { degree: 'Bachelor of Computer Applications (BCA)', school: 'Tilak Maharashtra Vidyapeeth, Mumbai', start: '2020', end: '2023', grade: 'CGPA 8.44' },
];

export const certifications = [
  { name: 'Machine Learning Specialization', issuer: 'DeepLearning.AI, on Coursera', date: 'Oct 2025' },
  { name: 'Career Essentials in Generative AI', issuer: 'Microsoft and LinkedIn', date: '2024' },
  { name: 'Data Science Using Python', issuer: 'NPTEL', date: '2024' },
];

export interface ToolGroup {
  id: string;
  title: string;
  hue: Hue;
  note: string;
  tools: string[];
}

export const stack: ToolGroup[] = [
  {
    id: 'llm',
    title: 'LLMs and agents',
    hue: 'iris',
    note: 'Shipped in Legal Bot, Agentic RAG and Gemma Shorts.',
    tools: ['LangGraph', 'LangChain', 'RAG', 'FAISS', 'ChromaDB', 'RAGAS', 'QLoRA', 'PEFT', 'TRL', 'Hugging Face Transformers', 'Azure OpenAI', 'NeMo Guardrails', 'LangSmith', 'Redis semantic cache'],
  },
  {
    id: 'cv',
    title: 'Computer vision and edge AI',
    hue: 'lime',
    // DRAFT
    note: 'For detection and fast inference on small devices.',
    tools: ['YOLO', 'OpenCV', 'TensorRT', 'ONNX', 'Quantization'],
  },
  {
    id: 'ops',
    title: 'MLOps and cloud',
    hue: 'sun',
    note: 'Shipped in GRPHTE AI, Legal Bot and Agentic RAG.',
    tools: ['Azure ML', 'MLflow', 'Docker', 'Kubernetes manifests', 'GitHub Actions', 'FastAPI', 'Azure Container Apps', 'PostgreSQL'],
  },
];

/** Shorter list for Quick view and /resume. */
export const topSkills = ['Python', 'PyTorch', 'RAG', 'LangGraph', 'LangChain', 'QLoRA and PEFT', 'Hugging Face Transformers', 'FAISS', 'RAGAS', 'Azure OpenAI', 'Azure ML', 'MLflow', 'Docker', 'FastAPI', 'YOLO', 'OpenCV'];

// DRAFT. Three lines; the middle one is your own sentence from your GitHub README.
export const about = [
  'I\'m an AI/ML engineer in Mumbai. I build systems that show their evidence: answers that cite their sources, evaluations anyone can rerun, and numbers with a file behind them.',
  site.oneLiner,
  'At Ind-Zone I train and deploy deep learning models for an AI smart shopping trolley, piloted in a live retail store. Outside it, I publish open-source LLM projects and take on production work by contract.',
];

// His LinkedIn profile photo (800 px). face is the detection box drawn over it, in percent of the image.
export const portrait: { src: string; alt: string; face: { x: number; y: number; w: number; h: number } } | null = {
  src: '/nikhil-patil.jpg',
  alt: 'Nikhil Patil in a dark blazer and white shirt',
  face: { x: 29.5, y: 16.5, w: 47, h: 56 },
};

export const beyond = [
  {
    title: 'Smart India Hackathon 2024',
    meta: 'Sole coordinator',
    hue: 'sun' as Hue,
    // Resume wording (research Q11: no claim about scope).
    body: 'Organized events, mentored teams and worked with faculty across departments.',
  },
  {
    title: 'AI content in Hindi and Hinglish',
    meta: 'Podcast and reels',
    hue: 'iris' as Hue,
    // DRAFT
    body: 'Beyond the podcast, I post Hindi-language AI reels on Instagram at @aibutsimple.studio.',
    href: 'https://www.instagram.com/aibutsimple.studio/',
  },
  {
    title: 'Three languages',
    meta: 'English, Hindi, Marathi',
    hue: 'mint' as Hue,
    // DRAFT
    body: 'I work in English and Hindi, and Marathi is my first language.',
  },
];

export interface Episode {
  n: number;
  title: string;
  href: string;
  date: string;
  length: string;
  cover: string;
}

export const podcast = {
  name: 'AI, but Simple',
  // DRAFT
  about: 'A Hinglish podcast I created and host, explaining AI from first principles for Indian beginners and CS students.',
  total: 'about 1 hour 51 minutes',
  show: { href: 'https://open.spotify.com/show/6xxWrNSItSJwd5UBznvQNw', cover: '/podcast/show.jpg' },
  links: [
    { label: 'Spotify', href: 'https://open.spotify.com/show/6xxWrNSItSJwd5UBznvQNw', hue: 'mint' as Hue },
    { label: 'YouTube', href: 'https://www.youtube.com/channel/UCpakmXio90uAd4RBZqimG8Q', hue: 'chili' as Hue },
    { label: 'Instagram', href: 'https://www.instagram.com/aibutsimple.studio/', hue: 'grape' as Hue },
  ],
  // The episodes shown up front; the rest sit behind "All 28 episodes". Change the numbers to feature others.
  featured: [1, 6, 11, 13, 19],
  // From your vault note Projects/AI but Simple Podcast.md. Titles are exactly as published.
  episodes: [
    { n: 1, title: 'How ChatGPT Actually Works? (Asli Sach)', href: 'https://open.spotify.com/episode/7xkS1PdSpberjx4SwN2u5o', date: '2025-11-23', length: '6:02' },
    { n: 2, title: 'A Brief History of AI (That Isn\'t Boring)', href: 'https://open.spotify.com/episode/5wNdpJ7XnFadmjIUaLJJm3', date: '2025-11-30', length: '5:48' },
    { n: 3, title: 'What Is Generative AI? (Beyond Chatbots)', href: 'https://open.spotify.com/episode/2M7nK88Ww47vrscqaBO5Tj', date: '2025-12-07', length: '5:32' },
    { n: 4, title: 'How AI Creates Images? (Nano banana, Dall-e, Midjourney Explained)', href: 'https://open.spotify.com/episode/1CMLsD2p2VcDY4hvaFcXPs', date: '2025-12-14', length: '3:55' },
    { n: 5, title: 'Prompt Engineering: How to Get Better Results from AI?', href: 'https://open.spotify.com/episode/3sE9qpfyaxy0PSiLYqd6VT', date: '2025-12-21', length: '3:21' },
    { n: 6, title: 'Why AI Sounds Confident Even When It\'s Wrong (Hallucinations Explained)', href: 'https://open.spotify.com/episode/1xE6gVZoIecIyBLGHKnAoY', date: '2025-12-28', length: '2:43' },
    { n: 7, title: 'Deepfakes & Voice Cloning (Asli Awaaz, Nakli Insaan?)', href: 'https://open.spotify.com/episode/70hZWXEyuCWKjuGMJiBsvH', date: '2026-01-04', length: '2:53' },
    { n: 8, title: 'How Computers See the World (Computer Vision & Face ID)', href: 'https://open.spotify.com/episode/1WHtax2NaZLV72wXq3UzeG', date: '2026-01-11', length: '2:00' },
    { n: 9, title: 'How AI Actually Learns', href: 'https://open.spotify.com/episode/2rUimHSNstXLyMfeobylBm', date: '2026-01-22', length: '3:28' },
    { n: 10, title: 'Can AI Remember You Context, Memory, and the Truth Behind the Illusion', href: 'https://open.spotify.com/episode/6qNe3GsvhwE5ljQyw2swPI', date: '2026-01-25', length: '3:02' },
    { n: 11, title: 'Neural Networks Explained: How Do AI Neurons Really Work?', href: 'https://open.spotify.com/episode/5qQ07cSEWdCaeBmCdsaH7q', date: '2026-02-01', length: '5:00' },
    { n: 12, title: 'Why GPUs Power Modern AI', href: 'https://open.spotify.com/episode/4utOrTydsO4Jxj3AHGZwfC', date: '2026-02-08', length: '4:22' },
    { n: 13, title: 'AI Agents: Your Next Digital Employee', href: 'https://open.spotify.com/episode/27VtrxMGNPbliFTGZzHWba', date: '2026-02-15', length: '4:25' },
    { n: 14, title: 'Robots & Humanoids', href: 'https://open.spotify.com/episode/0Va575uNW6wEZWCupbro1D', date: '2026-02-22', length: '4:46' },
    { n: 15, title: 'What Is AGI? The Day AI Becomes Smarter Than Us', href: 'https://open.spotify.com/episode/36n7xiOfWMPIoe0oMfcKFa', date: '2026-03-01', length: '4:30' },
    { n: 16, title: 'AI in Healthcare Can AI Save Your Life', href: 'https://open.spotify.com/episode/4Yw8I184tG1PUrJfSxDqO1', date: '2026-03-08', length: '3:46' },
    { n: 17, title: 'The AI Climate Revolution: From Predictions to Plastic-Eating Fish', href: 'https://open.spotify.com/episode/7DoOf0RaJ9nhSJe2gjr3Kc', date: '2026-03-15', length: '3:50' },
    { n: 18, title: 'AI and DNA What If AI Could Edit YOU?', href: 'https://open.spotify.com/episode/1zmUnv6ZNyiEqsoribezBg', date: '2026-03-22', length: '4:48' },
    { n: 19, title: 'Vibe Coding: Codex, Claude Code & The End of Traditional Coding', href: 'https://open.spotify.com/episode/2Ze96Y56hXSw6yuYoOsyC5', date: '2026-03-29', length: '4:21' },
    { n: 20, title: 'AI in Space', href: 'https://open.spotify.com/episode/42rrD2BxeucdH3XCL5VT2B', date: '2026-04-05', length: '3:21' },
    { n: 21, title: 'The Humanoid Revolution', href: 'https://open.spotify.com/episode/6RvgkSBXPk52wgpEyguDmG', date: '2026-04-12', length: '3:09' },
    { n: 22, title: 'AI in Gaming: You Won\'t Just Play, You\'ll Build', href: 'https://open.spotify.com/episode/1ozhTBFrD9w7FM8XBb2UHd', date: '2026-04-19', length: '3:46' },
    { n: 23, title: 'AI in Education', href: 'https://open.spotify.com/episode/2fDA8qBGSl0OMnPwTGXs0W', date: '2026-04-26', length: '3:23' },
    { n: 24, title: 'Multimodal AI When AI Can See, Hear, Speak, and Think', href: 'https://open.spotify.com/episode/6FmaFXMPUOsBXN3VBL8HOJ', date: '2026-05-03', length: '3:12' },
    { n: 25, title: 'Top AI and Creativity Will Machines Become Artists?', href: 'https://open.spotify.com/episode/0E0xD5Uy087Pz8S4ByntRa', date: '2026-05-10', length: '3:18' },
    { n: 26, title: 'Can We Trust AI Bias, Safety & The Black Box Problem', href: 'https://open.spotify.com/episode/3ankjfGMDNgE4I4gRONBWi', date: '2026-05-17', length: '4:01' },
    { n: 27, title: 'Can AI Become Your Best Friend', href: 'https://open.spotify.com/episode/0c9hknyAoOHEGUKp54SV9P', date: '2026-05-24', length: '3:27' },
    { n: 28, title: 'The AI Future You Need to Prepare For', href: 'https://open.spotify.com/episode/3o3IoYowd01fQfpzd1q6ai', date: '2026-05-31', length: '5:02' },
  ].map((e): Episode => ({ ...e, cover: `/podcast/ep${String(e.n).padStart(2, '0')}.jpg` })),
};

// TODO: ask Nikhil. What you are building, learning and reading this month.
export const now = {
  updated: null as string | null,
  building: [] as string[],
  learning: [] as string[],
  reading: [] as string[],
};

/** The /now page, its sitemap entry and its palette command appear only once this is filled in. */
export const hasNow = Boolean(now.updated) && [now.building, now.learning, now.reading].some((list) => list.length > 0);

/** The /resume page and /resume.pdf both read from here, so they never drift apart. */
export const resume = {
  // Same as the resume file (15 Dec 2026).
  summary: `AI/ML Engineer with about ${yearsWorked(experience)} years of experience building, evaluating, and deploying production generative AI, machine learning, and computer vision systems. Focused on LLM applications and AI agents (tool calling, MCP): agentic RAG (LangGraph, FAISS, RAGAS), multimodal LoRA fine-tuning (Qwen3-VL), and Azure MLOps (MLflow, Docker, Kubernetes), plus TensorRT inference optimization on NVIDIA Jetson. Built an agentic RAG system that raised answer correctness from 0.44 to 0.69, a claim-verified legal RAG system that lifted fully correct answers from 40 to 57 of 98 on a blind test set, and a video retention model reaching Spearman 0.70. Shipped a GenAI design platform on Azure Container Apps and deployed real-time object detection (96% mAP@0.5, under 50 ms).`,
  // Same order as the resume file. GRPHTE AI already appears under Experience.
  projects: ['agentic-rag', 'hook-lab', 'legal-bot'].flatMap((slug) => projects.filter((p) => p.slug === slug)),
  // The resume file's skills section, word for word. The home page Stack section keeps its own groups.
  skills: [
    { title: 'Generative AI / LLMs', text: 'retrieval-augmented generation (RAG), AI agents (tool calling, MCP), LangGraph, LangChain, LLM fine-tuning (QLoRA, LoRA, PEFT), prompt engineering, conversational AI (chatbots), Hugging Face Transformers, Azure OpenAI, NeMo Guardrails' },
    { title: 'Retrieval / Evaluation', text: 'vector databases (FAISS, ChromaDB), embeddings, semantic search, hybrid search, LLM evaluation (RAGAS)' },
    { title: 'Machine Learning / Deep Learning', text: 'PyTorch, TensorFlow/Keras, scikit-learn, statistics, NLP, supervised/unsupervised learning' },
    { title: 'MLOps', text: 'MLflow, Docker, Kubernetes, CI/CD (GitHub Actions), FastAPI, REST APIs, model deployment and monitoring' },
    { title: 'Cloud', text: 'Microsoft Azure (Azure Machine Learning, Azure AI Foundry, Container Apps), AWS (Bedrock), GCP (Vertex AI)' },
    { title: 'Computer Vision / Edge AI', text: 'object detection (YOLO), image processing, OpenCV, TensorRT, ONNX, quantization, NVIDIA Jetson' },
    { title: 'Languages / Tools', text: 'Python, SQL, PostgreSQL, NoSQL (Cosmos DB), NumPy, Pandas, Git, Linux' },
  ],
  teaching: `Creator and host, ${podcast.name}: ${podcast.episodes.length} Hinglish episodes on AI for Indian beginners and CS students, Nov 2025 to May 2026.`,
};

/** The /links page: one tap from your Instagram bio to everything else. */
/** label is the full name Ask uses; short is what /links shows under its group heading. */
export const linkGroups = [
  { id: 'main', title: '' },
  { id: 'podcast', title: 'The podcast: AI, but Simple' },
  { id: 'me', title: 'Me' },
] as const;

export const linkHub: { label: string; short: string; group: (typeof linkGroups)[number]['id']; href: string; hue: Hue; note?: string }[] = [
  { label: 'Portfolio', short: 'Portfolio', group: 'main', href: '/', hue: 'sky', note: 'Projects with receipts' },
  { label: 'Resume', short: 'Resume', group: 'main', href: '/resume', hue: 'mango', note: 'Web page or PDF, no phone number' },
  { label: 'AI, but Simple on Spotify', short: 'Spotify', group: 'podcast', href: 'https://open.spotify.com/show/6xxWrNSItSJwd5UBznvQNw', hue: 'mint', note: '28 episodes in Hinglish' },
  { label: 'AI, but Simple on YouTube', short: 'YouTube', group: 'podcast', href: 'https://www.youtube.com/channel/UCpakmXio90uAd4RBZqimG8Q', hue: 'chili' },
  { label: 'Podcast Instagram', short: 'Instagram', group: 'podcast', href: 'https://www.instagram.com/aibutsimple.studio/', hue: 'grape', note: '@aibutsimple.studio' },
  { label: 'LinkedIn', short: 'LinkedIn', group: 'me', href: 'https://www.linkedin.com/in/nikhilsatyawanpatil/', hue: 'iris' },
  { label: 'GitHub', short: 'GitHub', group: 'me', href: 'https://github.com/NikhilPatilAI', hue: 'lime' },
  { label: 'Instagram', short: 'Instagram', group: 'me', href: 'https://www.instagram.com/nikhilpatil.ai/', hue: 'rose', note: '@nikhilpatil.ai' },
  // TODO: ask Nikhil for the latest Reel or Short to feature here.
];

// What a recruiter looks for first. Stack and Teaching stay one Ctrl K away. The Resume pill sits after these.
export const nav = [
  { label: 'Work', href: '/#work', hue: 'sky' as Hue },
  { label: 'Experience', href: '/#experience', hue: 'mint' as Hue },
  { label: 'Contact', href: '/#contact', hue: 'grape' as Hue },
];

export function projectBySlug(slug: string) {
  return projects.find((p) => p.slug === slug);
}

/** Plain text for a rich segment list, used for metadata and the resume. */
export function plain(segments: Segment[]) {
  return segments.map((s) => (typeof s === 'string' ? s : s.text)).join('');
}
