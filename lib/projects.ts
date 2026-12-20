const github = "https://github.com/nikhi20-900";

export interface Project {
  slug: string;
  title: string;
  category: string;
  status: string;
  summary: string;
  evidence: string;
  stack: string[];
  contribution: string;
  decision: string;
  limits: string;
  verification?: { label: string; href: string };
  source?: string;
  featured?: boolean;
}

export const projects: Project[] = [
  {
    slug: "fraud-investigation-agent",
    title: "Fraud Investigation Agent",
    category: "Applied AI · Backend",
    status: "Working local demo",
    summary: "An investigation dashboard that follows links between accounts, devices, and transactions so analysts can explore suspicious activity.",
    evidence: "Synthetic graph with 133 vertices, 147 edges, and six heuristic detectors.",
    stack: ["Python", "FastAPI", "LangGraph", "TigerGraph", "React"],
    contribution: "I built the graph investigation flow around heuristic detectors, a LangGraph investigation loop, and independent risk and uncertainty outputs exposed through FastAPI and a React dashboard.",
    decision: "The agent evaluates hypotheses from graph evidence. Deterministic engines calculate risk and rank suggested next steps so an analyst can trace what drove the recommendation.",
    limits: "The local demo runs on synthetic data and defaults to a graph simulator. The repository includes TigerGraph schemas and queries but the demo does not require a live cluster.",
    verification: { label: "Reproduce the synthetic investigation", href: github + "/fraud-investigation-agent/tree/main/demo" },
    source: github + "/fraud-investigation-agent",
    featured: true,
  },
  {
    slug: "navigen",
    featured: true,
    title: "NAVIGEN",
    category: "Robotics · Embedded",
    status: "Hardware demonstrated",
    summary: "An outdoor rover that uses camera input to detect obstacles and plan its route.",
    evidence: "I led perception and navigation for the rover our team demonstrated at Smart India Hackathon 2025.",
    stack: ["ROS 2", "OpenCV", "Nav2", "Raspberry Pi", "ESP32"],
    contribution: "I led work on perception and navigation for the team’s rover, connecting camera-based obstacle detection to route planning and motor control.",
    decision: "The Raspberry Pi handles perception and planning. The ESP32 manages the motor-control loop so vision processing and motor updates run on separate hardware.",
    limits: "The project targeted outdoor navigation and the team repository is private.",
  },
  {
    slug: "meeting-mind",
    title: "MeetingMind",
    category: "Full Stack · Applied AI",
    status: "Working application",
    summary: "Turns meeting notes into decisions and proposed actions, then flags conflicts against decisions from earlier meetings.",
    evidence: "I built the review flow so a person approves proposed tasks before they enter the tracker.",
    stack: ["Next.js", "TypeScript", "PostgreSQL", "Gemini"],
    contribution: "I built a review workflow that connects meeting summaries, decision history, and proposed action items, with an audit trail for conflicts and duplicate decisions.",
    decision: "Structured extraction creates proposed records. A reviewer resolves conflicts and explicitly approves actions before the application treats them as commitments.",
    limits: "Conflict suggestions need review. The walkthrough uses example meetings and the repository documents the configuration needed for API-backed extraction.",
    verification: { label: "Read the demo walkthrough", href: github + "/meeting-mind#-the-3-minute-live-demo-walkthrough" },
    source: github + "/meeting-mind",
    featured: true,
  },
  {
    slug: "phishing-url-detection",
    title: "Phishing URL Detection",
    category: "Machine Learning · Security",
    status: "Working research project",
    summary: "A Python classifier that scores URL strings and shows which features influenced each prediction, without visiting the destination.",
    evidence: "I tested the model on 1,047 external URLs and evaluated it on domains held out from training.",
    stack: ["Python", "scikit-learn", "SHAP", "Streamlit", "GitHub Actions"],
    contribution: "I built the URL analysis workflow around a shared feature extractor, a frozen Random Forest model, and per-prediction SHAP explanations. I documented the evaluation protocol and where model behavior changes across datasets.",
    decision: "URLs from the same registered domain can make a random split overstate generalization. The project reports domain-separated and external evaluations alongside the original holdout.",
    limits: "A score estimates risk from the URL string. It cannot establish that a destination is safe and does not inspect page content.",
    verification: { label: "Read the evaluation and limitations", href: github + "/phishing-url-detection/blob/main/README.md" },
    source: github + "/phishing-url-detection",
    featured: true,
  },
  {
    slug: "scaling-lunch-rush",
    title: "Scaling Lunch Rush",
    category: "Cloud · Observability",
    status: "Local infrastructure demo",
    summary: "A Kubernetes lab that shows a service scaling under controlled load, with a dashboard for replicas and application metrics.",
    evidence: "In a local k6 load test, Kubernetes scaled the service from one replica to five.",
    stack: ["Kubernetes", "Node.js", "Prometheus", "Grafana", "k6"],
    contribution: "I instrumented an Express service, connected it to Kubernetes autoscaling, and built a React dashboard that shows live cluster telemetry during a load test.",
    decision: "The lab distinguishes simulated behavior from the live cluster. CPU measurements drive the real autoscaler, while Prometheus tracks application behavior during the same run.",
    limits: "The results come from a controlled local cluster. Scaling behavior depends on resource limits, load, and the environment.",
    verification: { label: "Read the autoscaling walkthrough", href: github + "/scaling-lunch-rush#real-autoscaling-demonstration" },
    source: github + "/scaling-lunch-rush",
    featured: true,
  },
  {
    slug: "schemesaathi",
    title: "SchemeSaathi",
    category: "Civic Tech · Full Stack",
    status: "In development",
    summary: "A team-built government-scheme navigator that uses explicit rules to determine eligibility.",
    evidence: "The team’s eligibility engine and frontend are merged. Retrieval and OCR are in progress.",
    stack: ["Python", "FastAPI", "React", "Rules Engine"],
    contribution: "I worked on this four-person project around the architecture that separates language understanding from eligibility decisions. The repository records team ownership and progress.",
    decision: "Keeping eligibility rules independent from language extraction makes decisions reproducible and easier to audit against published criteria.",
    limits: "The current scope is scholarship and education schemes. Retrieval and document intelligence are still in development.",
    verification: { label: "See team ownership and implementation status", href: github + "/SchemeSaathi#-4-member-team-ownership--status" },
    source: github + "/SchemeSaathi",
  },
  {
    slug: "lpg-gas-leakage-dashboard",
    title: "LPG Gas Leakage Dashboard",
    category: "IoT · Frontend",
    status: "Working dashboard",
    summary: "A dashboard for a gas-leak prototype that displays gas readings, alarms, and valve state from Firebase.",
    evidence: "Live database subscriptions for gas readings and device state.",
    stack: ["React", "Firebase", "Recharts", "ESP8266"],
    contribution: "I built the web dashboard and the Firebase integration that updates the interface as sensor readings and device state change.",
    decision: "The hardware handles detection and actuation locally. The browser reads the reported state and gives the operator a view of current conditions and history.",
    limits: "The public repository covers the dashboard and its integration. The hardware firmware is separate.",
    source: github + "/lpg-gas-leakage-dashboard",
  },
];

export const featuredProjects = projects.filter((project) => project.featured);
export const projectPath = (slug: string) => `/projects/${slug}`;
export const findProject = (slug: string) => projects.find((project) => project.slug === slug);
