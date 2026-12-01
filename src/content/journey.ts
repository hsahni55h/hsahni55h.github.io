// About page "My journey" milestones, oldest first.
// Every line is drawn from src/content/{education,experience}.ts; edit freely.

export type JourneyKind = "education" | "work";

export interface JourneyMilestone {
  year: string;
  kind: JourneyKind;
  title: string;
  org: string;
  /** Deep link to the matching Experience/Education entry. */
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
    href: "/education#bachelor",
  },
  {
    year: "2020",
    kind: "work",
    title: "Robotics Software Engineer",
    org: "Jetbrain Robotics",
    href: "/experience#jetbrain-robotics",
  },
  {
    year: "2021",
    kind: "work",
    title: "Freelance Data Scientist",
    org: "GreyNodes",
    href: "/experience#greynodes",
  },
  {
    year: "2022",
    kind: "education",
    title: "Master of Science",
    org: "Chalmers · Complex Adaptive Systems",
    href: "/education#msc",
  },
  {
    year: "Jan 2024",
    kind: "work",
    title: "Master Thesis",
    org: "Volvo Group",
    href: "/experience#volvo-master-thesis",
  },
  {
    year: "Jun 2024",
    kind: "work",
    title: "Summer Intern",
    org: "Volvo Group",
    href: "/experience#volvo-summer-intern",
  },
  {
    year: "Sep 2024",
    kind: "work",
    title: "Data Scientist",
    org: "Volvo Group",
    href: "/experience#volvo-data-scientist",
    current: true,
  },
];
