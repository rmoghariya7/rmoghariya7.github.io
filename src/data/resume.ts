// All site content lives here. It is taken from the full-stack resume.
// Edit this file (and replace the PDF in /public) when a resume changes.

export const profile = {
  name: "Rahul Moghariya",
  title: "Full-Stack Developer | AI Engineer",
  email: "rmoghariya7@gmail.com",
  phone: "+91 81604 23252",
  phoneHref: "tel:+918160423252",
  linkedin: "https://www.linkedin.com/in/rmoghariya7",
  github: "https://github.com/rmoghariya7",
  photo: "/portfolio-new/profile.jpg",
  resume: "/portfolio-new/Rahul_Moghariya_FullStack_Resume.pdf",
  resumeFileName: "Rahul_Moghariya_Resume.pdf",
};

export const company = {
  name: "ZURU Tech",
  role: "Software Engineer I",
  period: "Jan 2023 – Present",
};

export const education = {
  school: "Gandhinagar Institute of Technology",
  university: "Gujarat Technological University (GTU)",
  degree: "Bachelor of Engineering (B.E.), Information Technology",
  period: "2019 – 2023",
  score: "CGPA 8.2/10",
};

type Project = {
  name: string;
  role: string;
  domain: string;
  tech: string[];
  summary: string;
  points: string[];
};

type Resume = {
  summary: string;
  skills: [group: string, items: string][];
  experience: string[];
  projects: Project[];
};

const storeLocatorSummary =
  "ZURU brands needed a way to help shoppers find nearby stores carrying selected products without building a separate locator for each website.";
const projectChatSummary =
  "Dream Catcher teams use Project Chat to exchange messages, share files and make voice and video calls without leaving the application.";
const complianceSummary =
  "Dream Catcher teams research location-specific building codes and review compliance findings for structural, electrical, plumbing and HVAC work.";

const aiSkills =
  "Claude Code, custom AI skills and agents, spec-driven development, AI model integration (text, image, voice), AI-driven browser testing";
const practices =
  "Code reviews and mentoring, Agile, performance optimization, debugging, requirement gathering, client communication";

export const resume: Resume = {
  summary:
    "Full-Stack Developer with 4 years of experience building SaaS products and enterprise web applications, mainly with React.js, TypeScript, JavaScript, Node.js, Express.js and MongoDB. Built a configurable Store Locator SaaS product used across multiple ZURU brand websites and contributed to AI-powered building-code compliance and real-time messaging applications. Uses Claude Code, custom AI skills and agents to apply engineering standards, plan features as written specs and review code file by file.",
  skills: [
    ["Languages", "TypeScript, JavaScript (ES6+), Python, SQL, HTML5, CSS3"],
    ["Frontend", "React.js, Next.js, Redux Toolkit (RTK Query), React Query, Zustand, Context API, React Hook Form, Formik"],
    ["UI frameworks", "Material UI (MUI), Tailwind CSS, shadcn/ui"],
    ["Backend and APIs", "Node.js, Express.js, REST APIs, GraphQL, Microservices, WebRTC"],
    ["Databases", "PostgreSQL, MongoDB, SQL"],
    ["AI-native development", aiSkills],
    ["Testing", "Jest, test-first development"],
    ["Tools and DevOps", "Git & GitHub, Docker (basics), VS Code, AWS (basics)"],
    ["Engineering practices", practices],
    ["Maps and location", "OpenLayers, Google location search"],
  ],
  experience: [
    "Independently built and deployed Store Locator, from database design to the embeddable widget, and led two developers on Dream Catcher’s Project Chat.",
    "Reviewed junior developers’ merge requests and mentored them on application architecture, debugging and coding standards.",
    "Worked with subject matter experts in China to translate building-code requirements into software features for Dream Catcher.",
    "Built custom AI skills and agents that apply ZURU’s architecture rules. Contributed to Synex, an internal tool that uses MCP to automate merge request reviews across ZURU repositories.",
    "Created and published a shared HTTP interceptor as an npm package for multiple services, supporting upload progress, preferred-language headers and custom Axios options.",
    "Built reusable invitation and collaboration components with role-based access controls for ZURU’s in-house UI Kit.",
    "Migrated the account application from Create React App to Vite and integrated project and user APIs into the cart, checkout and order history workflows.",
  ],
  projects: [
    {
      name: "Store Locator",
      role: "Full-Stack Developer",
      domain: "Retail SaaS",
      tech: ["Next.js", "Node.js", "Express.js", "PostgreSQL", "JavaScript", "OpenLayers", "Google location search"],
      summary: storeLocatorSummary,
      points: [
        "Independently designed the database, developed backend APIs and deployed the dashboard and widget used across multiple ZURU brand websites.",
        "Built a dashboard where brand teams sign in, select products and customize the locator’s appearance.",
        "Generated embed code with an HTML container and JavaScript snippet so each brand could add its configured locator to an existing website.",
        "Combined Google location suggestions with OpenLayers map markers and store listings showing distances from the selected location.",
      ],
    },
    {
      name: "Project Chat",
      role: "Project Lead",
      domain: "Real-Time Communication",
      tech: ["React.js", "TypeScript", "Zustand", "Socket.IO", "REST APIs", "Web Workers", "Vite", "AWS CloudFront"],
      summary: projectChatSummary,
      points: [
        "Took over an existing application and led two developers through feature delivery, code reviews and the migration from Webpack to Vite.",
        "Developed and integrated messaging APIs for replies, forwarding, editing and unsending. Used Zustand and Socket.IO to synchronize group conversations, reactions and presence updates.",
        "Resolved race conditions between API responses and socket events that affected unread counts, delivery status and failed-message retries.",
        "Implemented secure attachment access using presigned URLs and automatic renewal of expired CloudFront links. Virtualized long conversations and moved spellcheck to Web Workers.",
        "Added document previews, clipboard image uploads and a keyboard-accessible image gallery.",
      ],
    },
    {
      name: "Code Compliance Tool",
      role: "Software Engineer",
      domain: "Construction Technology",
      tech: ["React.js", "Node.js", "TypeScript", "Redux", "shadcn/ui", "Tailwind CSS", "PostgreSQL", "OpenLayers", "RAG", "MCP"],
      summary: complianceSummary,
      points: [
        "Designed an agentic workflow for the CCT rewrite using custom Claude Code agents to turn written specifications into small, reviewable changes aligned with the application’s feature-based architecture.",
        "Used the workflow to migrate compliance research features from JavaScript to TypeScript and replace legacy UI components with shadcn/ui and Tailwind CSS. Verified each change through file-by-file review and automated tests, including unit tests.",
        "Owned the Test Plan and AI Review modules. Integrated test-plan APIs and polled asynchronous AI reviews to show progress in activity logs.",
        "Integrated RAG and MCP to retrieve building-code information and stream chatbot responses.",
        "Extended the OpenLayers mapping system so researchers could examine wind data and trace jurisdictional boundaries across five levels of geographic subdivision.",
      ],
    },
  ],
};
