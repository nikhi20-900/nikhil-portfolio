export const milestones: Record<string, { file: string; events: string[][] }> =
  {
    "fraud-investigation-agent": {
      file: "https://github.com/nikhi20-900/fraud-investigation-agent/blob/94c0ab2b685a924f228c8a21d56b27986730d5e5/agent/nodes/investigator.py",
      events: [
        [
          "2026-09-21",
          "Fixed shared-device and IP navigation",
          "https://github.com/nikhi20-900/fraud-investigation-agent/commit/3b18406cb09ce3b31577620c1cdb53d11ee03d5b",
        ],
        [
          "2026-09-21",
          "Constrained investigations to a single agent pass",
          "https://github.com/nikhi20-900/fraud-investigation-agent/commit/65d77feaeb767df3126876fc2c85dad53dc165ec",
        ],
        [
          "2026-09-21",
          "Redesigned the investigation workspace",
          "https://github.com/nikhi20-900/fraud-investigation-agent/commit/4d31dbc63b0436eac53c303a3235dd1ae9cfd5f2",
        ],
      ],
    },
    "meeting-mind": {
      file: "https://github.com/nikhi20-900/meeting-mind/blob/195286e98b8903dff11d2e9e69f3775f594beeb9/src/app/api/extract/route.ts",
      events: [
        [
          "2026-11-09",
          "Moved Gemini credentials to the server",
          "https://github.com/nikhi20-900/meeting-mind/commit/f09daf58257e2f668abb7ea41d2d94516122b5cf",
        ],
        [
          "2026-11-10",
          "Improved review and PostgreSQL storage",
          "https://github.com/nikhi20-900/meeting-mind/commit/0c3c129f9f6c0662665339e326f449de3be9ebb9",
        ],
        [
          "2026-11-10",
          "Added meeting review and sharing improvements",
          "https://github.com/nikhi20-900/meeting-mind/commit/195286e98b8903dff11d2e9e69f3775f594beeb9",
        ],
      ],
    },
    "scaling-lunch-rush": {
      file: "https://github.com/nikhi20-900/scaling-lunch-rush/blob/ea1d34f785610458d3b269e0116be21206806d6b/k8s/hpa.yaml",
      events: [
        [
          "2026-06-17",
          "Added pod metrics to the simulator",
          "https://github.com/nikhi20-900/scaling-lunch-rush/commit/3d8e50460f987d4d22bb4090f0d74724e4f5665a",
        ],
        [
          "2026-06-17",
          "Added deployment configuration and walkthrough",
          "https://github.com/nikhi20-900/scaling-lunch-rush/commit/e64767769fccc55ae8192eca5175f967f346de75",
        ],
        [
          "2026-12-07",
          "Documented the limits of the experiment",
          "https://github.com/nikhi20-900/scaling-lunch-rush/commit/ea1d34f785610458d3b269e0116be21206806d6b",
        ],
      ],
    },
    "phishing-url-detection": {
      file: "https://github.com/nikhi20-900/phishing-url-detection/blob/1bc0c82b630eb63524d80909db9e576d32a46694/experiments/deep_link_diagnostics.py",
      events: [
        [
          "2026-11-13",
          "Built domain-separated datasets",
          "https://github.com/nikhi20-900/phishing-url-detection/commit/8843ca485c31a7b3406f485e311ff4393065432f",
        ],
        [
          "2026-11-17",
          "Ran independent external validation",
          "https://github.com/nikhi20-900/phishing-url-detection/commit/e2e38cef8c3210b7b682c97f2fe965e0da74b06b",
        ],
        [
          "2026-11-18",
          "Audited benchmark evidence",
          "https://github.com/nikhi20-900/phishing-url-detection/commit/a0ec228305a86ed453bcee36fd51414521d0064c",
        ],
      ],
    },
    schemesaathi: {
      file: "https://github.com/nikhi20-900/SchemeSaathi/blob/0df371c26c86931949f23bb7020921c5bb7755c1/backend/app/api/eligibility.py",
      events: [
        [
          "2026-12-01",
          "Removed duplicate eligibility requests",
          "https://github.com/nikhi20-900/SchemeSaathi/commit/8f553d882a934983bfdfd262f5a7d64f35957d09",
        ],
        [
          "2026-12-02",
          "Added guided profile discovery",
          "https://github.com/nikhi20-900/SchemeSaathi/commit/02fc28156211ebcf33fc2074b79ddfcea7091698",
        ],
        [
          "2026-12-02",
          "Added frontend validation to CI",
          "https://github.com/nikhi20-900/SchemeSaathi/commit/b09df90fec51e3bf5866979ae08705be55eb9657",
        ],
      ],
    },
    "lpg-gas-leakage-dashboard": {
      file: "https://github.com/nikhi20-900/lpg-gas-leakage-dashboard/blob/dbe75813c7bfd092db8465b21eb0665dd057a507/src/hooks/useLpgRealtime.js",
      events: [
        [
          "2026-09-28",
          "Documented dashboard behavior and integration",
          "https://github.com/nikhi20-900/lpg-gas-leakage-dashboard/commit/b8f6f8126c89be71fd8abd73d4357fd307f34793",
        ],
      ],
    },
  };
