import {
  jobs,
  projects,
  profile,
  contact,
  education,
  gallery,
  achievements,
  skills,
} from "./portfolio.js";
import ui from "./labels.js";
const stops = [
  {
    id: "home",
    title: "Home Station",
    boardName: "HOME STATION",
    platform: 0,
    icon: "station",
    direction: [0.084, 0.316, 0.945],
    side: "left",
    building: "homeStation",
  },
  {
    id: "about",
    title: "About me",
    boardName: "ABOUT ME",
    platform: 1,
    icon: "cottage",
    direction: [0.295, -0.713, 0.636],
    side: "left",
    building: "cottage",
  },
  {
    id: "education",
    title: "Education",
    boardName: "EDUCATION",
    platform: 2,
    icon: "campus",
    direction: [0.282, -0.908, -0.311],
    side: "right",
    building: "campusHall",
    framing: {
      distance: 7,
      height: 6.5,
      yawDeg: -45,
    },
  },
  {
    id: "experience",
    title: "Experience",
    boardName: "EXPERIENCE",
    platform: 3,
    icon: "briefcase",
    direction: [-0.786, -0.557, -0.268],
    side: "left",
    building: "cluster",
    childIds: jobs.map((job) => job.id),
    platformOrder: ["sr-groups", "punchbiz"],
  },
  {
    id: "projects",
    title: "Projects",
    boardName: "PROJECTS",
    platform: 4,
    icon: "gears",
    direction: [-0.82, 0.277, 0.501],
    side: "left",
    building: "cluster",
    childIds: projects.map((project) => project.id),
    platformOrder: ["skillforge", "traffic"],
    framing: {
      height: 5.5,
    },
  },
  {
    id: "skills",
    title: "Skills",
    boardName: "SKILLS",
    platform: 5,
    icon: "telescope",
    direction: [-0.378, 0.903, -0.203],
    side: "left",
    building: "observatory",
  },
  {
    id: "achievements",
    title: "Achievements and Leadership",
    boardName: "ACHIEVEMENTS",
    platform: 6,
    icon: "trophy",
    direction: [-0.032, 0.154, -0.988],
    side: "right",
    building: "trophyHall",
  },
  {
    id: "gallery",
    title: "Gallery",
    boardName: "GALLERY",
    platform: 7,
    icon: "frame",
    direction: [0.854, -0.16, -0.495],
    side: "left",
    building: "galleryHouse",
  },
  {
    id: "contact",
    title: "Contact",
    boardName: "CONTACT",
    platform: 8,
    icon: "envelope",
    direction: [0.69, 0.653, 0.311],
    side: "left",
    building: "postOffice",
  },
];
const content = {
  jobs,
  projects,
  profile,
  contact,
  education,
  gallery,
  achievements,
  skills,
  stops,
  ui,
};
var timing = {
  camera: {
    toFollow: {
      duration: 0.7,
      ease: "power2.inOut",
    },
    toFraming: {
      duration: 1.1,
      ease: "power2.inOut",
    },
    toFree: {
      duration: 0.6,
      ease: "power2.out",
    },
    dock: {
      duration: 0.6,
      ease: "power2.inOut",
    },
    toCab: {
      duration: 1.2,
      ease: "power2.inOut",
    },
    cabLookHold: 1.5,
    cabLookBack: {
      duration: 0.8,
      ease: "power2.inOut",
    },
    cabGlance: 0.35,
  },
  trip: {
    shortCap: 2.2,
    longCap: 2.5,
    tunnelFromGaps: 2.5,
  },
  tunnel: {
    accelerate: 0.4,
    pop: {
      duration: 0.25,
      ease: "back.out(2.4)",
    },
    fadeOut: {
      duration: 0.25,
      ease: "power1.in",
    },
    dark: 0.06,
    fadeIn: {
      duration: 0.25,
      ease: "power2.in",
    },
    sink: {
      duration: 0.3,
      ease: "power2.in",
    },
    cruise: 16,
  },
  landing: {
    spin: 0.06,
  },
  crossfade: {
    duration: 0.3,
    ease: "power1.inOut",
  },
  wake: {
    pop: {
      start: 0,
      duration: 0.36,
      peak: 1.12,
    },
    colour: {
      start: 0.12,
      duration: 0.4,
    },
    lights: {
      start: 0.42,
      duration: 0.38,
    },
    smoke: 0.72,
    story: 0.86,
    figures: {
      start: 0.95,
      duration: 0.25,
    },
    total: 1.2,
    sleep: 0.45,
    reducedFade: 0.3,
  },
};
var home = "home";
var storageKey = "tpe.visited";
var stopIds = content.stops.map((e) => e.id);
function isAwake(e, t) {
  return e === "home" || t.includes(e);
}
function hasVisited(e) {
  return e.some((e) => e !== home);
}
function getStorage() {
  try {
    return typeof localStorage > "u" ? null : localStorage;
  } catch {
    return null;
  }
}
function loadVisited(e = getStorage()) {
  try {
    let t = e?.getItem(storageKey);
    let n = t ? JSON.parse(t) : [];
    return Array.isArray(n)
      ? [
          ...new Set(
            n.filter((e) => typeof e == "string" && stopIds.includes(e)),
          ),
        ]
      : [];
  } catch {
    return [];
  }
}
function saveVisited(e, t = getStorage()) {
  try {
    t?.setItem(storageKey, JSON.stringify(e));
  } catch {}
}
var awake = {
  scale: 1,
  colour: 1,
  lights: 1,
  smoke: true,
  story: true,
  figures: 1,
};
var asleep = {
  scale: 1,
  colour: 0,
  lights: 0,
  smoke: false,
  story: false,
  figures: 0,
};
var clamp = (e) => Math.min(1, Math.max(0, e));
var smoothstep = (e) => {
  let t = clamp(e);
  return t * t * (3 - 2 * t);
};
var g = (e, t = 2.2) => {
  let n = clamp(e) - 1;
  return 1 + (t + 1) * n * n * n + t * n * n;
};
var _ = [0.75, 0, 0.9, 0.15, 1, 0.45, 1];
function wake(e, t = false) {
  let n = timing.wake;
  if (e < 0)
    return {
      ...asleep,
    };
  if (t) {
    let t = clamp(e / n.reducedFade);
    return {
      scale: 1,
      colour: t,
      lights: t,
      smoke: false,
      story: true,
      figures: 1,
    };
  }
  if (e >= n.total)
    return {
      ...awake,
    };
  let i = clamp((e - n.pop.start) / n.pop.duration);
  let a = (e - n.lights.start) / n.lights.duration;
  return {
    scale: 1 + (n.pop.peak - 1) * Math.sin(Math.PI * i),
    colour: smoothstep((e - n.colour.start) / n.colour.duration),
    lights: a <= 0 ? 0 : a >= 1 ? 1 : _[Math.floor(a * _.length)],
    smoke: e >= n.smoke,
    story: e >= n.story,
    figures:
      e < n.figures.start ? 0 : g((e - n.figures.start) / n.figures.duration),
  };
}
function sleep(e, t = false) {
  let n = t ? 1 : clamp(e / timing.wake.sleep);
  return {
    ...asleep,
    colour: 1 - smoothstep(n),
  };
}
export {
  isAwake as a,
  sleep as c,
  content as d,
  hasVisited as i,
  wake as l,
  awake as n,
  loadVisited as o,
  getStorage as r,
  saveVisited as s,
  asleep as t,
  timing as u,
};
