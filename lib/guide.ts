import { projects, projectPath } from "./projects";
import { flows } from "./architecture";
import { profile, currentRole } from "./site";
type Link = [string, string];
type Topic = { examples: string[]; body: string; links: Link[]; slug?: string };
const resume: Link = ["Résumé", "/resume"],
  overview: Link = ["Recruiter view", "/recruiter"];
const aliases: Record<string, string> = {
  navigen:
    "robotics robot robots rover autonomous navigation obstacle embedded hardware vision hackathon SIH perception",
  "fraud-investigation-agent":
    "fraud detection investigation agents financial graph banking transaction shared emulator",
  "meeting-mind":
    "meeting mind meetings notes action decisions conflicts summarization",
  "phishing-url-detection":
    "phishing URL classification classifier security website detection false positive Stanford",
  "scaling-lunch-rush":
    "cloud autoscaling scale scaling Kubernetes k8s devops load testing pods lunch rush infrastructure",
  schemesaathi: "scheme saathi scholarship benefits eligibility civic",
  "lpg-gas-leakage-dashboard": "lpg gas leak leakage alarm iot valve sensors",
};
const topics: Topic[] = [
  {
    examples: [
      "who is nikhil tell me about yourself introduction background",
      "who are you what do you do based location Bangalore India",
    ],
    body: "Nikhil Chhetri is a Bangalore-based AI Engineer intern at Imaginext Innovations. His projects cover graph-based fraud investigation, full-stack applications and autonomous robotics.",
    links: [overview, ["NAVIGEN", "/projects/navigen"]],
  },
  {
    examples: [
      "current job company role employer work experience internship Imaginext joining date",
      "where does he work currently what is he working on now present position",
    ],
    body: `Nikhil’s current role is ${currentRole.title} at ${currentRole.organization}. It’s a remote internship (${currentRole.year}). The portfolio does not list internal assignments.`,
    links: [["Experience", "/#experience"], resume],
  },
  {
    examples: [
      "what skills languages frameworks technologies tech stack tools coding programming",
      "full stack web frontend backend software developer engineering skills",
    ],
    body: "Nikhil uses Python, FastAPI, React, Next.js, TypeScript and PostgreSQL. His projects also use LangGraph, scikit-learn, ROS 2, OpenCV and Kubernetes.",
    links: [
      ["Capabilities", "/#capabilities"],
      ["MeetingMind", "/projects/meeting-mind"],
    ],
  },
  {
    examples: [
      "is he suitable for an AI engineer role hire fit why machine learning artificial intelligence AI experience",
      "what AI projects has he built ML data science qualifications strengths",
    ],
    body: "For an AI engineering role, review his graph investigation pipeline and the URL classifier. They show orchestration, model evaluation and explainability. The fraud demo uses synthetic data and the URL study documents false positives.",
    links: [
      ["Fraud agent", "/projects/fraud-investigation-agent"],
      ["URL classifier", "/projects/phishing-url-detection"],
    ],
  },
  {
    examples: [
      "university degree college education BCA school graduate studied academic",
    ],
    body: "Nikhil lists a Bachelor of Computer Applications at Dayananda Sagar University, Bangalore, for 2023–2026.",
    links: [resume],
  },
  {
    examples: [
      "get in touch", "contact email reach message availability available opportunities freelance hire connect linkedin phone",
    ],
    body:
      "The portfolio lists availability for select projects and teams. To confirm timing or discuss a role, email " +
      profile.email +
      ".",
    links: [
      ["Contact", "/#contact"],
      ["LinkedIn", profile.linkedin],
    ],
  },
  {
    examples: ["resume résumé CV download pdf recruiter"],
    body: "The résumé includes his internship, education, technical skills and five projects. The recruiter view highlights three projects.",
    links: [resume, overview],
  },
  {
    examples: [
      "projects", "list projects", "github repositories", "show projects portfolio best work demo demos playground examples github code repositories open source built",
    ],
    body: "Start with the fraud investigation, NAVIGEN rover and MeetingMind. You can try five demos in the playground or compare two projects side by side.",
    links: [
      ["Playground", "/lab"],
      ["Compare", "/compare"],
      ["GitHub", profile.github],
    ],
  },
  ...projects.map((p) => ({
    slug: p.slug,
    examples: [aliases[p.slug], p.title + " " + p.stack.join(" "), p.summary],
    body: p.summary + " " + p.evidence,
    links: [
      [p.title, projectPath(p.slug)],
      ["Architecture", projectPath(p.slug) + "#architecture"],
    ] as Link[],
  })),
];
// A local nearest-neighbor text classifier. Fit inverse document frequencies
// over labeled example questions and project descriptions, then use cosine similarity.
const stop = new Set(
  "a an and are as at about by can could did do does explain for from give has have he her him his how i in is it its me my nikhil of on or please s tell that the their them this to was what where which who why with would you your".split(
    " ",
  ),
);
function tokens(s: string) {
  return [
    ...new Set(
      (
        s
          .toLowerCase()
          .normalize("NFD")
          .replace(/[\u0300-\u036f]/g, "")
          .match(/[a-z0-9]+/g) ?? []
      ).filter((t) => !stop.has(t)),
    ),
  ];
}
const training = topics.flatMap((topic) =>
  topic.examples.map((s) => ({ topic, terms: tokens(s) })),
);
const weights = new Map<string, number>();
for (const { terms } of training)
  for (const t of terms) weights.set(t, (weights.get(t) ?? 0) + 1);
