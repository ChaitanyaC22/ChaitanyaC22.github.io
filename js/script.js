const GITHUB_USER = "ChaitanyaC22";

// Featured projects from portfolio.
const resumeProjects = [
  {
    repo: "Fraud_Analytics_Credit_Card_Fraud_Detection",
    title: "Fraud Analytics: Credit Card Fraud Detection",
    subtitle: "Fraud Detection",
    image: "./assets/projects/fraud-analytics-credit-card-fraud-detection.jpg",
    blurb:
      "Predict fraudulent credit card transactions using multiple ML models, evaluation, and practical feature engineering.",
    tags: ["Fraud", "Classification", "scikit-learn", "EDA"],
  },
  {
    repo: "Autistic-Spectrum-Disorder-ASD-Detection",
    title: "ASD Detection Using Screening Data",
    subtitle: "Healthcare Classification",
    image: "./assets/projects/asd-detection-using-screening-data.jpg",
    blurb:
      "Classification model using demographics + questionnaire responses to identify Autism Spectrum Disorder indicators.",
    tags: ["Healthcare", "Classification", "Feature Engineering"],
  },
  {
    repo: "Udacity-CVND-Project1-Facial-Keypoints-Detection",
    title: "Facial Keypoints Detection",
    subtitle: "Computer Vision",
    image: "./assets/projects/facial-keypoints-detection.jpg",
    blurb:
      "CNN-based facial keypoint detection leveraging image processing and deep learning for robust landmark prediction.",
    tags: ["Computer Vision", "CNN", "Keypoints"],
  },
  {
    repo: "Udacity-CVND-Project2-Automated-Image-Captioning",
    title: "Automated Image Captioning (CNN-RNN)",
    subtitle: "Vision + Language",
    image: "./assets/projects/automated-image-captioning-cnn-rnn.jpg",
    blurb:
      "Train a CNN encoder + RNN decoder to generate captions for images; implement an effective decoder architecture.",
    tags: ["Computer Vision", "NLP", "CNN-RNN"],
  },
  {
    repo: "Udacity-CVND-Project3-Landmark-Detection-and-Tracking-Graph-SLAM",
    title: "Landmark Detection & Tracking (Graph SLAM)",
    subtitle: "Tracking & Localization",
    image: "./assets/projects/landmark-detection-tracking-graph-slam.jpg",
    blurb:
      "Landmark detection and tracking pipeline with Graph SLAM concepts: localization, mapping, and robust feature tracking.",
    tags: ["Computer Vision", "Tracking", "Graph SLAM"],
  },
  {
    repo: "HR_Policy_Query_Resolution_with_Retrieval_Augmented_Generation_RAG",
    title: "HR Policy Query Resolution with RAG",
    subtitle: "RAG System",
    image: "./assets/projects/hr-policy-query-resolution-with-rag.jpg",
    blurb:
      "Retrieval-augmented generation system for HR policy queries, leveraging an instruction-tuned LLM and a retrieval layer.",
    tags: ["RAG", "LLM", "Retrieval", "NLP"],
  },
  {
    repo: "Telecom-Churn-Prediction",
    title: "Telecom Customer Churn Prediction",
    subtitle: "Customer Analytics",
    image: "./assets/projects/telecom-customer-churn-prediction.jpg",
    blurb:
      "Predict telecom churn and explain key drivers using supervised learning and disciplined validation.",
    tags: ["Classification", "Telecom", "Modeling"],
  },
  {
    repo: "Customer-Segmentation-Using-RFM-Analysis-for-Online-Retail",
    title: "Customer Segmentation Using RFM (Online Retail)",
    subtitle: "Segmentation",
    image: "./assets/projects/customer-segmentation-using-rfm-online-retail.jpg",
    blurb:
      "RFM-based segmentation for online retail with actionable cohorts and customer value insights.",
    tags: ["Segmentation", "RFM", "Analytics"],
  },
  {
    repo: "Investment-Analysis-for-an-Asset-Management-Company",
    title: "Investment Analysis for an Asset Management Company",
    subtitle: "Finance Analytics",
    image: "./assets/projects/investment-analysis-for-an-asset-management-company.jpg",
    blurb:
      "Investment dataset analysis with clear narratives, risk/return framing, and decision-ready outputs.",
    tags: ["Analytics", "Finance", "Storytelling"],
  },
  {
    repo: "Lending-Club-Project---Data-Analysis-for-a-consumer-finance-company",
    title: "Lending Club Risk Analytics (Consumer Finance)",
    subtitle: "Risk Analytics",
    image: "./assets/projects/lending-club-risk-analytics-consumer-finance.jpg",
    blurb:
      "Loan default risk analysis using structured EDA, feature engineering, and domain-driven insights.",
    tags: ["Risk", "Finance", "EDA"],
  },
  {
    repo: "House-Price-Prediction-Project-for-a-US-based-housing-company",
    title: "House Price Prediction (US Housing)",
    subtitle: "Regression Modeling",
    image: "./assets/projects/house-price-prediction-us-housing.jpg",
    blurb:
      "Regression modeling for home price prediction with preprocessing, baselines, and model evaluation.",
    tags: ["Regression", "Housing", "ML"],
  },
  {
    repo: "Car-Price-Prediction-Model-for-an-automobile-consulting-company",
    title: "Car Price Prediction (Auto Consulting)",
    subtitle: "Regression Modeling",
    image: "./assets/projects/car-price-prediction-auto-consulting.jpg",
    blurb:
      "End-to-end regression project for automobile pricing with robust feature engineering and evaluation.",
    tags: ["Regression", "Automotive", "ML"],
  },
  {
    repo: "Syntactic-Processing-POS-Tagger",
    title: "Syntactic Processing: POS Tagger",
    subtitle: "NLP",
    image: "./assets/projects/syntactic-processing-pos-tagger.jpg",
    blurb:
      "Part-of-speech tagging with probabilistic/NLP techniques and careful evaluation on sequence data.",
    tags: ["NLP", "POS Tagging", "Sequence Models"],
  },
  {
    repo: "Building-a-chatbot-using-RASA-plus-Deployment",
    title: "Enterprise Chatbot Using RASA",
    subtitle: "Chatbot",
    image: "./assets/projects/enterprise-chatbot-using-rasa-with-deployment.jpg",
    blurb:
      "Chatbot built with RASA NLU + dialogue management, packaged for deployment with practical intents/entities design.",
    tags: ["Chatbot", "RASA", "NLU"],
  },
  {
    repo: "Numerical_TicTacToe_Agent_using_Reinforcement_Learning",
    title: "Reinforcement Learning Agent: Numerical Tic‑Tac‑Toe",
    subtitle: "Reinforcement Learning",
    image: "./assets/projects/reinforcement-learning-agent-numerical-tic-tac-toe.jpg",
    blurb:
      "An RL agent that learns an effective policy for Numerical Tic‑Tac‑Toe with exploration/exploitation tradeoffs.",
    tags: ["Reinforcement Learning", "Agent", "MDP"],
  },
  {
    repo: "Deep-RL-Project---Maximize-total-profits-earned-by-cab-driver",
    title: "Deep RL: Maximize Cab Driver Profit",
    subtitle: "Deep Reinforcement Learning",
    image: "./assets/projects/deep-rl-maximize-cab-driver-profit.jpg",
    blurb:
      "Deep reinforcement learning for sequential decision-making to maximize long-term profit under constraints.",
    tags: ["Deep RL", "DQN", "Optimization"],
  },
  {
    repo: "Deep_Learning_Hand_Gesture_Recognition_Project",
    title: "Hand Gesture Recognition (Deep Learning)",
    subtitle: "Computer Vision",
    image: "./assets/projects/hand-gesture-recognition-deep-learning.jpg",
    blurb:
      "Hand gesture recognition using deep learning and computer vision preprocessing for robust classification.",
    tags: ["Computer Vision", "Deep Learning", "Classification"],
  },
  {
    repo: "Cross_Platform_Product_Mapping_Algorithm_for_Products",
    title: "Cross‑Platform Product Mapping Algorithm",
    subtitle: "Entity Matching",
    image: "./assets/projects/cross-platform-product-mapping-algorithm.jpg",
    blurb:
      "Product matching/mapping across platforms using similarity features and scalable matching logic.",
    tags: ["Entity Matching", "Similarity", "Data Quality"],
  },
];

