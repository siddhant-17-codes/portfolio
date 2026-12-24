/**
 * Expertise: what I work across, each area tied to the project that proves it.
 * Checked against the repositories and their docs on 16 Dec 2026.
 * Reflect's repository is private: name tools and stages, never weights,
 * thresholds or prompts.
 */

export type Area = {
  title: string;
  body: string;
  proof: string;
  tools: string[];
};

export const areas: Area[] = [
  {
    title: 'Backend and APIs',
    body: 'Async REST APIs with validated contracts, relational schemas with versioned migrations, background work that survives a dropped connection, live progress over SSE with a polling fallback, rate limits and per-session ownership on every read.',
    proof: 'Reflect, VisionaryX 2.0',
    tools: ['Python', 'FastAPI', 'Pydantic v2', 'PostgreSQL', 'SQLAlchemy 2 (async)', 'Alembic', 'asyncio', 'SSE'],
  },
  {
    title: 'RAG and document intelligence',
    body: 'Page- and section-aware extraction from PDF and Word, chunks that never cross a page, meaning search (FAISS) and keyword search (BM25) merged by reciprocal rank fusion, numbered citations built from retrieved passages only, and a second, wider search before the app ever claims a document lacks something.',
    proof: 'VisionaryX 2.0',
    tools: ['LangChain', 'FAISS', 'BM25', 'Gemini embeddings', 'pypdf', 'python-docx', 'Supabase'],
  },
  {
    title: 'LLM engineering',
    body: 'Code decides and the model explains. Model fallback chains, a budget gate that decides before any call is made, a semaphore on calls in flight, and a deterministic template that writes a complete answer when the model cannot.',
    proof: 'Reflect, VisionaryX 2.0',
    tools: ['Anthropic Claude API', 'Gemini API', 'Gemini Vision', 'FLUX.1 (Hugging Face)'],
  },
  {
    title: 'Applied NLP and machine learning',
    body: 'Linguistic parsing of résumés and job descriptions, and semantic skill matching with sentence embeddings against a curated skill taxonomy. Comfortable with the classical ML and deep-learning toolkits beneath it.',
    proof: 'Reflect',
    tools: ['spaCy', 'sentence-transformers', 'scikit-learn', 'PyTorch', 'TensorFlow', 'Pandas', 'NumPy'],
  },
  {
    title: 'Testing and evaluation',
    body: 'Unit and integration tests with PostgreSQL in CI. A parity harness replays recorded cases through the API and flags changes in scores, verdicts and decisions for review. Concurrency tests exercise the system with live progress streams.',
    proof: 'Reflect',
    tools: ['pytest', 'Vitest', 'Ruff', 'load testing'],
  },
  {
    title: 'Safety-critical AI behaviour',
    body: 'The model writes and code decides. Crisis messages are caught by phrase rules and a classifier before any model sees them and get a fixed, reviewed reply; a reply always arrives, through a ladder that ends in an offline mode; a suggested action must be one of the real steps in the app.',
    proof: 'MindMate',
    tools: ['Llama Guard', 'Workers AI', 'Hono', 'TypeScript', 'Durable Objects'],
  },
  {
    title: 'Mobile and edge',
    body: 'A Flutter app with a clean split between a pure-Dart domain package and the app, Riverpod state, a Cloudflare Workers API, Firebase security rules tested on the emulator, and signed Android releases built only by CI with a size budget.',
    proof: 'MindMate',
    tools: ['Flutter', 'Dart', 'Riverpod', 'Cloudflare Workers', 'Firebase', 'GitHub Actions'],
  },
  {
    title: 'Agents and AI-assisted engineering',
    body: 'Built and deployed an AI agent in HackerRank’s Orchestrate (rank 971 of 4,094). Day to day I run Claude Code and Codex as a fast team I lead: I set the decisions and the tests, and I review every change.',
    proof: 'HackerRank Orchestrate, Oct 2026',
    tools: ['Claude Code', 'Codex'],
  },
  {
    title: 'Infrastructure and operations',
    body: 'Containerised deploys behind a reverse proxy, staging before production, encrypted backups with a restore script, health and certificate alerts, and cloud accounts fenced so they cannot spend money.',
    proof: 'Reflect',
    tools: ['Docker', 'Caddy', 'Oracle Cloud', 'systemd', 'Cloudflare', 'Vercel', 'Render'],
  },
  {
    title: 'Languages and frontend',
    body: 'Python first. SQL and PL/SQL for data, TypeScript and React when the interface needs building, Java for OOP, C++ for algorithms.',
    proof: 'All projects',
    tools: ['Python', 'SQL', 'TypeScript', 'Dart', 'Next.js', 'React', 'Java', 'C++', 'Flutter'],
  },
];

/** VisionaryX's RAG pipeline, with the values its code actually uses. */
export const ragSteps: { step: string; detail: string }[] = [
  { step: 'Extract', detail: 'PDF page by page with fallbacks, switching to layout reading only where words come out split; Word headings become sections, tables read row by row. Scanned PDFs are refused, not indexed empty.' },
  { step: 'Chunk', detail: 'Recursive splitter, 1,000 characters with 150 overlap, split per page or section so a citation is always exact.' },
  { step: 'Embed', detail: 'gemini-embedding-001, 3,072 dimensions, document and query task types so a question lands near the passage that answers it.' },
  { step: 'Search', detail: 'FAISS top 8 by meaning and BM25 top 8 by words. If the question cannot be embedded, keywords alone still answer.' },
  { step: 'Fuse', detail: 'Reciprocal rank fusion (k = 60) merges the two by rank, so their incompatible scores are never compared. Top 5 go on.' },
  { step: 'Answer', detail: 'Numbered sources, one per file, page and section. The model cites [n]; a number it invents is ignored. A three-model fallback chain handles quota.' },
  { step: 'Second look', detail: 'If the model finds nothing, the search runs again with twice the candidates and no filtering. A final miss shows the 3 closest passages, not a claim about the file.' },
  { step: 'Cite', detail: 'Citation cards are built from the retrieved passages, never parsed from the model’s text, so a card always points at a real passage.' },
];

/** What a production version would add next: reasoning I can defend in an interview. */
export const ragNext: string[] = [
  'Rerank 50 candidates with a cross-encoder',
  'A labelled question set scored with recall@k and MRR on every change',
  'Accounts, so history follows the person and not the browser',
];
