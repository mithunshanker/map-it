export interface ProjectCaseStudy {
  id: string;
  slug: string;
  client: string;
  domain: string;
  liveUrl: string;
  logo: string;
  screenshot: string;
  secondaryScreenshot?: string;
  category: "Portals & Apps" | "Direct Ordering" | "Online Stores";
  scope: string;
  deliveryHighlight: string;
  headline: string;
  problem: string;
  solution: string;
  outcome: string;
  metrics: { label: string; value: string }[];
  features: string[];
  testimonial?: {
    quote: string;
    author: string;
    role: string;
  };
}

export interface AgencyService {
  id: string;
  code: string;
  title: string;
  summary: string;
  outcomes: string[];
  idealFor: string;
}

export interface AgencyPillar {
  code: string;
  title: string;
  detail: string;
}

export const AGENCY_SERVICES: AgencyService[] = [
  {
    id: "websites",
    code: "01",
    title: "Business Websites",
    summary:
      "A clear, trustworthy website that explains what your business offers, looks sharp on every phone and computer, and helps customers find you on Google.",
    outcomes: [
      "Custom design tailored to your brand",
      "Fast loading on mobile & desktop screens",
      "Clear pages structured so visitors understand your offer",
    ],
    idealFor: "Service businesses, clinics, institutes & local brands",
  },
  {
    id: "platforms",
    code: "02",
    title: "Staff & Customer Portals",
    summary:
      "Private websites and mobile apps where your team, clients, students, or parents log in to view live records—replacing scattered spreadsheets and manual updates.",
    outcomes: [
      "Separate logins for owners, staff & customers",
      "Attendance, fees, or records synced in one place",
      "Mobile companion app with instant alerts",
    ],
    idealFor: "Coaching institutes, schools & multi-team businesses",
  },
  {
    id: "ordering",
    code: "03",
    title: "Direct Ordering Systems",
    summary:
      "Your own branded online ordering site so customers order straight from you, your kitchen sees tickets live, and you keep every rupee of margin.",
    outcomes: [
      "Customers save your store right on their phone",
      "Live order status from kitchen to delivery rider",
      "Zero commission fees lost to delivery apps",
    ],
    idealFor: "Restaurants, cloud kitchens & local food brands",
  },
  {
    id: "ecommerce",
    code: "04",
    title: "Online Stores (E-Commerce)",
    summary:
      "A complete online shop built to turn visitors into paying customers—with smooth checkout, trusted payment gateways, and automated shipping rules.",
    outcomes: [
      "Clean product pages designed for easy buying",
      "Online payments & automated delivery zone checks",
      "Checkout layouts tested to grow average order size",
    ],
    idealFor: "Retail & D2C brands growing online sales",
  },
];

export const AGENCY_PILLARS: AgencyPillar[] = [
  {
    code: "01",
    title: "You own everything",
    detail:
      "Your website, domain, and customer data stay completely in your hands—no restrictive templates or hidden lock-in traps.",
  },
  {
    code: "02",
    title: "Built for real daily work",
    detail:
      "We shape every screen around how your staff and customers actually work, cutting down manual phone calls and spreadsheet headaches.",
  },
  {
    code: "03",
    title: "Fast & dependable every day",
    detail:
      "Pages load quickly even on average mobile networks, and logins, payments, and customer records stay safely protected.",
  },
  {
    code: "04",
    title: "Tested in live stores",
    detail:
      "We test our checkout, shipping, and ordering flows on real live businesses so your customers get a smooth experience from day one.",
  },
];

export const INCLUDED_STANDARDS = [
  { name: "Mobile & Desktop Ready", note: "Fits every screen size" },
  { name: "Fast Page Speed", note: "Opens quickly for visitors" },
  { name: "Secure Data & Logins", note: "Safe customer records" },
  { name: "Payment & Delivery Ready", note: "Smooth checkout flows" },
  { name: "Full Business Ownership", note: "100% yours after launch" },
];

