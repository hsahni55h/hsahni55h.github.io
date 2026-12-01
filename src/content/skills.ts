export interface SkillSubgroup {
  /** Optional small label above the tags; omit for a single flat list. */
  label?: string;
  items: string[];
}

export interface SkillCategory {
  id:
    "data" | "genai" | "ml" | "devops" | "software" | "robotics" | "languages";
  title: string;
  /** One factual line on how the skills are used. */
  blurb: string;
  groups: SkillSubgroup[];
}

export const skills: SkillCategory[] = [
  {
    id: "genai",
    title: "Generative AI & Agents",
    // TODO confirm: general wording, edit freely.
    blurb:
      "Building LLM-powered agents and retrieval systems that work on real business data.",
    groups: [
      {
        label: "Frameworks",
        items: ["LangChain", "LangGraph", "AutoGen", "MCP"],
      },
      {
        label: "Techniques",
        items: [
          "RAG",
          "Vector & hybrid search (Azure AI Search)",
          "Multi-agent systems",
          "Prompt engineering",
          "Fine-tuning",
          "LLM evaluation",
        ],
      },
    ],
  },
  {
    id: "ml",
    title: "Machine Learning & Data Science",
    // TODO confirm: general wording, edit freely.
    blurb:
      "Training, deploying and monitoring ML models, from prediction to time-series forecasting.",
    groups: [
      {
        label: "Frameworks",
        items: [
          "PyTorch",
          "TensorFlow",
          "Scikit-learn",
          "XGBoost",
          "statsmodels",
          "Nixtla",
          "Pandas",
          "NumPy",
        ],
      },
      {
        label: "Areas",
        items: [
          "Computer vision (OpenCV, YOLO)",
          "GANs",
          "NLP",
          "Time-series forecasting",
          "Predictive modelling",
          "A/B testing",
          "Feature engineering",
        ],
      },
    ],
  },
  {
    id: "data",
    title: "Data Engineering & Cloud",
    // TODO confirm: general wording, edit freely.
    blurb:
      "Designing scalable data and feature pipelines on lakehouse platforms and the cloud.",
    groups: [
      {
        label: "Platforms",
        items: [
          "Azure Databricks",
          "Unity Catalog",
          "Delta Lake",
          "Databricks SQL",
        ],
      },
      { label: "Processing", items: ["PySpark", "ETL/ELT pipelines"] },
      {
        label: "Cloud",
        items: [
          "Azure Data Factory",
          "Azure Service Bus",
          "Azure Functions",
          "Azure Key Vault",
          "AWS",
        ],
      },
      { label: "Databases", items: ["PostgreSQL", "Microsoft SQL Server"] },
    ],
  },
  {
    id: "devops",
    title: "MLOps & DevOps",
    // TODO confirm: blurb written from the skill list.
    blurb: "Tracking, deploying and monitoring ML models and services.",
    groups: [
      {
        label: "MLOps & CI/CD",
        items: [
          "MLflow",
          "Docker",
          "Terraform",
          "Azure DevOps",
          "GitHub Actions",
          "CI/CD",
          "Git",
        ],
      },
      {
        label: "Observability & testing",
        items: ["OpenTelemetry", "Azure Monitor", "pytest"],
      },
    ],
  },
  {
    id: "software",
    title: "Software Engineering",
    // TODO confirm: blurb written from the skill list.
    blurb: "The APIs and front ends that put models in front of users.",
    groups: [
      {
        label: "APIs & backend",
        items: [
          "FastAPI",
          "Flask",
          "REST APIs",
          "SSE",
          "Pydantic",
          "SQLAlchemy",
        ],
      },
      { label: "Frontend", items: ["React", "TypeScript", "Next.js"] },
    ],
  },
  {
    id: "languages",
    title: "Languages",
    // TODO confirm: blurb written from the skill list.
    blurb:
      "Python and SQL every day, plus systems and scientific languages when the job needs them.",
    groups: [{ items: ["Python", "SQL", "C++", "MATLAB", "Bash"] }],
  },
  {
    id: "robotics",
    title: "Robotics & Control",
    // TODO confirm: general wording, edit freely.
    blurb:
      "SLAM, motion planning and autonomous navigation for mobile robots, from research to teaching.",
    groups: [
      {
        label: "Robotics",
        items: [
          "ROS/ROS2",
          "SLAM",
          "Gazebo",
          "Motion planning",
          "Autonomous navigation",
          "Sensor fusion",
        ],
      },
      {
        label: "Optimisation & simulation",
        items: [
          "MILP optimisation (Gurobi, Z3)",
          "OpenDLV",
          "NetLogo simulation",
        ],
      },
    ],
  },
];
