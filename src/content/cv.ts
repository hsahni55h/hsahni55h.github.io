// © 2024-2026 Himanshu Sahni. Licensed under CC BY-NC 4.0.
// https://github.com/hsahni55h/hsahni55h.github.io — Attribution required.

// CV selection. Everything is pulled from the other content files, so the
// portfolio stays the single source of truth. Edit this file to choose what
// goes on the CV (/cv and the generated PDF).
//
// Bullets are picked by their 0-based index in the source file. Omit
// `bullets` to include all of them, or pass [] to show the heading only.

import { siteConfig } from "./site";
import { experiences } from "./experience";
import { projects } from "./projects";
import { skills, type SkillCategory } from "./skills";
import { education } from "./education";

interface CvExperienceSelection {
  /** `id` from experience.ts. */
  id: string;
  bullets?: number[];
  /** CV-only wording that replaces the selected bullets (the site keeps its own). */
  cvBullets?: string[];
  /** Sub-projects (e.g. Warranty AI, DDE), by index in the role's `projects`. */
  projects?: {
    index: number;
    description?: boolean;
    /** CV-only description, used instead of the project's own. */
    cvDescription?: string;
    bullets?: number[];
    /** CV-only wording that replaces the selected bullets (the site keeps its own). */
    cvBullets?: string[];
  }[];
}

interface CvSkillSelection {
  id: SkillCategory["id"];
  /** Shorter row label for the CV; defaults to the category title. */
  label?: string;
  items?: string[];
}

interface CvProjectSelection {
  /** `id` from projects.ts. */
  id: string;
  /** Show the project's `summary` as a short lead paragraph. */
  description?: boolean;
  bullets?: number[];
  /** CV-only lead paragraph, used instead of the project's `summary`. */
  cvSummary?: string;
  /** Short "what it is" descriptor shown after the project name. */
  cvTagline?: string;
  /** CV-only wording that replaces the selected bullets (the site keeps its own). */
  cvBullets?: string[];
}

export const cvConfig = {
  /** Shown in the CV contact line (rendered client-side only, and in the PDF). Leave empty to hide. */
  phone: "+46 76 553 12 14",
  showGithub: false,
  /** Target roles, shown under the name. */
  headline: "AI Engineer · ML Engineer · Data Scientist",
  // Lead paragraph under the contact line. Left empty (hidden) for now; add text to show it.
  summary:
    "AI Engineer with 4+ years of experience building and deploying GenAI, agentic and predictive ML solutions end to end, from system architecture to production and lifecycle operations. Skilled in machine learning, statistical modelling, LLMs and multi-agent systems, with a focus on solutions that adapt as business needs evolve. Always learning and keen to apply the latest AI developments to create real impact for the business and the people who use its products.",
  /**
   * Skill rows, one per category from skills.ts, in this order. `items` picks a
   * subset (names must match skills.ts); omit it to list every item.
   */
  skills: [
    { id: "languages" },
    {
      id: "genai",
      label: "GenAI",
      items: [
        "LangChain",
        "LangGraph",
        "AutoGen",
        "MCP",
        "RAG",
        "Prompt engineering",
        "LLM evaluation",
      ],
    },
    {
      id: "ml",
      label: "ML & Data Science",
      items: [
        "PyTorch",
        "TensorFlow",
        "scikit-learn",
        "XGBoost",
        "statsmodels",
        "Nixtla",
      ],
    },
    {
      id: "data",
      label: "Data & Cloud",
      items: [
        "Azure Databricks",
        "Unity Catalog",
        "PySpark",
        "Azure Functions",
        "Azure Service Bus",
        "AWS",
      ],
    },
    {
      id: "devops",
      items: [
        "MLflow",
        "Docker",
        "Terraform",
        "Azure DevOps",
        "GitHub Actions",
        "pytest",
      ],
    },
    {
      id: "software",
      items: ["FastAPI", "Flask", "REST APIs", "React", "TypeScript"],
    },
  ] as CvSkillSelection[],
  experience: [
    {
      id: "volvo-data-scientist",
      projects: [
        {
          index: 0,
          description: true,
          cvDescription:
            "A claim evaluation platform combining ML models and GenAI agents across the warranty process. Used by global and market warranty managers; live for Volvo Trucks and Renault Trucks, expanding across Volvo Group.",
          cvBullets: [
            "Building feature engineering, model training and registration pipelines in Azure Databricks with PySpark, SQL, Unity Catalog and MLflow, including precomputed features for low-latency inference.",
            "Developing resilient real-time and batch processing on Azure Functions and Service Bus, with queue-driven workflows.",
            "Owning deployments across dev, QA and prod: CI/CD, configuration-driven releases, and environment/DB alignment.",
            "Connecting AI services to enterprise and on-prem claim-handling systems.",
            "Setting up logging, monitoring and tracing for audit-ready data flows and faster troubleshooting in production.",
          ],
        },
        {
          index: 1,
          description: true,
          cvBullets: [
            "Built and deployed a Weibull analysis tool with a single configurable interface, replacing a manual multi-step process and cutting analysis time from 20–30 minutes to 1–2 minutes.",
            "Iterated on data science and GenAI prototypes as business needs evolved, then delivered a working MVP.",
            "Worked with senior management, quality case managers, quality champions and consultants to turn requirements into data-driven solutions, iterating on their feedback.",
          ],
        },
      ],
    },
    {
      id: "jetbrain-robotics",
      cvBullets: [
        "Developed SLAM and motion planning for mobile robots using sensor fusion of LiDAR, IMU, sonar and wheel odometry.",
        "Ported the navigation stack from ROS to ROS 2 (SLAM Toolbox, Nav2), with Docker and shell-script automation.",
        "Tested navigation in AWS RoboMaker and Gazebo with custom URDF sensor models, then deployed to real robots.",
      ],
    },
  ] as CvExperienceSelection[],
  projects: [
    {
      id: "genai-launchpad",
      description: true,
      cvSummary:
        "A forkable Python starter kit for production-ready GenAI backends, so teams stop rebuilding the same plumbing.",
      cvBullets: [
        "Multi-agent orchestration with Pydantic AI: an LLM router plus parallel fan-out, with typed, structured outputs.",
        "RAG ingestion behind swappable interfaces; Redis and PostgreSQL memory keep application instances stateless.",
        "MCP in both directions, OpenTelemetry tracing with Arize Phoenix, and a non-root multi-stage Docker image.",
      ],
    },
    {
      id: "mcp-toolkit",
      description: true,
      cvSummary:
        "A plug-and-play Python package for building MCP-based AI agents without the usual boilerplate.",
      cvBullets: [
        "Unified clients for OpenAI, Gemini, Claude and LangChain, so providers swap through one interface.",
        "Automated server lifecycle, tool discovery and the tool-calling loop; one agent connects to multiple MCP servers.",
      ],
    },
  ] as CvProjectSelection[],
  /** Institutions from education.ts, in this order. */
  education: [
    "Chalmers University of Technology",
    "R.V. College of Engineering",
  ],
};

