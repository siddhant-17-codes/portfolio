/**
 * Project figures come from their repositories and records. Reflect was
 * checked on 24 Dec 2026. The other projects were checked on 15 Dec 2026.
 */

import { reflectHistory } from './commits';

export type Link = { label: string; href: string };

export type Decision = { title: string; body: string };

export type Project = {
  id: string;
  name: string;
  oneLiner: string;
  status: { label: string; live: boolean };
  role: string;
  period: string;
  stack: string[];
  links: Link[];
  video?: { src: string; poster: string; seconds: number; caption: string };
  decisions?: Decision[];
  facts?: { value: string; label: string }[];
  caveat?: string;
};

export const reflect: Project = {
  id: 'reflect',
  name: 'Reflect',
  oneLiner:
    'Compares a résumé with a technical job description and shows which parts of the résumé support the verdict, where the gaps are, and what to do first.',
  status: { label: 'Live · reflectcareer.com', live: true },
  role: 'Sole engineer: product, backend, frontend and the server it runs on',
  period: 'Apr 2026 – now',
  stack: [
    'Python 3.11',
    'FastAPI',
    'PostgreSQL',
    'SQLAlchemy 2 (async)',
    'Alembic',
    'spaCy',
    'sentence-transformers',
    'Next.js',
    'TypeScript',
    'Docker',
    'Caddy',
    'Oracle Cloud (ARM)',
  ],
  links: [{ label: 'Open reflectcareer.com', href: 'https://reflectcareer.com/' }],
  video: {
    src: '/media/reflect-demo-dec-2026.mp4',
    poster: '/media/reflect-poster-dec-2026.webp',
    seconds: 83,
    caption: 'A fictional candidate’s analysis from upload to report, with the wait shortened.',
  },
  decisions: [
    {
      title: 'Code decides. The model only explains.',
      body: 'Deterministic Python computes the score, verdict and gaps. The same inputs on the same version produce the same result. A language model turns that structured result into readable prose.',
    },
    {
      title: 'Show the résumé line behind a match.',
      body: 'The report separates required skills shown in work or projects from those only listed. When the résumé supports a match, the report can quote the line behind it. Candidates can also review what Reflect read from each document and download the report as a PDF.',
    },
    {
      title: 'Read the requirement before judging the candidate.',
      body: 'The parser recognises common skill names, keeps alternatives together when a posting asks for one of several skills, and reads experience dates that wrap across lines. I checked each fix against regression cases and replayed a 20-case corpus to review changes in scores and decisions.',
    },
    {
      title: 'Spend the model only where it changes something.',
      body: 'Clear mismatches get a complete template report. The template also takes over when the model fails, times out or reaches its spending limits. A semaphore caps calls in flight, and a ledger enforces daily and monthly limits.',
    },
    {
      title: 'Keep the report reachable during a long wait.',
      body: 'After parsing, a background task saves progress and the finished report to PostgreSQL. The progress stream sends a heartbeat while the model writes, and the browser switches to polling if the stream ends before completion. I verified the fix in a browser by holding a report for 45 seconds.',
    },
    {
      title: 'Keep hosting inside the free tier.',
      body: 'It runs on a free Oracle Cloud ARM server behind Caddy, with staging before production, encrypted backups, health and certificate-expiry alerts, and an account quota policy that refuses to create anything that is not free.',
    },
  ],
  facts: [
    { value: String(reflectHistory.total), label: 'commits on main' },
    { value: String(reflectHistory.merged), label: 'merged pull requests' },
    { value: '1,845', label: 'backend tests passed in CI (pytest)' },
    { value: '988', label: 'frontend tests passed in CI (Vitest)' },
    { value: '45 / 45', label: 'analyses completed, load test up to 20 users at once' },
    { value: '40', label: 'recorded readiness decisions' },
  ],
};

