import { assetUrl } from "../lib/assets";

export type Accent = "cyan" | "violet" | "emerald" | "amber";

export interface NavItem {
  id: string;
  label: string;
}

export interface Stat {
  value: string;
  label: string;
}

export interface SkillGroup {
  title: string;
  blurb: string;
  icon: "code" | "brain" | "data" | "server";
  accent: Accent;
  skills: string[];
}

export interface ProjectMetric {
  value: string;
  label: string;
}

export interface ProjectLink {
  label: string;
  href: string;
  type: "github";
}

export interface Project {
  id: "maritime" | "churn" | "retail" | "robot";
  title: string;
  tagline: string;
  year: string;
  categories: string[];
  overview: string;
  metrics: ProjectMetric[];
  highlights: string[];
  tech: string[];
  accent: Accent;
  links?: ProjectLink[];
}

export interface Award {
  title: string;
  tag: string;
  description: string;
  year: string;
  icon: "trophy" | "users";
}

export const navItems: NavItem[] = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "highlights", label: "Highlights" },
  { id: "contact", label: "Contact" },
];

export const profile = {
  name: "Shrawan Lilakant Patil",
  shortName: "Shrawan Patil",
  role: "AI / ML Engineer",
  location: "Pune, Maharashtra, India",
  email: "shrawanpatil0@gmail.com",
  phone: "+91 70576 22030",
  github: "https://github.com/ShrawanPatil1",
  githubHandle: "ShrawanPatil1",
  linkedin: "https://linkedin.com/in/shrawan-patil-565415288/",
  linkedinHandle: "in/shrawan-patil-565415288",
  resume: assetUrl("resume.pdf"),
  availability: "Open to AI/ML & CV roles · 2026",
  headline: "Building AI systems that ship.",
  intro:
    "I'm a final-year B.Tech Computer Science (AI & ML) student and QCFI–CCQC 2025 Gold Medalist. I take machine learning from messy data and cross-validated models to APIs, dashboards, and working hardware.",
};

export const heroStats: Stat[] = [
  { value: "0.841", label: "Test ROC-AUC · churn model" },
  { value: "1.07M", label: "Transactions analyzed · retail" },
  { value: "4", label: "End-to-end AI/ML builds" },
  { value: "2025", label: "QCFI–CCQC Gold Medalist" },
];

export const focusAreas = [
  {
    title: "Applied Machine Learning",
    description:
      "Preprocessing pipelines, 5-fold cross-validation, held-out evaluation, and plain-language feature interpretation.",
    icon: "brain" as const,
    accent: "cyan" as Accent,
  },
  {
    title: "Computer Vision",
    description:
      "YOLOv8 tiled inference, custom global NMS, OpenCV image pipelines, and geospatial visualization on real imagery.",
    icon: "eye" as const,
    accent: "violet" as Accent,
  },
  {
    title: "Production & Interfaces",
    description:
      "FastAPI services with Pydantic validation, Docker packaging, Django and Streamlit dashboards, and embedded C control.",
    icon: "server" as const,
    accent: "emerald" as Accent,
  },
];

export const skillGroups: SkillGroup[] = [
  {
    title: "Languages & Core",
    blurb: "Clean, reliable code — from analysis scripts to services.",
    icon: "code",
    accent: "cyan",
    skills: [
      "Python (OOP, APIs)",
      "SQL (DDL, DML, DQL)",
      "Joins & aggregates",
      "Query optimization",
      "Embedded C",
      "File handling",
      "Exception handling",
    ],
  },
  {
    title: "ML & Computer Vision",
    blurb: "From baseline models to held-out evaluation.",
    icon: "brain",
    accent: "violet",
    skills: [
      "scikit-learn",
      "Logistic Regression",
      "Random Forest",
      "HistGradientBoosting",
      "Cross-validation",
      "Feature engineering",
      "ROC-AUC & F1",
      "YOLOv8",
      "OpenCV",
      "Tiled inference",
      "Global NMS",
    ],
  },
  {
    title: "Data & Analytics",
    blurb: "Cleaning, exploring, and explaining real-world data.",
    icon: "data",
    accent: "emerald",
    skills: [
      "Pandas",
      "NumPy",
      "Matplotlib",
      "Plotly",
      "Streamlit",
      "RFM segmentation",
      "Rasterio",
      "GeoJSON",
      "GIS mapping",
    ],
  },
  {
    title: "Web, MLOps & Hardware",
    blurb: "Wrapping models in usable interfaces and devices.",
    icon: "server",
    accent: "amber",
    skills: [
      "FastAPI",
      "Pydantic",
      "Docker",
      "REST APIs",
      "Django",
      "Joblib",
      "Git & GitHub",
      "ESP32-CAM",
      "Arduino IDE",
    ],
  },
];