export const PROJECTS: ProjectCaseStudy[] = [
  {
    id: "01",
    slug: "varuns-institute",
    client: "Varuns Institute",
    domain: "varunseducation.in",
    liveUrl: "https://varunseducation.in",
    logo: "/images/projects/logo-varuns.png",
    screenshot: "/images/projects/varuns-admin.png",
    secondaryScreenshot: "/images/projects/varuns-mobile.png",
    category: "Portals & Apps",
    scope: "Admin Portal + Mobile App",
    deliveryHighlight: "3 connected apps",
    headline: "All-in-one portal connecting institute admins, staff, and parents",
    problem:
      "A growing coaching institute was tracking attendance on Excel sheets, managing fee records by hand, and answering constant parent phone calls for results and timings.",
    solution:
      "Built one central system connecting an admin portal, a staff portal, and a parent mobile app—plus a smart search helper that finds pending fees in seconds.",
    outcome:
      "Live every day across web and mobile, replacing messy spreadsheets with instant attendance, fee tracking, and automatic parent updates.",
    metrics: [
      { label: "Apps connected", value: "3 apps" },
      { label: "Initial launch", value: "1 day" },
      { label: "Parent updates", value: "Instant" },
    ],
    features: ["Admin Portal", "Staff Portal", "Mobile App", "Fee Tracking"],
    testimonial: {
      quote:
        "We were drowning in spreadsheets — attendance on Excel, fee records everywhere, parents calling constantly for updates. The entire system was built from scratch in a single day. The admin portal, the mobile app, everything live and working. It changed how we run the institute.",
      author: "Gunasekar D",
      role: "Founder, Varuns Institute",
    },
  },
  {
    id: "02",
    slug: "junior-kitchen-biryani",
    client: "Junior Kitchen Biryani",
    domain: "junior-kitchen.vercel.app",
    liveUrl: "https://junior-kitchen.vercel.app",
    logo: "/images/projects/logo-jk.png",
    screenshot: "/images/projects/jk-menu.png",
    secondaryScreenshot: "/images/projects/jk-tracking.png",
    category: "Direct Ordering",
    scope: "Direct Ordering Website",
    deliveryHighlight: "0% app commission",
    headline: "Commission-free ordering app with live kitchen and delivery tracking",
    problem:
      "A local restaurant wanted its own direct ordering system—menu, live kitchen queue, and delivery tracking—without giving away high commissions to third-party food apps.",
    solution:
      "Created a fast ordering website that customers can save directly onto their phone home screen, connected live to the kitchen screen and delivery riders.",
    outcome:
      "Customers order directly from their phones while kitchen staff and delivery partners coordinate every order live with zero marketplace fees.",
    metrics: [
      { label: "App commission", value: "0%" },
      { label: "Phone install", value: "1 tap" },
      { label: "Order updates", value: "Live" },
    ],
    features: ["Direct Menu", "Kitchen Board", "Rider Tracking", "Phone Installable"],
    testimonial: {
      quote:
        "We needed our own ordering system — not Swiggy, not Zomato, our own. We got a full ordering platform that our customers can install on their phones. Real-time kitchen tracking, delivery management, everything. Clean, fast, and exactly what we asked for.",
      author: "Junior Kitchen Team",
      role: "Junior Kitchen Biryani",
    },
  },
  {
    id: "03",
    slug: "chutney-story",
    client: "Chutney Story",
    domain: "chutneystory.com",
    liveUrl: "https://chutneystory.com",
    logo: "/images/projects/logo-chutney.png",
    screenshot: "/images/projects/chutney-story.png",
    category: "Online Stores",
    scope: "Online Store & Delivery Zones",
    deliveryHighlight: "40% faster dispatch",
    headline: "Local food delivery store with automatic delivery zone handling",
    problem:
      "Every incoming order needed manual checking for delivery zones, slowing down dispatch and risking mistakes during busy hours.",
    solution:
      "Built an online store connected to automatic delivery zone rules so orders are sorted and dispatched accurately right at checkout.",
    outcome:
      "Launched smoothly in week one with zero order mistakes and cut manual dispatch work by 40%.",
    metrics: [
      { label: "Dispatch time", value: "-40%" },
      { label: "Week-1 errors", value: "0" },
      { label: "Launch", value: "Week 1" },
    ],
    features: ["Online Store", "Zone Automation", "Order Dispatch", "Fast Checkout"],
    testimonial: {
      quote:
        "Our delivery zones were a mess and every order needed manual coordination. The whole thing was automated through Shopify. Week one we launched with zero errors, and our dispatch time dropped by 40%. Exactly what a growing food business needs.",
      author: "Shanawaz",
      role: "Founder, Chutney Story",
    },
  },
  {
    id: "04",
    slug: "zyylo-fashions",
    client: "Zyylo Fashions",
    domain: "zyylofashions.store",
    liveUrl: "https://zyylofashions.store",
    logo: "/images/projects/logo-zyylo.png",
    screenshot: "/images/projects/zyylo.png",
    category: "Online Stores",
    scope: "In-House Storefront Lab",
    deliveryHighlight: "Live sales tested",
    headline: "In-house online store used to test checkout and shipping improvements",
    problem:
      "Client stores deserve proven buying flows rather than guesswork on live customer orders.",
    solution:
      "Built and run our own live clothing store with online payments, shipping rules, and repeat-customer offers tested under real shopping traffic.",
    outcome:
      "Generated ₹15k+ in real store sales while proving which checkout and shipping setups help clients sell more.",
    metrics: [
      { label: "Live sales", value: "₹15k+" },
      { label: "Payments", value: "Online" },
      { label: "Purpose", value: "Sales testing" },
    ],
    features: ["Online Store", "Card & UPI Pay", "Shipping Rules", "Higher Conversion"],
  },
];
