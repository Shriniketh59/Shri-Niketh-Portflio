export const projects = [
  {
    "slug": "avenza-ai",
    "title": "AVENZA AI",
    "link": "https://github.com/Shriniketh59/avenza-ai",
    "summary": "A multi-agent RAG assistant for finance and technology work that answers from your documents, memory, news and web search.",
    "points": [
      "12 specialist agents read documents, analyse images and check figures.",
      "Answers cite their sources.",
      "Can run local LLMs through Ollama to keep data private."
    ],
    "tags": [
      "Next.js",
      "Flask",
      "Python",
      "ChromaDB",
      "Ollama"
    ],
    "shots": [
      {
        "file": "avenza-sources",
        "caption": "Answer with cited sources"
      },
      {
        "file": "avenza-flow",
        "caption": "Diagram redrawn as a flow chart"
      },
      {
        "file": "avenza-files",
        "caption": "Invoice checked against a contract"
      }
    ],
    "text": [],
    "note": ""
  },
  {
    "slug": "brain-tumour",
    "title": "Longitudinal Brain Tumour Segmentation",
    "link": "https://github.com/Shriniketh59/longitudinal-brain-tumour-segmentation",
    "summary": "Detects, outlines and tracks brain tumours in MRI scans. A research and education project, not for clinical use.",
    "points": [
      "Transformer-based SwinUNETR segmentation built with MONAI and PyTorch.",
      "94.5% accuracy on 1,600 test images and 0.838 mean Dice on 24 MRI volumes.",
      "Compares tumour volume across scans over time."
    ],
    "tags": [
      "PyTorch",
      "MONAI",
      "SwinUNETR",
      "FastAPI",
      "Next.js"
    ],
    "shots": [
      {
        "file": "brain-dashboard",
        "caption": "Study dashboard"
      },
      {
        "file": "brain-segment",
        "caption": "Tumour subregion segmentation"
      },
      {
        "file": "brain-performance",
        "caption": "Scores on held-out data"
      }
    ],
    "text": [],
    "note": ""
  },
  {
    "slug": "yoga-club",
    "title": "SRIHER Yoga Club Website",
    "link": "https://github.com/Shriniketh59/sriher-yoga-club",
    "summary": "The official website of the SRIHER Yoga Club, the yoga, pranayama and meditation community in Porur, Chennai.",
    "points": [
      "Mobile-first pages for the club, its team and contact details.",
      "Join form for students, faculty and staff."
    ],
    "tags": [
      "Next.js 15",
      "React 19",
      "TypeScript",
      "Tailwind CSS"
    ],
    "shots": [
      {
        "file": "yoga-home",
        "caption": "Home page"
      }
    ],
    "text": [],
    "note": ""
  },
  {
    "slug": "nova-ai",
    "title": "Nova AI",
    "link": "https://github.com/Shriniketh59/Nova-AI",
    "summary": "Agentic task automation that breaks goals into steps, calls tools and keeps long-term memory.",
    "points": [
      "Multi-agent research workspace with retrieval-augmented answers.",
      "Embeddings stored in ChromaDB to remember context across sessions."
    ],
    "tags": [
      "Python",
      "Agentic AI",
      "RAG",
      "ChromaDB",
      "React"
    ],
    "shots": [
      {
        "file": "nova-signin",
        "caption": "Sign-in screen"
      }
    ],
    "text": [],
    "note": ""
  },
  {
    "slug": "rsquare-journal",
    "title": "R-Square Hospitals Journal",
    "link": "https://github.com/Shriniketh59/R-Square-Hospitals-Journal",
    "summary": "A full-stack web application for a medical journal, covering browsing, search and manuscript submission.",
    "points": [
      "React front end with an Express REST API.",
      "PostgreSQL database with sign-in and role-based flows."
    ],
    "tags": [
      "React",
      "Node.js",
      "Express",
      "PostgreSQL"
    ],
    "shots": [
      {
        "file": "rsquare-home",
        "caption": "Home page"
      }
    ],
    "text": [],
    "note": "Demo interface: the author count, indexing and volume shown on it are sample content."
  },
  {
    "slug": "aircraft-collision",
    "title": "AI Aircraft Collision Analysis",
    "link": "https://github.com/Shriniketh59/AI-Based-Aircraft-Collision-System-Analysis-",
    "summary": "Uses machine learning to analyse flight data and estimate collision risk.",
    "points": [
      "Compares several classification models.",
      "Explains predictions with SHAP feature influence."
    ],
    "tags": [
      "Python",
      "Jupyter",
      "scikit-learn",
      "SHAP"
    ],
    "shots": [
      {
        "file": "aircraft-shap",
        "caption": "SHAP feature influence"
      }
    ],
    "text": [],
    "note": "The data is heavily imbalanced, so accuracy alone does not show how reliable the model is."
  },
  {
    "slug": "demand-forecasting",
    "title": "Restaurant Demand Forecasting",
    "link": "https://github.com/Shriniketh59/Food-Restaurant-Services---AI-Demand-Forecasting-and-Inventory-Optimization",
    "summary": "Predicts product demand from sales history to guide inventory levels.",
    "points": [
      "Time-series forecasting on past sales.",
      "Recommends stock levels to reduce food waste."
    ],
    "tags": [
      "Python",
      "XGBoost",
      "Time series"
    ],
    "shots": [
      {
        "file": "food-forecast",
        "caption": "Forecasts compared with actual sales"
      }
    ],
    "text": [],
    "note": ""
  },
  {
    "slug": "ml-tasks",
    "title": "Machine Learning Tasks",
    "link": "https://github.com/Shriniketh59/Machine_Learning_Tasks",
    "summary": "Machine learning exercises on restaurant data.",
    "points": [
      "Rating prediction with feature importance.",
      "Exploratory analysis of price range against rating."
    ],
    "tags": [
      "Python",
      "Jupyter",
      "Pandas",
      "scikit-learn"
    ],
    "shots": [
      {
        "file": "ml-importance",
        "caption": "Feature importance"
      },
      {
        "file": "ml-price",
        "caption": "Price range against rating"
      }
    ],
    "text": [],
    "note": ""
  },
  {
    "slug": "network-vulnerabilities",
    "title": "Small Business Network Vulnerabilities",
    "link": "https://github.com/Shriniketh59/Some-vulnerabilities-of-small-business-networks",
    "summary": "A vulnerability assessment study of common weaknesses in small business networks.",
    "points": [
      "Port, service and operating system detection with Nmap on a private network address.",
      "Written report on assessment essentials."
    ],
    "tags": [
      "Nmap",
      "Zenmap",
      "Network security"
    ],
    "shots": [
      {
        "file": "network-scan",
        "caption": "Port scan"
      },
      {
        "file": "network-results",
        "caption": "Host results"
      }
    ],
    "text": [],
    "note": ""
  },
  {
    "slug": "daa-lab",
    "title": "Design and Analysis of Algorithms Lab",
    "link": "https://github.com/Shriniketh59/Design-and-analysis-of-algorithm-laboratory-",
    "summary": "C implementations of core algorithms from the DAA laboratory.",
    "points": [
      "Sorting, searching, greedy, dynamic programming and backtracking programs.",
      "Includes execution timing."
    ],
    "tags": [
      "C",
      "Algorithms"
    ],
    "shots": [],
    "text": [
      {
        "caption": "N-Queens program output (8 queens)",
        "body": "Q.......\n......Q.\n....Q...\n.......Q\n.Q......\n...Q....\n.....Q..\n..Q.....\n\n\nExecution Time: 0.0000 seconds."
      },
      {
        "caption": "Dijkstra's algorithm on a 4-vertex sample graph",
        "body": "Distance of node1=3\nPath=1<-2<-0\nDistance of node2=1\nPath=2<-0\nDistance of node3=8\nPath=3<-1<-2<-0"
      }
    ],
    "note": ""
  },
  {
    "slug": "citizen-grievance",
    "title": "Citizen Grievance Sentiment Analysis",
    "link": "https://github.com/Shriniketh59/Government-Public-Sector---AI-Driven-Citizen-Grievance-Sentiment-Analysis-System",
    "summary": "Classifies public complaints by department and sentiment.",
    "points": [
      "Text cleaning and TF-IDF features with logistic regression models.",
      "FastAPI endpoint for predictions on new complaints."
    ],
    "tags": [
      "Python",
      "NLTK",
      "scikit-learn",
      "FastAPI"
    ],
    "shots": [],
    "text": [],
    "note": ""
  },
  {
    "slug": "toy-forecasting",
    "title": "Toy Manufacture Forecasting",
    "link": "https://github.com/Shriniketh59/Comparative-Analysis-of-Predictive-Models-for-Toy-Manufacture-Forecasting",
    "summary": "Compares predictive models for forecasting toy manufacturing demand.",
    "points": [
      "Region, state and year-wise analysis scripts.",
      "Scenario and volatility analysis."
    ],
    "tags": [
      "Python",
      "Pandas",
      "Forecasting"
    ],
    "shots": [],
    "text": [],
    "note": ""
  },
  {
    "slug": "student-management",
    "title": "Student Management System",
    "link": "https://github.com/Shriniketh59/Student-Management-System",
    "summary": "An Android app for keeping student records, built as a two-person team project.",
    "points": [
      "Add, view and update students.",
      "Local storage with SQLite."
    ],
    "tags": [
      "Java",
      "Android",
      "SQLite"
    ],
    "shots": [],
    "text": [],
    "note": ""
  },
  {
    "slug": "github-profile",
    "title": "GitHub Profile",
    "link": "https://github.com/Shriniketh59/Shriniketh59",
    "summary": "The profile repository that introduces my work on GitHub.",
    "points": [
      "Summarises technical focus and projects."
    ],
    "tags": [
      "Markdown",
      "GitHub"
    ],
    "shots": [],
    "text": [],
    "note": ""
  }
];

export const certifications = [
  {
    "slug": "claude-code-101",
    "name": "Claude Code 101",
    "issuer": "Anthropic (Claude Academy)",
    "date": "Nov 2026",
    "image": "",
    "about": "Learned how prompts work with AI agents and how to build applications using agents, skills and MCP connections to external sources.",
    "skills": [
      "Prompt Engineering",
      "Model Context Protocol (MCP)",
      "AI agents"
    ]
  },
  {
    "slug": "foundations-of-ai",
    "name": "Foundations of AI",
    "issuer": "Microsoft",
    "date": "Mar 2026",
    "image": "",
    "about": "Studied core AI concepts to build on in upcoming projects.",
    "skills": [
      "Machine Learning",
      "Machine Learning Algorithms"
    ]
  },
  {
    "slug": "ml-python",
    "name": "Explore Machine Learning using Python",
    "issuer": "Infosys Springboard",
    "date": "Feb 2026",
    "image": "",
    "about": "Gained experience in machine learning with Python for developing AI applications.",
    "skills": [
      "Python",
      "Machine Learning"
    ]
  }
];
