import { Service, Project, TeamMember, TimelineEvent, TechCategory, FAQItem, BlogPost } from "./types";

export const SERVICES: Service[] = [
  {
    id: "web-dev",
    title: "Custom Web Development",
    tag: "Web Apps",
    description: "Robust, custom-engineered corporate portals, custom platforms, and user-centric websites built from the ground up for maximum security and premium speed.",
    fullDescription: "Our custom web development services are designed to convert complex business challenges into simple, elegant, high-performing web platforms. We avoid cookie-cutter builders in favor of clean, performant, standard-based code tailored specifically to your organizational workflows and performance constraints.",
    features: [
      "Modular, maintainable code architectures",
      "Excellent web accessibility & semantic markup",
      "SEO optimized structures and pre-rendering structures",
      "Full integration with custom backends & CRM systems"
    ],
    benefits: [
      "Perfect Lighthouse scores for improved search rankings",
      "Complete freedom of design with no platform locks",
      "Enterprise-grade security preventing injection and data leaks",
      "Effortless scalability as your customer base expands"
    ],
    iconName: "Code"
  },
  {
    id: "spa",
    title: "SPA Development",
    tag: "Modern SPAs",
    description: "State-of-the-art Single Page Applications (SPAs) built with React, Next.js, and Vue.js featuring instant transitions and desktop-like speed.",
    fullDescription: "Single Page Applications offer fluid, native-app-like user experiences completely on the web. By managing rendering on the client side and using server-side caching frameworks, we build applications that feel instant, delightful, and incredibly responsive to user inputs.",
    features: [
      "Slick, animated state-driven transitions",
      "Client-side routing and reactive global state management",
      "Incremental static generation and server-side components (Next.js)",
      "Optimized bundle division and lazy-loading of heavy modules"
    ],
    benefits: [
      "Zero-latency page changes for absolute peak satisfaction",
      "Significantly higher conversion and retention rates",
      "Native device look-and-feel directly inside normal browsers",
      "Optimized resource and network API consumption"
    ],
    iconName: "Zap"
  },
  {
    id: "wordpress",
    title: "WordPress Development",
    tag: "Custom CMS",
    description: "Tailor-made Gutenberg blocks, custom themes, and headless headless configurations optimized for content editors and clean code.",
    fullDescription: "We redesign WordPress into a secure, fast, enterprise-ready marketing machine. By developing bespoke lightweight themes and custom blocks instead of bloated ready-made page builders, we ensure your site remains extremely fast, easy to edit, and resilient against hacking.",
    features: [
      "Bespoke theme and component development",
      "Fully modular custom blocks matched to your style guide",
      "Headless WordPress with static frontend rendering",
      "Pain-free backend interface for marketing teams"
    ],
    benefits: [
      "Say goodbye to visual builder slowness and plugin bloat",
      "Incredibly fast editing and article publishing workflows",
      "A massive drop in security breaches and system crashes",
      "Full ownership of your content management platform"
    ],
    iconName: "FileLayout"
  },
  {
    id: "shopify",
    title: "Shopify Development",
    tag: "E-Commerce",
    description: "Custom Liquid templates, custom headless storefronts, and private app integrations tailored to convert massive consumer volume.",
    fullDescription: "Scale your e-commerce operations with pristine storefronts and heavy-duty Shopify apps. We leverage Liquid and Shopify Hydrogen (headless) to build stunning buying experiences that load in milliseconds, integrate with custom ERPs, and dramatically increase your conversion rates.",
    features: [
      "Custom Shopify theme design and Liquid programming",
      "Hydrogen & Oxygen headless e-commerce builds",
      "Complex cart custom logic, subscription bundles, and discount systems",
      "Secure custom app APIs for enterprise ERP synchronization"
    ],
    benefits: [
      "Lightning-fast product discovery and checkout pipelines",
      "Lower checkout abandonment rates globally",
      "Seamless synchronization of live inventory, shipping, and accounting layers",
      "Perfect visual reflection of your luxury or retail brand identity"
    ],
    iconName: "ShoppingBag"
  },
  {
    id: "ecommerce",
    title: "E-commerce Solutions",
    tag: "Enterprise Trade",
    description: "Full-scale custom trade architectures, secure cart logic, automated multi-layered checkout options, and seamless payment gateway setups.",
    fullDescription: "For brands requiring solutions beyond standard template limits, we architect custom headless e-commerce structures. We map inventory databases, billing logic, and customer profiles into a unified database, preparing your business to handle thousands of concurrent transactions.",
    features: [
      "Fully customized cart workflow and multi-phase checkout",
      "Stripe, PayPal, Braintree, and local payment gateway structures",
      "Complex tax calculation mechanisms and shipping rate systems",
      "Secure user profile accounts, favorites, and comprehensive order history analytics"
    ],
    benefits: [
      "Drastically reduced payment transaction processing costs",
      "Zero dependence on external platform transaction surcharges",
      "High flexibility of selling models (subscriptions, rentals, custom options)",
      "High-grade user data security complying strictly with PCI-DSS"
    ],
    iconName: "CreditCard"
  },
  {
    id: "mobile-apps",
    title: "Mobile Applications",
    tag: "Native & Hybrid",
    description: "Highly performant iOS and Android mobile apps designed using React Native, Expo, and Swift, sharing core business logic with your web app.",
    fullDescription: "Our mobile development process delivers native-level quality with highly maintainable, unified codebases. By deploying modern React Native or Flutter frameworks, we enable companies to publish simultaneously to Apple App Store and Google Play Store and save valuable budget.",
    features: [
      "Unified cross-platform apps with 90%+ shared codebase",
      "Strict native performance optimizations and offline support",
      "Push notification setups and background sensor configurations",
      "Smooth camera, biometrics, and local hardware interactions"
    ],
    benefits: [
      "Saves up to 40% in engineering cost and timelines",
      "A single development stream maintaining both app environments",
      "Increased daily active engagement through system push notifications",
      "Robust offline data access for workers or remote users"
    ],
    iconName: "Smartphone"
  },
  {
    id: "api-dev",
    title: "API Development & Integration",
    tag: "System Bridges",
    description: "Robust RESTful and GraphQL API design, third-party system integrations, legacy bridges, and secure server-to-server middleware.",
    fullDescription: "Interconnectivity is the heartbeat of modern ecosystems. We program robust, high-performance, strictly certified APIs that connect your database sheets, proprietary enterprise ERPs, cloud containers, external microservices, and CRM workflows together.",
    features: [
      "RESTful, GraphQL, and WebSockets real-time logic architectures",
      "Strict JWT, OAuth2, and API-key credentials layer security",
      "Comprehensive Swagger / OpenAPI specification docs",
      "Robust request rate limiters, compression, and global edge-caching mechanisms"
    ],
    benefits: [
      "Elimination of manual data entry errors between separated softwares",
      "Safe and certified external developer ecosystem opportunities",
      "Sub-millisecond database queries under extreme traffic spikes",
      "Durable architectural isolation from fragile external API modifications"
    ],
    iconName: "Cpu"
  },
  {
    id: "cloud",
    title: "Cloud Solutions & DevOps",
    tag: "Infrastructure",
    description: "Highly secure cloud architecture designs, Docker setups, automated CI/CD deployment pipelines, and active server management.",
    fullDescription: "Transition your applications into indestructible containerized deployments. We design secure cloud network layers (AWS, GCP) backed by active metrics monitoring, load balancing, and immediate auto-recovery configurations, and free your developers from manual deployments.",
    features: [
      "Automated CI/CD workflows using GitHub Actions",
      "Containerized configurations with Docker & Kubernetes setups",
      "AWS/GCP serverless and edge CDN caching optimizations",
      "Real-time cluster health monitoring, warning firewalls, and secure database backups"
    ],
    benefits: [
      "99.99% system uptime through automated container auto-scaling",
      "Zero-downtime hot-deployments across continuous developer commits",
      "A massive reduction in cloud bill wastage through precision asset scaling",
      "Durable, bulletproof recovery systems protecting against disaster"
    ],
    iconName: "Cloud"
  },
  {
    id: "maintenance",
    title: "Maintenance & Support",
    tag: "Ongoing Success",
    description: "Daily automated security audits, immediate framework hot-patches, performance tuning, and technical helpdesk solutions on-demand.",
    fullDescription: "A modern application requires continuous care. Our support services ensure your digital agency portal is constantly backed up, secure, and operating at peak rendering speeds, eliminating expensive system downtime.",
    features: [
      "24/7 server health monitoring and immediate crash notification protocols",
      "Monthly library, module, and system security patching cycles",
      "Weekly automated storage backups stored across remote vaults",
      "Direct fast-response support desk for system modifications and debugging"
    ],
    benefits: [
      "Avoid cost-implosion from legacy system bugs and hacks",
      "Continuous optimization of mobile and core browser runtimes",
      "Peace of mind knowing a reliable team is monitoring your codebase hourly",
      "Clear, upfront roadmap plans for future feature additions"
    ],
    iconName: "ShieldCheck"
  }
];