function $(id) {
  return document.getElementById(id);
}


async function copyToClipboard(text) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    // Fallback for older environments
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.left = "-9999px";
    document.body.appendChild(ta);
    ta.focus();
    ta.select();
    const ok = document.execCommand("copy");
    document.body.removeChild(ta);
    return ok;
  }
}

function ogImageForRepo(repo) {
  // GitHub OpenGraph preview images
  // https://opengraph.githubassets.com/<any-token>/<owner>/<repo>
  return `https://opengraph.githubassets.com/1/${GITHUB_USER}/${encodeURIComponent(repo)}`;
}

function repoUrl(repo) {
  return `https://github.com/${GITHUB_USER}/${repo}`;
}

async function repoExists(repo) {
  try {
    const res = await fetch(`https://api.github.com/repos/${GITHUB_USER}/${repo}`, {
      headers: { Accept: "application/vnd.github+json" },
    });
    // Only hide when we can confidently confirm non-existence.
    // Some networks block/rate-limit GitHub API and return non-200 statuses.
    if (res.status === 404) return false;
    return true;
  } catch {
    // If GitHub is blocked/offline, keep the card rather than showing nothing.
    return true;
  }
}

async function renderFeaturedProjects() {
  const grid = $("projectGrid");
  if (!grid) return;
  grid.innerHTML = "";

  // Strict mode: only show projects that (a) are in the resume list and (b) exist as repos.
  const existence = await Promise.all(resumeProjects.map(async (p) => ({ p, ok: await repoExists(p.repo) })));
  const projects = existence.filter((x) => x.ok).map((x) => x.p);

  for (let i = 0; i < projects.length; i++) {
    const p = projects[i];
    const card = document.createElement("article");
    // Use uniform sizing for all project cards
    card.className = "project-card";

    const media = document.createElement("div");
    media.className = "project-media";

    const img = document.createElement("img");
    img.className = "project-img";
    img.alt = `${p.title} preview`;
    img.loading = "lazy";
    img.decoding = "async";
    img.referrerPolicy = "no-referrer";
    img.src = p.image || ogImageForRepo(p.repo);
    media.style.setProperty("--project-img-url", `url('${img.src.replaceAll("'", "%27")}')`);

    img.onerror = () => {
      img.onerror = null;
      const fallback = `data:image/svg+xml,${encodeURIComponent(
        `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#00d4ff"/><stop offset="1" stop-color="#ffb020"/></linearGradient></defs><rect width="1200" height="630" fill="#0b1020"/><circle cx="240" cy="220" r="200" fill="url(#g)" opacity="0.22"/><circle cx="960" cy="200" r="260" fill="url(#g)" opacity="0.12"/><text x="80" y="360" fill="#ffffff" font-family="Arial" font-size="56" font-weight="700">${escapeXml(
          p.title
        )}</text></svg>`
      )}`;
      img.src = fallback;
      media.style.setProperty("--project-img-url", `url('${fallback.replaceAll("'", "%27")}')`);
    };

    media.appendChild(img);

    const body = document.createElement("div");
    body.className = "project-body";
    body.innerHTML = `
      <div class="project-title">
        <h3>${escapeHtml(p.title)}</h3>
        <div class="project-meta">${escapeHtml(p.subtitle || "Project")}</div>
      </div>
      <p class="project-desc">${escapeHtml(p.blurb || "Project details coming from GitHub…")}</p>
      <div class="chips">${(p.tags || []).map((t) => `<span class="chip">${escapeHtml(t)}</span>`).join("")}</div>
      <div class="project-actions">
        <a class="btn btn-secondary" href="${repoUrl(p.repo)}" target="_blank" rel="noreferrer">
          <span class="btn-ico" aria-hidden="true">↗</span>
          GitHub
        </a>
      </div>
    `;

    card.appendChild(media);
    card.appendChild(body);
    grid.appendChild(card);
  }
}

