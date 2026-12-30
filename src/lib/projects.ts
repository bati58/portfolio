export type ProjectKind = "software" | "design";

export type GalleryImage = {
  src: string;
  alt: string;
  caption: string;
  objectPosition?: string;
  aspectRatio?: string;
  portrait?: boolean;
};

export type PortfolioProject = {
  slug: string;
  title: string;
  kind: ProjectKind;
  frontendOnly?: boolean;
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
    frontendOnly: true,
    description:
      "A responsive recreation of the YouTube interface with video search, category filters and a player view.",
    technologies: ["HTML", "CSS", "JavaScript"],
    cover: "/youtube/desktop-home.png",
    gallery: [
      {
        src: "/youtube/desktop-home.png",
        alt: "Desktop home feed with a sidebar, topic filters and a three-column video grid",
        caption:
          "Browse videos by topic and find Shorts below the first two rows.",
        aspectRatio: "3 / 2",
      },
      {
        src: "/youtube/desktop-watch.png",
        alt: "Desktop watch page in dark mode with a video player and an Up next sidebar",
        caption:
          "The desktop player keeps recommendations beside the video and comments below it.",
        aspectRatio: "3 / 2",
      },
      {
        src: "/youtube/mobile-home.png",
        alt: "Mobile home feed with topic filters, stacked videos and a bottom navigation bar",
        caption:
          "On phones, the feed switches to one column with navigation at the bottom.",
        portrait: true,
      },
      {
        src: "/youtube/mobile-watch.png",
        alt: "Mobile watch page in dark mode with video controls, comments and a suggested video",
        caption:
          "The mobile watch page groups actions and comments beneath the player, followed by suggested videos.",
        portrait: true,
      },
    ],
    bullets: [
      "The video grid reflows across screen sizes, with a separate view for adding videos and thumbnails.",
      "Search and category filtering system.",
    ],
    live: "https://bati58.github.io/youtube-clone/",
    github: "https://github.com/bati58/youtube-clone",
  },
  {
    slug: "finance",
    title: "Folio — Personal Finance Tracker",
    kind: "software",
    description:
      "Track income and expenses in Ethiopian birr, compare eight weeks of cash flow, and see how much of a weekly budget remains.",
    technologies: ["React", "Vite", "Node.js", "Express", "PostgreSQL"],
    cover: "/finance/overview.png",
    gallery: [
      {
        src: "/finance/overview.png",
        alt: "Folio dashboard with a cash flow chart and weekly budget",
        caption:
          "Compare income and expenses over eight weeks and review spending by category.",
        objectPosition: "30% top",
        aspectRatio: "16 / 9",
      },
      {
        src: "/finance/sign-in.png",
        alt: "Folio sign-in form beside an illustrated mountain landscape",
        caption:
          "Sign in with an email and password, recover access, or create a new account.",
        aspectRatio: "16 / 9",
      },
    ],
    bullets: [
      "Protected API routes keep each person’s transactions behind their sign-in.",
      "A weekly budget indicator shows remaining funds or an overrun alongside the cash flow chart.",
      "Transactions can be exported to CSV for spreadsheet analysis.",
    ],
    // Unavailable publicly (404). Restore after confirming access.
    // live: "https://personal-finance-tracker-virid-nine.vercel.app/",
    github: "https://github.com/bati58/personal-finance-tracker",
  },
  {
    slug: "yourstech-coffee-shop",
    title: "YoursTech Coffee Shop",
    kind: "software",
    frontendOnly: true,
    description:
      "Browse eight specialty coffees, compare prices in Ethiopian birr, and try a demo checkout with a cart that remembers your selections.",
    technologies: [
      "React",
      "Tailwind CSS",
      "Vite",
      "React Router",
      "Context API",
    ],
    cover: "/yourstech-coffee-shop/home.webp",
    gallery: [
      {
        src: "/yourstech-coffee-shop/home.webp",
        alt: "YoursTech Coffee Shop homepage with a splash of coffee above a white cup",
        caption:
          "The homepage introduces the shop and links directly to the drinks menu.",
      },
      {
        src: "/yourstech-coffee-shop/menu.webp",
        alt: "Coffee menu with category filters, a search box and four drink cards",
        caption:
          "Filter by coffee type, search for a drink or sort the menu by name or price.",
      },
      {
        src: "/yourstech-coffee-shop/cappuccino.webp",
        alt: "Cappuccino details with a quantity selector and a price of 180 birr",
        caption:
          "Changing the quantity updates the total before the drink goes into the cart.",
      },
      {
        src: "/yourstech-coffee-shop/cart.webp",
        alt: "Shopping cart with one cappuccino and an order summary",
        caption:
          "Review the order, adjust quantities or return to the menu before checkout.",
      },
    ],
    bullets: [
      "Search matches drink names, descriptions and categories. For example, searching for “foam” finds both cappuccino and mocha.",
      "React Context keeps the cart and order total in sync. The browser saves only product IDs and quantities, then looks up current prices when the cart reloads.",
      "Signed-in visitors can place a simulated order and review their order history in the same browser. The demo collects no payments.",
    ],
    live: "https://yourstech-coffee-shop.vercel.app/",
    github: "https://github.com/bati58/yourstech-coffee-shop",
  },
  {
    slug: "brana-leather",
    title: "Brana Leather",
    kind: "software",
    description:
      "Shop for handcrafted Ethiopian leather shoes, bags and accessories. Check availability by size and color, then order online or via WhatsApp.",
    technologies: ["Next.js", "TypeScript", "Tailwind CSS", "React", "Zustand"],
    cover: "/brana-leather/home.webp",
    gallery: [
      {
        src: "/brana-leather/home.webp",
        alt: "Brana Leather homepage featuring a brown leather shoulder bag by the water",
        caption:
          "The homepage carousel links to the collection and the story behind Brana Leather.",
      },
      {
        src: "/brana-leather/featured.webp",
        alt: "Featured collection with two pairs of dress shoes, a tote and a duffle bag",
        caption:
          "Compare bestsellers with prices shown in Ethiopian birr and US dollars.",
      },
      {
        src: "/brana-leather/shop.webp",
        alt: "Shop grid with a tote, gift set and wallet beside the product filters",
        caption:
          "Narrow the collection by department, price, material, size or color.",
      },
      {
        src: "/brana-leather/derby.webp",
        alt: "Derby Brogue Shoes in brown with size 40 selected and size 42 sold out",
        caption:
          "Check stock for a specific size and color before adding the shoes to the cart or ordering via WhatsApp.",
      },
    ],
    bullets: [
      "Choosing a color updates the available sizes. The product page flags low stock and disables sold-out sizes.",
      "Zustand saves the cart between visits and tracks quantities separately for each size and color.",
      "A Next.js API route creates a pending order and prepares a confirmation email with the items, total and choice of home delivery or pickup in Bishoftu.",
    ],
    github: "https://github.com/bati58/brana-leather",
  },
  {
    slug: "moviehub",
    title: "MovieHub",
    kind: "software",
    description:
      "A movie discovery app for browsing trending films, watching trailers, and finding where to stream each title.",
    technologies: [
      "JavaScript",
      "Node.js",
      "Express",
      "PostgreSQL",
      "TMDB API",
    ],
    cover: "/moviehub/moviehub.jpg",
    gallery: [
      {
        src: "/moviehub/moviehub.jpg",
        alt: "MovieHub homepage featuring Spider-Man: Across the Spider-Verse",
        caption:
          "Featured films rotate through short previews, with controls to watch the trailer or save a film.",
        objectPosition: "left top",
      },
      {
        src: "/moviehub/moviehub2.jpg",
        alt: "MovieHub trending and top-rated movie posters",
        caption:
          "Movie cards show ratings, release years, and genres, with a bookmark button for the watchlist.",
      },
      {
        src: "/moviehub/moviehub3.jpg",
        alt: "MovieHub sign-in dialog",
        caption:
          "Returning viewers can sign in or reset their password. New viewers can create an account.",
      },
    ],
    bullets: [
      "Search by title, cast, or director and filter by genre and release year.",
      "Personal watchlists and viewing history stored in PostgreSQL.",
      "TMDB integration for trailers and streaming providers.",
      "Admin dashboard for managing the catalog, featured films, and user accounts.",
    ],
    github: "https://github.com/bati58/MovieHub",
  },
  {
    slug: "ecommerce",
    title: "eShop — E-commerce",
    kind: "software",
    description:
      "A storefront with product bundles, a shopping cart, checkout and order history, backed by an Express API.",
    technologies: ["Node.js", "Express", "PostgreSQL", "TypeScript"],
    cover: "/ecommerce/eshop-home.png",
    gallery: [
      {
        src: "/ecommerce/eshop-home.png",
        alt: "E-commerce storefront home page",
        caption:
          "Storefront with featured products, category browsing, and coupon offers.",
      },
      {
        src: "/ecommerce/eshop-deals.png",
        alt: "E-commerce deals and product bundles",
        caption:
          "Product deals and curated bundles with prices and shopping actions.",
      },
    ],
    bullets: [
      "JWT authentication protects the profile and order history.",
      "Catalog browsing, cart, and checkout pipeline.",
    ],
    github: "https://github.com/bati58/e-commerce",
  },
  {
    slug: "pharmaflow",
    title: "PharmaFlow",
    kind: "software",
    description:
      "A pharmacy dashboard for managing sales, tracking low stock and transferring inventory between branches.",
    technologies: ["PHP 8+", "MySQL", "JavaScript", "Chart.js", "PHPMailer"],
    cover: "/pharmaflow/dashboard.png",
    gallery: [
      {
        src: "/pharmaflow/dashboard.png",
        alt: "PharmaFlow pharmacy management dashboard",
        caption:
          "Operations dashboard with branch, inventory, sales, revenue, analytics, and critical stock metrics.",
      },
      {
        src: "/pharmaflow/login.png",
        alt: "PharmaFlow staff sign-in screen",
        caption:
          "Secure staff sign-in experience for authorized pharmacy access.",
      },
      {
        src: "/pharmaflow/signin-success.png",
        alt: "PharmaFlow successful sign-in message",
        caption: "Clear success feedback after staff authentication.",
      },
    ],
    bullets: [
      "Role-based access for pharmacy staff and managers.",
      "Multi-branch inventory management with stock transfers and low-stock alerts.",
      "Point-of-sale processing, sales history, reporting, and dashboard analytics.",
      "Email delivery for user invitations and account alerts with PHPMailer.",
    ],
    github: "https://github.com/bati58/pharmacy-management-system",
  },
  {
    slug: "usms",
    title: "Stock Management System",
    kind: "software",
    description:
      "Track university supplies and fixed assets across departments, from requisition and approval to transfer and audit.",
    technologies: [
      "React",
      "Vite",
      "Node.js",
      "Express",
      "PostgreSQL",
      "JWT",
      "Tailwind CSS",
    ],
    cover: "/usms/dashboard.png",
    gallery: [
      {
        src: "/usms/dashboard.png",
        alt: "USMS inventory management dashboard",
        caption:
          "Administrator dashboard showing stock metrics, item categories, pending approvals, and recent activity.",
      },
      {
        src: "/usms/login.png",
        alt: "USMS sign-in screen",
        caption: "USMS sign-in experience for university stock management.",
      },
    ],
    bullets: [
      "Role-based permissions for university staff, inventory managers, and operational teams.",
      "End-to-end stock lifecycle management including receipts, transfers, warehousing, requisitions, returns, and disposals.",
      "Fixed asset tracking, stock taking, reconciliation, gate verification, and audit logging.",
      "Modern React frontend with secure Express API, JWT auth, and PostgreSQL-backed data integrity.",
    ],
    github: "https://github.com/bati58/USMS",
  },
  {
    slug: "selam-beauty",
    title: "Selam Beauty Salon",
    kind: "design",
    description:
      "A salon mobile app UI/UX concept for onboarding, service discovery, stylist selection, and appointment booking.",
    technologies: ["UI/UX", "Figma", "Mobile App", "Booking flow"],
    cover: "/selam-beauty/cover.png",
    gallery: [
      {
        src: "/selam-beauty/welcome-screen.png",
        alt: "Selam Beauty Salon welcome screen",
        caption: "Opening visual that sets the salon mood.",
      },
      {
        src: "/selam-beauty/home.png",
        alt: "Selam Beauty Salon home screen",
        caption:
          "Personalized landing screen with booking CTA and service shortcuts.",
      },
      {
        src: "/selam-beauty/login.png",
        alt: "Selam Beauty Salon sign-in screen",
        caption: "Simple login flow with clear fields and alternate sign-in.",
      },
      {
        src: "/selam-beauty/hair-services.png",
        alt: "Selam Beauty Salon hair services",
        caption: "Category-based browsing with pricing and duration.",
      },
      {
        src: "/selam-beauty/facial-services.png",
        alt: "Selam Beauty Salon facial services",
        caption: "Service cards focused on visual appeal and scanability.",
      },
      {
        src: "/selam-beauty/stylists-list.png",
        alt: "Selam Beauty Salon stylist list",
        caption: "Stylist list with roles, ratings, and experience.",
      },
      {
        src: "/selam-beauty/stylists-selected.png",
        alt: "Selam Beauty Salon selected stylist",
        caption: "Multi-step appointment flow showing booking progress.",
      },
      {
        src: "/selam-beauty/profile.png",
        alt: "Selam Beauty Salon profile",
        caption: "Account overview for personal information and preferences.",
      },
    ],
    bullets: [
      "Designed for fast service discovery and low-friction booking.",
      "Prices and durations appear on the service screen so customers can compare options before choosing a stylist.",
      "Booking progress stays visible as the customer selects a stylist.",
    ],
    github: "https://github.com/bati58/FUTURE_UX_02",
    live: "https://www.figma.com/proto/5fjbbL4WlkSVPK80NESaGw/Selam-Beauty-Salon-%E2%80%93-Appointment-App?node-id=20-788&p=f&t=e4ALa6m5ujRWhRIY-0&scaling=scale-down&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=20%3A788&show-proto-sidebar=1",
    figma:
      "https://www.figma.com/design/5fjbbL4WlkSVPK80NESaGw/Selam-Beauty-Salon-%E2%80%93-Appointment-App?node-id=0-1&t=y9P4MYADRZo0nwgY-1",
  },
  {
    slug: "smile-speciality",
    title: "Smile Speciality Dental Clinic",
    kind: "design",
    description:
      "A dental clinic website UI/UX concept focused on trust, service clarity, and a guided path to appointment booking.",
    technologies: ["UI/UX", "Figma", "Healthcare Website", "Appointment UX"],
    cover: "/smile-speciality/cover.png",
    gallery: [
      {
        src: "/smile-speciality/services.png",
        alt: "Smile Speciality services page",
        caption: "Organized treatment categories and specialist highlights.",
      },
      {
        src: "/smile-speciality/about.png",
        alt: "Smile Speciality about page",
        caption:
          "Trust-building clinic story and reasons for choosing the practice.",
      },
      {
        src: "/smile-speciality/contact.png",
        alt: "Smile Speciality contact page",
        caption:
          "Contact experience with emergency access, map, and appointment action.",
      },
      {
        src: "/smile-speciality/appointment.png",
        alt: "Smile Speciality appointment page",
        caption:
          "Structured booking flow with patient details, date, and time slot.",
      },
    ],
    bullets: [
      "Designed to make medical information trustworthy and easy to navigate.",
      "Covers homepage, services, about, contact, and appointment screens.",
      "The appointment form brings patient details, dates and time slots together in one place.",
    ],
    github: "https://github.com/bati58/FUTURE_UX_01",
    live: "https://www.figma.com/proto/0c3LIejO7HvxuwmDpNvWwL/smile-specility-dental-clinic?node-id=1-966&p=f&t=9qFvKFb1lOWrChKv-0&scaling=min-zoom&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=1%3A966",
    figma:
      "https://www.figma.com/design/0c3LIejO7HvxuwmDpNvWwL/smile-specility-dental-clinic?node-id=0-1&t=9qFvKFb1lOWrChKv-1",
  },
];

export const softwareProjects = projects.filter(
  (project) => project.kind === "software",
);
export const designProjects = projects.filter(
  (project) => project.kind === "design",
);

const featured = [
  "finance",
  "yourstech-coffee-shop",
  "brana-leather",
  "moviehub",
  "pharmaflow",
];
export const featuredProjects = featured.map((slug) => {
  const project = projects.find((item) => item.slug === slug);
  if (!project) throw new Error("Missing featured project " + slug);
  return project;
});
export const archiveProjects = [
  ...featuredProjects,
  ...projects.filter((project) => !featured.includes(project.slug)),
];
