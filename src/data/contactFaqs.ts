export type ContactFaq = {
  id: string;
  question: string;
  answer: string;
  column: "left" | "right";
};

export const enterpriseAiFaqs: ContactFaq[] = [
  {
    id: "enterprise-ai-strategy",
    column: "left",
    question: "What is enterprise AI strategy?",
    answer:
      "Enterprise AI strategy is a structured approach to using artificial intelligence across business operations, decision-making, customer engagement and digital platforms. It helps organisations identify where AI can create meaningful value while keeping people, governance and long-term growth in view.",
  },
  {
    id: "private-ai",
    column: "left",
    question: "What is private AI and why do enterprises need it?",
    answer:
      "Private AI is designed to give organisations greater control over how business information, internal knowledge and AI workflows are managed. It can support enterprise innovation while helping leaders take a more secure and structured approach to intelligent operations.",
  },
  {
    id: "enterprise-ai-agents",
    column: "left",
    question: "What are enterprise AI agents?",
    answer:
      "Enterprise AI agents are AI-powered systems designed to support specific business activities. Depending on the use case, they can assist with customer communication, internal knowledge access, workflow coordination, administration and repeatable operational tasks.",
  },
  {
    id: "existing-systems",
    column: "left",
    question: "Can AI agents work with our existing systems?",
    answer:
      "Yes. Enterprise AI agents can often be designed to work alongside existing business systems, digital platforms and operational workflows. The right approach depends on your current technology, data environment, priorities and governance requirements.",
  },
  {
    id: "ai-automation",
    column: "left",
    question: "How can AI automation support business operations?",
    answer:
      "AI automation can help organisations streamline repeatable work, improve access to information, support teams with faster responses and create more connected operating processes. The goal is not simply automation, but stronger and more intelligent operations.",
  },
  {
    id: "industries",
    column: "left",
    question: "What industries can benefit from enterprise AI solutions?",
    answer:
      "Enterprise AI can support organisations across many industries where teams manage complex information, customer interactions, operational processes or multiple business systems. The most suitable use cases depend on the organisation's goals, workflows and readiness for AI transformation.",
  },
  {
    id: "begin-conversation",
    column: "left",
    question: "How do we begin an enterprise AI conversation?",
    answer:
      "The best starting point is a focused conversation about your business priorities, current systems, operational challenges and growth plans. This helps identify whether private AI, AI agents, automation or digital platforms may be relevant to your organisation.",
  },
  {
    id: "intelligent-operations",
    column: "right",
    question: "What is intelligent operations?",
    answer:
      "Intelligent operations is an approach that connects people, systems, data and decision-making more effectively. It uses technology, automation and AI to help organisations operate with greater clarity, responsiveness and scalability.",
  },
  {
    id: "replacing-employees",
    column: "right",
    question: "Does implementing AI mean replacing employees?",
    answer:
      "No. A responsible enterprise AI approach is designed to support people and improve how work is completed. AI can help teams reduce repetitive tasks, access knowledge more easily and focus attention on higher-value decisions and activities.",
  },
  {
    id: "ai-governance",
    column: "right",
    question: "How do you approach AI governance and control?",
    answer:
      "AI governance should be considered from the beginning of any enterprise AI initiative. This includes clarity around data, access, oversight, workflow design, human involvement and responsible use. The right governance approach depends on the organisation and its operating environment.",
  },
  {
    id: "knowledge-management",
    column: "right",
    question: "Can private AI support internal knowledge management?",
    answer:
      "Yes. Private AI can help organisations make internal knowledge easier to access and use across teams. This may include policies, procedures, business documents, operational information and approved internal resources, depending on the organisation's setup.",
  },
  {
    id: "automation-vs-transformation",
    column: "right",
    question: "What is the difference between AI automation and digital transformation?",
    answer:
      "AI automation usually focuses on improving specific tasks or workflows, while digital transformation is a broader shift in how an organisation uses technology, systems, data and operating models. AI automation can be an important part of a wider digital transformation strategy.",
  },
  {
    id: "global-ai-group",
    column: "right",
    question: "Why work with Global AI Group?",
    answer:
      "Global AI Group focuses on practical enterprise AI, private intelligence, AI agents, intelligent operations and digital platforms. The approach is centred on helping organisations explore AI in a way that aligns with their strategic direction, operating environment and growth ambitions.",
  },
  {
    id: "contact",
    column: "right",
    question: "How can I contact Ali Shahroz and Global AI Group?",
    answer:
      "Use the contact form on this page to share your enquiry, business priorities or interest in enterprise AI. The team can then review the information and arrange the most suitable next step for the conversation.",
  },
];

export const leftColumnFaqs = enterpriseAiFaqs.filter((faq) => faq.column === "left");
export const rightColumnFaqs = enterpriseAiFaqs.filter((faq) => faq.column === "right");
