export interface SkillItem {
  name: string;
  focus: string;
  detail: string;
}

export interface SkillGroup {
  id: string;
  title: string;
  summary: string;
  items: SkillItem[];
}

export interface ProjectItem {
  id: string;
  title: string;
  category: string;
  tagline: string;
  description: string;
  architectureNotes: string[];
  technologies: string[];
  status: "In Development" | "Active Exploration" | "Prototype";
  githubUrl: string;
  liveUrl: string;
  accent: string;
  diagramType: "sandbox" | "swarm" | "automation";
}

export interface JourneyStep {
  phase: string;
  title: string;
  context: string;
  description: string;
  focusAreas: string[];
}

export const PORTFOLIO_DATA = {
  personal: {
    name: "Gaurav",
    wordmark: "Gaurav.",
    location: "India",
    headline: "Gaurav.",
    roleStatement:
      "Independent developer exploring artificial intelligence, software architecture, and expressive interactive web experiences.",
    intro:
      "Fascinated by how clear logic, AI systems, and thoughtful motion turn complex ideas into responsive software people love to use.",
    interests: [
      "Artificial Intelligence",
      "Programming & Systems",
      "Creative Development",
      "Interactive Motion",
    ],
  },

  about: {
    heading: "About Me",
    lead: "I learn by taking systems apart and building real working interfaces from scratch.",
    paragraphs: [
      "What draws me to software is the bridge between abstract computation and tactile human experience. Whether writing Python experiments, typing strict TypeScript components, or choreographing real-time animations, I focus on understanding how things work beneath the surface.",
      "My curiosity spans artificial intelligence, backend API design, and expressive front-end interfaces — aiming to combine solid engineering discipline with crisp visual craft.",
    ],
    principles: [
      {
        title: "First-Principles Craft",
        detail: "Prioritize clarity in structure, typography, and logic before adding decoration.",
      },
      {
        title: "Interactive Precision",
        detail: "Design animations to guide attention, confirm state, and respect user control.",
      },
      {
        title: "Continuous Learning",
        detail: "Treat every prototype as an opportunity to deepen mathematics and systems intuition.",
      },
    ],
  },

  skills: [
    {
      id: "ai-python",
      title: "AI & Core Logic",
      summary: "Exploring structured reasoning, algorithms, and model-assisted tooling.",
      items: [
        {
          name: "Python",
          focus: "Core Scripting",
          detail: "Algorithm practice, API utilities, data pipelines, and structured problem solving.",
        },
        {
          name: "AI & ML Systems",
          focus: "Active Exploration",
          detail: "Investigating LLM tool calling, multi-agent coordination loops, and neural fundamentals.",
        },
        {
          name: "Algorithms & Logic",
          focus: "Foundations",
          detail: "Decomposition, discrete reasoning, state machines, and structured complexity habits.",
        },
        {
          name: "Prompt Engineering",
          focus: "System Design",
          detail: "Deterministic context structuring, schema outputs, and validation workflows.",
        },
      ],
    },
    {
      id: "web-engineering",
      title: "Frontend Architecture",
      summary: "Building accessible, responsive full-stack web interfaces with modern React.",
      items: [
        {
          name: "Next.js",
          focus: "App Router",
          detail: "Server/client boundaries, route handlers, metadata architecture, and Vercel builds.",
        },
        {
          name: "React",
          focus: "Component Systems",
          detail: "State orchestration, reusable hooks, ref-driven animation sync, and clean composition.",
        },
        {
          name: "TypeScript",
          focus: "Type Safety",
          detail: "Strict component contracts, shared interfaces, and reliable refactoring across UI.",
        },
        {
          name: "Tailwind CSS",
          focus: "Design Tokens",
          detail: "Consistent spacing grids, accessible contrast, and fluid responsive breakpoints.",
        },
      ],
    },
    {
      id: "motion-canvas",
      title: "Motion & Interactive UI",
      summary: "Turning static layouts into responsive, choreographed digital experiences.",
      items: [
        {
          name: "GSAP",
          focus: "Timeline Engine",
          detail: "Precise multi-actor timelines, Bezier kinematics, and ScrollTrigger reveals.",
        },
        {
          name: "Framer Motion",
          focus: "UI Transitions",
          detail: "Interactive layout shifts, accessible disclosure transitions, and tactile micro-feedback.",
        },
        {
          name: "SVG & Canvas 2D",
          focus: "Procedural Visuals",
          detail: "Vector pointers, alignment guides, node graphs, and zero-jank frame rendering.",
        },
        {
          name: "Web Audio API",
          focus: "Subtle Feedback",
          detail: "Opt-in synthesized clicks and harmonic chimes kept muted by default.",
        },
      ],
    },
    {
      id: "tooling-api",
      title: "Backend & Workflow",
      summary: "Connecting clean server endpoints, version control, and reliable deployment.",
      items: [
        {
          name: "FastAPI & REST",
          focus: "API Architecture",
          detail: "Input validation, JSON contracts, and modular asynchronous task endpoints.",
        },
        {
          name: "Node.js",
          focus: "Runtime Tooling",
          detail: "Automation scripts, CLI utilities, and Next.js server route execution.",
        },
        {
          name: "Git & GitHub",
          focus: "Version Control",
          detail: "Clean commit history, iterative branching, and continuous deployment triggers.",
        },
        {
          name: "UI / UX Architecture",
          focus: "Design Systems",
          detail: "Grid geometry, hierarchy, keyboard accessibility, and responsive discipline.",
        },
      ],
    },
  ] as SkillGroup[],

  projects: [
    {
      id: "agent-sandbox",
      title: "Autonomous Agent Sandbox",
      category: "AI Systems",
      tagline: "Multi-agent coordination & tool-execution architecture",
      description:
        "An experimental sandbox studying how structured LLM agents decompose multi-step prompts, invoke Python utilities safely, and validate execution outputs inside a visual trace view.",
      architectureNotes: [
        "Modular planner-executor separation using strict JSON schemas",
        "Deterministic tool boundary wrappers in Python & FastAPI",
        "Interactive Next.js trace inspector for step-by-step review",
      ],
      technologies: ["Python", "FastAPI", "Next.js", "TypeScript"],
      status: "In Development",
      githubUrl: "https://github.com/gauravchauhanofficial58-lang/portfolio",
      liveUrl: "https://gauravportfolioai.vercel.app",
      accent: "#FACC15",
      diagramType: "sandbox",
    },
    {
      id: "swarm-rebuild-engine",
      title: "Swarm Rebuild UI Engine",
      category: "Creative Development",
      tagline: "Choreographed multi-cursor DOM assembly & Bezier kinematics",
      description:
        "A browser-native collaborative assembly engine powering this portfolio: independent virtual cursors read live layout coordinates and orchestrate progressive wireframe-to-UI transitions.",
      architectureNotes: [
        "DOM-measured bounding targets prevent overlap across breakpoints",
        "Parametric cubic Bezier curves driven via GSAP with zero frame thrash",
        "Instant Skip, Replay, Reduced Motion support, and opt-in Web Audio ticks",
      ],
      technologies: ["TypeScript", "GSAP", "Motion", "Next.js"],
      status: "Prototype",
      githubUrl: "https://github.com/gauravchauhanofficial58-lang/portfolio",
      liveUrl: "https://gauravportfolioai.vercel.app",
      accent: "#38BDF8",
      diagramType: "swarm",
    },
    {
      id: "automation-engine",
      title: "Intelligent Automation Engine",
      category: "Tooling & CLI",
      tagline: "Event-driven task pipelines & developer orchestration",
      description:
        "A lightweight workflow runner exploring how repeatable developer tasks, validation rules, and file transformations can be structured into clean composable CLI stages.",
      architectureNotes: [
        "Schema-validated task inputs & deterministic step logging",
        "Asynchronous worker queue design across Python & Node.js",
        "Clean error reporting built for fast debugging iterations",
      ],
      technologies: ["Python", "Node.js", "REST APIs", "TypeScript"],
      status: "Active Exploration",
      githubUrl: "https://github.com/gauravchauhanofficial58-lang/portfolio",
      liveUrl: "https://gauravportfolioai.vercel.app",
      accent: "#34D399",
      diagramType: "automation",
    },
  ] as ProjectItem[],

  journey: {
    heading: "Learning Journey",
    subheading: "How independent curiosity evolved into structured systems thinking and interactive software.",
    steps: [
      {
        phase: "01 · Discovery",
        title: "HTML, CSS & Structural Curiosity",
        context: "First Principles",
        description:
          "Started inspecting how pages render in the browser — rebuilding layouts by hand to understand boxes, grids, typography hierarchy, and DOM behavior.",
        focusAreas: ["Semantic HTML", "CSS Layout", "Browser DevTools"],
      },
      {
        phase: "02 · Logic & Python",
        title: "Algorithmic Thinking & AI Foundations",
        context: "Computation",
        description:
          "Moved into Python scripting and problem solving, experimenting with data structures, clean functions, REST APIs, and how language models reason step by step.",
        focusAreas: ["Python", "Algorithms", "APIs & Schemas", "AI Exploration"],
      },
      {
        phase: "03 · Creative Web Systems",
        title: "Next.js, TypeScript & Motion Craft",
        context: "Current Focus",
        description:
          "Combining full-stack React & Next.js architecture with TypeScript discipline, GSAP choreography, and accessible interactive UI experiences.",
        focusAreas: ["Next.js", "React", "TypeScript", "GSAP & Motion"],
      },
      {
        phase: "04 · Horizon",
        title: "Computer Science & AI Engineering",
        context: "Long-Term Direction",
        description:
          "Deepening mathematical rigor and computer science foundations to engineer dependable artificial intelligence tools and human-centered software systems.",
        focusAreas: ["Computer Science", "Machine Learning", "Systems Design"],
      },
    ] as JourneyStep[],
  },

  contact: {
    heading: "Let's Build Something Thoughtful",
    subheading:
      "Open to technical conversations, creative web experiments, and learning collaborations.",
    socials: [
      {
        label: "GitHub",
        handle: "@gauravchauhanofficial58-lang",
        url: "https://github.com/gauravchauhanofficial58-lang",
      },
      {
        label: "Portfolio Source",
        handle: "gauravchauhanofficial58-lang/portfolio",
        url: "https://github.com/gauravchauhanofficial58-lang/portfolio",
      },
      {
        label: "Live Deployment",
        handle: "gauravportfolioai.vercel.app",
        url: "https://gauravportfolioai.vercel.app",
      },
    ],
  },
};
