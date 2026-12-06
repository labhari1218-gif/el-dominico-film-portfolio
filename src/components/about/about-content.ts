export const profileFacts = [
  { label: "Name", value: "Gaurav Kumar" },
  { label: "Affiliation", value: "IISER Bhopal" },
  { label: "Location", value: "Bhopal, India" },
  { label: "Email", value: "gaurav22@iiserb.ac.in", href: "mailto:gaurav22@iiserb.ac.in" },
] as const;

export const researchMethods = [
  {
    title: "Fact-Checking Systems",
    text: "Verifying claims across languages and modalities—using entailment to separate what supports a claim from what refutes it.",
  },
  {
    title: "Agentic AI & MCP",
    text: "Autonomous LLM workflows and Model Context Protocol pipelines built to route, verify, and reason over live evidence.",
  },
  {
    title: "Vision-Language Grounding",
    text: "Connecting words with pixels through contrastive alignment and relational fusion for multimodal web and meme verification.",
  },
  {
    title: "LLM Reasoning & Eval",
    text: "Turning black-box predictions into transparent reasoning—backed by inference optimization, ablations, and rigorous error analysis.",
  },
  {
    title: "LoRA & PEFT Fine-Tuning",
    text: "Adapting large language and vision-language models efficiently for high-precision Natural Language Inference.",
  },
  {
    title: "Biomedical NLP & ADR",
    text: "Extracting discontinuous adverse drug reactions from clinical text—where precision isn't optional.",
  },
] as const;
