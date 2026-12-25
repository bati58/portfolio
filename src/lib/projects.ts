export type ProjectKind = "software" | "design";

export type GalleryImage = {
  src: string;
  alt: string;
  caption: string;
  objectPosition?: string;
  aspectRatio?: string;
};

export type PortfolioProject = {
  slug: string;
  title: string;
  kind: ProjectKind;
  description: string;
  technologies: string[];
  cover: string;
  gallery: GalleryImage[];
  bullets: string[];
  github?: string;
  live?: string;
  figma?: string;
};

export const projects: PortfolioProject[] = [
  {
    slug: "youtube",
    title: "YouTube Clone",
    kind: "software",
    description: "Pixel-focused YouTube UI clone featuring search, category filters, and a responsive video player layout.",
    technologies: ["HTML", "CSS", "JavaScript"],
    cover: "/youtube/youtube.jpg",
    gallery: [
      { src: "/youtube/youtube.jpg", alt: "YouTube Clone home screen", caption: "Channel-style grid with hover states, category chips, and quick play layout." },
      { src: "/youtube/youtube2.png", alt: "YouTube Clone secondary screen", caption: "Adding videos and thumbnails via YouTube link or local upload." },
    ],
    bullets: ["Responsive layout matching YouTube's design.", "Search and category filtering system."],
    live: "https://bati58.github.io/youtube-clone/",
    github: "https://github.com/bati58/youtube-clone",
  },
  {
    slug: "finance",
    title: "Personal Finance Tracker",
    kind: "software",
    description: "Folio tracks income and expenses in Ethiopian birr (ETB) and compares weekly spending against a budget.",
    technologies: ["React", "Vite", "Node.js", "Express", "PostgreSQL"],
    cover: "/finance/overview.png",
    gallery: [
      { src: "/finance/overview.png", alt: "Folio dashboard with a cash flow chart and weekly budget", caption: "Compare income and expenses over eight weeks and review spending by category.", objectPosition: "30% top", aspectRatio: "16 / 9" },
      { src: "/finance/sign-in.png", alt: "Folio sign-in form beside an illustrated mountain landscape", caption: "Sign in with an email and password, recover access, or create a new account.", aspectRatio: "16 / 9" },
    ],
    bullets: ["Secure REST API with protected routes.", "Weekly budget tracking and transaction exports to CSV."],
    live: "https://personal-finance-tracker-virid-nine.vercel.app/",
    github: "https://github.com/bati58/personal-finance-tracker",
  },
  {
    slug: "moviehub",
    title: "MovieHub",
    kind: "software",
    description: "A movie discovery app for browsing trending films, watching trailers, and finding where to stream each title.",
    technologies: ["JavaScript", "Node.js", "Express", "PostgreSQL", "TMDB API"],
    cover: "/moviehub/moviehub.jpg",
    gallery: [
      { src: "/moviehub/moviehub.jpg", alt: "MovieHub homepage featuring Spider-Man: Across the Spider-Verse", caption: "Featured films rotate through short previews, with controls to watch the trailer or save a film.", objectPosition: "left top" },
      { src: "/moviehub/moviehub2.jpg", alt: "MovieHub trending and top-rated movie posters", caption: "Movie cards show ratings, release years, and genres, with a bookmark button for the watchlist." },
      { src: "/moviehub/moviehub3.jpg", alt: "MovieHub sign-in dialog", caption: "Returning viewers can sign in or reset their password. New viewers can create an account." },
    ],
    bullets: ["Search by title, cast, or director and filter by genre and release year.", "Personal watchlists and viewing history stored in PostgreSQL.", "TMDB integration for trailers and streaming providers.", "Admin dashboard for managing the catalog, featured films, and user accounts."],
    live: "https://moviehub-xpqp.onrender.com",
    github: "https://github.com/bati58/MovieHub",
  },
  {
    slug: "ecommerce",
    title: "E-commerce",
    kind: "software",
    description: "Full checkout flow with JWT auth, cart, and order history backed by a Node and Express API.",
    technologies: ["Node.js", "Express", "PostgreSQL", "TypeScript"],
    cover: "/ecommerce/eshop-home.png",
    gallery: [
      { src: "/ecommerce/eshop-home.png", alt: "E-commerce storefront home page", caption: "Storefront with featured products, category browsing, and coupon offers." },
      { src: "/ecommerce/eshop-deals.png", alt: "E-commerce deals and product bundles", caption: "Product deals and curated bundles with prices and shopping actions." },
    ],
    bullets: ["Secure authentication and profile dashboard.", "Catalog browsing, cart, and checkout pipeline."],
    github: "https://github.com/bati58/e-commerce.git",
  },
  {
    slug: "pharmaflow",
    title: "PharmaFlow",
    kind: "software",
    description: "Role-based pharmacy management system for digitizing multi-branch inventory, sales, transfers, and staff operations.",
    technologies: ["PHP 8+", "MySQL", "JavaScript", "Chart.js", "PHPMailer"],
    cover: "/pharmaflow/dashboard.png",
    gallery: [
      { src: "/pharmaflow/dashboard.png", alt: "PharmaFlow pharmacy management dashboard", caption: "Operations dashboard with branch, inventory, sales, revenue, analytics, and critical stock metrics." },
      { src: "/pharmaflow/login.png", alt: "PharmaFlow staff sign-in screen", caption: "Secure staff sign-in experience for authorized pharmacy access." },
      { src: "/pharmaflow/signin-success.png", alt: "PharmaFlow successful sign-in message", caption: "Clear success feedback after staff authentication." },
    ],
    bullets: ["Role-based access for pharmacy staff and managers.", "Multi-branch inventory management with stock transfers and low-stock alerts.", "Point-of-sale processing, sales history, reporting, and dashboard analytics.", "Email delivery for user invitations and account alerts with PHPMailer."],
    github: "https://github.com/bati58/pharmacy-management-system.git",
  },
  {
    slug: "usms",
    title: "Stock Management System",
    kind: "software",
    description: "A full-stack, role-based university stock and inventory control system for managing receipts, requisitions, transfers, fixed assets, audits, and reporting across departments.",
    technologies: ["React", "Vite", "Node.js", "Express", "PostgreSQL", "JWT", "Tailwind CSS"],
    cover: "/usms/dashboard.png",
    gallery: [
      { src: "/usms/dashboard.png", alt: "USMS inventory management dashboard", caption: "Administrator dashboard showing stock metrics, item categories, pending approvals, and recent activity." },
      { src: "/usms/login.png", alt: "USMS sign-in screen", caption: "USMS sign-in experience for university stock management." },
    ],
    bullets: ["Role-based permissions for university staff, inventory managers, and operational teams.", "End-to-end stock lifecycle management including receipts, transfers, warehousing, requisitions, returns, and disposals.", "Fixed asset tracking, stock taking, reconciliation, gate verification, and audit logging.", "Modern React frontend with secure Express API, JWT auth, and PostgreSQL-backed data integrity."],
    github: "https://github.com/bati58/USMS.git",
  },
  {
    slug: "selam-beauty",
    title: "Selam Beauty Salon",
    kind: "design",
    description: "A salon mobile app UI/UX concept for onboarding, service discovery, stylist selection, and appointment booking.",
    technologies: ["UI/UX", "Figma", "Mobile App", "Appointment Flow"],
    cover: "/selam-beauty/cover.png",
    gallery: [
      { src: "/selam-beauty/welcome-screen.png", alt: "Selam Beauty Salon welcome screen", caption: "Opening visual that sets the salon mood." },
      { src: "/selam-beauty/home.png", alt: "Selam Beauty Salon home screen", caption: "Personalized landing screen with booking CTA and service shortcuts." },
      { src: "/selam-beauty/login.png", alt: "Selam Beauty Salon sign-in screen", caption: "Simple login flow with clear fields and alternate sign-in." },
      { src: "/selam-beauty/hair-services.png", alt: "Selam Beauty Salon hair services", caption: "Category-based browsing with pricing and duration." },
      { src: "/selam-beauty/facial-services.png", alt: "Selam Beauty Salon facial services", caption: "Service cards focused on visual appeal and scanability." },
      { src: "/selam-beauty/stylists-list.png", alt: "Selam Beauty Salon stylist list", caption: "Stylist list with roles, ratings, and experience." },
      { src: "/selam-beauty/stylists-selected.png", alt: "Selam Beauty Salon selected stylist", caption: "Multi-step appointment flow showing booking progress." },
      { src: "/selam-beauty/profile.png", alt: "Selam Beauty Salon profile", caption: "Account overview for personal information and preferences." },
    ],
    bullets: ["Designed for fast service discovery and low-friction booking.", "Balances soft salon branding with task-focused mobile navigation.", "Covers authentication, home, categories, stylist selection, and profile screens."],
    github: "https://github.com/bati58/FUTURE_UX_02.git",
    live: "https://www.figma.com/proto/5fjbbL4WlkSVPK80NESaGw/Selam-Beauty-Salon-%E2%80%93-Appointment-App?node-id=20-788&p=f&t=e4ALa6m5ujRWhRIY-0&scaling=scale-down&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=20%3A788&show-proto-sidebar=1",
    figma: "https://www.figma.com/design/5fjbbL4WlkSVPK80NESaGw/Selam-Beauty-Salon-%E2%80%93-Appointment-App?node-id=0-1&t=y9P4MYADRZo0nwgY-1",
  },
  {
    slug: "smile-speciality",
    title: "Smile Speciality Dental Clinic",
    kind: "design",
    description: "A dental clinic website UI/UX concept focused on trust, service clarity, and a guided path to appointment booking.",
    technologies: ["UI/UX", "Figma", "Healthcare Website", "Appointment UX"],
    cover: "/smile-speciality/cover.png",
    gallery: [
      { src: "/smile-speciality/services.png", alt: "Smile Speciality services page", caption: "Organized treatment categories and specialist highlights." },
      { src: "/smile-speciality/about.png", alt: "Smile Speciality about page", caption: "Trust-building clinic story and reasons for choosing the practice." },
      { src: "/smile-speciality/contact.png", alt: "Smile Speciality contact page", caption: "Contact experience with emergency access, map, and appointment action." },
      { src: "/smile-speciality/appointment.png", alt: "Smile Speciality appointment page", caption: "Structured booking flow with patient details, date, and time slot." },
    ],
    bullets: ["Designed to make medical information trustworthy and easy to navigate.", "Covers homepage, services, about, contact, and appointment screens.", "Balances professionalism with approachable layout and clear calls to action."],
    github: "https://github.com/bati58/FUTURE_UX_01.git",
    live: "https://www.figma.com/proto/0c3LIejO7HvxuwmDpNvWwL/smile-specility-dental-clinic?node-id=1-966&p=f&t=9qFvKFb1lOWrChKv-0&scaling=min-zoom&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=1%3A966",
    figma: "https://www.figma.com/design/0c3LIejO7HvxuwmDpNvWwL/smile-specility-dental-clinic?node-id=0-1&t=9qFvKFb1lOWrChKv-1",
  },
];

export const softwareProjects = projects.filter((project) => project.kind === "software");
export const designProjects = projects.filter((project) => project.kind === "design");
