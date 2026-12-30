// Everything a visitor reads or clicks lives in this file.
// Update the text, links and images here — no component edits needed.

export const content = {
  meta: {
    title: "Punit Medar — Software Engineer & AI/ML Developer",
    description:
      "Portfolio of Punit Medar, an MCA student at PES University in Bengaluru building full-stack, AI-powered apps with Python, React and FastAPI.",
  },

  name: { first: "Punit", last: "Medar" },
  badge: "MCA at PES University · Bengaluru",
  role: "Open to Software Engineering roles & internships",
  intro:
    "I'm Punit, an MCA student at PES University in Bengaluru. I build full-stack apps that put AI to work on everyday problems — like meeting recordings that write their own minutes.",

  location: "Bengaluru, Karnataka, India",
  email: "punitmedar254@gmail.com",
  resumeUrl: "/resume",
  resumePdfUrl: "/Punit_Medar_Resume.pdf",
  resumePdfName: "Punit_Medar_Resume.pdf",
  availability: "Open to internships & entry-level roles",

  // Set to null to fall back to the monogram card in the hero.
  photo: "/images/punit-linkedin.jpeg" as string | null,

  socials: [
    { label: "GitHub", href: "https://github.com/Punitmedar", icon: "github" },
    { label: "LinkedIn", href: "https://linkedin.com/in/punit-medar-05b433372", icon: "linkedin" },
    { label: "Email", href: "mailto:punitmedar254@gmail.com", icon: "mail" },
  ],

  nav: [
    { id: "about", label: "About" },
    { id: "skills", label: "Skills" },
    { id: "certificates", label: "Certificates" },
    { id: "journey", label: "Journey" },
    { id: "projects", label: "Projects" },
    { id: "contact", label: "Contact" },
  ],

  hero: {
    primaryCta: { label: "View my work", href: "#projects" },
    secondaryCta: { label: "Get in touch", href: "#contact" },
    card: {
      eyebrow: "Portfolio · 2026",
      monogram: "PM",
      sticker: "Punit Medar",
      terminal: [
        { cmd: "whoami", out: "mca @ pes university · bengaluru" },
        { cmd: "stack", out: "python · react · fastapi · llms" },
      ],
    },
  },

  about: {
    index: "01",
    label: "About",
    heading: ["Engineer, problem", "solver, learner."] as const,
    text: "I'm Punit Medar, an MCA student at PES University, Bengaluru, passionate about Software Engineering, Artificial Intelligence, and building practical applications. I enjoy transforming ideas into working products, from AI-powered meeting intelligence with MeetingMind to interactive data structure visualizations with TreeLab. I work with Python, React, FastAPI, TypeScript, and MongoDB, exploring how intelligent technologies can make software more useful and efficient. I believe in learning by building, solving real-world problems, and continuously improving as a developer.",
    note: "Curious by default. Building by design.",
    stats: [
      {
        value: 2,
        suffix: "+",
        label: "Projects built",
        sentence: "MeetingMind and TreeLab, built and shipped end to end.",
        icon: "layers",
      },
      {
        value: 7,
        suffix: "+",
        label: "Job simulations",
        sentence: "Forage programs with JPMorgan Chase, Deloitte, Tata, Skyscanner, AWS, EA and Mastercard.",
        icon: "briefcase",
      },
      {
        value: 17,
        suffix: "",
        label: "Certificates & simulations",
        sentence: "Ten certifications from Microsoft, Google, Anthropic and more, plus seven Forage job simulations.",
        icon: "badge",
      },
      {
        value: 6,
        suffix: "+",
        label: "Languages",
        sentence: "Python, JavaScript, TypeScript, Java, C and SQL.",
        icon: "code",
      },
      {
        value: 4,
        suffix: "+",
        label: "AI tools used",
        sentence: "Whisper, FLAN-T5, Hugging Face Transformers and PyTorch.",
        icon: "brain",
      },
      {
        value: 2,
        suffix: "+",
        label: "Databases",
        sentence: "MongoDB and MySQL — the two databases I build with.",
        icon: "database",
      },
    ],
  },

  skills: {
    index: "02",
    label: "Skills",
    heading: ["The toolbox", "I build with."] as const,
    text: "I'm comfortable across the stack, from D3-powered visualisations to FastAPI services and Whisper pipelines. These are the tools I've used to build MeetingMind, TreeLab and my coursework at PES.",
    note: "Skills developed through projects, coursework, and hands-on learning.",
    groups: [
      {
        index: "01",
        name: "Programming Languages",
        items: [
          { name: "Python", icon: "python" },
          { name: "JavaScript", icon: "javascript" },
          { name: "TypeScript", icon: "typescript" },
          { name: "Java", icon: "java" },
          { name: "C", icon: "c" },
          { name: "SQL", icon: "sql" },
        ],
      },
      {
        index: "02",
        name: "Frontend Development",
        items: [
          { name: "React", icon: "react" },
          { name: "Vite", icon: "vite" },
          { name: "HTML5", icon: "html5" },
          { name: "CSS3", icon: "css3" },
          { name: "D3.js", icon: "d3" },
        ],
      },
      {
        index: "03",
        name: "Backend Development",
        items: [
          { name: "FastAPI", icon: "fastapi" },
          { name: "Node.js", icon: "node" },
          { name: "Express.js", icon: "express" },
          { name: "Flask", icon: "flask" },
          { name: "REST APIs", icon: "api" },
        ],
      },
      {
        index: "04",
        name: "AI & Machine Learning",
        items: [
          { name: "OpenAI Whisper", icon: "whisper" },
          { name: "Hugging Face Transformers", icon: "huggingface" },
          { name: "FLAN-T5", icon: "flan" },
          { name: "PyTorch", icon: "pytorch" },
          { name: "Prompt Engineering", icon: "prompt" },
        ],
      },
      {
        index: "05",
        name: "Databases & Tools",
        items: [
          { name: "MongoDB", icon: "mongodb" },
          { name: "MySQL", icon: "mysql" },
          { name: "Git & GitHub", icon: "github" },
          { name: "Postman", icon: "postman" },
          { name: "FFmpeg", icon: "ffmpeg" },
          { name: "Power BI", icon: "powerbi" },
        ],
      },
    ],
  },

  certificates: {
    index: "03",
    label: "Certificates",
    heading: ["Proof I keep", "learning."] as const,
    intro:
      "Selected courses and hands-on credentials spanning Software Engineering, AI/ML, Data Analytics and Full-Stack Development. Open any card to inspect the full certificate.",
    groups: [
      {
        id: "certifications",
        title: "Certifications & courses",
        subtitle:
          "Core technical coursework prioritized for Software Engineering, AI/ML and Full-Stack roles.",
        disclaimer: null as string | null,
        expandLabel: "View All Certifications",
        collapseLabel: "Show Fewer Certifications",
        layout: "cert" as const,
        items: [
          {
            title: "Data Structures and Algorithms: Complete Developer's Guide",
            shortTitle: "Data Structures and Algorithms",
            issuer: "Udemy",
            via: "Course completion",
            focus: "Software Engineering",
            badge: null as string | null,
            tier: "primary" as const,
            year: "2026",
            mark: "UD",
            providerIcon: "udemy",
            detail:
              "A hands-on course covering arrays, linked lists, stacks, queues, trees, graphs, sorting and searching, with Big-O complexity analysis and coding exercises.",
            credentialId: "UC-645cf08f-e104-430e-b2d3-ae3eb2e298af",
            credentialUrl: "https://ude.my/UC-645cf08f-e104-430e-b2d3-ae3eb2e298af" as string | null,
            image: "/images/certificates/udemy-dsa.webp",
            imageAlt:
              "Udemy certificate of completion for Data Structures and Algorithms: Complete Developer's Guide, issued to Punit Medar in February 2026",
          },
          {
            title: "Claude Academy: Claude Code in Action",
            shortTitle: "Claude Code in Action",
            issuer: "Anthropic",
            via: "Claude Academy badge",
            focus: "AI Engineering",
            badge: null as string | null,
            tier: "primary" as const,
            year: "2026",
            mark: "CC",
            providerIcon: "anthropic",
            detail:
              "Hands-on training in using Claude Code inside real development workflows — reading and editing codebases, running commands and building features with an AI coding agent.",
            credentialId: "27301db0fa34b2c35008f1cfa5ccf806",
            credentialUrl: "https://academy.claude.com/verify/27301db0fa34b2c35008f1cfa5ccf806" as string | null,
            image: "/images/certificates/claude-code.webp",
            imageAlt:
              "Anthropic Claude Academy certificate of completion for Claude Code in Action, issued to Punit Medar in December 2026",
          },
          {
            title: "Building RAG Apps Using MongoDB",
            shortTitle: "Building RAG Apps Using MongoDB",
            issuer: "MongoDB",
            via: "MongoDB skill badge",
            focus: "AI/ML & Full-Stack",
            badge: null as string | null,
            tier: "primary" as const,
            year: "2026",
            mark: "MDB",
            providerIcon: "mongodb",
            detail:
              "Learned to build retrieval-augmented generation apps on MongoDB — storing and indexing content, generating embeddings and wiring retrieval into an LLM-powered application.",
            credentialId: "44731acd-c306-4736-b5fc-9cf76115a43a",
            credentialUrl: "https://www.credly.com/badges/44731acd-c306-4736-b5fc-9cf76115a43a" as string | null,
            image: "/images/certificates/mongodb-rag.webp",
            imageAlt:
              "MongoDB certificate of completion for Building RAG Apps Using MongoDB, issued to Punit Medar in December 2026",
          },
          {
            title: "Introduction to Machine Learning Concepts",
            shortTitle: "Introduction to Machine Learning Concepts",
            issuer: "Microsoft",
            via: "Microsoft course",
            focus: "AI/ML Engineering",
            badge: null as string | null,
            tier: "primary" as const,
            year: "2025",
            mark: "MS",
            providerIcon: "microsoft",
            detail:
              "An introductory Microsoft course on core machine learning concepts — how models learn from data, common types of machine learning and how models are evaluated.",
            credentialId: null as string | null,
            credentialUrl: null as string | null,
            image: "/images/certificates/microsoft-ml.webp",
            imageAlt:
              "Microsoft certificate of completion for Introduction to machine learning concepts, issued to Punit Medar in June 2025",
          },
          {
            title: "Introduction to Generative AI",
            shortTitle: "Introduction to Generative AI",
            issuer: "Google",
            via: "Google Cloud completion badge",
            focus: "AI/ML Engineering",
            badge: null as string | null,
            tier: "primary" as const,
            year: "2026",
            mark: "G",
            providerIcon: "google",
            detail:
              "Google's introductory course on generative AI — how large language models work, what makes generative AI different from other types of AI, and how it is applied in practice.",
            credentialId: "28203616",
            credentialUrl: null as string | null,
            image: "/images/certificates/google-genai.webp",
            imageAlt:
              "Google Cloud completion badge for Introduction to Generative AI, issued to Punit Medar in September 2026",
          },
          {
            title: "AI Fluency for Students",
            shortTitle: "AI Fluency for Students",
            issuer: "Anthropic",
            via: "Anthropic course",
            focus: "AI & Prompting",
            badge: null as string | null,
            tier: "primary" as const,
            year: "2026",
            mark: "AI",
            providerIcon: "anthropic",
            detail:
              "Studied how large language models work, responsible AI practices and practical prompt engineering.",
            credentialId: null as string | null,
            credentialUrl: null as string | null,
            image: "/images/certificates/anthropic.webp",
            imageAlt:
              "Anthropic certificate of completion for AI Fluency for Students, issued to Punit Medar in June 2026",
          },
          {
            title: "Introduction to Cybersecurity",
            shortTitle: "Introduction to Cybersecurity",
            issuer: "Cisco",
            via: "Cisco Networking Academy",
            focus: "Security Fundamentals",
            badge: null as string | null,
            tier: "secondary" as const,
            year: "2026",
            mark: "CISCO",
            providerIcon: "cisco",
            detail:
              "Completed Cisco's Introduction to Cybersecurity course — common cyber threats, attacks and vulnerabilities, online safety, phishing, malware, password and network security, firewalls, VPNs, IDS/IPS and data protection.",
            credentialId: "c1a54d66-455e-4c55-9a4d-11e1785f0e34",
            credentialUrl: null as string | null,
            image: "/images/certificates/cisco-cybersecurity.webp",
            imageAlt:
              "Cisco Networking Academy certificate of completion for Introduction to Cybersecurity, issued to Punit Medar in December 2026",
          },
          {
            title: "AWS Certified Cloud Practitioner (CLF-C02) — Official Practice Question Set",
            shortTitle: "AWS Cloud Practitioner CLF-C02 Practice Set",
            issuer: "AWS",
            via: "Practice question set (not an earned certification)",
            focus: "Cloud Fundamentals",
            badge: "Practice Set",
            tier: "secondary" as const,
            year: "2026",
            mark: "AWS",
            providerIcon: "aws",
            detail:
              "Worked through the official AWS practice question set to prepare for the CLF-C02 exam, covering cloud concepts, security, technology, and billing and pricing. Note: this is a practice question set completion, not an earned AWS Certified Cloud Practitioner certification.",
            credentialId: null as string | null,
            credentialUrl: null as string | null,
            image: "/images/certificates/aws-practitioner.webp",
            imageAlt:
              "Amazon Web Services record for completing the Official Practice Question Set for AWS Certified Cloud Practitioner CLF-C02",
          },
          {
            title: "Get Started with Generative AI in Azure",
            shortTitle: "Get Started with Generative AI in Azure",
            issuer: "Microsoft",
            via: "Microsoft Azure course",
            focus: "Cloud & GenAI",
            badge: null as string | null,
            tier: "secondary" as const,
            year: "2025",
            mark: "AZ",
            providerIcon: "microsoft",
            detail:
              "Getting started with generative AI on Microsoft Azure — core concepts, prompt engineering basics and building AI-powered applications with Azure services.",
            credentialId: null as string | null,
            credentialUrl: null as string | null,
            image: "/images/certificates/microsoft-azure-genai.webp",
            imageAlt:
              "Microsoft Azure certificate of completion for Get started with generative AI in Azure, issued to Punit Medar in June 2025",
          },
          {
            title: "Introduction to Generative AI Concepts",
            shortTitle: "Introduction to Generative AI Concepts",
            issuer: "Microsoft",
            via: "Microsoft course",
            focus: "GenAI Fundamentals",
            badge: null as string | null,
            tier: "secondary" as const,
            year: "2025",
            mark: "MS",
            providerIcon: "microsoft",
            detail:
              "An introduction to how generative AI models work, common use cases and the responsible AI considerations that come with them.",
            credentialId: null as string | null,
            credentialUrl: null as string | null,
            image: "/images/certificates/microsoft-genai.webp",
            imageAlt:
              "Microsoft certificate of completion for Introduction to generative AI concepts, issued to Punit Medar in June 2025",
          },
        ],
      },
      {
        id: "simulations",
        title: "Virtual Job Simulations",
        subtitle:
          "Self-paced project simulations on Forage mirroring real engineering, analytics and architecture tasks.",
        disclaimer:
          "Virtual job simulations completed via Forage — self-paced learning programs, not professional employment or internships.",
        expandLabel: "View All Job Simulations",
        collapseLabel: "Show Fewer Job Simulations",
        layout: "poster" as const,
        items: [
          {
            title: "Software Engineering Job Simulation",
            shortTitle: "Software Engineering Job Simulation",
            issuer: "JPMorgan Chase",
            via: "Forage · Virtual Job Simulation",
            focus: "Software Engineering",
            badge: "Virtual Simulation",
            tier: "primary" as const,
            year: "2026",
            mark: "JPMC",
            providerIcon: null as string | null,
            detail:
              "Forage virtual job simulation (not employment or an internship). Completed practical tasks in project setup, Kafka integration, H2 integration, REST API integration and building a REST API controller.",
            credentialId: "7eWbNeQ94f3NgR8Zm",
            credentialUrl: null as string | null,
            image: "/images/certificates/jpmorgan.webp",
            imageAlt:
              "JPMorgan Chase Software Engineering virtual job simulation certificate, issued to Punit Medar via Forage in January 2026",
          },
          {
            title: "Data Analytics Job Simulation",
            shortTitle: "Data Analytics Job Simulation",
            issuer: "Deloitte Australia",
            via: "Forage · Virtual Job Simulation",
            focus: "Data Analytics",
            badge: "Virtual Simulation",
            tier: "primary" as const,
            year: "2026",
            mark: "D",
            providerIcon: null as string | null,
            detail:
              "Forage virtual job simulation (not employment or an internship). Completed practical tasks in data analysis and forensic technology.",
            credentialId: "HtWEsDLKia3bZH4jp",
            credentialUrl: null as string | null,
            image: "/images/certificates/deloitte.webp",
            imageAlt:
              "Deloitte Australia Data Analytics virtual job simulation certificate, issued to Punit Medar via Forage in January 2026",
          },
          {
            title: "GenAI Powered Data Analytics Job Simulation",
            shortTitle: "GenAI Powered Data Analytics Job Simulation",
            issuer: "Tata Group",
            via: "Forage · Virtual Job Simulation",
            focus: "Data Analytics & AI",
            badge: "Virtual Simulation",
            tier: "primary" as const,
            year: "2026",
            mark: "TATA",
            providerIcon: "tata",
            detail:
              "Forage virtual job simulation (not employment or an internship). Completed practical tasks in exploratory data analysis and risk profiling, predicting delinquency with AI, data storytelling for collections strategy and implementing an AI-driven collections strategy.",
            credentialId: "8awTYHNxWkqZo8Mr4",
            credentialUrl: null as string | null,
            image: "/images/certificates/tata.webp",
            imageAlt:
              "Tata Group GenAI Powered Data Analytics virtual job simulation certificate, issued to Punit Medar via Forage in January 2026",
          },
          {
            title: "Front-End Software Engineering Job Simulation",
            shortTitle: "Front-End Software Engineering Job Simulation",
            issuer: "Skyscanner",
            via: "Forage · Virtual Job Simulation",
            focus: "Full-Stack / Frontend",
            badge: "Virtual Simulation",
            tier: "primary" as const,
            year: "2026",
            mark: "S",
            providerIcon: null as string | null,
            detail:
              "Forage virtual job simulation (not employment or an internship). Completed the practical task of creating a Backpack React web app.",
            credentialId: "ikNxwsbZn7nssLoS9",
            credentialUrl: null as string | null,
            image: "/images/certificates/skyscanner.webp",
            imageAlt:
              "Skyscanner Front-End Software Engineering virtual job simulation certificate, issued to Punit Medar via Forage in January 2026",
          },
          {
            title: "Solutions Architecture Job Simulation",
            shortTitle: "Solutions Architecture Job Simulation",
            issuer: "AWS",
            via: "Forage · Virtual Job Simulation",
            focus: "Cloud & Architecture",
            badge: "Virtual Simulation",
            tier: "primary" as const,
            year: "2026",
            mark: "AWS",
            providerIcon: "aws",
            detail:
              "Forage virtual job simulation (not employment or an internship). Completed the practical task of designing a simple, scalable hosting architecture.",
            credentialId: "qeujeC5cRji4RDFhA",
            credentialUrl: null as string | null,
            image: "/images/certificates/aws.webp",
            imageAlt:
              "AWS Solutions Architecture virtual job simulation certificate, issued to Punit Medar via Forage in January 2026",
          },
          {
            title: "Software Engineering Job Simulation",
            shortTitle: "Software Engineering Job Simulation",
            issuer: "Electronic Arts",
            via: "Forage · Virtual Job Simulation",
            focus: "Software Engineering",
            badge: "Virtual Simulation",
            tier: "primary" as const,
            year: "2026",
            mark: "EA",
            providerIcon: null as string | null,
            detail:
              "Forage virtual job simulation (not employment or an internship). Completed practical tasks in writing a feature proposal, creating a game object class, improving an inventory system and shipping a live bugfix.",
            credentialId: "DJXWW288xRNk2vS3y",
            credentialUrl: null as string | null,
            image: "/images/certificates/ea.webp",
            imageAlt:
              "Electronic Arts Software Engineering virtual job simulation certificate, issued to Punit Medar via Forage in January 2026",
          },
          {
            title: "Cybersecurity Job Simulation",
            shortTitle: "Cybersecurity Job Simulation",
            issuer: "Mastercard",
            via: "Forage · Virtual Job Simulation",
            focus: "Security Fundamentals",
            badge: "Virtual Simulation",
            tier: "secondary" as const,
            year: "2025",
            mark: "MC",
            providerIcon: "mastercard",
            detail:
              "Forage virtual job simulation (not employment or an internship) completed in 2025.",
            credentialId: null as string | null,
            credentialUrl: null as string | null,
            image: "/images/certificates/mastercard.webp",
            imageAlt:
              "Mastercard Cybersecurity virtual job simulation certificate, issued to Punit Medar via Forage in 2025",
          },
        ],
      },
    ],
  },

  journey: {
    index: "04",
    label: "Journey",
    heading: ["The road", "so far."] as const,
    intro: "Four steps that took me from my first degree to building AI apps in Bengaluru.",
    note: "Still learning. Still building. Just getting started.",
    steps: [
      {
        title: "Bachelor of Computer Applications",
        tag: "2025 · Belagavi",
        text: "Graduated from GSS College with a CGPA of 7.42, building a foundation in programming, databases, and computer applications.",
      },
      {
        title: "Industry Job Simulations",
        tag: "2025 · Remote",
        text: "Completed practical job simulations with JPMorgan Chase, Deloitte, Tata, Skyscanner, AWS, and Mastercard.",
      },
      {
        title: "Master of Computer Applications",
        tag: "2025–2027 · Bengaluru",
        text: "Pursuing MCA at PES University, expanding my knowledge of software development, data science, and emerging AI technologies.",
      },
      {
        title: "Building with AI",
        tag: "2026 · Bengaluru",
        text: "Developing MeetingMind and TreeLab, combining full-stack development, AI integration, and interactive learning experiences.",
      },
    ],
  },

  projects: {
    index: "05",
    label: "Projects",
    heading: ["Built end to end,", "made to be used."] as const,
    intro:
      "Every project is an opportunity to learn, experiment, and turn ideas into practical solutions.",
    featured: {
      name: "MeetingMind",
      status: "Featured · AI workspace",
      tagline: "meetings in, minutes out.",
      description:
        "MeetingMind turns audio and video recordings into timestamped transcripts, grounded summaries and a structured Minutes of Meeting. It pulls out action items, tracks decisions, shows meeting analytics and exports reports in Markdown, TXT or JSON.",
      features: [
        "Timestamped transcripts",
        "Grounded summaries & minutes",
        "Action items & decisions",
        "JWT auth & per-user data",
      ],
      tech: [
        "Python",
        "FastAPI",
        "React 19",
        "TypeScript",
        "Whisper",
        "FLAN-T5",
        "PyTorch",
        "MongoDB",
        "FFmpeg",
      ],
      image: "/images/meetingmind.png",
      imageAlt:
        "MeetingMind dashboard with a meeting recording player, timestamped transcript, AI minutes and an action items checklist",
      live: null as string | null,
      code: "https://github.com/Punitmedar/MeetingMind",
    },
    others: [
      {
        name: "TreeLab",
        description:
          "An interactive learning platform that visualizes binary trees, Binary Search Trees, AVL trees, and heaps through step-by-step animations, quizzes, and coding challenges.",
        tech: ["React", "Vite", "D3.js", "Node.js", "Express", "MongoDB"],
        image: "/images/treelab.png",
        imageAlt:
          "TreeLab interface showing a binary search tree with one node highlighted during a step-by-step search",
        live: null as string | null,
        code: "https://github.com/Punitmedar/Tree-visualizer",
      },
      {
        name: "Lead Desk",
        description:
          "A web application that collects website enquiries, organizes leads for sales teams, and automates daily email summaries.",
        tech: ["React", "Node.js", "SQLite", "REST APIs"],
        image: "/images/lead-desk.png",
        imageAlt:
          "Lead Desk dashboard showing a table of sales leads, status filters and yesterday's email digest",
        live: null as string | null,
        code: "https://github.com/Punitmedar/lead-desk",
      },
    ],
  },

  contact: {
    index: "06",
    label: "Contact",
    heading: ["Let's build", "something."] as const,
    text: "I'm open to Software Engineering, Python, AI/ML, and Full Stack Development internships and entry-level opportunities. Whether it's an interesting project, a collaboration, or a career opportunity, I'd love to connect.",
    formNote: "This opens your email app with your message ready to send.",
  },

  resume: {
    headline: "Software Engineering Intern · Python · AI/ML · Full-Stack Development",
    phone: "+91 93802 93232",
    phoneHref: "tel:+919380293232",
    updated: "December 2026",
    summary:
      "MCA student at PES University, Bengaluru, passionate about Software Engineering, Artificial Intelligence and building practical applications. I turn ideas into working products, from AI-powered meeting intelligence with MeetingMind to interactive data-structure visualisations with TreeLab, using Python, React, FastAPI, TypeScript and MongoDB. I learn by building and solving real-world problems, and I'm seeking Software Engineering, Python, AI/ML or Full Stack internships and entry-level roles.",
    skillGroups: [
      {
        label: "Programming Languages",
        items: ["Python", "JavaScript", "TypeScript", "Java", "C", "SQL"],
      },
      {
        label: "Frontend Development",
        items: ["React", "Vite", "HTML5", "CSS3", "D3.js"],
      },
      {
        label: "Backend Development",
        items: ["FastAPI", "Node.js", "Express.js", "Flask", "REST APIs"],
      },
      {
        label: "AI & Machine Learning",
        items: ["OpenAI Whisper", "Hugging Face Transformers", "FLAN-T5", "PyTorch", "Prompt Engineering"],
      },
      {
        label: "Databases & Tools",
        items: ["MongoDB", "MySQL", "Git & GitHub", "Postman", "FFmpeg", "Power BI"],
      },
    ],
    projects: [
      {
        name: "MeetingMind",
        subtitle: "AI-powered meeting intelligence workspace",
        stack: "Python · FastAPI · React · TypeScript · MongoDB · OpenAI Whisper · FLAN-T5 · PyTorch · FFmpeg",
        code: "https://github.com/Punitmedar/MeetingMind",
        bullets: [
          "Built a full-stack app that cuts manual note-taking by generating timestamped transcripts, summaries and meeting minutes.",
          "Integrated Whisper for speech-to-text and FLAN-T5 for summarisation, with FFmpeg handling audio extraction.",
          "Built FastAPI endpoints with JWT authentication and MongoDB storage for meeting and user data.",
          "Added action-item tracking, meeting analytics, report export and a responsive React interface.",
        ],
      },
      {
        name: "Tree Visualizer (TreeLab)",
        subtitle: "Data-structures visualisation platform",
        stack: "React.js · Vite · JavaScript · D3.js · Node.js · Express.js · MongoDB",
        code: "https://github.com/Punitmedar/Tree-visualizer",
        bullets: [
          "Built an interactive learning platform that visualises binary trees, BSTs, AVL trees and heaps through step-by-step animations.",
          "Implemented insertion, deletion, search and traversal with step-by-step D3.js playback and operation history.",
          "Built Express REST APIs backed by MongoDB for user accounts and saved snapshots.",
          "Added user dashboards, learning modules with quizzes and interactive coding challenges.",
        ],
      },
    ],
    education: [
      {
        degree: "Master of Computer Applications (MCA)",
        school: "PES University, Bengaluru",
        detail: "Expected 2027",
      },
      {
        degree: "Bachelor of Computer Applications (BCA)",
        school: "GSS College, Belagavi",
        detail: "Graduated 2025 · CGPA 7.42",
      },
    ],
    certifications: [
      {
        title: "Software Engineering Job Simulation",
        issuer: "JPMorgan Chase (Forage)",
        year: "2025",
        detail: "Practised Python financial data visualisation with the Perspective library, REST API integration and Git workflows.",
      },
      {
        title: "Data Analytics Job Simulation",
        issuer: "Deloitte Australia (Forage)",
        year: "2025",
        detail: "Practised data cleaning, feature extraction and analysis with Python and Excel to build dashboards and recommendations.",
      },
      {
        title: "GenAI Powered Data Analytics Job Simulation",
        issuer: "Tata Group (Forage)",
        year: "2025",
        detail: "Explored AI-assisted analytics workflows to extract insights and generate structured reports.",
      },
      {
        title: "AI Fluency for Students",
        issuer: "Anthropic",
        year: "2026",
        detail: "Studied LLM capabilities, responsible AI practices and practical prompt engineering.",
      },
    ],
    otherSimulations:
      "Skyscanner (Front-End Software Engineering), AWS (Solutions Architecture) and Mastercard (Cybersecurity)",
    competencies: [
      "Problem solving",
      "Analytical thinking",
      "Team collaboration",
      "Communication",
      "Continuous learning",
    ],
  },

  footer: {
    note: "Built with Next.js, Tailwind CSS and Motion.",
  },
};

export type Content = typeof content;
export type Stat = Content["about"]["stats"][number];
export type SkillGroup = Content["skills"]["groups"][number];
export type CertificateGroup = Content["certificates"]["groups"][number];
export type CertificateItem = CertificateGroup["items"][number];
export type JourneyStep = Content["journey"]["steps"][number];
export type OtherProject = Content["projects"]["others"][number];
export type Social = Content["socials"][number];
export type NavItem = Content["nav"][number];
