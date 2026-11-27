import project1 from "../assets/projects/project1.png";
import project2 from "../assets/projects/project2.png";
import project3 from "../assets/projects/project3.svg";

const projects = [
  {
    id: 1,
    title: "MentorLagbe - Tutor & Mentorship Marketplace",
    image: project1,
    category: "Full-Stack Ed-Tech Platform",
    technologies: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "MongoDB",
      "Better Auth",
      "Stripe",
    ],
    description:
      "A two-sided marketplace connecting students with verified tutors and mentorship batches across Bangladesh. Features approved tuition listings, student/tutor/admin dashboards, an application flow with accept/reject actions, tiered Pro pricing plans, and live platform statistics.",
    live: "https://mentor-lagbe-kappa.vercel.app/",
    github: "https://github.com/ahsan-sadi/MentorLagbe",
    challenges: [
      "Designing a role-based flow for Students, Tutors, and Admin approval in a single dashboard system",
      "Modeling a multi-step application process (apply, accept, reject) that stays in sync with listing status",
      "Building a pricing and subscription UI with three comparison tiers that stays clear on mobile",
    ],
    future: [
      "Email notifications when a new tuition is approved in a student's subject area",
      "In-app messaging between tutors and accepted applicants",
      "Geolocation-based tuition search for online vs. offline listings",
    ],
  },
  {
    id: 2,
    title: "BookNook - Community Library App",
    image: project2,
    category: "Full-Stack Community App",
    technologies: [
      "Next.js",
      "React",
      "Tailwind CSS",
      "MongoDB",
      "Better Auth",
      "Framer Motion",
    ],
    description:
      "A neighbourhood book-sharing library you can run from your phone. Readers add books to a shared shelf, borrow titles for seven-day loans, and return them with one tap from My Borrows - with category browsing, new-arrival feeds, and per-copy tracking, no cards or late fees.",
    live: "https://book-nook-frontend-self.vercel.app/",
    github: "https://github.com/ahsan-sadi/book-nook-frontend",
    challenges: [
      "Tracking individual copies so a borrowed book immediately disappears from the shelf for other readers",
      "Keeping the catalogue, new-arrivals feed, and My Borrows view consistent after every add/borrow/return action",
      "Designing a small-screen-first flow that covers the full borrow cycle in three steps",
    ],
    future: [
      "Loan history and reading statistics per member",
      "Due-date reminders and gentle overdue nudges instead of fees",
      "Cover image uploads and title search with fuzzy matching",
    ],
  },
  {
    id: 3,
    title: "Bazar Dor - Daily Market Price Tracker",
    image: project3,
    category: "Data Dashboard Web App",
    technologies: [
      "Next.js",
      "React",
      "Tailwind CSS",
      "HeroUI",
      "MongoDB",
      "Better Auth",
    ],
    description:
      "A Bangla-language daily market price board for essentials in Bangladesh - rice, lentils, oil, vegetables, fish, meat, eggs, and spices. Shows today's price per item with percentage change, biggest gainers and losers, per-category filtering, and market-wise detail with averages and min/max ranges.",
    live: "https://bazar-dor-next-a-7-mk1z.vercel.app/",
    github: "https://github.com/ahsan-sadi/BAZAR-DOR-NEXT-A-7",
    challenges: [
      "Presenting 30+ products with prices, units, and change percentages in a layout that stays scannable on mobile",
      "Rendering Bangla localization (digits, currency, dates) consistently across server and client renders",
      "Computing gainers/losers, averages, and min/max ranges efficiently while keeping pages fast",
    ],
    future: [
      "Historical price charts and week-over-week trends per product",
      "Market/region selector with location-based pricing",
      "Daily price-change notifications and a shareable summary card",
    ],
  },
  {
    id: 4,
    title: "FitLog - Workout Library & Planner",
    image: project1,
    category: "Fitness Web Application",
    technologies: [
      "Next.js",
      "React",
      "Tailwind CSS",
      "DaisyUI",
      "React Toastify",
      "React Icons",
    ],
    description:
      "A dark, no-nonsense gym companion with a library of twelve lifts covering every major muscle group. Pick a lift, lock it into today's plan, and watch the week's work add up - each exercise lists equipment, duration, calories, and rating for quick session planning.",
    live: "https://fit-log-ahsan-sadi.vercel.app/",
    github: "https://github.com/ahsan-sadi/FIT-LOG-AHSAN-SADI",
    challenges: [
      "Structuring exercise data so muscle-group filters, library cards, and the daily plan stay in sync",
      "Building a high-contrast dark UI that remains readable in a gym environment on a phone",
      "Persisting the saved plan and workout history without an account system",
    ],
    future: [
      "Set-by-set logging with rest timers and personal records",
      "Weekly split templates and progressive overload tracking",
      "Calories burned summary and streaks across the month",
    ],
  },
];

export default projects;
