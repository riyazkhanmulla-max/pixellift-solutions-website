export type ProjectStatus = "Product Showcase" | "In Development" | "Solution Concept";

export type CapabilityState = "current" | "planned" | "proposed";

export type CapabilityGroup = {
  label: string;
  state: CapabilityState;
  note?: string;
  items: string[];
};

export type Project = {
  slug: string;
  number: string;
  title: string;
  shortTitle: string;
  category: string;
  status: ProjectStatus;
  summary: string;
  heroLead: string;
  image: { src: string; alt: string };
  overview: { heading: string; paragraphs: string[] };
  businessContext: { heading: string; paragraphs: string[] };
  challenges: { title: string; text: string }[];
  approach: { title: string; text: string }[];
  capabilities: CapabilityGroup[];
  technology?: { name: string; role: string }[];
  technologyNote?: string;
  mockup: "pos" | "hoarding" | "loan" | "hisabbook";
  mockupCaption: string;
  value: { title: string; text: string }[];
  future: string[];
  seo: { title: string; description: string };
};

export const projects: Project[] = [
  {
    slug: "restaurant-pos-management-system",
    number: "01",
    title: "Restaurant POS & Management System",
    shortTitle: "Restaurant POS",
    category: "Restaurant Technology",
    status: "Product Showcase",
    summary:
      "A restaurant point-of-sale and management system built as a software product—designed to digitise daily operations from billing and orders to menus and sales visibility.",
    heroLead:
      "A software product built to digitise restaurant operations and simplify day-to-day management—bringing billing, orders, menus and reporting into one place.",
    image: {
      src: "/images/projects/restaurant-pos.webp",
      alt: "Tablet showing a restaurant point-of-sale ordering interface with a menu grid and an order ticket"
    },
    overview: {
      heading: "A single system for the daily rhythm of a restaurant.",
      paragraphs: [
        "Restaurant POS & Management System is a PixeLift Solutions software product created for restaurants that still run their day across separate billing tools, paper tickets and spreadsheets. It brings the core operations of a restaurant into one structured application, with an ordering interface designed for busy service hours.",
        "The product is being shaped around the way restaurants actually work: quick billing at the counter, a clear order record that the kitchen can rely on, menu control that owners can manage themselves, and reporting that shows how the day went."
      ]
    },
    businessContext: {
      heading: "From busy service to month-end—without the guesswork.",
      paragraphs: [
        "Independent restaurants and small chains often manage billing, orders and menu updates across disconnected tools. During peak hours that fragmentation shows up as slower service. At month-end it shows up as hours spent compiling sales figures by hand.",
        "A restaurant does not need a complex enterprise suite. It needs one dependable system that handles the everyday—and gives the owner a clear view of the business."
      ]
    },
    challenges: [
      {
        title: "Slow, error-prone billing",
        text: "Manual billing at the counter lengthens queues during peak hours and invites mistakes in orders, discounts and totals."
      },
      {
        title: "Orders lost between floor and kitchen",
        text: "Verbal or paper handoffs make it easy for an order to be missed, delayed or misunderstood."
      },
      {
        title: "Menu changes that need a technician",
        text: "Prices, dishes and availability often live in a system only one person knows how to update."
      },
      {
        title: "Sales insight arrives too late",
        text: "Daily sales are understood from memory or spreadsheets, long after the decisions have been made."
      },
      {
        title: "Fragmented day-to-day management",
        text: "Billing, orders and reports sit in separate places, so no one has the full picture during service."
      }
    ],
    approach: [
      {
        title: "One billable flow",
        text: "Menu selection, order capture, totals and billing live on a single touch-friendly screen built for speed at the counter."
      },
      {
        title: "Structured order handoff",
        text: "Orders are recorded as structured tickets, so the floor and kitchen work from the same list rather than memory."
      },
      {
        title: "Owner-managed menus",
        text: "Menu categories, dishes and prices are organised so restaurant teams can keep them current without technical help."
      },
      {
        title: "Built to extend",
        text: "The product direction includes reporting and operational views, so the system can grow from a billing tool into a management tool."
      }
    ],
    capabilities: [
      {
        label: "Core product capabilities",
        state: "current",
        note: "The product's current focus. Feature availability is confirmed with each restaurant during discovery.",
        items: [
          "Restaurant billing and point of sale",
          "Order management",
          "Menu and product management",
          "Sales reporting"
        ]
      },
      {
        label: "Planned enhancements",
        state: "planned",
        note: "On the product roadmap—not yet part of the current product.",
        items: ["Table and service management", "Kitchen coordination", "Operational visibility dashboard"]
      }
    ],
    technologyNote:
      "The technology stack will be published once it has been verified for publication.",
    mockup: "pos",
    mockupCaption:
      "Product mockup — an illustrative view of the restaurant ordering screen. Interface details are subject to change.",
    value: [
      {
        title: "Faster service at the counter",
        text: "A structured billing screen reduces the steps between taking an order and producing a bill."
      },
      {
        title: "Fewer gaps between floor and kitchen",
        text: "Orders live in one system instead of moving verbally between people during a busy service."
      },
      {
        title: "A clearer picture of each day",
        text: "Order and sales data captured at the point of sale become the basis for simple, dependable reporting."
      },
      {
        title: "A platform that can grow",
        text: "Restaurants can start with billing and orders, then add the management capabilities they need next."
      }
    ],
    future: [
      "Kitchen display and coordination tools",
      "Table and service management workflows",
      "Operational dashboards for multi-outlet restaurants",
      "Offline-first billing resilience for uninterrupted service",
      "Online ordering and delivery-platform integrations, evaluated with restaurants"
    ],
    seo: {
      title: "Restaurant POS & Management System",
      description:
        "A PixeLift Solutions software product designed to digitise restaurant operations with point of sale, order management, menu management and sales reporting."
    }
  },
  {
    slug: "outdoor-advertising-management-saas",
    number: "02",
    title: "Outdoor Advertising Management SaaS",
    shortTitle: "Outdoor Advertising SaaS",
    category: "SaaS Product Development",
    status: "In Development",
    summary:
      "A multi-tenant SaaS platform for outdoor advertising and hoarding businesses—bringing inventory, customers, bookings and renewals into one operating system.",
    heroLead:
      "A multi-tenant SaaS platform designed for outdoor advertising and hoarding businesses to manage inventory, customers, booking requests, renewals and availability from one place.",
    image: {
      src: "/images/projects/outdoor-advertising-saas.webp",
      alt: "Desktop monitor showing a hoarding management dashboard with a booking calendar and advertising inventory list"
    },
    overview: {
      heading: "One operating system for hoarding inventory and bookings.",
      paragraphs: [
        "Outdoor Advertising Management SaaS is a multi-tenant platform in active development at PixeLift Solutions. It is designed for hoarding and outdoor media businesses that manage a portfolio of sites and a steady flow of booking requests, and want to replace spreadsheets, calls and paper files with a structured system.",
        "Each business works in its own tenant, with its own inventory, customers and bookings—making the platform suitable for independent operators as well as larger outdoor media firms."
      ]
    },
    businessContext: {
      heading: "Inventory on spreadsheets. Bookings in inboxes.",
      paragraphs: [
        "Outdoor advertising businesses sell a physical, time-based product: a site is either available, booked or coming up for renewal. When that picture is spread across spreadsheets and conversations, double-bookings, missed renewals and slow responses become a real operational risk.",
        "As the site portfolio grows, so does the need for a single source of truth—one place to see what is available, who has booked it and when it comes up for renewal."
      ]
    },
    challenges: [
      {
        title: "Managing advertising inventory",
        text: "Site details, formats and pricing are held in files that are hard to keep current and harder to search."
      },
      {
        title: "Tracking hoarding locations and availability",
        text: "Availability changes week by week; without a central view, sales conversations slow down or overlap."
      },
      {
        title: "Maintaining customer records",
        text: "Client details, contacts and booking history sit in different places across the team."
      },
      {
        title: "Handling booking requests",
        text: "Enquiries arrive by call, message and email, with no consistent record of what was requested or by when."
      },
      {
        title: "Managing bookings and renewals",
        text: "Renewal dates are easy to miss when they depend on personal calendars and memory."
      },
      {
        title: "Maintaining operational visibility",
        text: "Owners lack a live view of occupancy, upcoming renewals and the booking pipeline."
      }
    ],
    approach: [
      {
        title: "Model the business in the platform",
        text: "Inventory, customers, requests and bookings are first-class records, linked so one update is reflected everywhere."
      },
      {
        title: "Separate every business cleanly",
        text: "Multi-tenant architecture gives each customer an isolated workspace with its own data, users and settings."
      },
      {
        title: "Design around the daily workflow",
        text: "Screens follow the sequence a hoarding business already works in: check availability, capture the request, confirm the booking, schedule the renewal."
      },
      {
        title: "Build on a maintainable stack",
        text: "A modern frontend and a typed API layer keep the platform easy to extend as new capabilities are added."
      }
    ],
    capabilities: [
      {
        label: "Implemented capabilities",
        state: "current",
        note: "Built in the current development build. The product is in development and not yet generally released.",
        items: [
          "Authentication",
          "Hoarding inventory management",
          "Customer management",
          "Booking request management",
          "Booking management",
          "Renewal management",
          "Availability management"
        ]
      },
      {
        label: "Planned capabilities",
        state: "planned",
        note: "Planned for future releases—not yet implemented.",
        items: [
          "Invoicing and payment tracking",
          "Occupancy and revenue analytics",
          "Client self-service portal",
          "Field survey and site capture app"
        ]
      }
    ],
    technology: [
      { name: "Next.js", role: "Web application framework" },
      { name: "React", role: "User interface" },
      { name: "TypeScript", role: "Type-safe application code" },
      { name: "Python FastAPI", role: "Backend API services" },
      { name: "PostgreSQL", role: "Relational database" },
      { name: "SQLAlchemy", role: "Database ORM" },
      { name: "Docker", role: "Containerised development and deployment" }
    ],
    mockup: "hoarding",
    mockupCaption:
      "Product mockup — an illustrative view of the inventory and booking workspace. Interface details are subject to change.",
    value: [
      {
        title: "One view of inventory and availability",
        text: "Sales and operations work from the same live picture of every site, reducing double-bookings and idle inventory."
      },
      {
        title: "Faster response to enquiries",
        text: "Booking requests are captured as records with a clear status, so every enquiry has an owner and a next step."
      },
      {
        title: "Renewals that do not slip",
        text: "Renewal dates are tracked against each booking, giving the business time to act before a site goes dark."
      },
      {
        title: "A platform that scales with the portfolio",
        text: "Multi-tenant foundations let the product serve many outdoor media businesses from one codebase."
      }
    ],
    future: [
      "Invoicing, payments and billing records",
      "Occupancy and revenue analytics dashboards",
      "Client portal for booking requests and creative approvals",
      "Mobile site survey and proof-of-display capture",
      "Campaign scheduling and creative management"
    ],
    seo: {
      title: "Outdoor Advertising Management SaaS",
      description:
        "A multi-tenant SaaS platform in development at PixeLift Solutions for outdoor advertising and hoarding businesses—managing inventory, customers, booking requests, bookings, renewals and availability."
    }
  },
  {
    slug: "digital-loan-facilitation-platform",
    number: "03",
    title: "Digital Loan Facilitation Platform",
    shortTitle: "Loan Facilitation Platform",
    category: "Financial Services Technology",
    status: "Solution Concept",
    summary:
      "A solution concept for loan facilitators and financial intermediaries—organising borrowers, documentation, bank coordination and tracking from enquiry to disbursement.",
    heroLead:
      "A proposed digital platform for loan facilitators and financial service intermediaries—bringing prospective borrowers, documents, bank coordination and application status into one structured workflow.",
    image: {
      src: "/images/projects/digital-loan-platform.webp",
      alt: "Laptop showing a loan application pipeline dashboard with stage columns and a document checklist panel"
    },
    overview: {
      heading: "A structured pipeline from first enquiry to disbursement.",
      paragraphs: [
        "Digital Loan Facilitation Platform is a solution concept developed by PixeLift Solutions for loan facilitators and financial service intermediaries. It is not a deployed customer system: it is a designed approach to a problem that facilitators describe consistently.",
        "The concept centres on a single pipeline that follows each borrower from first enquiry through documentation and bank submission to sanction and disbursement—so nothing depends on individual memory or scattered files."
      ]
    },
    businessContext: {
      heading: "Relationship-led work, lost in the follow-through.",
      paragraphs: [
        "A loan facilitator typically juggles many prospective borrowers at different stages, each with different documents, bank preferences and timelines. The work is relationship-led—but the follow-through is where opportunities slip: a missing document, an unanswered bank query, a reminder that never went out.",
        "A structured digital workflow helps facilitators spend their time on advice and relationships, while the system keeps every application visible and moving."
      ]
    },
    challenges: [
      {
        title: "Managing prospective borrowers",
        text: "Leads arrive from referrals, walk-ins and campaigns, and are tracked inconsistently across the team."
      },
      {
        title: "Tracking loan requirements",
        text: "Each borrower has a different product, amount and eligibility profile that is rarely captured in one place."
      },
      {
        title: "Collecting documentation",
        text: "Chasing files by phone and email stretches the cycle and loses paperwork along the way."
      },
      {
        title: "Coordinating with multiple banks",
        text: "Each bank has its own process and points of contact; status is difficult to compare and report."
      },
      {
        title: "Tracking application status",
        text: "Progress lives in different inboxes and spreadsheets, so neither the team nor the borrower has clarity."
      },
      {
        title: "Following up until sanction and disbursement",
        text: "Without reminders, warm applications quietly go cold before a decision is made."
      }
    ],
    approach: [
      {
        title: "One record per borrower",
        text: "Every lead becomes a single record carrying requirements, documents, bank submissions and status in one timeline."
      },
      {
        title: "A stage-based application workflow",
        text: "Applications move through defined stages with clear ownership and a visible 'what needs to happen next'."
      },
      {
        title: "Document checklists, not document chases",
        text: "Each loan product carries a checklist; document requests and receipt are tracked against it."
      },
      {
        title: "Visibility for the whole desk",
        text: "Dashboards show pipeline, pending documents and follow-ups due, so the team acts on what matters today."
      }
    ],
    capabilities: [
      {
        label: "Proposed capabilities",
        state: "proposed",
        note: "Part of the proposed solution concept—not an implemented or deployed system.",
        items: [
          "Lead and customer management",
          "Loan requirement capture",
          "Document checklist and collection",
          "Application workflow",
          "Bank coordination",
          "Follow-up reminders",
          "Sanction tracking",
          "Disbursement tracking",
          "Operational dashboards"
        ]
      }
    ],
    technologyNote:
      "Technology choices would be finalised during discovery, based on security, integration and deployment requirements.",
    mockup: "loan",
    mockupCaption:
      "Concept mockup — an illustrative view of the application pipeline. This is a solution concept, not a deployed system.",
    value: [
      {
        title: "Clarity across the application journey",
        text: "Every borrower, document and bank submission is visible in one place, for the team and the customer."
      },
      {
        title: "Fewer applications lost to follow-up gaps",
        text: "Reminders and stage ownership keep applications moving toward sanction and disbursement."
      },
      {
        title: "Better use of advisor time",
        text: "Less time spent hunting for status leaves more time for advice, relationships and closing files."
      },
      {
        title: "A foundation for lender integration",
        text: "A structured workflow creates the basis for sharing status and documents with lending partners digitally."
      }
    ],
    future: [
      "Borrower portal for document upload and status tracking",
      "Credit policy and eligibility checklists by loan product",
      "WhatsApp and email reminder integrations",
      "Analytics across products, banks and conversion stages",
      "Integration with lender or CRM systems, where available"
    ],
    seo: {
      title: "Digital Loan Facilitation Platform",
      description:
        "A solution concept by PixeLift Solutions for loan facilitators and financial intermediaries—organising borrowers, documentation, bank coordination, sanction and disbursement tracking."
    }
  },
  {
    slug: "hisabbook-personal-finance-app",
    number: "04",
    title: "HisabBook Personal Finance Application",
    shortTitle: "HisabBook",
    category: "Mobile Application Development",
    status: "In Development",
    summary:
      "A personal finance and loan management app in development—built to track daily income and expenses, bills, EMIs, part-payments and repayment schedules in one place.",
    heroLead:
      "A personal finance and loan management application in development—designed to bring daily expenses, bills, EMIs, part-payments and repayment schedules into one clear mobile experience.",
    image: {
      src: "/images/projects/hisabbook.webp",
      alt: "Smartphone showing a personal finance app overview with total balance, EMI and loan repayment progress, and category expenses"
    },
    overview: {
      heading: "Everyday money, clearly understood.",
      paragraphs: [
        "HisabBook is a mobile application in development at PixeLift Solutions, focused on the everyday money questions people ask: where did this month go, what is due next, and how much is left on each loan?",
        "The product combines day-to-day expense tracking with practical loan and repayment management—including part-payments and repayment schedules—in one mobile app."
      ]
    },
    businessContext: {
      heading: "Most tools track spending. Fewer help manage what is owed.",
      paragraphs: [
        "People managing loans, credit cards and household expenses often use a notes app or spreadsheet for money coming in and going out, and a separate reminder for EMIs and bills. That makes it hard to see how one payment affects the bigger picture.",
        "HisabBook is being built around a simple idea: when income, spending and repayments are recorded in one place, financial decisions get clearer."
      ]
    },
    challenges: [
      {
        title: "Daily spending is easy to lose track of",
        text: "Small transactions go unrecorded, and the month-end total comes as a surprise."
      },
      {
        title: "Expenses are not understood by category",
        text: "Without categories, it is hard to see which parts of life are driving spending."
      },
      {
        title: "Bills and due dates live in different places",
        text: "Missed or late payments are often a visibility problem rather than a money problem."
      },
      {
        title: "Loan repayments are hard to follow",
        text: "EMIs, part-payments, interest and remaining tenure are scattered across statements and reminders."
      },
      {
        title: "Statement data is manual to use",
        text: "Bank and UPI statements hold useful data, but getting it into a tracker takes effort."
      }
    ],
    approach: [
      {
        title: "Start with quick daily capture",
        text: "Income and expenses are recorded in seconds against clear categories, so the habit is sustainable."
      },
      {
        title: "Make loans first-class",
        text: "EMIs, loans, part-payments and repayment schedules are modelled as ongoing records, not one-off entries."
      },
      {
        title: "Bring statements in",
        text: "Bank and UPI statement imports are designed to reduce manual entry and improve accuracy."
      },
      {
        title: "Turn records into feedback",
        text: "Dashboards and reports summarise spending, dues and repayment progress in plain language."
      }
    ],
    capabilities: [
      {
        label: "In active development",
        state: "current",
        note: "Being built for the initial release. HisabBook is in development and not yet publicly released.",
        items: [
          "Daily income and expense tracking",
          "Category-wise expense management",
          "Bill management",
          "EMI and loan management",
          "Part-payment tracking",
          "Repayment schedules",
          "Financial reporting and dashboards"
        ]
      },
      {
        label: "Planned enhancements",
        state: "planned",
        note: "Planned for a later release—not yet implemented.",
        items: ["Bank and UPI statement imports", "Credit card payment tracking"]
      }
    ],
    technology: [
      { name: "Flutter", role: "Cross-platform mobile framework" },
      { name: "Dart", role: "Application language" },
      { name: "Firebase", role: "Backend services" },
      { name: "SQLite / Drift", role: "Local database and persistence" }
    ],
    mockup: "hisabbook",
    mockupCaption:
      "Product mockup — an illustrative view of the HisabBook overview screen. HisabBook is in development and interface details are subject to change.",
    value: [
      {
        title: "A complete view of personal cash flow",
        text: "Income, spending, bills and repayments appear together, making the monthly picture easier to understand."
      },
      {
        title: "Repayment confidence",
        text: "Clear schedules and part-payment tracking show what is paid, what is due and what remains."
      },
      {
        title: "Less manual entry",
        text: "Statement imports aim to reduce repetitive typing and the errors that come with it."
      },
      {
        title: "Financial habits that stick",
        text: "Quick categorisation and plain-language reports encourage consistent daily tracking."
      }
    ],
    future: [
      "Automated statement parsing and categorisation",
      "Shared household or family budgets",
      "Goal-based savings tracking",
      "Exportable reports for loan or credit applications",
      "Financial education content within the app"
    ],
    seo: {
      title: "HisabBook Personal Finance Application",
      description:
        "HisabBook is a personal finance and loan management mobile app in development at PixeLift Solutions—tracking income, expenses, bills, EMIs, part-payments and repayment schedules."
    }
  }
];

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}

export function getProjectNeighbours(slug: string) {
  const index = projects.findIndex((project) => project.slug === slug);
  if (index === -1) return { previous: undefined, next: undefined };
  return {
    previous: index > 0 ? projects[index - 1] : undefined,
    next: index < projects.length - 1 ? projects[index + 1] : undefined
  };
}
