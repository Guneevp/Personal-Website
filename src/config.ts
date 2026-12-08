export const siteConfig = {
  name: "Guneev Pannu",
  title: "Aspiring Software Engineer",
  description: "Portfolio website for Guneev Pannu",
  accentColor: "#F07167", // Vibrant Coral — highlights / clickable
  /** Page background (header, hero, body). */
  lightBackground: "#181115",
  /** Primary text color. */
  textColor: "#A2A8B9", // Cool Steel
  /** Max width for content below the hero (CSS length, e.g. "42rem"). */
  contentMaxWidth: "42rem",
  /** Public URL for your headshot (e.g. `/profile.jpg` in `public/`). Leave empty to hide the hero photo. */
  heroPhoto: "/Headshot.jpg",
  /** Public URL to your PDF (e.g. put `resume.pdf` in `public/`). Remove or leave empty to hide the resume link in the hero bar. */
  resumePdf: "/Guneev Pannu Resume.pdf",
  /** Email, LinkedIn, GitHub, etc. icon size in pixels (Hero & Footer). */
  socialIconSize: 40,
  social: {
    email: "guneev.pannu@mail.utoronto.ca",
    linkedin: "https://www.linkedin.com/in/guneev-pannu-b00197311/",
    github: "https://github.com/Guneevp",
  },
  skills: [
    "Typescript",
    "C++",
    "Java",
    "Python",
    "Next.js",
    "React",
    "Node.js",
    "JUnit",
    "Spring Boot",
    "Agile",
    "Cursor",
    "Codex",
    "Git",
    "Docker",
    "PostgreSQL",
    "Postman",
    "Linux",
    "pytest",
    "Prisma",
    "PyTorch",
    "JavaFX",
  ],
  skillicons: [
    "ts",
    "cpp",
    "java",
    "py",
    "nextjs",
    "react",
    "nodejs",
    "java",
    "spring",
    "github",
    "vscode",
    "vscode",
    "git",
    "docker",
    "postgresql",
    "postman",
    "linux",
    "py",
    "prisma",
    "pytorch",
    "java",
  ],
  projects: [
    {
      name: "Job Executor – Concurrent Scheduler",
      description:
        "Built a multi-threaded job executor with 4 job queues, and synchronized admit/execute threads via mutexes and condition variables. Implemented circular buffers and per-resource locks across 8 shared resources, with sorting to prevent deadlock. Verified full completion and zero leftover resource utilization on a 2000 job workload with Helgrind.",
      skills: ["C", "pthreads", "POSIX"],
    },
    {
      name: "SciContext – RAG Agent",
      description:
        "Built a RAG-powered query engine to help researchers parse scientific documents and research papers. Implemented hybrid search using pgvector and BM25, resulting in an 85% accuracy on a benchmark dataset. Documents are chunked on markdown boundaries and indexed with meta data to better maintain semantic structure for better retrieval. Deployed app on Vercel, using AWS RDS for vector storage, S3 while ingesting, and Bedrock for generation.",
      skills: ["Python", "PostgreSQL", "AWS Suite"],
    },
    {
      name: "AskEasy – In Class Live QA Tool",
      description:
        "Architected a real-time UofT Q&A platform, securing a rollout across two CS lectures targeting 500+ students. Integrated UofT SAML authentication for 15K+ possible students, enabling automatic account creation. Streamed live events WebSockets in 50+ student rooms with average latency of 40ms during load test.",
      skills: [
        "Next.js",
        "Typescript",
        "React",
        "PostgreSQL",
        "Prisma",
        "Docker",
      ],
      github: "https://github.com/gdgutm/ask_easy",
      video: "https://github.com/user-attachments/assets/00b9afc0-10c0-4039-a3a9-907df75e1eed",
    },
    {
      name: "Mysh – Linux Shell",
      description:
        "Built a C/POSIX Unix shell with pipelines, signal handling, and background-process management. Implemented seven built-ins: echo, ls, cd, cat, wc, ps, and kill, mirroring core Unix workflows. Added TCP client/server commands supporting 50+ concurrent clients across five milestones covering files, pipelines, signals, and networking.",
      skills: ["C", "Systems Programming", "POSIX"],
      image: "/projects/mysh.png",
    },
    {
      name: "HourSpace – Office Hour Management System",
      description:
        "Built a live queuing system using Next.js and SQL, reducing crowding during office hours for 500+ students. Integrated UofT SAML authentication for 15K+ possible students, enabling automatic account creation. Cut Docker redeploy time with BuildKit from ~2 min to ~55s by caching multi-stage build dependencies.",
      skills: [
        "Next.js",
        "Typescript",
        "React",
        "PostgreSQL",
        "Prisma",
        "Docker",
      ],
    },
    {
      name: "AMD Schola Godot Port",
      description:
        "A C++ RL environment framework and plugin for Godot using GDExtension. Implements lifecycle state machines, reset logic, action routing, and auto-reset modes, and connects Godot environments to Python training tools through a gRPC interface for live episode execution.",
      skills: ["Godot", "C++", "GDExtension", "gRPC"],
    },
    {
      name: "Blog Website Backend",
      description:
        "A week-long build of a Tumblr-style blog backend in Spring Boot and Java. I designed a relational PostgreSQL schema and wired it up with Spring Data JPA for efficient queries, then implemented REST APIs with full CRUD coverage verified in Postman. Authentication uses JWT with role-based authorization through Spring Security. The app is containerized with Docker for consistent local and production environments, and Lombok plus MapStruct cut boilerplate so the team could move faster.",
      skills: [
        "Spring Boot",
        "Java",
        "Maven",
        "Git",
        "PostgreSQL",
        "Docker",
      ],
      image: "/projects/springboot.png",
    },
    {
      name: "Paint Program",
      description:
        "A JavaFX paint application where users draw shapes and lines on a resizable canvas. The codebase follows MVC so features could be added quickly and the team could work in parallel under a one-week sprint. I built save and load for canvas state using finite state machines to achieve load times under 100 ms, and collaborated through many pull requests and bug fixes to get a stable release on time.",
      skills: ["Java", "JavaFX", "Maven", "Git"],
      image: "/projects/paint.png",
    },
    {
      name: "Python Syntax Checker",
      description:
        "A PyTorch model trained to flag simple Python syntax errors, reaching 92.5% accuracy on the test set. I created and labeled a 5,000-sample dataset using Python's ast module and tokenizer, then iterated on the model and evaluation pipeline in a Git-managed workflow.",
      skills: ["PyTorch", "Git"],
      image: "/projects/syntax.png",
    },
  ],
  experience: [
    {
      company: "AMD – CSC301H1 Industry Partner",
      title: "Software Engineer",
      dateRange: "Sept 2026 – Dec 2026",
      bullets: [
        "Collaborated in a 7 person team with AMD staff to port AMD Schola an Unreal RL plugin to Godot",
        "Implemented multi-environment training in C++ with correctly routed step and reset signals, sustaining 1,000 simultaneous environments at ~0.33ms per env step",
        "Built protobuf to Schola conversions for gRPC/Python training path, achieving a ~0.15 ms median trip time",
      ],
    },
    {
      company: "University of Toronto",
      title: "Teaching Assistant – Intro to Computer Programming",
      dateRange: "Sept 2026 – Dec 2026",
      bullets: [
        "Leading weekly labs on Python fundamentals (control flow, functions, lists, OOP) for CSC108 for 40+ students",
        "Authored weekly lab materials and slide decks in Latex to deepen understanding of 500+ total students enrolled",
      ],
      image: "/uoft.png",
    },
    {
      company: "UofT Machine Learning Club (UTMIST)",
      title: "Product Manager",
      dateRange: "Sept 2026 – Present",
      bullets: [
        "Led website's migration to Payload CMS, replacing manual Git push updates with self serve platform for 11 execs",
        "Organized Scrum workflows: wrote and grouped user stories into epics with acceptance criteria for weekly sprints",
      ],
      image: "/utmist.svg",
    },
    {
      company: "Professor - University of Toronto",
      title: "Software Developer",
      dateRange: "May 2026 – Aug 2026",
      bullets: [
        "Built a live queuing system using Next.js and SQL, reducing crowding during office hours for 500+ students",
        "Integrated UofT SAML authentication for 15K+ students, eliminating manual account creation",
        "Wrote GitHub Action to automatically publish updates via self hosted runner to save time during development",
        "Worked in a team of 4, meeting weekly with supervising professor to discuss progress and decide next steps",
      ],
      image: "/uoft.png",
    },
    {
      company: "University of Toronto",
      title: "CS Research Assistant",
      dateRange: "May 2026 – June 2026",
      bullets: [
        "Authored weekly lab materials and slide decks in LaTeX to deepen understanding of 500+ students for CSC108",
        "Streamlined Python homework by cutting 33% of existing redundant questions and replacing with 38 new questions",
        "Automated code evaluation achieving 100% code coverage with pytest test suite for class assignments",
      ],
      image: "/uoft.png",
    },
    {
      company: "UofT Machine Learning Club",
      title: "Web Developer",
      dateRange: "Sept 2025 – May 2026",
      bullets: [
        "Shipped 11 web pages to publicize the talent of 400+ club members in Next.js",
        "Developed a content management system through custom forms to allow editing of pages by non-tech people",
        "Developed an interview dashboard system to streamline recruitment for 40+ applicants",
      ],
      image: "/utmist.svg",
    },
    {
      company: "UofT Robert Gillespie Academic Skills Centre",
      title: "Facilitated Study Group Leader",
      dateRange: "January 2026 – April 2026",
      bullets: [
        "Planned, advertised, and hosted facilitated study sessions for students in CSC148: Introduction to Computer Science.",
        "Used structured lesson plans and supplemental teaching techniques to guide groups of 20+ students at once.",
        "Incorporated feedback from coordinators and peers to refine sessions and teaching approach throughout the term.",
      ],
      image: "/uoft.png",
    },
  ],
  education: [
    {
      school: "University of Toronto",
      degree:
        "HBSc Double Major in Computer Science and Statistics, Math Minor",
      dateRange: "Sept 2024 – May 2028",
      /** School logo / campus photo in `public/`. */
      image: "/uoft.png",
      description:
        "3.96 GPA. Relevant Courses: Data Structures & Algorithms, Operating Systems, Systems Programming, Databases, Security",
    },
  ],
};
