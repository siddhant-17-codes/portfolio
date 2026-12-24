/**
 * Commit history, counted from each repository's GitHub history on 24 Dec 2026.
 * Reflect's repository is private, so only its counts are shown, never its messages.
 * Regenerate the data and this date together, or leave both alone.
 */
export const checkedOn = '24 Dec 2026';
export const first = '2025-04-06';
export const last = '2026-12-24';
export const reflectHistory = {
  name: 'Reflect',
  href: null,
  visibility: 'private repository',
  total: 445,
  merged: 76,
  days: {"2026-04-18":4,"2026-04-19":2,"2026-04-20":3,"2026-04-26":2,"2026-04-28":1,"2026-05-02":2,"2026-05-04":2,"2026-05-05":1,"2026-05-16":1,"2026-05-29":1,"2026-06-04":1,"2026-06-13":1,"2026-06-17":1,"2026-06-23":1,"2026-06-27":2,"2026-06-28":1,"2026-07-02":2,"2026-07-12":1,"2026-07-20":6,"2026-09-05":11,"2026-09-08":24,"2026-09-09":7,"2026-09-12":6,"2026-09-13":2,"2026-09-14":1,"2026-09-15":2,"2026-09-28":2,"2026-09-29":13,"2026-10-01":2,"2026-10-04":15,"2026-10-05":12,"2026-10-15":2,"2026-10-17":4,"2026-10-20":3,"2026-10-22":2,"2026-10-23":2,"2026-10-28":31,"2026-10-29":6,"2026-11-01":4,"2026-11-02":6,"2026-11-03":12,"2026-11-04":3,"2026-11-07":38,"2026-11-08":24,"2026-11-10":5,"2026-11-12":2,"2026-11-13":10,"2026-11-15":34,"2026-11-19":6,"2026-11-20":12,"2026-11-28":4,"2026-12-19":15,"2026-12-20":2,"2026-12-23":10,"2026-12-24":76},
} as const;

export const repos = [
  reflectHistory,
  { name: "VisionaryX 2.0", href: "https://github.com/siddhant-17-codes/VisionaryX-2.0", visibility: "public", total: 169, merged: 25, days: {"2026-03-22":1,"2026-03-24":1,"2026-03-25":2,"2026-04-04":1,"2026-04-05":4,"2026-04-07":1,"2026-04-10":4,"2026-04-11":6,"2026-04-12":4,"2026-10-29":12,"2026-10-30":42,"2026-10-31":53,"2026-11-09":2,"2026-12-07":36} },
  { name: "MindMate", href: "https://github.com/siddhant-17-codes/mindmate", visibility: "public", total: 95, merged: 33, days: {"2025-04-06":1,"2025-05-06":1,"2025-05-09":1,"2025-05-10":1,"2025-05-11":1,"2025-05-15":4,"2025-06-09":1,"2026-12-07":7,"2026-12-08":35,"2026-12-09":11,"2026-12-10":3,"2026-12-11":1,"2026-12-12":8,"2026-12-13":4,"2026-12-14":6,"2026-12-15":10} },
] as const;

/** Merge commits and the dependency bot's version bumps are left out. */
export const recent: Record<string, { sha: string; msg: string; date: string }[]> = {
  "VisionaryX 2.0": [
    {
      "sha": "1189380",
      "msg": "README: fix the RAG diagrams; describe the second look, honest misses and file changes",
      "date": "2026-12-07"
    },
    {
      "sha": "b054d6a",
      "msg": "Search engines list the home page, not workspace pages",
      "date": "2026-12-07"
    },
    {
      "sha": "0ab49d6",
      "msg": "Installed app opens on the home page",
      "date": "2026-12-07"
    },
    {
      "sha": "3141138",
      "msg": "Documents: the last file can be removed too, keeping the conversation",
      "date": "2026-12-07"
    },
    {
      "sha": "a36875b",
      "msg": "Documents: remove a file from a conversation; show \"n of 5 files\"",
      "date": "2026-12-07"
    }
  ],
  "MindMate": [
    {
      "sha": "f594a7d",
      "msg": "Real phone frames, Night and Day, a better download page, neutral Irene examples (#46)",
      "date": "2026-12-15"
    },
    {
      "sha": "7f7529d",
      "msg": "Documentation: architecture, Irene, AI usage, decision records, download page, screenshots, MIT licence (#45)",
      "date": "2026-12-15"
    },
    {
      "sha": "ccc611e",
      "msg": "Fit taller phones and tablets, keep the splash on screen longer (#43)",
      "date": "2026-12-15"
    },
    {
      "sha": "ff05ae1",
      "msg": "Target Android 15 (API 35) so newer phones no longer warn about an older Android version; release 1.0.1 (#42)",
      "date": "2026-12-14"
    },
    {
      "sha": "c43f0ce",
      "msg": "Rename the Android package and register the release app (#41)",
      "date": "2026-12-14"
    }
  ]
};