export const TECH_CATEGORIES: TechCategory[] = [
  {
    id: "frontend",
    title: "Frontend Development",
    items: [
      { name: "React", description: "The premier standard for building interactive components and scalable SPAs.", experienceLevel: "Expert", iconName: "Atom" },
      { name: "Next.js", description: "Meta-framework delivering full static pre-rendering, SSR, and dynamic server-side assets.", experienceLevel: "Expert", iconName: "Compass" },
      { name: "TypeScript", description: "Strict syntactical typing for robust, scale-ready error handling and perfect IDE feedback.", experienceLevel: "Expert", iconName: "Shield" },
      { name: "JavaScript", description: "Modern ESNext core engines driving complex frontend logic and rendering calculations.", experienceLevel: "Expert", iconName: "Code2" },
      { name: "Vue.js", description: "Elegant, highly reactive interface frameworks for direct browser layouts.", experienceLevel: "Advanced", iconName: "Layers" },
      { name: "HTML5 & CSS3", description: "Semantic markups, responsive typography variables, and lightning-fast Tailwind styles.", experienceLevel: "Expert", iconName: "FileCode" }
    ]
  },
  {
    id: "backend",
    title: "Backend Services & APIs",
    items: [
      { name: "Node.js", description: "Event-driven asynchronous server execution engine powering enterprise modules.", experienceLevel: "Expert", iconName: "Server" },
      { name: "Express.js", description: "Micro-framework for high-speed routing engines, robust middlewares, and endpoint APIs.", experienceLevel: "Expert", iconName: "Activity" },
      { name: "Laravel", description: "The premier PHP MVC framework for enterprise databases, robust auth pipelines, and tasks.", experienceLevel: "Advanced", iconName: "Coins" },
      { name: "PHP", description: "Classic server-side scripting powering extensive legacy systems and content backends.", experienceLevel: "Advanced", iconName: "Database" }
    ]
  },
  {
    id: "cms",
    title: "CMS & Commercial Platforms",
    items: [
      { name: "WordPress", description: "Custom block-based theme architectures for easy enterprise content ownership.", experienceLevel: "Expert", iconName: "FileText" },
      { name: "Shopify", description: "Liquid template design and customized headless integrations for globally scaling retailers.", experienceLevel: "Expert", iconName: "ShoppingBag" },
      { name: "HubSpot CMS", description: "Bespoke page layouts and contact collection funnels integrated with internal sales pipelines.", experienceLevel: "Proficient", iconName: "Users" }
    ]
  },
  {
    id: "database",
    title: "State & Database Engines",
    items: [
      { name: "PostgreSQL", description: "Advanced relational engine handling complex JSON layers, schema safety, and transactions.", experienceLevel: "Expert", iconName: "Database" },
      { name: "MySQL", description: "Optimized, trusted relational engine backing standard systems and CMS tools.", experienceLevel: "Expert", iconName: "HardDrive" },
      { name: "MongoDB", description: "Document-oriented NoSQL database for rapid schema evolution and logs.", experienceLevel: "Advanced", iconName: "FolderHeart" }
    ]
  },
  {
    id: "devops",
    title: "Cloud & DevOps Pipeline",
    items: [
      { name: "AWS", description: "Secure global container clouds, CDNs, database services, and elastic scales.", experienceLevel: "Advanced", iconName: "CloudLightning" },
      { name: "Docker", description: "Lightweight app containment ensuring identical environments from localhost to production.", experienceLevel: "Advanced", iconName: "Terminal" },
      { name: "GitHub Actions", description: "Automated standard build, checks, styling formats, and remote deployments.", experienceLevel: "Expert", iconName: "RefreshCw" },
      { name: "CI / CD Pipelines", description: "Testing loops and seamless automated server rolling updates with zero down-time.", experienceLevel: "Expert", iconName: "GitMerge" }
    ]
  }
];

