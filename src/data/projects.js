export const projects = [
  {
    id: 1,
    title: "TopRank Agent",
    description:
      "Contributed to an AI-agent platform for intelligent task execution and workflow automation. Helped implement connections between user-facing workflows and agent-driven capabilities.",
    tags: ["AI Agents", "Workflow Automation", "Full-Stack", "API Integration"],
    highlightTags: ["AI Agents", "Workflow Automation"],
    year: "2026",
    demoUrl: "https://toprankagent.com",
    featured: true,
    slug: "toprank-agent",
    role: "Contributor · AI-Agent Platform",
    overview:
      "An AI-agent platform designed for intelligent task execution and workflow automation, bridging user-facing product flows with agent-driven capabilities.",
    screenshots: [],
    techLogos: [
      { title: "React", icon: "SiReact" },
      { title: "TypeScript", icon: "SiTypescript" },
      { title: "Node.js", icon: "SiNodedotjs" },
      { title: "Python", icon: "SiPython" },
    ],
    keyFeatures: [
      "Contributed to an AI-agent platform for intelligent task execution and workflow automation.",
      "Helped implement connections between user-facing workflows and agent-driven capabilities.",
    ],
    architectureNotes:
      "Focused on integrating user-facing product workflows with backend agent-driven task execution and automation capabilities.",
    outcome:
      "Live platform at toprankagent.com supporting AI-agent task execution and workflow automation.",
  },
  {
    id: 2,
    title: "NimbusIQ",
    description:
      "Helped build a cloud cost-optimization platform that turns usage and billing telemetry into actionable insights using a decoupled read-only sync layer, PostgreSQL, and Google Agent Development Kit.",
    tags: ["Google ADK", "Multi-Agent Systems", "PostgreSQL", "Telemetry Pipelines", "Cloud Cost Analysis"],
    highlightTags: ["Google ADK", "PostgreSQL"],
    year: "2026",
    featured: true,
    slug: "nimbusiq",
    role: "Cloud Cost Optimization & Multi-Agent Intelligence",
    overview:
      "A cloud cost-optimization platform that turns cloud usage and billing telemetry into actionable insights through multi-agent orchestration.",
    screenshots: [],
    techLogos: [
      { title: "Google ADK", icon: "SiGoogle" },
      { title: "Python", icon: "SiPython" },
      { title: "PostgreSQL", icon: "SiPostgresql" },
      { title: "FastAPI", icon: "SiFastapi" },
    ],
    keyFeatures: [
      "Helped build a cloud cost-optimization platform that turns usage and billing telemetry into actionable insights.",
      "Architecture uses a decoupled, read-only cloud-data sync layer that normalizes telemetry into PostgreSQL.",
      "Google Agent Development Kit agents consume prepared snapshots instead of accessing customer cloud accounts directly.",
      "Focus areas: multi-agent orchestration, cloud cost analysis, telemetry pipelines, PostgreSQL, and Google Agent Development Kit.",
    ],
    architectureNotes:
      "Architecture uses a decoupled, read-only cloud-data sync layer that normalizes telemetry into PostgreSQL; Google Agent Development Kit agents consume prepared snapshots instead of accessing customer cloud accounts directly.",
    outcome:
      "Enables safe, snapshot-driven multi-agent cloud cost analysis without granting agents direct access to customer cloud accounts.",
  },
  {
    id: 3,
    title: "SmartVoom",
    description:
      "Developed a real-time video-conferencing platform with AI meeting intelligence and proctoring capabilities using React, TypeScript, Express.js, LiveKit WebRTC, MediaPipe, and OpenCV.",
    tags: ["React", "TypeScript", "Express.js", "LiveKit WebRTC", "MediaPipe", "OpenCV"],
    highlightTags: ["LiveKit WebRTC", "MediaPipe"],
    year: "2026",
    demoUrl: "https://smartvoom.com",
    featured: true,
    slug: "smartvoom",
    role: "Full-Stack & Computer Vision Developer",
    overview:
      "A real-time video-conferencing platform combining AI meeting intelligence with camera-based proctoring capabilities.",
    screenshots: [],
    techLogos: [
      { title: "React", icon: "SiReact" },
      { title: "TypeScript", icon: "SiTypescript" },
      { title: "Express.js", icon: "SiExpress" },
      { title: "Node.js", icon: "SiNodedotjs" },
      { title: "OpenCV", icon: "SiOpencv" },
    ],
    keyFeatures: [
      "Developed a real-time video-conferencing platform with AI meeting intelligence and proctoring capabilities.",
      "Integrated React and TypeScript interfaces with an Express.js backend and LiveKit WebRTC for real-time meeting experiences.",
      "Used MediaPipe Vision Tasks and OpenCV for camera-based computer-vision functionality supporting proctoring.",
    ],
    architectureNotes:
      "Integrated React and TypeScript interfaces with an Express.js backend and LiveKit WebRTC for real-time meeting experiences, alongside MediaPipe Vision Tasks and OpenCV for camera-based proctoring.",
    outcome:
      "Live platform at smartvoom.com delivering real-time video conferencing with AI meeting intelligence and computer-vision proctoring.",
  },
  {
    id: 4,
    title: "Fingss",
    description:
      "Building a finance-management platform for small finance consultancies, initially focused on vehicle finance, with tenant-scoped workflows using React / Next.js, Express.js, Supabase, and PostgreSQL.",
    tags: ["React", "Next.js", "Express.js", "Supabase", "PostgreSQL"],
    highlightTags: ["Next.js", "Supabase"],
    year: "2026",
    demoUrl: "https://fingss.com",
    featured: false,
    slug: "fingss",
    role: "Full-Stack Builder",
    overview:
      "A multi-tenant finance-management platform built for small finance consultancies, initially focused on vehicle finance.",
    screenshots: [],
    techLogos: [
      { title: "React", icon: "SiReact" },
      { title: "Next.js", icon: "SiNextdotjs" },
      { title: "Express.js", icon: "SiExpress" },
      { title: "Supabase", icon: "SiSupabase" },
      { title: "PostgreSQL", icon: "SiPostgresql" },
    ],
    keyFeatures: [
      "Building a finance-management platform for small finance consultancies, initially focused on vehicle finance.",
      "Designed workflows for customer onboarding, vehicle and loan records, repayment schedules, payment tracking, document management, and role-based portals.",
      "Designed tenant-scoped data workflows for consultancy-level separation using React / Next.js, Express.js, Supabase and PostgreSQL.",
    ],
    architectureNotes:
      "Tenant-scoped data workflows provide consultancy-level separation across React / Next.js interfaces, an Express.js backend, Supabase, and PostgreSQL.",
    outcome:
      "In active development and accessible at fingss.com, streamlining vehicle-finance operations and role-based portal workflows for small consultancies.",
  },
];
