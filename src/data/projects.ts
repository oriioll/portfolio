import type Project from "./model/Project.ts";

export const PROJECTS: Project[] = [
  // TODO: Uncomment ScanDesk (and its translations in src/i18n/lang/es.ts,
  // en.ts and cat.ts) once its mockup exists at /mockups/mockupScandesk.webp.
  /*
  {
    titleKey: "projects.scandesk.title",
    descKey: "projects.scandesk.desc",
    image: "/mockups/mockupScandesk.webp",
    stack: [
      {
        category: "FRONTEND",
        name: "Angular",
        icon: "/icons/angular.svg",
        learning: true,
      },
      {
        category: "FRONTEND",
        name: "TypeScript",
        icon: "/icons/ts.svg",
        learning: false,
      },
      {
        category: "BACKEND",
        name: "Laravel",
        icon: "/icons/laravel.svg",
        learning: true,
      },
      {
        category: "BACKEND",
        name: "Node.js",
        icon: "/icons/nodejs.svg",
        learning: false,
      },
    ],
    githubUrl: "https://github.com/oriioll/scandesk",
    status: "Active dev",
  },
  */
  {
    titleKey: "projects.autotracker.title",
    descKey: "projects.autotracker.desc",
    image: "/mockups/mockupAutotracker.webp",
    stack: [
      {
        category: "FRONTEND",
        name: "Vue.js",
        icon: "/icons/vue.svg",
        learning: false,
      },
      {
        category: "FRONTEND",
        name: "TypeScript",
        icon: "/icons/ts.svg",
        learning: false,
      },
      {
        category: "BACKEND",
        name: "Supabase",
        icon: "/icons/supabase.svg",
        learning: false,
      },
      {
        category: "TOOLS",
        name: "Gemini",
        icon: "/icons/gemini.svg",
        learning: false,
      },
    ],
    githubUrl: "https://github.com/oriioll/autotracker",
    demoUrl: "https://app-autotracker.vercel.app/",
    status: "Finished",
  },
  {
    titleKey: "projects.kraveEcommerce.title",
    descKey: "projects.kraveEcommerce.desc",
    image: "/mockups/mockupKraveEcommerce.webp",
    stack: [
      {
        category: "FRONTEND",
        name: "Vue.js",
        icon: "/icons/vue.svg",
        learning: true,
      },
      {
        category: "BACKEND",
        name: "Node.js",
        icon: "/icons/nodejs.svg",
        learning: false,
      },
      {
        category: "FRONTEND",
        name: "TypeScript",
        icon: "/icons/ts.svg",
        learning: false,
      },
    ],
    githubUrl: "https://github.com/oriioll/krave_ecommerce",
    demoUrl: "https://krave-ecommerce.vercel.app/",
    status: "Finished",
  },
  {
    titleKey: "projects.cineflic.title",
    descKey: "projects.cineflic.desc",
    image: "/mockups/cineflic.webp",
    stack: [
      {
        category: "FRONTEND",
        name: "Vue.js",
        icon: "/icons/vue.svg",
        learning: true,
      },
      {
        category: "FRONTEND",
        name: "TypeScript",
        icon: "/icons/ts.svg",
        learning: true,
      },
      {
        category: "BACKEND",
        name: "Supabase",
        icon: "/icons/supabase.svg",
        learning: true,
      },
    ],
    demoUrl: "https://mycineflic.vercel.app",
    githubUrl: "https://github.com/oriioll/cineflic",
    status: "Finished",
  },
  {
    titleKey: "projects.funWithFlags.title",
    descKey: "projects.funWithFlags.desc",
    image: "/mockups/mockupFunwithflags.webp",
    stack: [
      {
        category: "BACKEND",
        name: "PHP",
        icon: "/icons/php-dark.svg",
        learning: true,
      },
      {
        category: "BACKEND",
        name: "SQLite",
        icon: "/icons/sqlite.svg",
        learning: false,
      },
      {
        category: "FRONTEND",
        name: "CSS3",
        icon: "/icons/css.svg",
        learning: false,
      },
    ],
    githubUrl: "https://github.com/oriioll/fun-with-flags",
    status: "Finished",
  },
  /** 
  {
    titleKey: "projects.financeApp.title",
    descKey: "projects.financeApp.desc",
    image: "/mockups/mockupFinanceApp.webp",
    stack: [
      {
        category: "BACKEND",
        name: "Kotlin",
        icon: "/icons/kotlin.svg",
        learning: false,
      },
      {
        category: "FRONTEND",
        name: "Android Studio",
        icon: "/icons/android.svg",
        learning: false,
      },
      {
        category: "BACKEND",
        name: "Supabase",
        icon: "/icons/supabase.svg",
        learning: true,
      },
    ],
    demoUrl: "https://appfinance-alpha.vercel.app/",
    githubUrl: "https://github.com/oriioll/financeApp",
    status: "Active dev",
  },*/
  {
    titleKey: "projects.shorty.title",
    descKey: "projects.shorty.desc",
    image: "/mockups/mockupShorty.webp",
    stack: [
      {
        category: "FRONTEND",
        name: "Vue.js",
        icon: "/icons/vue.svg",
        learning: true,
      },
      {
        category: "FRONTEND",
        name: "TypeScript",
        icon: "/icons/ts.svg",
        learning: true,
      },
    ],
    demoUrl: "https://appshorty.vercel.app",
    githubUrl: "https://github.com/oriioll/shorty",
    status: "Finished",
  } /*
  {
    titleKey: "projects.loomi.title",
    descKey: "projects.loomi.desc",
    image: "/mockups/mockupLoomi.webp",
    stack: [
      {
        category: "FRONTEND",
        name: "Vue.js",
        icon: "/icons/vue.svg",
        learning: true,
      },
      {
        category: "FRONTEND",
        name: "TypeScript",
        icon: "/icons/ts.svg",
        learning: true,
      },
    ],
    demoUrl: "https://apploomi.vercel.app",
    githubUrl: "https://github.com/oriioll/loomi",
    status: "Active dev",
  },,
  {
    titleKey: "projects.bocaoProject.title",
    descKey: "projects.bocaoProject.desc",
    image: "/mockups/mockupBocao.webp",
    stack: [
      {
        category: "FRONTEND",
        name: "HTML5",
        icon: "/icons/html.svg",
        learning: false,
      },
      {
        category: "FRONTEND",
        name: "CSS3",
        icon: "/icons/css.svg",
        learning: false,
      },
      {
        category: "FRONTEND",
        name: "JavaScript",
        icon: "/icons/js.svg",
        learning: false,
      },
    ],
    demoUrl: "https://oriioll.github.io/bocao-project/",
    githubUrl: "https://github.com/oriioll/bocao-project",
    status: "Finished",
  },*/,
];