export const projects: Project[] = [
  {
    id: "maritime",
    title: "Maritime Domain Awareness System",
    tagline:
      "Ship detection for large satellite images with tiled YOLOv8 inference, global NMS, and an interactive geospatial dashboard.",
    year: "2025",
    categories: ["Computer Vision", "Geospatial"],
    overview:
      "An end-to-end ship-detection system built for large satellite imagery. Images are tiled for inference, detections are merged across tile boundaries with custom global non-maximum suppression, and results are mapped alongside nearby AIS vessel data in a Django dashboard.",
    metrics: [
      { value: "512 px", label: "Tiles with 128 px overlap" },
      { value: "0.45", label: "Global NMS IoU threshold" },
      { value: "YOLOv8n", label: "Mixed-precision training" },
    ],
    highlights: [
      "Built an end-to-end ship-detection pipeline for large satellite images using YOLOv8 and OpenCV, tiling inputs into 512×512 patches with 128 px overlap.",
      "Implemented custom global non-maximum suppression (IoU 0.45) to merge detections across tile boundaries, and configured YOLOv8n training (512 px, mixed precision, early stopping on a 4 GB GPU) with reusable training and inference CLI scripts.",
      "Built a Django dashboard for image upload, inference, confidence-scored detections, GeoJSON export to an interactive Leaflet map, and nearest-vessel AIS matching with Pandas.",
    ],
    tech: [
      "Python",
      "YOLOv8",
      "OpenCV",
      "Django",
      "Pandas",
      "Rasterio",
      "GeoJSON",
      "Leaflet.js",
    ],
    accent: "cyan",
    links: [
      {
        label: "View repository",
        href: "https://github.com/ShrawanPatil1/mda_project",
        type: "github",
      },
    ],
  },
  {
    id: "churn",
    title: "Customer Churn Prediction",
    tagline:
      "End-to-end ML pipeline with cross-validated model selection, explainable drivers, and a Dockerized FastAPI service.",
    year: "2026",
    categories: ["Machine Learning", "MLOps"],
    overview:
      "A complete classical ML workflow on the IBM Telco Customer Churn dataset: cleaning, a scikit-learn preprocessing pipeline, 5-fold cross-validated model comparison, held-out evaluation, churn-driver analysis, and a containerized REST API for single and batch scoring.",
    metrics: [
      { value: "0.841", label: "Held-out ROC-AUC" },
      { value: "0.783", label: "Recall on churners" },
      { value: "7,043", label: "Customers scored" },
    ],
    highlights: [
      "Built an end-to-end pipeline on 7,043 customers and 19 features with scikit-learn preprocessing (median/mode imputation, standard scaling, one-hot encoding) and a stratified 80/20 split.",
      "Benchmarked Logistic Regression, Random Forest, and HistGradientBoosting with 5-fold cross-validation; selected Logistic Regression (0.846 CV ROC-AUC) after reaching 0.841 test ROC-AUC, 0.783 recall, and 0.614 F1 with class-balanced training.",
      "Analyzed top churn drivers (tenure, contract type, fiber-optic internet, monthly charges) and served predictions through a FastAPI REST API with Pydantic validation, packaged with Joblib and Docker.",
    ],
    tech: [
      "Python",
      "Pandas",
      "scikit-learn",
      "FastAPI",
      "Pydantic",
      "Docker",
      "Joblib",
      "Matplotlib",
    ],
    accent: "violet",
  },
  {
    id: "retail",
    title: "Online Retail Analytics Pipeline",
    tagline:
      "Reproducible analytics on 1.07M retail transactions with RFM segmentation, automated reports, and a Streamlit dashboard.",
    year: "2026",
    categories: ["Data Analytics", "Dashboard"],
    overview:
      "A modular analytics pipeline over the UCI Online Retail II dataset. It downloads and cleans raw workbooks, engineers revenue and time features, computes RFM customer segments, exports charts and a Markdown report, and serves everything through a filterable Streamlit + Plotly dashboard.",
    metrics: [
      { value: "776,641", label: "Clean transaction rows" },
      { value: "£17.07M", label: "Revenue analyzed" },
      { value: "5,861", label: "Customers segmented" },
    ],
    highlights: [
      "Automated ingestion, cleaning, and feature engineering across two workbook sheets (1,067,371 raw rows → 776,641 clean transactions) with configurable removal rules.",
      "Built RFM segmentation (Champion, Loyal, Potential Loyalist, Needs Attention) and business summaries covering revenue, orders, average order value, top products, countries, and weekday trends.",
      "Delivered Matplotlib figures, a Markdown report, JSON metrics, and a Streamlit + Plotly dashboard with sidebar filters, sortable tables, and download buttons; covered the pipeline with pytest.",
    ],
    tech: [
      "Python",
      "Pandas",
      "NumPy",
      "Matplotlib",
      "Plotly",
      "Streamlit",
      "PyYAML",
      "pytest",
    ],
    accent: "emerald",
  },
  {
    id: "robot",
    title: "ESP32-CAM Robotic Sorting Arm",
    tagline:
      "A real-time robotic arm that detects colored objects with OpenCV and sorts them automatically.",
    year: "2025",
    categories: ["Computer Vision", "Embedded Systems"],
    overview:
      "A hardware + vision project that automates manual color sorting. An ESP32-CAM streams camera input to a Python/OpenCV detection loop, and Embedded C firmware on the microcontroller drives the arm's motors to pick and place each object.",
    metrics: [
      { value: "Real-time", label: "Color detection" },
      { value: "ESP32-CAM", label: "Camera + controller" },
      { value: "Embedded C", label: "Motor actuation" },
    ],
    highlights: [
      "Built an ESP32-CAM robotic arm that detects and sorts colored objects in real time using OpenCV and Python, automating a manual sorting task.",
      "Programmed motor control and arm movement in Embedded C (Arduino IDE), integrating camera input, vision, and actuators into one end-to-end system.",
    ],
    tech: ["Python", "OpenCV", "Embedded C", "Arduino IDE", "ESP32-CAM"],
    accent: "amber",
  },
];

