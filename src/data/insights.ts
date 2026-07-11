import { images } from "./images";

export interface Insight {
  slug: string;
  title: string;
  kicker: string;
  paragraphs: string[];
  image: string;
}

export const insights: Insight[] = [
  {
    slug: "private-ai-boardroom-infrastructure",
    title: "Private AI Is Becoming Boardroom Infrastructure",
    kicker: "On the new architecture of leadership.",
    image: images.insightImages.privateAiBoardroom,
    paragraphs: [
      "Private intelligence is moving from experimental project to permanent capability. Boards are beginning to treat it the way they once treated cloud, identity and data — as foundational infrastructure that underwrites every other ambition.",
      "What changes when intelligence is owned, not rented, is the posture of the entire organisation. Decisions move faster. Knowledge compounds. Strategy stops waiting on the next vendor roadmap.",
      "The most forward-looking leadership teams are not asking whether to adopt AI. They are deciding what kind of intelligence belongs to the institution itself.",
    ],
  },
  {
    slug: "rise-of-industry-intelligence",
    title: "The Rise of Industry Intelligence",
    kicker: "Where the next generation of models will live.",
    image: images.insightImages.industryIntelligence,
    paragraphs: [
      "Generic models gave the world a taste of what is possible. The next frontier is sharper, quieter and far more consequential: intelligence shaped around a single industry's language, workflows and operating reality.",
      "Construction does not think like finance. Healthcare does not behave like education. The organisations that win the next decade will work with models that understand their world from the inside.",
      "Industry intelligence is how AI graduates from broadly impressive to deeply useful — and it is the frontier we are building toward.",
    ],
  },
  {
    slug: "operations-will-define-the-ai-era",
    title: "Why Operations Will Define the AI Era",
    kicker: "Models are not the moat. Movement is.",
    image: images.insightImages.operations,
    paragraphs: [
      "The competitive edge of the next decade will not belong to the organisations with the most models. It will belong to the ones with the most coherent operations behind them.",
      "Intelligent operations turn signals into actions, ideas into outcomes and momentum into measurable movement. Without that connective layer, even the best model is just a clever observer.",
      "The leaders worth watching are quietly rebuilding the operating system of their business so that intelligence has somewhere to land.",
    ],
  },
  {
    slug: "digital-presence-to-digital-gravity",
    title: "From Digital Presence to Digital Gravity",
    kicker: "On platforms that pull markets toward them.",
    image: images.insightImages.digitalGravity,
    paragraphs: [
      "Digital presence used to mean being findable. Digital gravity means being chosen — the quality of pulling customers, talent and partners into your orbit because the experience itself is unmistakable.",
      "The shift is subtle but decisive. Websites become platforms. Platforms become products. Products become statements about who an organisation intends to be.",
      "Digital gravity is built deliberately, by leaders who treat design, technology and brand as one continuous expression of ambition.",
    ],
  },
  {
    slug: "australia-saudi-arabia-building-for-growth",
    title: "Australia and Saudi Arabia: Building for Growth",
    kicker: "Two markets, one connected ambition.",
    image: images.insightImages.globalGrowth,
    paragraphs: [
      "Australia is a serious place to build serious technology — disciplined, well-governed and increasingly confident about its role in the global intelligence economy.",
      "Saudi Arabia is a serious place to grow it — ambitious, future-facing and actively re-shaping its industries around digital and AI capability.",
      "Bridging the two creates a corridor for talent, capital and ideas that very few players are positioned to operate across with credibility.",
    ],
  },
  {
    slug: "designing-ai-that-belongs-to-the-organisation",
    title: "Designing AI That Belongs to the Organisation",
    kicker: "On sovereignty, identity and intent.",
    image: images.insightImages.organisationalAi,
    paragraphs: [
      "There is a meaningful difference between using AI and owning it. Ownership is about more than infrastructure — it is about identity, intent and the values that shape every answer the system gives.",
      "Organisations that take AI seriously are beginning to design it the way they once designed their brand: with care, point of view and a long-term sense of who they want to become.",
      "Intelligence that belongs to the organisation is not just safer. It is more honest. And in a noisy era, that honesty is a strategic asset.",
    ],
  },
];
