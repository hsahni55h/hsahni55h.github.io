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
  /** Sub-projects (e.g. Warranty AI, DDE), by index in the role's `projects`. */
  projects?: { index: number; description?: boolean; bullets?: number[] }[];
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
}

export const cvConfig = {
  /** Shown in the CV contact line (rendered client-side only, and in the PDF). Leave empty to hide. */
  phone: "+46 76 553 12 14",
  showGithub: false,
  /** Target roles, shown under the name. */
  headline: "AI Engineer · ML Engineer · Data Scientist",
  // TODO confirm: written from about.ts and experience.ts; replace with your own wording.
  summary:
    "Data Scientist at Volvo Group building enterprise machine learning and generative AI systems, from prototype to production. MSc in Complex Adaptive Systems from Chalmers, with a background in robotics and autonomous navigation.",
  /**
   * Skill rows, one per category from skills.ts, in this order. `items` picks a
   * subset (names must match skills.ts); omit it to list every item.
   */
  skills: [
    { id: "languages" },
    {
      id: "genai",
      label: "GenAI & Agents",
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
    {
      id: "robotics",
      label: "Robotics",
      items: [
        "ROS/ROS 2",
        "SLAM",
        "Gazebo",
        "Motion planning",
        "Autonomous navigation",
        "Sensor fusion",
      ],
    },
  ] as CvSkillSelection[],
  experience: [
    {
      id: "volvo-data-scientist",
      projects: [
        { index: 0, description: true },
        { index: 1, description: true },
      ],
    },
    { id: "jetbrain-robotics" },
  ] as CvExperienceSelection[],
  projects: [
    { id: "genai-launchpad", description: true, bullets: [2, 3, 4, 6] },
    { id: "mcp-toolkit", bullets: [0, 1, 3] },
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
  /** Repository link, shown right-aligned on the title line. */
  link?: { href: string; label: string };
  description?: string;
  bullets: string[];
  groups?: { title: string; description?: string; bullets: string[] }[];
}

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
          description: p.description ? proj.description : undefined,
          bullets: pick(proj.bullets, p.bullets),
        },
      ];
    });
    return [
      {
        title: e.company,
        role: e.role,
        location: e.location,
        period: shortPeriod(e.period),
        bullets: pick(e.bullets, sel.bullets),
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
            status: p.status,
            link: p.github
              ? { href: p.github, label: hostOf(p.github) }
              : undefined,
            description: sel.description ? p.summary : undefined,
            bullets: pick(p.bullets, sel.bullets),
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

  const website = "https://hsahni55h.github.io";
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