export const visionaryx: Project = {
  id: 'visionaryx',
  name: 'VisionaryX 2.0',
  oneLiner:
    'An AI workspace that cites its sources: ask across your PDFs and Word files and every answer names the file and page it came from.',
  status: { label: 'Live · free servers', live: true },
  role: 'Led the development; rebuilt our 2024 Streamlit prototype, then revived and hardened it on my own',
  period: 'Mar – Dec 2026',
  stack: ['FastAPI', 'LangChain', 'FAISS', 'BM25', 'Gemini', 'Supabase', 'React', 'Vercel', 'Render'],
  links: [
    { label: 'Open the app', href: 'https://visionaryx-dusky.vercel.app/' },
    { label: 'Source', href: 'https://github.com/siddhant-17-codes/VisionaryX-2.0' },
  ],
  video: {
    src: '/media/visionaryx-demo.mp4',
    poster: '/media/visionaryx-poster.webp',
    seconds: 25,
    caption: 'A question across a PDF and a Word file: three cited sources, one opened beside the answer.',
  },
  decisions: [
    {
      title: 'Answers only from what it retrieved, and honest about misses.',
      body: 'Meaning search (FAISS) and keyword search (BM25) are merged by reciprocal rank fusion, and the answer cites numbered sources: file, page or heading. A first miss never produces "not in your documents". It searches again, wider, and if that misses too it says it could not find it and shows the closest passages.',
    },
    {
      title: 'A demo that cannot silently die.',
      body: 'The live site had broken: Supabase had paused after a week idle and an image endpoint had been retired. I added a health check that runs a real query and a scheduled workflow that calls it with retries, rotated every key, and made each failure show an honest message instead of an error.',
    },
    {
      title: 'Your chats are yours: hashed ids, 404 not 403.',
      body: 'Every visitor used to see every other visitor\'s conversations. Each browser now sends a random id, the backend stores only its SHA-256, and someone else\'s session answers 404, exactly like one that does not exist. Row-level security means the public database key reads nothing.',
    },
    {
      title: 'Never run code from a stored file.',
      body: 'Search indexes were stored as pickles, so anyone able to write a row could run code on the server. New indexes are JSON; old ones still load through a data-only reader that refuses everything else. Tests check that a tampered file is rejected without executing.',
    },
    {
      title: 'When the free model runs out, a lighter one answers.',
      body: 'Every call goes through a three-model chain with typed errors chosen by HTTP status, never by message text. The page shows which model wrote each answer.',
    },
  ],
  facts: [
    { value: '169', label: 'commits' },
    { value: '25', label: 'merged pull requests' },
    { value: '191 + 92', label: 'backend and frontend tests, CI on every change' },
    { value: '3', label: 'models in the fallback chain' },
  ],
  caveat:
    'Your history lives in your own browser, with no accounts yet. The backend sleeps on a free server, so the first request after a quiet spell is slow.',
};

export const mindmate: Project = {
  id: 'mindmate',
  name: 'MindMate',
  oneLiner:
    'A calm mental-health companion for young people in India. Irene, the companion, is built like a safety-critical service: the model writes the words, code decides everything that matters.',
  status: { label: 'Released · signed Android app', live: true },
  role: 'Led a team of five on the 2025 prototype; rebuilt it alone as v2 in Dec 2026',
  period: '2025 – Dec 2026',
  stack: [
    'Flutter',
    'Dart',
    'Riverpod',
    'go_router',
    'Cloudflare Workers',
    'TypeScript',
    'Hono',
    'Durable Objects',
    'Firebase Auth',
    'Cloud Firestore',
    'GitHub Actions',
  ],
  links: [
    { label: 'Download page', href: 'https://siddhant-17-codes.github.io/mindmate/' },
    { label: 'Source', href: 'https://github.com/siddhant-17-codes/mindmate' },
  ],
  decisions: [
    {
      title: 'The model writes. Code decides.',
      body: 'A crisis message never reaches a model: phrase rules in English, Hindi and Hinglish run on the phone and the server, and it gets a fixed, reviewed reply with Tele-MANAS 14416. A reply always comes, through a ladder of hosted model, open model on the edge, then 650 hand-written replies that work offline. A suggested step can only be one of 17 real things in the app, validated before the app sees it.',
    },
    {
      title: 'Early Signal notices before you do.',
      body: 'It compares the last week with your own last four weeks using robust statistics (median and MAD), and every signal shows its numbers. It runs on the phone, so nothing leaves it. It is tuned on simulated people, not clinical data, and the app says so.',
    },
    {
      title: 'Security rules are tested, not trusted.',
      body: 'Firestore rules isolate every person\'s data and run against the emulator in CI. One rule decides where every signed-in user goes, and the server refuses unverified accounts too, so a script with a token cannot skip it.',
    },
    {
      title: 'Released the way a product is.',
      body: 'Signed releases are built only by CI, with checksums and build provenance. The app is free to run on free tiers, with ten written architecture decision records.',
    },
  ],
  facts: [
    { value: '95', label: 'commits' },
    { value: '33', label: 'merged pull requests' },
    { value: '690+', label: 'automated tests (402 domain, 238 app, 51 backend, plus the security rules)' },
    { value: '72 MB', label: 'release app, down from 603.6 MiB; CI fails any build above 80 MB' },
  ],
  caveat:
    'Android only, installed from the download page, not the Play Store. Steady-mode replies and the Hindi wording are written by me and not clinician-reviewed; no review is claimed. It is a portfolio project, not a medical device.',
};
