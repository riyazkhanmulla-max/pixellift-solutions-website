export type InsightBlock =
  | { type: "heading"; text: string }
  | { type: "paragraph"; text: string }
  | { type: "list"; items: string[] }
  | { type: "callout"; title: string; text: string };

export type Insight = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  date: string;
  readTime: string;
  image: { src: string; width: number; height: number; alt: string };
  featured?: boolean;
  takeaways: string[];
  blocks: InsightBlock[];
};

export const insights: Insight[] = [
  {
    slug: "where-ai-pays-off-in-a-growing-business",
    title: "Where AI actually pays off in a growing business",
    excerpt:
      "The most valuable AI projects rarely start with a grand strategy. They start with a bottleneck your team feels every day.",
    category: "AI & Automation",
    date: "2026-12-10",
    readTime: "6 min read",
    image: {
      src: "/images/insights/ai-operations.webp",
      width: 1440,
      height: 900,
      alt: "Layered translucent navy glass panels connected by fine cyan light pathways"
    },
    featured: true,
    takeaways: [
      "Start with work that is frequent, repetitive and time-sensitive.",
      "AI is most useful when it sits inside an existing process, not beside it.",
      "Keep people in control of judgment calls, relationships and exceptions."
    ],
    blocks: [
      {
        type: "paragraph",
        text: "Most conversations about artificial intelligence begin with the technology. In a growing business, the more useful conversation begins with the work: which tasks consume hours, which customers wait too long for an answer and where information stalls between one team and the next."
      },
      { type: "heading", text: "Look for volume and urgency" },
      {
        type: "paragraph",
        text: "The strongest early opportunities share three traits. They happen often, they follow a recognisable pattern and the quality of the response matters to the customer. That description covers a surprisingly wide part of day-to-day operations: answering common product questions, acknowledging a new enquiry, collecting the details needed for a quotation and routing it to the right person."
      },
      {
        type: "paragraph",
        text: "These are not glamorous tasks. They are exactly the kind of work where an assistant can take the first pass—so your people spend less time on repetition and more on decisions."
      },
      { type: "heading", text: "Embed AI in the flow of work" },
      {
        type: "paragraph",
        text: "An assistant that lives in a separate dashboard tends to be used once and forgotten. The useful versions sit where work already happens: inside WhatsApp, on the website, in email and alongside your CRM. They capture information once, write it into the systems your team already trusts and trigger the next step automatically."
      },
      {
        type: "list",
        items: [
          "A new enquiry is acknowledged immediately—even outside business hours.",
          "Common questions are answered from an approved knowledge base, not improvised.",
          "Qualification details are collected and passed to the right owner with context attached.",
          "Follow-up reminders are scheduled so promising conversations do not go quiet."
        ]
      },
      {
        type: "callout",
        title: "A useful rule of thumb",
        text: "If a task is too risky to automate completely, automate the first pass and make the handover to a person effortless."
      },
      { type: "heading", text: "Keep judgment where it belongs" },
      {
        type: "paragraph",
        text: "AI should handle scale, speed and routine. Pricing exceptions, commercial commitments and sensitive customer situations belong with your team. Clear boundaries—what the assistant can answer, when it must ask and how it escalates—build trust far more effectively than an ambitious prompt."
      },
      { type: "heading", text: "Measure the work that changes" },
      {
        type: "paragraph",
        text: "You do not need a complicated model to judge whether an AI project is delivering. Choose a small set of operational measures before you start: how quickly enquiries receive a first response, how consistently follow-ups happen and how many handoffs are needed to close a simple request. Review them after the first few weeks and refine the workflow where the numbers tell you to."
      },
      {
        type: "paragraph",
        text: "That is the pattern behind AI that lasts. Solve a real bottleneck, fit the assistant into the existing process, keep people in charge of judgment—and let the results make the case for the next step."
      }
    ]
  },
  {
    slug: "the-conversation-is-the-channel",
    title: "The conversation is the channel: rethinking B2B customer engagement",
    excerpt:
      "Your customers already prefer messaging over forms and hold queues. A connected conversation turns that preference into a business advantage.",
    category: "Business Growth",
    date: "2026-11-24",
    readTime: "5 min read",
    image: {
      src: "/images/insights/conversational-commerce.webp",
      width: 1440,
      height: 900,
      alt: "Row of frosted navy glass message panels linked by a glowing cyan thread"
    },
    takeaways: [
      "Messaging is where B2B buyers ask, confirm and follow up.",
      "Speed matters, but continuity matters more.",
      "Connect conversations to records so context is never lost."
    ],
    blocks: [
      {
        type: "paragraph",
        text: "Walk through any wholesale counter or sales office and you will notice where the real work happens: on messaging apps. Orders are confirmed there, quotes are chased there, delivery photos are shared there. For many buyers in India, the UAE and across the Middle East, a conversation is not a side channel. It is the channel."
      },
      { type: "heading", text: "Why messaging won" },
      {
        type: "paragraph",
        text: "Buyers prefer it because it is immediate, personal and easy to keep. They can forward a thread to a colleague, reply between meetings or ask a quick question without opening a portal. Yet the same convenience creates a quiet operational problem: context is scattered across individual phones and inboxes, follow-ups depend on memory and nothing reaches the business record automatically."
      },
      { type: "heading", text: "Speed is the entry ticket" },
      {
        type: "paragraph",
        text: "When a customer sends a product question or asks for availability, the quality of your first response shapes the rest of the relationship. An AI assistant connected to your catalogue and approved answers can acknowledge every message instantly, resolve routine questions and gather the details a human colleague needs to take over."
      },
      {
        type: "list",
        items: [
          "Immediate acknowledgement, day or night",
          "Accurate answers drawn from your own approved content",
          "Structured qualification details stored with the conversation",
          "A clean handover to a sales or service colleague when it matters"
        ]
      },
      {
        type: "callout",
        title: "Continuity beats automation for its own sake",
        text: "The goal is not to remove people from conversations. It is to make sure no conversation is missed, forgotten or restarted from zero."
      },
      { type: "heading", text: "Connect the thread to the record" },
      {
        type: "paragraph",
        text: "A conversation becomes a business asset when it is connected to the systems around it. When a qualified enquiry creates or updates a lead, when a confirmed order flows into operations and when a follow-up is scheduled automatically, the customer feels continuity and your team sees the full picture."
      },
      { type: "heading", text: "Start with one journey" },
      {
        type: "paragraph",
        text: "The practical route is to choose one high-volume journey—product enquiries, order status or quotation follow-up—and connect it end to end before expanding. Keep the experience natural, tell customers when they are speaking with an assistant and make reaching a person simple. Done well, the result is not a robotic chat experience. It is a faster, more attentive version of the service you already intend to give."
      }
    ]
  },
  {
    slug: "modernisation-without-disruption",
    title: "Modernisation without disruption: a practical path for enterprise IT",
    excerpt:
      "Replacing everything is rarely the right answer. Most transformations succeed by integrating what works and retiring what holds you back.",
    category: "Enterprise Technology",
    date: "2026-11-08",
    readTime: "6 min read",
    image: {
      src: "/images/insights/modernisation.webp",
      width: 1440,
      height: 900,
      alt: "Two dark navy structures joined by a glass bridge traced with cyan light"
    },
    takeaways: [
      "Understand what each system really needs before deciding its future.",
      "Integration often creates more value than replacement.",
      "Retire legacy systems gradually, at the pace operations can absorb."
    ],
    blocks: [
      {
        type: "paragraph",
        text: "Every established organisation runs on a mix of systems acquired across years of growth: a trusted ERP, a CRM that the sales team tolerates, spreadsheets that quietly hold critical processes together, an ITSM tool that was state of the art a decade ago. By the time modernisation enters the conversation, the challenge is rarely the technology itself. It is the risk of changing it."
      },
      { type: "heading", text: "Begin with a clear-eyed map" },
      {
        type: "paragraph",
        text: "Modernisation should start with an assessment of what each system does, who depends on it and how it connects to the rest of the business. Some platforms are strategic and worth extending. Some are simply old, but stable and inexpensive to keep. Others sit on critical paths with no realistic replacement and represent the real risk. A clear map replaces the instinct to replace everything with an ordered set of decisions."
      },
      { type: "heading", text: "Integration before replacement" },
      {
        type: "paragraph",
        text: "In many cases the most valuable change is not a new platform but a reliable bridge between existing ones. Connecting your CRM to accounts, giving field teams access to inventory or feeding operational data into a reporting layer can release value long before a core system is touched."
      },
      {
        type: "list",
        items: [
          "A shared integration layer that moves data as work happens",
          "Automation for the manual steps between systems",
          "Clear ownership of data quality and system boundaries",
          "Small, reversible changes rather than big-bang releases"
        ]
      },
      {
        type: "callout",
        title: "The pace test",
        text: "If a change would make day-to-day operations harder before it makes them easier, split it into smaller steps."
      },
      { type: "heading", text: "Make service operations visible" },
      {
        type: "paragraph",
        text: "ITSM is where transformation becomes tangible for internal teams. Clear request intake, sensible prioritisation, automated routing and honest reporting turn service teams from backlog managers into partners who can show what is changing. The same principles that improve customer journeys—clarity, speed and visibility—improve the internal ones."
      },
      { type: "heading", text: "Design for handover" },
      {
        type: "paragraph",
        text: "A modernisation programme succeeds when your team can run, maintain and extend the result with confidence. That means documentation, monitoring, sensible standards and knowledge that stays inside the organisation. The goal is a simpler estate that is easier to evolve—not a bigger one that only a partner can operate."
      },
      {
        type: "paragraph",
        text: "Handled this way, modernisation stops being a high-stakes event and becomes a steady capability: a sequence of well-chosen improvements that reduce risk while they add value."
      }
    ]
  }
];

export function getInsight(slug: string) {
  return insights.find((article) => article.slug === slug);
}

export function formatInsightDate(date: string) {
  return new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC"
  }).format(new Date(date));
}