export const PROJECTS: Project[] = [
  {
    id: "case-prime-health",
    title: "Interactive Patient Care Dashboard",
    client: "PrimeHealth Group",
    category: "SPA Development",
    role: "Lead Architecture & UI/UX Development",
    description: "Designed and engineered an ultra-secure, HIPPA-compliant dashboard that aggregates real-time patient analytics and allows medical consultations via WebRTC.",
    fullChallenge: "PrimeHealth required a patient interaction board that could handle live streaming updates of diagnostic telemetry, load complex charts instantly across poor cell connection speeds, and strict legal data firewalls to block unauthorized access completely.",
    fullSolution: "We created a single-page React client styled with high-contrast UI details to improve accessibility. The state engine was designed with persistent offline indicators and optimistic local storage updates, backed by an Express JWT router and secure server components.",
    fullResult: "The interactive patient dashboard loads in under 0.8 seconds. Doctor administration speed grew by 35% and active telemetry communication failures dropped to zero.",
    tags: ["React SPA", "TypeScript", "Tailwind CSS", "WebRTC", "Chart.js"],
    imageUrl: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&q=80&w=600",
    completionYear: "2025",
    metrics: [
      { label: "Performance Score", value: "99/100" },
      { label: "Consultation Growth", value: "+210%" },
      { label: "Data Encryption", value: "AES-256" }
    ]
  },
  {
    id: "case-vanguard",
    title: "Headless E-commerce Scale",
    client: "Vanguard Apparel",
    category: "E-Commerce",
    role: "Full Stack Shopify Hydrogen engineering",
    description: "Developed a premium, highly responsive custom Shopify Hydrogen store featuring instant cart actions, custom fabric customizers, and an integrated ERP stock system.",
    fullChallenge: "Vanguard faced massive checkout abandonment due to legacy theme response delays on mobile platforms, and manual management errors which caused products to sell when out of stock in warehouses.",
    fullSolution: "We implemented a Headless Commerce architecture, using Shopify Hydrogen as the web frontend connected via Storefront GraphQL API. A custom middleware server, written in Node, kept local inventory and warehouse records fully synchronized.",
    fullResult: "Storefront page load times dropped by 72% globally. Vanguard saw an immediate 24% uplift in overall checkout completions, with inventory discrepancies falling to absolute zero.",
    tags: ["Shopify Hydrogen", "Tailwind 4", "GraphQL", "Node.js Middleware"],
    imageUrl: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&q=80&w=600",
    completionYear: "2025",
    metrics: [
      { label: "Load Time Reduction", value: "72% Faster" },
      { label: "Sales Conversions", value: "+24%" },
      { label: "Server Response", value: "48ms" }
    ]
  },
  {
    id: "case-solar-iot",
    title: "Global IoT Solar Grid Monitor",
    client: "Helios Energy",
    category: "Cloud Solutions",
    role: "DevOps & API Infrastructure Design",
    description: "Architected a heavy-duty AWS cloud ingestion network taking in millions of data packets daily and rendering automated heatmaps for solar array operations.",
    fullChallenge: "Helios Energy was tracking over 50,000 solar control stations globally, resulting in extreme database write request bottlenecks that would routinely cause server freezes and corrupt system summaries.",
    fullSolution: "We refactored their processing network to stream through an AWS API Gateway tied to serverless functions, dumping entries into PostgreSQL. We separated query operations onto automated caching slaves, keeping dashboard speeds crisp.",
    fullResult: "Helios can now scale up past 1,000,000 active remote IoT nodes with zero latency. Operational team dispatch cycles dropped from days to a matter of minutes.",
    tags: ["AWS Cloud", "Docker Containers", "PostgreSQL", "Express API", "Auto-scaling"],
    imageUrl: "https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&q=80&w=600",
    completionYear: "2024",
    metrics: [
      { label: "Daily Data Ingestion", value: "4.8M Packets" },
      { label: "Server Cost Savings", value: "45%" },
      { label: "Telemetry Uptime", value: "99.999%" }
    ]
  },
  {
    id: "case-nexus",
    title: "Collaborative Design Workflow Hub",
    client: "Nexus Canvas Inc.",
    category: "Custom Web Development",
    role: "Frontend Team Lead",
    description: "Built a customized collaborative software suite allowing architectural firms to overlay interactive design assets directly onto digital blue-print models.",
    fullChallenge: "Nexus required an interactive workspace that synced collaborative vectors simultaneously among 50+ remote designers with zero screen coordinates lag.",
    fullSolution: "We created a specialized client rendering engine relying on optimized HTML5 Canvas layers connected using Express WebSocket channels. Sub-components were fully memoized to prevent expensive React re-renders.",
    fullResult: "Project review periods for architectural clients dropped from weeks of email tag back-and-forth to a single, interactive live session.",
    tags: ["HTML5 Canvas", "WebSockets", "Vite.js", "React 19", "Collaborative State"],
    imageUrl: "https://images.unsplash.com/photo-1531403009284-440f080d1e12?auto=format&fit=crop&q=80&w=600",
    completionYear: "2026",
    metrics: [
      { label: "Interactive Vector Lag", value: "<15ms" },
      { label: "Approval Cycle Speed", value: "4x Faster" },
      { label: "Team Productivity", value: "+88%" }
    ]
  }
];