function escapeHtml(str) {
  return String(str ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function escapeXml(str) {
  return String(str ?? "").replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
}

// Repo list fetching removed on purpose (strictly show only resume-listed projects).

// The website intentionally does NOT list repositories beyond the resume project list.

function pickKeywordsFromText(text) {
  const dictionary = [
    "python",
    "pyspark",
    "pandas",
    "numpy",
    "scikit-learn",
    "sklearn",
    "tensorflow",
    "keras",
    "pytorch",
    "nlp",
    "computer vision",
    "opencv",
    "sql",
    "postgresql",
    "mysql",
    "aws",
    "sagemaker",
    "lambda",
    "s3",
    "tableau",
    "matplotlib",
    "seaborn",
    "rag",
    "retrieval",
    "llm",
    "deep learning",
    "machine learning",
    "statistics",
    "data science",
    "classification",
    "regression",
    "clustering",
    "anomaly",
    "fraud",
  ];

  const lower = text.toLowerCase();
  const found = new Map();

  for (const k of dictionary) {
    const present = lower.includes(k);
    if (present) {
      const label =
        k === "sklearn" ? "scikit-learn" : k.replaceAll(/\b\w/g, (m) => m.toUpperCase()).replaceAll("Nlp", "NLP");
      found.set(label, (found.get(label) || 0) + 1);
    }
  }

  // naive frequency-based tags from resume text as well
  const tokens = lower
    .replaceAll(/[^a-z0-9+.#\s-]/g, " ")
    .split(/\s+/g)
    .filter((t) => t.length >= 4 && t.length <= 20);

  const stop = new Set([
    "with",
    "from",
    "that",
    "this",
    "have",
    "will",
    "work",
    "data",
    "machine",
    "learning",
    "experience",
    "project",
    "projects",
    "using",
    "model",
    "models",
    "analysis",
    "engineer",
    "science",
    "skills",
    "tools",
    "framework",
    "frameworks",
    "years",
    "team",
    "teams",
  ]);

  const freq = new Map();
  for (const t of tokens) {
    if (stop.has(t)) continue;
    freq.set(t, (freq.get(t) || 0) + 1);
  }

  const top = [...freq.entries()]
    .sort((a, b) => b[1] - a[1])
    .slice(0, 10)
    .map(([t]) => t.replaceAll(/\b\w/g, (m) => m.toUpperCase()));

  for (const w of top) {
    if (!found.has(w) && found.size < 18) found.set(w, 1);
  }

  return [...found.keys()].slice(0, 18);
}

// Resume parsing removed (no PDF parser UI/errors; resume content is curated from the DOCX instead).

function initSmoothScroll() {
  document.addEventListener("click", (e) => {
    const a = e.target.closest("a[href^=\"#\"]");
    if (!a) return;
    const href = a.getAttribute("href");
    if (!href || href === "#") return;
    const el = document.querySelector(href);
    if (!el) return;
    e.preventDefault();
    el.scrollIntoView({ behavior: "smooth", block: "start" });
  });
}

function initContactForm() {
  const form = $("contactForm");
  if (!form) return;
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const fd = new FormData(form);
    const name = String(fd.get("name") || "").trim();
    const email = String(fd.get("email") || "").trim();
    const message = String(fd.get("message") || "").trim();

    const subject = encodeURIComponent(`Portfolio inquiry - ${name || "Hello"}`);
    const body = encodeURIComponent(
      `Hi Chaitanya,\n\n${message}\n\n- ${name}\n${email ? email : ""}`.trim()
    );
    window.location.href = `mailto:cdcchaudhari@gmail.com?subject=${subject}&body=${body}`;
    // Reset form immediately and clear all values
    form.reset();
    // Force clear all input fields to prevent browser cache
    const inputs = form.querySelectorAll('input, textarea');
    inputs.forEach(input => {
      input.value = '';
      input.blur();
    });
  });
}

function initCopyButtons() {
  const handler = async (btn) => {
    const email = btn.getAttribute("data-email");
    if (!email) return;
    const ok = await copyToClipboard(email);
    const old = btn.textContent;
    btn.textContent = ok ? "Copied" : "Copy failed";
    setTimeout(() => (btn.textContent = old), 1000);
  };

  const b1 = $("copyEmail");
  const b2 = $("copyEmail2");
  b1 && b1.addEventListener("click", () => handler(b1));
  b2 && b2.addEventListener("click", () => handler(b2));
}

function initTheme() {
  const themeToggle = document.getElementById("themeToggle");
  if (!themeToggle) return;

  // Check for saved theme preference or default to dark
  let savedTheme = localStorage.getItem("theme");
  if (!savedTheme) {
    savedTheme = "dark";
    localStorage.setItem("theme", "dark");
  }
  document.documentElement.setAttribute("data-theme", savedTheme);
  updateThemeIcon(savedTheme);

  themeToggle.addEventListener("click", () => {
    const currentTheme = document.documentElement.getAttribute("data-theme");
    const newTheme = currentTheme === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", newTheme);
    localStorage.setItem("theme", newTheme);
    updateThemeIcon(newTheme);
  });
}

function updateThemeIcon(theme) {
  const icon = document.querySelector(".theme-toggle-icon");
  if (!icon) return;
  icon.textContent = theme === "dark" ? "☀️" : "🌙";
}

function init() {
  initSmoothScroll();
  initCopyButtons();
  initContactForm();
  initTheme();

  renderFeaturedProjects();

  // no "load more repos" on purpose
}

document.addEventListener("DOMContentLoaded", init);


