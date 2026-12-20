// Each row describes a component and the example payload it passes on.
export const flows: Record<string, [string, string, string][]> = {
  "fraud-investigation-agent": [
    [
      "React",
      "An analyst selects the synthetic card-testing alert.",
      "CASE-1001",
    ],
    [
      "FastAPI",
      "The API receives the case ID and starts an investigation.",
      "Account ACC-RING-001",
    ],
    [
      "LangGraph",
      "The investigation loop requests evidence about connected accounts.",
      "Look up shared devices",
    ],
    [
      "Graph lookup",
      "The local simulator follows device edges. The repository also includes TigerGraph queries.",
      "4 accounts · 1 emulator",
    ],
    [
      "Risk review",
      "Deterministic rules rank the findings separately from model uncertainty. An analyst decides what to do.",
      "Review the shared device ring",
    ],
  ],
  navigen: [
    [
      "Camera",
      "The rover captures a frame of the terrain ahead.",
      "Obstacle ahead",
    ],
    [
      "OpenCV",
      "The Raspberry Pi processes the image and identifies potential obstacles.",
      "Blocked region",
    ],
    [
      "Nav2",
      "The planner uses the obstacle information to choose a traversable route.",
      "Revised path",
    ],
    [
      "ESP32",
      "The controller translates steering commands into wheel movement while the Pi processes the next frame.",
      "Motor update",
    ],
  ],
  "meeting-mind": [
    [
      "Next.js",
      "A reviewer submits meeting notes.",
      "Allow SMS for contractors",
    ],
    [
      "Gemini",
      "Extraction proposes a decision and any related action items.",
      "Proposed exception",
    ],
    [
      "Decision history",
      "The app compares the proposal with stored decisions in PostgreSQL.",
      "#06 requires hardware keys",
    ],
    [
      "Human review",
      "A reviewer evaluates the conflict before approving an action.",
      "Flag for follow-up",
    ],
  ],
  "phishing-url-detection": [
    [
      "URL input",
      "The CLI and Streamlit share an inference path. Neither visits the destination.",
      "https://www.stanford.edu/",
    ],
    [
      "Feature extraction",
      "The parser converts URL structure into numeric inputs.",
      "18 lexical features",
    ],
    [
      "Random Forest",
      "The frozen model scores the recorded example. A high score can still be wrong.",
      "100% phishing score",
    ],
    [
      "SHAP",
      "Feature attributions help inspect why the classifier failed on this legitimate domain.",
      "Investigate a false positive",
    ],
  ],
  "scaling-lunch-rush": [
    [
      "k6",
      "Generate traffic against a local Kubernetes service.",
      "Increasing request rate",
    ],
    [
      "Express",
      "The instrumented backend processes requests across its pods.",
      "CPU demand grows",
    ],
    [
      "Metrics API",
      "Kubernetes reports CPU usage relative to resource requests.",
      "Above the CPU target",
    ],
    [
      "Autoscaler",
      "The HPA changes the desired replica count within configured bounds.",
      "1 → 5 replicas",
    ],
    [
      "Dashboard",
      "The dashboard shows replica counts alongside application metrics from Prometheus.",
      "Inspect the run",
    ],
  ],
  schemesaathi: [
    [
      "Form",
      "Collect a student’s details for a scholarship check.",
      "Education profile",
    ],
    [
      "FastAPI",
      "Send structured inputs to the eligibility service.",
      "Scheme criteria",
    ],
    [
      "Rules",
      "Apply explicit eligibility rules. OCR and retrieval are still in development.",
      "Eligibility result",
    ],
    ["React", "Show the result in the team’s interface.", "Review eligibility"],
  ],
  "lpg-gas-leakage-dashboard": [
    ["Sensor", "The device monitors gas concentration locally.", "New reading"],
    [
      "Controller",
      "The hardware handles alarms and valve control locally.",
      "Alarm and valve state",
    ],
    [
      "Firebase",
      "Database subscriptions notify the dashboard when device state changes.",
      "Updated device record",
    ],
    [
      "Dashboard",
      "React and Recharts display values and history. The browser does not run the safety loop.",
      "Operator view",
    ],
  ],
};