export const TEAM: TeamMember[] = [
  {
    id: "team-mehedi",
    name: "Mehedi Hasan",
    role: "Founder & Director of Technology",
    bio: "Full-Stack architect with over 10 years of experience designing secure, high-traffic web apps. Specializes in Node.js backend systems, React architectures, and Google Cloud networks.",
    imageUrl: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=400",
    linkedin: "#",
    github: "#",
    twitter: "#"
  },
  {
    id: "team-sarah",
    name: "Sarah Jenkins",
    role: "Lead UI / UX Visual Designer",
    bio: "Award-winning designer focusing on creating responsive user journeys. Crafts modern, distinctive interfaces that prioritize accessibility, balance spacing rules, and optimize conversions.",
    imageUrl: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=400",
    linkedin: "#",
    twitter: "#"
  },
  {
    id: "team-alex",
    name: "Alex Rivera",
    role: "Senior Frontend Engineer",
    bio: "An absolute master of modern TypeScript frameworks. Specializes in bundle optimization, fluid animations, and building modular component structures that load instantly.",
    imageUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=400",
    github: "#",
    linkedin: "#"
  },
  {
    id: "team-elena",
    name: "Elena Rostova",
    role: "Principal DevOps & Cloud Architect",
    bio: "AWS certified expert with deep expertise in Docker container systems, serverless scaling pipelines, active metrics dashboard setups, and continuous deployment systems.",
    imageUrl: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=400",
    linkedin: "#",
    github: "#"
  }
];