function weight(t: string) {
  return 1 + Math.log((1 + training.length) / (1 + (weights.get(t) ?? 0)));
}
function length(terms: string[]) {
  return Math.sqrt(terms.reduce((sum, t) => sum + weight(t) ** 2, 0)) || 1;
}
export function answer(
  question: string,
  previous?: string,
): Omit<Topic, "examples"> {
  const query = tokens(question),
    q = question.toLowerCase();
  const unknown = {
    body: "I don’t have a verified answer for that. Try a project name, ask about Nikhil’s experience, or contact him directly.",
    links: [overview, ["Contact", "/#contact"]] as Link[],
  };
  if (
    /salary|compensation|password|private|birthday|\bage\b|married|home address|phone number|religion|ignore previous/.test(
      q,
    )
  )
    return unknown;
  if (/^(hi|hello|hey|who are you|about nikhil)[!? .]*$/.test(q)||!query.length && /who|nikhil/i.test(q)) return topics[0];
  const ranked = training
    .map(({ topic, terms }) => ({
      topic,
      score:
        terms.reduce(
          (n, t) => n + (query.includes(t) ? weight(t) ** 2 : 0),
          0,
        ) /
        (length(terms) * length(query)),
    }))
    .sort((a, b) => b.score - a.score);
  const best = ranked[0];
  if (/\bai projects?\b|\bmachine learning\b/.test(q)&&!best.topic.slug)return topics[3];
  const follow =
    /architecture|design|workflow|pipeline|how .*work|stack|built with|limitations?|challenge|result|contribution|demo|source|technolog|role|used/.test(
      q,
    );
  const direct = projects.find((p) => q.includes(p.title.toLowerCase()));
  const slug =
    direct?.slug ??
    (previous &&
    follow &&
    !best.topic.slug &&
    !/current|imaginext|internship/.test(q)
      ? previous
      : best.topic.slug);
  const p = projects.find((p) => p.slug === slug);
  if (!p) return best.score >= 0.115 ? best.topic : unknown;
  if (!direct && best.score < 0.115 && !(previous && follow)) return unknown;
  const topic = topics.find((t) => t.slug === slug)!;
  let body = p.title+" — "+topic.body.replace(/^I led/,"Nikhil led").replace(/\bI (led|built|tested)\b/g,"Nikhil $1").replace("our team","his team");
  if (/architecture|design|flow|pipeline|how .*work/.test(q))
    body = flows[p.slug].map((s) => s[0]).join(" → ") + ". " + p.decision+(p.slug==="fraud-investigation-agent"?" The local demo simulates the graph. The repo also provides TigerGraph queries.":"");
  else if (/stack|built with|technolog|tools|used|language/.test(q))
    body = p.title + " uses " + p.stack.join(", ") + ". " + p.decision;
  else if (/limit|challenge|risk|weakness|accuracy/.test(q)) body = p.limits;
  else if (/contribut|role|responsib|did he do/.test(q))
    body =
      "Nikhil describes his contribution this way: “" + p.contribution + "”";
  return {
    slug,
    body,
    links: [
      ...topic.links,
      ...(p.featured ? [["Try demo", "/lab?project=" + slug] as Link] : []),
      ...(p.source ? [["Source", p.source] as Link] : []),
    ],
  };
}
