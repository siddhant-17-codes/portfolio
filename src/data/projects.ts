/**
 * Projects. Every number here was checked against the project's own
 * repository or records on 15 Dec 2026 (project READMEs and GitHub). Update the number and the date
 * together, or leave both alone.
 */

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
    'Tells a candidate where they stand against a job description, and why, before they apply.',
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
    src: '/media/reflect-demo.mp4',
    poster: '/media/reflect-poster.webp',
    seconds: 65,
    caption: 'One analysis from upload to report, recorded on the real app.',
  },
  decisions: [
    {
      title: 'Code decides. The model only explains.',
      body: 'The verdict, the score and every gap come from deterministic Python, so the same résumé and job description always get the same answer. A language model receives that finished, structured result and writes the readable explanation. It never sets a number.',
    },
    {
      title: 'Spend the model only where it changes something.',
      body: 'Clear mismatches get a report written by a template, with no API call. If the model fails, times out or the monthly budget gate closes, the same template writes a complete report. One semaphore caps model calls in flight. The result is about one dollar per 1,500 analyses.',
    },
    {
      title: 'A closed browser tab cannot kill an analysis.',
      body: 'Parsing runs inside the request. Everything after it runs as a background task that writes each stage to PostgreSQL. The live progress stream only reads those rows, and the page falls back to polling if the stream drops. I proved it by forcing the stream to fail.',
    },
    {
      title: 'Free to run, and unable to cost money by mistake.',
      body: 'It runs on a free Oracle Cloud ARM server behind Caddy, with staging before production, encrypted backups, health and certificate-expiry alerts, and an account quota policy that refuses to create anything that is not free.',
    },
  ],
  facts: [
    { value: '342', label: 'commits, one author' },
    { value: '37', label: 'merged pull requests' },
    { value: '1,500+', label: 'backend tests (pytest)' },
    { value: '1,000+', label: 'frontend tests (Vitest)' },
    { value: '45 / 45', label: 'analyses completed, load test up to 20 users at once' },
    { value: '30', label: 'written decision records' },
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
