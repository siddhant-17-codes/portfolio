/**
 * How I got here, in order. Dates are when the work happened.
 */
export type Milestone = { when: string; what: string; note: string };

export const trajectory: Milestone[] = [
  { when: '2019', what: 'B.Sc. Computer Science', note: 'Where I wrote my first lines of code.' },
  { when: '2023', what: 'MCA begins', note: 'Techno Main Salt Lake, Kolkata.' },
  { when: '2024', what: 'VisionaryX v1', note: 'A Streamlit RAG prototype with my MCA team. My first retrieval system.' },
  { when: '2025', what: 'MindMate, first version', note: 'Led a five-person team on the Android prototype. MCA complete in August.' },
  { when: '2025', what: 'ResuHire AI', note: 'My first try at one problem: showing a candidate where they stand for a job. Two of its six modules ran, and its parser read only one section of a CV.' },
  { when: '2025 – 26', what: 'Same problem, other angles', note: 'I came at it from two or three approaches. ResuHire AI was the first. The last became Reflect.' },
  { when: 'Mar 2026', what: 'VisionaryX 2.0', note: 'Rebuilt the prototype as FastAPI + React and deployed it.' },
  { when: 'Apr 2026', what: 'Reflect begins', note: 'ResuHire was the stepping stone. I kept what it taught me, started a clean folder, and gave every stage its own boundary. This is the one that stuck.' },
  { when: 'Oct 2026', what: 'HackerRank Orchestrate', note: 'Built and deployed an AI agent; ranked 971 of 4,094.' },
  { when: 'Nov 2026', what: 'Reflect goes live', note: 'Public at reflectcareer.com, on a server I run.' },
  { when: 'Dec 2026', what: 'VisionaryX 2.0 hardened', note: 'Hybrid search, honest misses, per-browser ownership; revived the live demo and kept it alive.' },
  { when: 'Dec 2026', what: 'MindMate 1.0', note: 'Rebuilt it alone: a safety-first companion named Irene, a Cloudflare Workers API, signed releases.' },
];
