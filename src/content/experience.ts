export interface ExperienceProject {
  title: string;
  /** Short overview shown above the bullets. */
  description?: string;
  bullets: string[];
}

export interface Experience {
  /** Stable key, used by the CV selection in cv.ts. */
  id: string;
  company: string;
  location: string;
  role: string;
  period: string;
  /** One-line impact summary shown while the timeline card is collapsed. */
  summary?: string;
  bullets?: string[];
  projects?: ExperienceProject[];
}

export const experiences: Experience[] = [
  {
    id: "volvo-data-scientist",
    company: "Volvo Group",
    location: "Gothenburg, Sweden",
    role: "Data Scientist",
    period: "September 2024 – Present",
    // TODO confirm: summary paraphrased from the projects below.
    summary:
      "Building ML and GenAI systems that support warranty and quality decisions across Volvo Group.",
    projects: [
      {
        title: "Warranty/Service Contracts AI — Volvo Trucks",
        description:
          "A claim evaluation platform combining rule-based checks, ML models and GenAI agents to support the warranty process end to end. Used by global and market warranty managers, live for Volvo Trucks and Renault Trucks, and being extended across Volvo Group.",
        bullets: [
          "Building feature engineering, model training and registration pipelines in Azure Databricks with PySpark, SQL, Unity Catalog and MLflow, including precomputed features for low-latency inference.",
          "Developing resilient real-time and batch processing on Azure Functions and Service Bus, with queue-driven workflows and retries.",
          "Owning deployments across dev, QA and prod: CI/CD, configuration-driven releases, and environment and database alignment.",
          "Connecting AI services to enterprise and on-prem claim-handling systems.",
          "Setting up logging, monitoring and tracing for audit-ready data flows and faster troubleshooting in production.",
        ],
      },
      {
        title: "Defect Detection and Elimination (DDE) — Volvo Penta",
        description:
          "An end-to-end defect detection system combining predictive modelling with GenAI root cause analysis to catch failures early and enable proactive action. Owned the data science, GenAI and backend development through to a working MVP.",
        bullets: [
          "Built and deployed a Weibull analysis tool with a single configurable interface, replacing a manual multi-step process and cutting analysis time from 20–30 minutes to 1–2 minutes.",
          "Built a series of data science and GenAI prototypes for the business to test as their needs evolved, then turned the selected prototype into a working MVP, including APIs and a frontend.",
          "Worked with senior management, quality case managers, quality champions and consultants to turn requirements into data-driven solutions, iterating on their feedback.",
        ],
      },
    ],
  },
  {
    id: "volvo-summer-intern",
    company: "Volvo Group",
    location: "Gothenburg, Sweden",
    role: "Summer Intern",
    period: "June 2024 – September 2024",
    // TODO confirm: summary paraphrased from the bullets below.
    summary:
      "Turned truck telemetry and GPS data into driver-behaviour insights for fuel and fleet efficiency.",
    bullets: [
      "Analysed real-world truck usage data, combining vehicle telemetry and GPS with variables such as terrain, load, temperature and location, to identify patterns in driver behaviour.",
      "Turned the findings into recommendations on driving patterns, aimed at improving fuel and fleet efficiency.",
    ],
  },
  {
    id: "volvo-master-thesis",
    company: "Volvo Group",
    location: "Gothenburg, Sweden",
    role: "Master Thesis Worker",
    period: "January 2024 – June 2024",
    // TODO confirm: summary paraphrased from the bullets below.
    summary:
      "Built a GenAI agent tool that analyses truck ECU logs through natural language.",
    bullets: [
      "Built a GenAI-powered analysis tool for the Powertrain department to analyse logged vehicle data from truck ECUs stored in MF4 files, enabling users to run complex analyses via natural-language interaction rather than manual data processing.",
      "Built agent-based architectures on open-source LLMs (Code Llama and Mixtral 8x7B) to analyse industrial log data.",
      "Designed prompt engineering methods for data interpretation, reasoning, code synthesis and visualisation.",
      "Collaborated with the team to develop and evaluate the tool, using standardised and custom metrics to assess accuracy, reliability, and effectiveness.",
    ],
  },
  {
    id: "chalmers-ta-avs",
    company: "Chalmers University of Technology",
    location: "Gothenburg, Sweden",
    role: "Teaching Assistant — Autonomous Vehicular Systems",
    period: "October 2023 – January 2024",
    // TODO confirm: summary paraphrased from the bullets below.
    summary:
      "Taught ROS for cooperative vehicular systems and built a teach-and-repeat algorithm for the Wifibot.",
    bullets: [
      "Taught ROS for the Autonomous Cooperative Vehicular Systems course (DAT295).",
      "Developed a teach-and-repeat algorithm that lets the Wifibot autonomously follow a demonstrated trajectory.",
    ],
  },
  {
    id: "chalmers-project-intern",
    company: "Chalmers University of Technology",
    location: "Gothenburg, Sweden",
    role: "Project Intern — AI/Robotics Lab",
    period: "June 2023 – July 2023",
    // TODO confirm: summary paraphrased from the bullets below.
    summary:
      "Built localisation and mapping for the TIAGO robot in office environments.",
    bullets: [
      "Developed a localisation and mapping system for the TIAGO robot to autonomously identify its location within office environments under Dr. Karinne Ramirez.",
      "Tested the system in simulation and on the real robot, fixing bugs along the way.",
    ],
  },
  {
    id: "chalmers-ta-robotics",
    company: "Chalmers University of Technology",
    location: "Gothenburg, Sweden",
    role: "Teaching Assistant — Robotics",
    period: "February 2023 – July 2023",
    // TODO confirm: summary paraphrased from the bullets below.
    summary:
      "Guided bachelor students on autonomous robot architectures and implemented SLAM on the Wifibot.",
    bullets: [
      "Guided 6 bachelor students in using ROS to design indoor autonomous robot architectures and motion planning algorithms.",
      "Implemented SLAM algorithms (TagSLAM, ORB-SLAM3, GMapping) on Wifibot with RGB camera and LiDAR for trajectory and map generation.",
      "Integrated autonomous systems with the in-house local positioning system (Gulliview), conducting comparative trajectory analysis.",
    ],
  },
  {
    id: "jetbrain-robotics",
    company: "Jetbrain Robotics",
    location: "Gurugram, India",
    role: "Robotics Software Engineer",
    period: "September 2020 – June 2022",
    // TODO confirm: summary paraphrased from the bullets below.
    summary:
      "Built SLAM and motion planning for autonomous mobile robots and ported the navigation stack to ROS 2.",
    bullets: [
      "Implemented SLAM and online motion planning algorithms (TEB, DWA) for autonomous mobile robots, interfacing with sonars, LiDAR, IMU, and wheel encoders.",
      "Ported navigation stack to ROS 2, integrating SLAM Toolbox and Nav2; built automation solutions with Docker and shell scripts.",
      "Designed and tested algorithms in simulation on AWS RoboMaker, then deployed them to the real robots.",
      "Created URDF packages with camera, LiDAR, and IMU plugins for high-fidelity simulation in Gazebo.",
    ],
  },
];