export const ACHIEVEMENTS: TimelineEvent[] = [
  { year: "2021", title: "Agency Founding", description: "Launched our bespoke design studio with 3 developers, delivering lightweight custom web layouts with outstanding speed scores." },
  { year: "2022", title: "Scale to Enterprise Solutions", description: "Successfully migrated 12 major clients into modern Cloud Server structures, completely reducing technical errors." },
  { year: "2023", title: "Headless Commerce Launch", description: "Pioneered headless Shopify store developments using custom API structures, yielding beautiful, zero-lag conversion ratios." },
  { year: "2024", title: "Expansion of Core Support Solutions", description: "Established our custom 24/7 Monitoring & Support desk, guaranteeing zero-downtime solutions for critical systems." },
  { year: "2025", title: "Recognized as Tech Leaders", description: "Awarded top modern web agency of the year for custom-built, responsive user-portals and advanced design strategies." },
  { year: "2026", title: "The Next Era: AI Integration", description: "Pioneered ultra-secure client dashboard integrations utilizing enterprise server-side Gemini models to automate business content." }
];

export const TRUST_REASONS = [
  { title: "No Bloat, Pure Code", desc: "We completely ban pre-made templates and slow builders. Your software is handloaded, semantic, fast, and structured for optimal performance." },
  { title: "Enterprise Grade Defense", desc: "Every API and form we deploy is secured with token protection systems, sanitization rules, and encryption to completely guard your data." },
  { title: "Obsessive Performance", desc: "We optimize asset compression, structure code bundles, and leverage advanced server CDNs to assure loading delays never exceed 1 second." },
  { title: "Absolute Transparency", desc: "Clear communication, documented progress, and collaborative support desks keep you in absolute control of your engineering timelines." }
];

