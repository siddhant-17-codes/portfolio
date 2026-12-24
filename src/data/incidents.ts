/**
 * The incident log. Each entry is a real failure from one of the projects,
 * written the way a postmortem is: what broke, why, the fix, and what
 * changed afterwards so it cannot happen the same way again.
 *
 * `ref` is the ID the problem carries in the project's own records,
 * when it has one. Never invent one.
 */

export type Incident = {
  id: string;
  ref?: string;
  project: 'Reflect' | 'VisionaryX 2.0' | 'ResuHire AI' | 'MindMate';
  when: string; // e.g. "Oct 2026"
  title: string;
  state: 'fixed' | 'open';
  /** Who was affected. Say "nobody" when it was caught before release. */
  impact: string;
  happened: string;
  cause: string;
  fix: string;
  after: string;
};

export const incidents: Incident[] = [
  {
    id: 'pool',
    ref: 'PPR-R35',
    project: 'Reflect',
    when: 'Oct 2026',
    title: 'Ten users at once, four reports',
    state: 'fixed',
    impact: 'Nobody. Caught before anything was deployed.',
    happened:
      'I upgraded FastAPI from 0.115 to 0.141 to close security advisories. Every test passed. Two days later a capacity study ran ten analyses at the same time: four finished, four stayed "processing" forever, one failed and one returned a 500.',
    cause:
      'The new FastAPI runs a dependency\'s cleanup after the request\'s background task, not before. The database session was such a dependency, so each analysis held its connection for the whole pipeline and the pool of 15 ran dry. The tests passed because they ran one request at a time.',
    fix: 'Database sessions scoped to the function that uses them, and the report stage releases its transaction before waiting on the model. A connection tracer confirmed it, and new tests fail on the old code.',
    after:
      'Any dependency change now has to pass a concurrency test with live progress streams, from 1 to 20 users. It went 45 of 45 with the real model on.',
  },
  {
    id: 'stuck',
    ref: 'PPR-R36',
    project: 'Reflect',
    when: 'Oct 2026',
    title: 'Stuck "processing" with a false explanation',
    state: 'fixed',
    impact: 'Nobody. Found by the same capacity study.',
    happened:
      'When the pool timed out at the very first lookup, the analysis stayed "processing" indefinitely. At the next restart, a cleanup job marked it "interrupted by a server restart", which was not true.',
    cause:
      'That lookup sat outside any error handling, so the exception escaped the background task and no final status was ever written.',
    fix: 'The pipeline runner now guarantees a final state: any escaping error is recorded as failed, in its own session, with retries. The restart cleanup now only states what it actually knows.',
    after: 'A rule I keep: a user should never be shown a reason that the system cannot prove.',
  },
  {
    id: 'pickle',
    project: 'VisionaryX 2.0',
    when: 'Oct 2026',
    title: 'Code execution hiding in the database',
    state: 'fixed',
    impact: 'No known misuse. Found in a security review of the code.',
    happened:
      'Vector indexes were saved to the database as Python pickles and loaded with LangChain\'s "allow dangerous deserialization" flag switched on.',
    cause:
      'Unpickling runs code. Anyone able to write a row in that table could have run code on the server.',
    fix: 'New indexes are stored as JSON: the raw FAISS index plus each chunk\'s text and metadata. Old indexes still load, through an unpickler that only accepts two known data classes and runs none of their code.',
    after:
      'Tests prove old and new formats load identically, down to every vector, and that a tampered pickle is refused without running.',
  },
  {
    id: 'parser',
    project: 'ResuHire AI',
    when: '2025',
    title: 'One missed section broke everything after it',
    state: 'fixed',
    impact: 'Every analysis in my first version. This is why Reflect exists.',
    happened:
      'Job matches came back for the wrong field entirely, and skill groups were empty.',
    cause:
      'The résumé parser recognised only one section of a résumé. Every later stage trusted its output, so one early mistake spread through all of them.',
    fix: 'I stopped patching it and rebuilt from scratch with clear boundaries between stages, each one validated and tested on its own. That rebuild became Reflect.',
    after: 'I now check the first stage of a pipeline hardest, because every later stage believes it.',
  },
  {
    id: 'hang',
    ref: 'PPR-R93',
    project: 'Reflect',
    when: 'Nov 2026',
    title: 'A one-minute hang I chose not to patch',
    state: 'open',
    impact: 'One live progress stream stalled for about a minute. The page fell back to polling and the report still arrived.',
    happened:
      'In a load test at ten concurrent users, one database connect hung for about 56 seconds until asyncpg\'s timeout ended it.',
    cause:
      'Not established. I ruled out pool exhaustion, load, PostgreSQL itself, the model client and DNS, and 5,700 deliberate connects could not reproduce it.',
    fix: 'None yet, on purpose. A timeout plus retry would hide the symptom without explaining it.',
    after: 'It stays open in the register with what was ruled out and what would reopen it.',
  },
  {
    id: 'negation',
    project: 'MindMate',
    when: 'Dec 2026',
    title: 'A negation could hide a real crisis phrase',
    state: 'fixed',
    impact: 'Found by my own audit before release. No user was affected.',
    happened:
      'A message holding a negated phrase such as "I don\'t want to die" and, separately, a real crisis phrase was downgraded and slipped past the safety gate.',
    cause:
      'The rule said: if the message contains a negated phrase, lower the risk. It applied to the whole message, not to the phrase the negation actually covered.',
    fix: 'A negation now explains a crisis phrase only where its span covers it. Crisis turns stay out of model history, the check waits for its phrase list to load, the finished reply is checked and retracted if unsafe, and journal text is checked too.',
    after:
      'Each fix is a regression test, and one shared case file runs against both the phone and the server, so the two cannot drift apart.',
  },
  {
    id: 'apk',
    project: 'MindMate',
    when: 'Dec 2026',
    title: 'A 603 MiB app that could not be released',
    state: 'fixed',
    impact: 'Nobody. The audit found it before the first release.',
    happened:
      'The first audit measured a release build of 603.6 MiB, 93.9% of it bundled MP3s, some from third-party podcasts with no licence in the repository.',
    cause: 'Audio had been added as files with no size budget and no record of where each one came from.',
    fix: 'I removed all third-party audio, composed original music in code, decoded large images at the size they are drawn, and added a size budget to CI.',
    after: 'The arm64 release is about 72 MB, and CI fails any build above 80 MB.',
  },
  {
    id: 'gate',
    project: 'MindMate',
    when: 'Dec 2026',
    title: 'An unverified account could get into the app',
    state: 'fixed',
    impact: 'Found by my own audit before release.',
    happened:
      'A user with an unverified email could reach the home screen, for example through the back arrow on onboarding.',
    cause: 'The routing decision was scattered across screens, which is how the hole appeared.',
    fix: 'One pure rule decides the destination after every sign-in event, and the server refuses unverified password accounts with a 403.',
    after: 'One function is easy to test, and enforcing it on the server means a script with a token cannot skip it.',
  },
  {
    id: 'revive',
    project: 'VisionaryX 2.0',
    when: 'Nov 2026',
    title: 'A live demo that had quietly stopped working',
    state: 'fixed',
    impact: 'Visitors to the live demo: chats could not be saved or loaded.',
    happened:
      'The free Supabase project had paused after a week without traffic, and the free image model endpoint had been retired. An old backend on another account was still running with the project\'s keys, and the keep-alive pinged that one instead.',
    cause: 'Nothing checked that the real backend could reach its database, and a stale service looked healthy from outside.',
    fix: 'A health route that runs one real query, a scheduled workflow that calls it with retries, every key rotated (which cut the stale service off), and an honest paused state for images.',
    after: 'Each failure now has either a mechanism that prevents it or a message that says what happened. The workflow opens an issue if it ever fails.',
  },
  {
    id: 'owner',
    project: 'VisionaryX 2.0',
    when: 'Dec 2026',
    title: 'Every visitor could see every other visitor\'s chats',
    state: 'fixed',
    impact: 'Anyone using the live demo, before the fix.',
    happened: 'Conversations were not tied to a person, so any visitor saw all of them, and any session could be read or deleted by its ID.',
    cause: 'The app had no notion of an owner. Sessions were global rows.',
    fix: 'Each browser sends a random id and the backend stores only its SHA-256. Someone else\'s session answers 404, exactly like one that does not exist, and the check runs before any model call. Row-level security means the public database key reads nothing.',
    after: 'A 403 would have confirmed a session exists, so it is 404. Deleting a chat now also deletes its search index, which was never removed before.',
  },
  {
    id: 'miss',
    project: 'VisionaryX 2.0',
    when: 'Dec 2026',
    title: 'It told me a train ticket did not contain its fare',
    state: 'fixed',
    impact: 'Found while testing with a real e-ticket. The answer was confidently wrong.',
    happened: 'I uploaded a real train ticket and asked for the total fare. The answer said it was not in the documents, with a trace underneath that read like evidence. The fare was on the ticket.',
    cause: 'The PDF\'s text came out with split words and amounts far from their labels, so no passage said "Total Fare". Then the app turned the search\'s miss into a claim about the file.',
    fix: 'A split-word detector switches to layout reading only where the plain reading is broken. A miss now triggers a second, wider search, and a possible "not found" sentence is held back until the app is sure. A final miss shows the three closest passages.',
    after: 'In a tool built on "check the source", saying a file lacks something it contains is the worst error it can make. Every case is a test, including "the miss sentence is never streamed".',
  },
  {
    id: 'quiet-progress',
    ref: 'PPR-R147',
    project: 'Reflect',
    when: 'Dec 2026',
    title: 'The report finished but the wait screen missed it',
    state: 'fixed',
    impact: 'Found in staging by holding a report open while the explanation was generated.',
    happened: 'The analysis saved its report, but the wait screen stayed open and eventually said it was taking longer than expected.',
    cause: 'The web proxy dropped the progress stream after 30 seconds of silence, and the browser never received the completion event.',
    fix: 'Send heartbeats while the stream is quiet. If it closes before a completion event, start a single poll loop.',
    after: 'A browser test with a 45-second wait reached the saved report. Regression tests cover the heartbeat and the polling fallback.',
  },
];
