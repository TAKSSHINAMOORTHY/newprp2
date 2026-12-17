const github = "https://github.com/TAKSSHINAMOORTHY";
const portrait = { src: (import.meta.env?.BASE_URL ?? "/") + "photo.png", alt: "Taksshinamoorthy V T" };

export const profile = {
  name: "Taksshinamoorthy V T",
  intro:
    "Full-stack developer and AI student building web apps for learning, hiring and healthcare.",
  bio: "I’m from Namakkal, Tamil Nadu. I study Artificial Intelligence and Data Science at Kongu Engineering College and graduate in 2027. At SR Groups I built reusable React interfaces. At PunchBiz I took an online store from product listings to checkout and order management. I like working on both sides of an app, from the first screen a user sees to the data behind it.",
  photo: portrait,
  cutout: portrait,
  interests: ["Full-stack development", "Applied AI", "Database design"],
};
export const contact = {
  email: "taksshinamoorthy@gmail.com",
  links: [
    {
      id: "linkedin",
      label: "LinkedIn",
      url: "https://www.linkedin.com/in/taksshinamoorthyvt/",
    },
    { id: "github", label: "GitHub", url: github },
    {
      id: "leetcode",
      label: "LeetCode",
      url: "https://leetcode.com/u/TaksshinamoorthyVT/",
    },
  ],
  resume: { label: "Résumé", href: (import.meta.env?.BASE_URL ?? "/") + "resume.pdf" },
};
export const education = [
  {
    id: "kec",
    school: "Kongu Engineering College",
    location: "Tamil Nadu, India",
    qualification: "B.Tech",
    field: "Artificial Intelligence and Data Science",
    start: "2023",
    end: "2027",
    scores: [{ label: "CGPA", value: "8.16 / 10" }],
  },
];
export const jobs = [
  {
    id: "punchbiz",
    company: "PunchBiz",
    role: "Full Stack Data Scientist Intern",
    building: "tower",
    start: "2025-12",
    end: "2026-04",
    location: "Remote",
    summary:
      "I built and launched the online store for Shri Thillai Textiles using the MERN stack.",
    caseStudy: {
      context:
        "Shri Thillai Textiles needed a storefront where customers could browse products, add them to a cart and place orders.",
      whatIDid: [
        "Built the product catalog, shopping cart and order management screens.",
        "Designed REST APIs and MongoDB data models for all three modules.",
      ],
      results: ["Delivered a live e-commerce website."],
      stack: ["MongoDB", "Express.js", "React", "Node.js", "REST APIs"],
    },
  },
  {
    id: "sr-groups",
    company: "SR Groups",
    role: "Frontend Engineer Intern",
    building: "studio",
    start: "2025-01",
    end: "2025-12",
    location: "Remote",
    summary:
      "I built responsive interfaces and reusable React components across at least five projects.",
    caseStudy: {
      context:
        "The team worked on several sites that needed consistent layouts across screen sizes and browsers.",
      whatIDid: [
        "Created reusable React components and refined their CSS.",
        "Checked layouts across browsers and worked with teammates through Git.",
      ],
      results: ["Shared components kept layouts consistent across projects."],
      stack: ["React", "JavaScript", "HTML", "CSS", "Git"],
    },
  },
];
const repository = (url) => [{ label: "View on GitHub", url }];
export const projects = [
  {
    id: "skillforge",
    name: "SkillForge AI",
    role: "Learning platform · 2025",
    building: "lab",
    art: "SF.png",
    summary:
      "SkillForge turns a learner’s goals and progress into a personal roadmap and a daily study plan.",
    caseStudy: {
      context:
        "A beginner and a student preparing for interviews need different exercises, even when they share a career goal.",
      users: "Students learning programming and preparing for interviews.",
      whatIDid: [
        "Used test scores, time spent and AI interactions to classify learners into three levels with a decision tree.",
        "Built four AI tools for concept explanations, quizzes, career guidance and mock interviews.",
        "Added live study rooms with chat and a shared whiteboard, plus progress heatmaps.",
        "Implemented more than 250 API routes with JWT authentication, Google and GitHub sign-in, password hashing and rate limiting.",
      ],
      results: [
        "Reached 100+ users.",
        "Offered lessons in three languages and 11 interactive algorithm and data structure visualizers.",
      ],
      stack: [
        "Next.js",
        "React",
        "Node.js",
        "Express.js",
        "MongoDB",
        "Socket.IO",
        "Passport.js",
        "Tailwind CSS",
      ],
      links: repository(github + "/Skill-Forge"),
    },
  },
  {
    id: "traffic",
    name: "AI-Powered Road Traffic Optimization",
    shortName: "Traffic AI",
    role: "Computer vision · 2025",
    building: "yard",
    art: "AI.png",
    summary:
      "A computer vision prototype that counts vehicles in road images and recommends how long a traffic light should stay green.",
    caseStudy: {
      context:
        "A fixed timer gives a quiet street and a busy junction the same amount of green time.",
      whatIDid: [
        "Detected cars, motorcycles, buses, trucks and ambulances with YOLOv8.",
        "Gave ambulances first priority. For other traffic, I started at 10 seconds, added two seconds per vehicle and capped the interval at 60 seconds.",
      ],
      results: [
        "The dashboard shows the detected vehicles, the count and a suggested signal duration for each image.",
      ],
      stack: ["Python", "YOLOv8", "OpenCV", "Streamlit"],
      links: repository(github + "/AI-powered-Road-Traffic-Optimization"),
    },
  },
  {
    id: "gcc-hm",
    name: "GCC Hiring Platform",
    role: "Team project · 2025",
    art: "GCC.png",
    summary:
      "A shared hiring system for multiple companies, from the first job posting through candidate onboarding.",
    caseStudy: {
      users:
        "Platform administrators, company administrators, recruiters and candidates.",
      whatIDid: [
        "Built separate dashboards and permissions for four user roles.",
        "Worked on résumé parsing, skill matching and joining-readiness scores.",
        "Added in-app and email notifications to the application review process.",
      ],
      results: ["Won Best Innovation in Hiring at GCC X Shift 2025."],
      stack: [
        "TypeScript",
        "React",
        "Vite",
        "TanStack Query",
        "Node.js",
        "Express.js",
        "MongoDB",
        "JWT",
      ],
      links: repository("https://github.com/VikramXCode/GCC-HM"),
    },
  },
  {
    id: "pillbridge",
    name: "PillBridge",
    role: "Healthcare · 2026",
    art: "PB.webp",
    summary:
      "Medication reminders and adherence tracking for patients and caregivers.",
    caseStudy: {
      users:
        "People managing a medication schedule and caregivers following their progress.",
      whatIDid: [
        "Built medication reminders and a record of doses taken.",
        "Added caregiver monitoring and JWT authentication.",
      ],
      stack: ["React", "Node.js", "MongoDB", "Tailwind CSS", "JWT"],
    },
  },
  {
    id: "evolved",
    name: "EvolvEd",
    role: "Campus recruitment · 2026",
    art: "EV.png",
    summary:
      "A campus placement platform that brings students, recruiters and administrators into one hiring workflow.",
    caseStudy: {
      users: "Campus placement teams, recruiters and students.",
      stack: ["PostgreSQL", "Supabase", "Prisma", "REST APIs"],
    },
  },
  {
    id: "helpdesk",
    name: "Smart Helpdesk AI",
    role: "IT support · 2026",
    art: "SH.png",
    summary:
      "An AI helpdesk concept for managing IT service requests and support tickets.",
    caseStudy: {
      results: [
        "First place at Hacksphere 2026 and first prize at Thinkathon ’26.",
      ],
      links: repository(github + "/AI-powered-HelpDesk-for-Ticket"),
    },
  },
];
function group(id, name, items) {
  return {
    id,
    name,
    skills: items.map(([name, ...usedIn], i) => ({
      id: id + "-" + i,
      name,
      usedIn,
    })),
  };
}
export const skills = [
  group("frontend", "Frontend", [
    ["React", "sr-groups", "punchbiz", "skillforge"],
    ["Next.js", "skillforge"],
    ["TypeScript", "gcc-hm"],
    ["Tailwind CSS", "pillbridge", "skillforge"],
    ["Vite", "gcc-hm"],
  ]),
  group("backend", "Backend and databases", [
    ["Node.js", "punchbiz", "skillforge"],
    ["Express.js", "punchbiz", "gcc-hm"],
    ["MongoDB", "pillbridge", "punchbiz"],
    ["PostgreSQL", "evolved"],
    ["Socket.IO", "skillforge"],
    ["JWT", "pillbridge", "gcc-hm"],
  ]),
  group("ai", "AI and computer vision", [
    ["Python", "traffic"],
    ["YOLOv8", "traffic"],
    ["OpenCV", "traffic"],
    ["Streamlit", "traffic"],
    ["Decision trees", "skillforge"],
  ]),
];
export const achievements = [
  {
    id: "gcc",
    title: "GCC X Shift",
    year: "2025",
    results: ["Best Innovation in Hiring Award for the GCC Hiring Platform"],
  },
  {
    id: "ideathon",
    title: "Ideathon",
    year: "2026",
    results: ["First place at Tamizhan Skills"],
  },
  {
    id: "hacksphere",
    title: "Hacksphere",
    year: "2026",
    results: ["First place at the AI Coding Club for Smart Helpdesk AI"],
  },
  {
    id: "thinkathon",
    title: "Thinkathon",
    year: "2026",
    results: ["First prize at Kongu Engineering College for Smart Helpdesk AI"],
  },
];
export const gallery = projects.map(({ name, art }, index) => {
  const src = (import.meta.env?.BASE_URL ?? "/") + "gallery/" + art;
  return {
    id: String(index + 1).padStart(2, "0"),
    src,
    thumb: src,
    alt: name + " project artwork",
    caption: name,
    tint: "#171833",
    w: art === "PB.webp" ? 269 : 1280,
    h: art === "PB.webp" ? 268 : 692,
  };
});