export const FAQS: FAQItem[] = [
  {
    question: "Do you build websites using standard templates like Elementor?",
    answer: "No. We handcode high-performance React networks and custom HTML layouts. When the project dictates content system backend platforms (like WordPress or Shopify), we design custom blocks and templates so they remain incredibly lightweight, secure, and secure from bloat."
  },
  {
    question: "What is a Single Page Application (SPA) and do I need one?",
    answer: "An SPA loads a single HTML page and updates content dynamically on the user's interactive commands. Page loads feel instantaneous, similar to desktop or native mobile software. If your portal requires dashboards, interactive filters, carts, or heavy custom calculations, an SPA will dramatically提高 user retention."
  },
  {
    question: "How long does a standard custom website project take?",
    answer: "A standard, responsive marketing website takes between 4 to 6 weeks. High-density web apps, intensive e-commerce integrations, or custom systems average 8 to 12 weeks from initial concept maps to full release verification."
  },
  {
    question: "Will our team be able to easily update the website after it is launched?",
    answer: "Absolutely. We configure fully custom, easy-to-use content panels in WordPress, Sanity, or Shopify. We provide 1-on-1 walkthrough video recordings showing your staff exactly how to write entries, launch promotions, and edit pages in a few simple clicks."
  },
  {
    question: "How do you guarantee our application will be safe and GDPR compliant?",
    answer: "We treat security and data privacy as fundamental. All forms are protected by advanced verification algorithms and SSL encryption, database fields are encrypted, and we structure interfaces to get formal user approvals before logging tracking variables."
  }
];

export const BLOG_POSTS: BlogPost[] = [
  {
    id: "blog-headless-ecommerce",
    title: "Why Headless Commerce is Boosting Retail Conversion Rates by 25%",
    excerpt: "Traditional e-commerce platforms can suffer from rendering bloat. Learn how decoupling your frontend with modern React storefronts delivers perfect speed and conversions.",
    category: "E-Commerce",
    date: "May 14, 2026",
    readTime: "5 min read",
    imageUrl: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=400"
  },
  {
    id: "blog-tailwindcss-v4",
    title: "Modern Styling: Transitioning to Tailwind v4 and Native CSS Variables",
    excerpt: "Tailwind v4's direct CSS integration has transformed how styling scales. Explore design tokens, fluid container ratios, and CSS-first setups.",
    category: "Web Development",
    date: "April 28, 2026",
    readTime: "4 min read",
    imageUrl: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&q=80&w=400"
  },
  {
    id: "blog-securing-spa-apis",
    title: "Securing SPA API Routes Against High-volume Bots & Malicious Injections",
    excerpt: "Exposing backend ports to dynamic frontend clients presents a risk. Learn token hydration techniques, origin firewalls, and active edge rate limits.",
    category: "Cybersecurity",
    date: "March 11, 2026",
    readTime: "7 min read",
    imageUrl: "https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&q=80&w=400"
  }
];