export const education = {
  institution: "HIT, DBATU University",
  location: "Chh. Sambhajinagar, Maharashtra",
  degree: "B.Tech, Computer Science & Engineering (AI & ML)",
  period: "2022 – 2026 · Pursuing",
  cgpa: "7.0",
  coursework: [
    "Data Structures & Algorithms",
    "DBMS",
    "Machine Learning",
    "Computer Vision",
    "Python Programming",
  ],
};

export const awards: Award[] = [
  {
    title: "Gold Medal — QCFI–CCQC 2025",
    tag: "Industry 4.0",
    description:
      "Awarded for developing an industrial automation solution at the Quality Circle Forum of India convention.",
    year: "2025",
    icon: "trophy",
  },
  {
    title: "Vice-Captain — Team Hi-Tech Innovators",
    tag: "TIFAN 2025",
    description:
      "Served as Vice-Captain of Team Hi-Tech Innovators (Team ID SAETIFAN2025-011) in the TIFAN innovation challenge.",
    year: "2025",
    icon: "users",
  },
];

export const certifications = [
  "Entrepreneurship Development Program (EDP) · 2025",
  "Cisco Courses · 2025",
  "TIFAN — 2-time participant · 2024–2025",
];

export const activities = [
  "Avishkar Technical Presentation · 2024",
  "National-Level Workshop · 2024",
  "Thought Wrestling coding & problem-solving sessions",
];

export const languages = ["English — Fluent", "Marathi — Native", "Hindi — Fluent"];