function pick<T>(items: T[] | undefined, indices?: number[]): T[] {
  if (!items) return [];
  return indices
    ? indices.flatMap((i) => (items[i] === undefined ? [] : [items[i]]))
    : items;
}

const MONTHS: Record<string, string> = {
  January: "Jan",
  February: "Feb",
  March: "Mar",
  April: "Apr",
  June: "Jun",
  July: "Jul",
  August: "Aug",
  September: "Sep",
  October: "Oct",
  November: "Nov",
  December: "Dec",
};

/** "September 2024 – Present" → "Sep 2024 – Present". */
function shortPeriod(period?: string) {
  return (period ?? "").replace(/\b[A-Z][a-z]+\b/g, (m) => MONTHS[m] ?? m);
}

function hostOf(url: string) {
  return url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");
}

export interface CvEntry {
  title: string;
  role?: string;
  location?: string;
  period: string;
  /** e.g. "In progress", shown muted after the title. */
  status?: string;
  /** Short descriptor shown after the title (projects). */
  tagline?: string;
  /** Portfolio page with the full write-up, shown right-aligned on the title line. */
  details?: string;
  /** Repository link, shown right-aligned on the title line. */
  link?: { href: string; label: string };
  description?: string;
  bullets: string[];
  groups?: { title: string; description?: string; bullets: string[] }[];
}

const website = "https://hsahni55h.github.io";

export function getCv() {
  const experience: CvEntry[] = cvConfig.experience.flatMap((sel) => {
    const e = experiences.find((x) => x.id === sel.id);
    if (!e) return [];
    const groups = sel.projects?.flatMap((p) => {
      const proj = e.projects?.[p.index];
      if (!proj) return [];
      return [
        {
          title: proj.title,
          description: p.description
            ? (p.cvDescription ?? proj.description)
            : undefined,
          bullets: p.cvBullets ?? pick(proj.bullets, p.bullets),
        },
      ];
    });
    return [
      {
        title: e.company,
        role: e.role,
        location: e.location,
        period: shortPeriod(e.period),
        bullets: sel.cvBullets ?? pick(e.bullets, sel.bullets),
        groups,
      },
    ];
  });

  const projectEntries: CvEntry[] = cvConfig.projects.flatMap((sel) => {
    const p = projects.find((x) => x.id === sel.id);
    return p
      ? [
          {
            title: p.title,
            period: shortPeriod(p.period),
            tagline: sel.cvTagline,
            details: `${website}/projects#${p.id}`,
            link: p.github ? { href: p.github, label: "GitHub" } : undefined,
            description: sel.description
              ? (sel.cvSummary ?? p.summary)
              : undefined,
            bullets: sel.cvBullets ?? pick(p.bullets, sel.bullets),
          },
        ]
      : [];
  });

  const educationEntries: CvEntry[] = cvConfig.education.flatMap((name) => {
    const ed = education.find((x) => x.institution === name);
    return ed
      ? [
          {
            title: ed.institution,
            role: `${ed.degree} in ${ed.field}`,
            location: ed.location,
            period: ed.period,
            bullets: [],
          },
        ]
      : [];
  });

  const skillRows = cvConfig.skills.flatMap((sel) => {
    const c = skills.find((x) => x.id === sel.id);
    if (!c) return [];
    const all = c.groups.flatMap((g) => g.items);
    const items = sel.items ? sel.items.filter((i) => all.includes(i)) : all;
    return [{ label: sel.label ?? c.title, value: items.join(", ") }];
  });

  const contacts = [
    ...(cvConfig.phone
      ? [
          {
            kind: "phone" as const,
            label: cvConfig.phone,
            href: `tel:${cvConfig.phone.replace(/\s/g, "")}`,
          },
        ]
      : []),
    {
      kind: "email" as const,
      label: siteConfig.email,
      href: `mailto:${siteConfig.email}`,
    },
    { kind: "web" as const, label: hostOf(website), href: website },
    {
      kind: "linkedin" as const,
      label: hostOf(siteConfig.linkedin),
      href: siteConfig.linkedin,
    },
    ...(cvConfig.showGithub
      ? [
          {
            kind: "github" as const,
            label: hostOf(siteConfig.github),
            href: siteConfig.github,
          },
        ]
      : []),
  ];

  return {
    name: siteConfig.name,
    headline: cvConfig.headline,
    contacts,
    summary: cvConfig.summary,
    skillRows,
    experience,
    projects: projectEntries,
    education: educationEntries,
  };
}
