// Home page "My journey" milestones, oldest first.
// Every line is drawn from src/content/{education,experience,about}.ts; edit freely.

export type JourneyKind = "education" | "work";

export interface JourneyMilestone {
  year: string;
  kind: JourneyKind;
  title: string;
  org: string;
  /** A few words: just what it was, no outcomes. */
  blurb: string;
  href: string;
  /** Marks the current role; its node keeps pulsing. */
  current?: boolean;
}

export const journey: JourneyMilestone[] = [
  {
    year: "2016",
    kind: "education",
    title: "Bachelor of Engineering",
    org: "R.V. College of Engineering · Mechanical",
    blurb: "Mechanical engineering foundations.",
    href: "/education",
  },
  {
    year: "2020",
    kind: "work",
    title: "Robotics Software Engineer",
    org: "Jetbrain Robotics",
    blurb: "SLAM and motion planning for mobile robots.",
    href: "/experience",
  },
  {
    year: "2021",
    kind: "work",
    title: "Freelance Data Scientist",
    org: "GreyNodes",
    blurb: "A/B testing and demand forecasting.",
    href: "/experience",
  },
  {
    year: "2022",
    kind: "education",
    title: "Master of Science",
    org: "Chalmers · Complex Adaptive Systems",
    blurb: "Machine learning, AI and robotics.",
    href: "/education",
  },
  {
    year: "Jan 2024",
    kind: "work",
    title: "Master Thesis",
    org: "Volvo Group",
    blurb: "GenAI tool for analysing vehicle log data.",
    href: "/experience",
  },
  {
    year: "Jun 2024",
    kind: "work",
    title: "Summer Intern",
    org: "Volvo Group",
    blurb: "Driver-behaviour insights from truck telemetry.",
    href: "/experience",
  },
  {
    year: "Sep 2024",
    kind: "work",
    title: "Data Scientist",
    org: "Volvo Group",
    blurb: "Enterprise ML and GenAI systems.",
    href: "/experience",
    current: true,
  },
];
