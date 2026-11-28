export interface ProjectItem {
  id: string;
  title: string;
  shortTitle: string;
  category: string;
  tagline: string;
  description: string;
  technologies: string[];
  year: string;
  status: "Active Exploration" | "Prototype" | "Open Architecture" | "In Development";
  githubUrl: string;
  liveUrl: string;
  highlight: string;
  accent: string;
  diagramType: "sandbox" | "spatial" | "automation";
}

export interface StackLane {
  lane: string;
  items: {
    name: string;
    highlighted?: boolean;
    level: string;
    context: string;
  }[];
}

export interface InterestItem {
  number: string;
  id: string;
  title: string;
  subtitle: string;
  description: string;
  technologies: string[];
  focus: string;
}

export interface JourneyMilestone {
  era: string;
  title: string;
  organization: string;
  badge: string;
  description: string;
  isCurrent?: boolean;
  isAspiration?: boolean;
  tags: string[];
}

export const PORTFOLIO_DATA = {
  personal: {
    name: "GAURAV",
    fullName: "Gaurav",
    greeting: "Hello, I'm",
    roleTag: "Technology enthusiast, developer and creator",
    location: "India · Global Horizon",
    heroHeadline:
      "I explore artificial intelligence, build digital software experiences, and craft interactive 3D worlds for the web.",
    bio: "I'm Gaurav — a technology enthusiast, aspiring AI/ML engineer, developer, and independent digital creator exploring the edge of intelligence and craft.",
    aboutHeadline: "HOW I GOT HERE",
    aboutStatement: "Curious by nature. Building with intention.",
    aboutParagraphs: [
      "I'm Gaurav — a curious mind fascinated by how computation, mathematics, and artificial intelligence can turn ideas into living software.",
      "Every build starts with understanding how systems actually work beneath the surface — writing Python algorithms, structuring React and Next.js interfaces, and composing real-time 3D scenes.",
      "Currently studying in Class 8 at Awan Educational Academy (CBSE), while dedicating every spare hour to software architecture, AI/ML experimentation, and aiming toward IIT Bombay CSE."
    ],
    pullQuote:
      "Technology is more than syntax — it is the medium through which curiosity becomes something real you can touch, inspect, and interact with.",
    identityHighlights: [
      {
        value: "Class 8",
        label: "CBSE · Awan Educational Academy",
      },
      {
        value: "AI & Web",
        label: "Python, Next.js & Three.js",
      },
      {
        value: "IIT Bombay",
        label: "Target CSE & AI/ML Horizon",
      },
    ],
  },

  projects: [
    {
      id: "agent-sandbox",
      title: "Project Alpha — Autonomous Agent Sandbox",
      shortTitle: "AGENT SANDBOX",
      category: "AI SYSTEMS",
      tagline: "Experimental multi-agent coordination architecture",
      description:
        "An exploratory sandbox investigating LLM tool-calling loops, task decomposition, and structured multi-agent workflows written in Python and Next.js.",
      technologies: ["Python", "FastAPI", "Next.js", "TypeScript"],
      year: "2026",
      status: "In Development",
      githubUrl: "https://github.com/gauravchauhanofficial58-lang/portfolio",
      liveUrl: "https://gauravportfolioai.vercel.app",
      highlight: "Tool-Calling Graph",
      accent: "#FFD600",
      diagramType: "sandbox",
    },
    {
      id: "spatial-3d",
      title: "Project Beta — Spatial 3D Interface",
      shortTitle: "SPATIAL 3D",
      category: "3D & WEBGL",
      tagline: "Kinetic canvas combining Three.js shaders & editorial layout",
      description:
        "An interactive study in procedural 3D hardware modeling, scroll-driven camera choreographies, custom canvas textures, and particle portrait synthesis.",
      technologies: ["Three.js", "React Three Fiber", "GSAP", "Next.js"],
      year: "2026",
      status: "Prototype",
      githubUrl: "https://github.com/gauravchauhanofficial58-lang/portfolio",
      liveUrl: "https://gauravportfolioai.vercel.app",
      highlight: "WebGL Camera Engine",
      accent: "#A78BFA",
      diagramType: "spatial",
    },
    {
      id: "automation-engine",
      title: "Project Gamma — Intelligent Automation Engine",
      shortTitle: "AUTOMATION ENGINE",
      category: "TOOLING & CLI",
      tagline: "Event-driven workflows & developer automation patterns",
      description:
        "A modular blueprint exploring asynchronous task pipelines, schema validation, and command-line developer orchestration to speed up digital creation.",
      technologies: ["Python", "Node.js", "REST APIs", "TypeScript"],
      year: "2026",
      status: "Active Exploration",
      githubUrl: "https://github.com/gauravchauhanofficial58-lang/portfolio",
      liveUrl: "https://gauravportfolioai.vercel.app",
      highlight: "Async Pipeline",
      accent: "#E9A2C6",
      diagramType: "automation",
    },
  ] as ProjectItem[],

  interests: [
    {
      number: "01",
      id: "ai-ml",
      title: "Artificial Intelligence & ML",
      subtitle: "Neural Networks & Cognition",
      description:
        "Investigating transformer intuition, neural inference mechanics, prompt conditioning, and multi-agent reasoning systems.",
      technologies: ["Python", "PyTorch", "Transformers", "Agent Loops"],
      focus: "Model reasoning & intelligent assistants",
    },
    {
      number: "02",
      id: "software-dev",
      title: "Software & SaaS Architecture",
      subtitle: "Full-Stack Product Craft",
      description:
        "Designing resilient TypeScript web platforms, clean REST APIs, and responsive dark-mode digital products built for real users.",
      technologies: ["Next.js", "React", "TypeScript", "API Design"],
      focus: "Clean modular engineering",
    },
    {
      number: "03",
      id: "creative-coding",
      title: "Creative Coding & 3D Web",
      subtitle: "Three.js, Shaders & Motion",
      description:
        "Turning static web pages into tangible 3D environments using React Three Fiber, GSAP ScrollTrigger choreography, and interactive particles.",
      technologies: ["Three.js", "WebGL", "GSAP", "Canvas 2D"],
      focus: "Interactive browser experiences",
    },
    {
      number: "04",
      id: "ai-automation",
      title: "AI Automation & Tooling",
      subtitle: "Workflows & Developer Systems",
      description:
        "Connecting APIs and structured scripts to eliminate friction and empower independent builders to move faster.",
      technologies: ["Async Queues", "CLI Systems", "JSON Schemas", "Git"],
      focus: "Multiplying builder leverage",
    },
    {
      number: "05",
      id: "math-cs",
      title: "Future Technology & CS Core",
      subtitle: "Algorithms & Competitive Logic",
      description:
        "Building strong foundations in mathematics, logic structures, and problem solving toward computer science research.",
      technologies: ["Algorithms", "Data Structures", "Discrete Logic", "CBSE Core"],
      focus: "First-principles problem solving",
    },
  ] as InterestItem[],

  stackLanes: [
    {
      lane: "AI & Logic",
      items: [
        { name: "PYTHON", highlighted: true, level: "Hands-on Practice", context: "Core scripting, data handling & algorithm design" },
        { name: "AI / ML SYSTEMS", highlighted: true, level: "Active Exploration", context: "Neural concepts, inference & agent architectures" },
        { name: "PROMPT ENGINEERING", level: "Practical Application", context: "Structured context design & tool execution" },
        { name: "ALGORITHMS", level: "Daily Practice", context: "Logical decomposition & mathematical rigor" },
      ],
    },
    {
      lane: "Web & 3D",
      items: [
        { name: "NEXT.JS", highlighted: true, level: "Core Framework", context: "App Router, Server Actions, SSR & optimization" },
        { name: "REACT", highlighted: true, level: "Active Practice", context: "Component state, hooks & lifecycle architecture" },
        { name: "THREE.JS", highlighted: true, level: "Interactive 3D", context: "Procedural geometry, lighting, WebGL & shaders" },
        { name: "TYPESCRIPT", level: "Type-Safe Code", context: "Strict interfaces & reliable architectures" },
        { name: "GSAP SCROLL", level: "Motion Engine", context: "ScrollTrigger pinning & camera choreography" },
        { name: "TAILWIND CSS", level: "Design System", context: "Token-driven responsive dark UI styling" },
      ],
    },
    {
      lane: "Product & Tools",
      items: [
        { name: "UI / UX DESIGN", highlighted: true, level: "Creative Craft", context: "Editorial layout, Figma systems & typography" },
        { name: "SAAS PATTERNS", level: "Product Thinking", context: "APIs, validation & modern product architecture" },
        { name: "GIT & GITHUB", level: "Version Control", context: "Branch workflows & continuous Vercel delivery" },
        { name: "VIDEO EDITING", level: "Storytelling", context: "Visual pacing, transitions & motion design" },
      ],
    },
  ] as StackLane[],

  journey: {
    current: {
      stage: "Class 8",
      institution: "Awan Educational Academy",
      board: "CBSE",
      focus:
        "Strengthening core mathematical foundations, science, and algorithmic thinking alongside independent software engineering.",
    },
    futureAspiration: {
      target: "IIT Bombay",
      program: "Computer Science & AI/ML",
      vision:
        "Aspiring to join India's premier technology institute to research artificial intelligence, distributed systems, and human-centered computing.",
    },
    timeline: [
      {
        era: "GENESIS",
        title: "The First Spark of Code",
        organization: "Self-Initiated Exploration",
        badge: "Origin",
        description:
          "Discovered the joy of building from scratch — writing HTML, CSS, and first logic scripts to understand how the web works.",
        tags: ["HTML5", "Logic", "First Scripts"],
      },
      {
        era: "FOUNDATION",
        title: "Python & Modern Web Frameworks",
        organization: "Independent Builder",
        badge: "Growth",
        description:
          "Expanded into Python scripting, React component architecture, and Git workflows while building full interactive websites.",
        tags: ["Python", "React", "TypeScript", "Git"],
      },
      {
        era: "CLASS 8",
        title: "Awan Educational Academy (CBSE)",
        organization: "Academic & AI Exploration",
        badge: "Present Day",
        description:
          "Balancing school studies in Class 8 with deep exploration in Next.js, Three.js 3D graphics, and autonomous AI systems.",
        isCurrent: true,
        tags: ["Class 8", "CBSE", "Next.js", "AI/ML"],
      },
      {
        era: "HORIZON",
        title: "IIT Bombay — CSE & AI/ML",
        organization: "North Star Goal",
        badge: "Aspiration",
        description:
          "The long-term academic target: mastering mathematics and computer science to build meaningful future technology.",
        isAspiration: true,
        tags: ["IIT Bombay", "Computer Science", "Deep Learning"],
      },
    ] as JourneyMilestone[],
  },

  contact: {
    heading: "GOT SOMETHING TO BUILD?",
    subheading:
      "Open to learning collaborations, AI/web experiments, and conversations with fellow builders.",
    socials: [
      { label: "GitHub Profile", url: "https://github.com/gauravchauhanofficial58-lang", tag: "CODE" },
      { label: "Portfolio Source", url: "https://github.com/gauravchauhanofficial58-lang/portfolio", tag: "REPO" },
      { label: "Live Production", url: "https://gauravportfolioai.vercel.app", tag: "LIVE" },
    ],
  },
};
