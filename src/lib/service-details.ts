import type { Service } from "./types";

export type ServiceDetail = {
  slug: string;
  kicker: string;
  promise: string;
  audience: string;
  outcomes: string[];
  deliverables: { title: string; description: string }[];
  stages: { number: string; title: string; description: string }[];
  faqs: { question: string; answer: string }[];
};

export const serviceDetails: Record<string, ServiceDetail> = {
  browser: {
    slug: "business-web-applications",
    kicker: "Operational software",
    promise: "Turn complicated work into one clear, secure system your team can rely on every day.",
    audience: "Built for organizations replacing spreadsheets, disconnected tools, and manual approvals with dependable software.",
    outcomes: ["Faster daily operations", "Clear roles and permissions", "A platform ready to grow"],
    deliverables: [
      { title: "Product architecture", description: "A practical system blueprint covering users, data, permissions, workflows, and integrations." },
      { title: "Role-aware portals", description: "Focused interfaces for staff, customers, partners, and administrators." },
      { title: "Connected workflows", description: "Forms, approvals, notifications, APIs, and reporting designed as one coherent flow." },
      { title: "Production readiness", description: "Testing, security checks, audit trails, monitoring, and a confident deployment path." },
    ],
    stages: [
      { number: "01", title: "Understand", description: "Map the people, constraints, and real operational bottlenecks." },
      { number: "02", title: "Shape", description: "Prototype the core journey and validate the architecture early." },
      { number: "03", title: "Build", description: "Deliver in testable increments with visible progress and clean engineering." },
      { number: "04", title: "Improve", description: "Launch, observe usage, and refine what creates the most value." },
    ],
    faqs: [
      { question: "Can you modernize an existing system?", answer: "Yes. I can audit the current product, preserve valuable data and workflows, then improve it in controlled stages." },
      { question: "Can different teams have different access?", answer: "Yes. Role-based access, approvals, audit history, and secure administrative controls can be designed around your organization." },
    ],
  },
  card: {
    slug: "payments-and-commerce",
    kicker: "Revenue infrastructure",
    promise: "Make paying feel simple for customers and make every transaction understandable for your team.",
    audience: "Designed for shops, service businesses, platforms, and digital products that need trusted payments and clean reconciliation.",
    outcomes: ["Higher payment completion", "Reliable transaction records", "Clear finance visibility"],
    deliverables: [
      { title: "Payment experience", description: "A clear checkout flow across mobile money, cards, bank, or supported local channels." },
      { title: "Provider integration", description: "Secure API integration, webhooks, retries, and transaction verification." },
      { title: "Operations console", description: "Searchable payments, statuses, refunds, receipts, and exception handling." },
      { title: "Reconciliation", description: "Traceable records and reports that help finance teams close the loop." },
    ],
    stages: [
      { number: "01", title: "Model", description: "Define payment states, business rules, and risk boundaries." },
      { number: "02", title: "Integrate", description: "Connect providers using secure server-side transaction flows." },
      { number: "03", title: "Verify", description: "Test callbacks, failures, duplicates, reversals, and edge cases." },
      { number: "04", title: "Operate", description: "Deploy with logs, alerts, reconciliation, and support tooling." },
    ],
    faqs: [
      { question: "Which payment methods can be supported?", answer: "The exact mix depends on your market and provider, including mobile money, cards, bank payments, and hosted checkout options." },
      { question: "How are failed or duplicate payments handled?", answer: "The system uses verified transaction states, idempotent operations, webhook processing, and an operations view for exceptions." },
    ],
  },
  chat: {
    slug: "ai-chatbots",
    kicker: "Useful conversational systems",
    promise: "Give people fast, grounded answers while keeping your team in control of knowledge and actions.",
    audience: "For organizations that want customer support, lead qualification, internal knowledge access, or guided self-service.",
    outcomes: ["Faster first response", "Consistent information", "Human handoff when needed"],
    deliverables: [
      { title: "Conversation design", description: "Intent, tone, guardrails, fallback behavior, and useful paths rather than generic chat." },
      { title: "Knowledge retrieval", description: "Answers grounded in approved documents, records, or business data." },
      { title: "Workflow actions", description: "Safe connections to booking, support, CRM, forms, or other business processes." },
      { title: "Quality console", description: "Feedback, conversation review, source visibility, and performance insights." },
    ],
    stages: [
      { number: "01", title: "Define", description: "Choose high-value conversations and set clear success boundaries." },
      { number: "02", title: "Ground", description: "Prepare trusted knowledge and retrieval rules." },
      { number: "03", title: "Connect", description: "Add the business tools and handoffs that make the assistant useful." },
      { number: "04", title: "Evaluate", description: "Test answers, safety, tone, latency, and real user outcomes." },
    ],
    faqs: [
      { question: "Will the chatbot invent answers?", answer: "The design prioritizes grounded responses, visible sources where appropriate, uncertainty handling, and a clear human escalation path." },
      { question: "Can it work with our existing information?", answer: "Yes. Approved websites, documents, help content, databases, and selected internal systems can become controlled knowledge sources." },
    ],
  },
  spark: {
    slug: "machine-learning-systems",
    kicker: "Decision intelligence",
    promise: "Move from raw historical data to responsible predictions that support better operational decisions.",
    audience: "For teams with a clear decision to improve and enough relevant data to test whether machine learning adds value.",
    outcomes: ["Evidence-led decisions", "Repeatable model pipeline", "Performance teams can inspect"],
    deliverables: [
      { title: "Problem framing", description: "A measurable prediction or classification goal tied to an actual decision." },
      { title: "Data pipeline", description: "Validated preparation, features, versioning, and reproducible training inputs." },
      { title: "Model service", description: "Evaluated models exposed safely through a product or operational workflow." },
      { title: "Monitoring", description: "Quality, drift, confidence, and human review signals made visible over time." },
    ],
    stages: [
      { number: "01", title: "Assess", description: "Test data quality, feasibility, value, and responsible-use constraints." },
      { number: "02", title: "Experiment", description: "Build baselines and compare models against meaningful metrics." },
      { number: "03", title: "Productize", description: "Connect the strongest approach to the actual decision workflow." },
      { number: "04", title: "Monitor", description: "Track performance, drift, exceptions, and feedback after launch." },
    ],
    faqs: [
      { question: "Do we need a large amount of data?", answer: "Not always. The right quantity depends on the question, signal quality, and model type. Feasibility is assessed before committing to a build." },
      { question: "Can people review a model decision?", answer: "Yes. Confidence, supporting signals, review queues, and override paths can be part of the system where the use case requires them." },
    ],
  },
  chart: {
    slug: "data-and-dashboards",
    kicker: "Decision-ready reporting",
    promise: "Turn scattered numbers into a calm, trusted view of what is happening and what needs attention.",
    audience: "Made for leaders and operational teams who need reliable metrics without wrestling with files and disconnected reports.",
    outcomes: ["One source of truth", "Less manual reporting", "Signals people can act on"],
    deliverables: [
      { title: "Metric framework", description: "Clear definitions, ownership, and calculation rules for the numbers that matter." },
      { title: "Data preparation", description: "Clean, repeatable pipelines connecting the right operational sources." },
      { title: "Dashboard experience", description: "Focused views for executives, managers, and delivery teams." },
      { title: "Alerts and exports", description: "Scheduled reports, threshold signals, filters, and practical sharing options." },
    ],
    stages: [
      { number: "01", title: "Align", description: "Agree on decisions, audiences, metrics, and source ownership." },
      { number: "02", title: "Prepare", description: "Clean and model the data into reliable reporting structures." },
      { number: "03", title: "Visualize", description: "Design hierarchy, comparisons, drilldowns, and responsive views." },
      { number: "04", title: "Embed", description: "Automate refreshes and make insight part of normal operations." },
    ],
    faqs: [
      { question: "Can a dashboard combine different data sources?", answer: "Yes. APIs, databases, spreadsheets, and selected services can be combined once definitions and data quality are aligned." },
      { question: "Will it work on phones and large screens?", answer: "Yes. Views can be prioritized for the devices and contexts each audience actually uses." },
    ],
  },
  globe: {
    slug: "public-and-social-impact",
    kicker: "Inclusive public systems",
    promise: "Create accessible services that help institutions serve people clearly, fairly, and at meaningful scale.",
    audience: "For governments, schools, NGOs, and mission-driven organizations improving access, accountability, and program delivery.",
    outcomes: ["Simpler public access", "Traceable case progress", "Better program evidence"],
    deliverables: [
      { title: "Inclusive service design", description: "Accessible, low-friction journeys shaped around real users and device constraints." },
      { title: "Case and program workflows", description: "Intake, routing, review, status updates, referrals, and resolution tracking." },
      { title: "Accountability controls", description: "Permissions, consent, audit trails, privacy boundaries, and safe reporting." },
      { title: "Impact reporting", description: "Operational dashboards and evidence for teams, partners, and decision makers." },
    ],
    stages: [
      { number: "01", title: "Listen", description: "Understand users, frontline teams, policy constraints, and access barriers." },
      { number: "02", title: "Co-design", description: "Validate the service journey with the people who will use and run it." },
      { number: "03", title: "Deliver", description: "Build securely with accessibility and low-bandwidth conditions in mind." },
      { number: "04", title: "Strengthen", description: "Measure adoption, train teams, and improve the service with evidence." },
    ],
    faqs: [
      { question: "Can the system support low-bandwidth users?", answer: "Yes. Performance budgets, mobile-first flows, compressed assets, progressive enhancement, and reduced data use can guide the implementation." },
      { question: "How is sensitive information protected?", answer: "Data minimization, access controls, consent, encryption, auditability, and retention rules are designed around the context and applicable requirements." },
    ],
  },
};

export function serviceSlug(service: Service) {
  return serviceDetails[service.icon]?.slug ?? service.title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}

export function getServiceDetail(service: Service) {
  return serviceDetails[service.icon];
}
