import diagram1 from "@/assets/research-1.png.asset.json";
import diagram2 from "@/assets/research-2.png.asset.json";
import diagram3 from "@/assets/research-3.png.asset.json";
import diagram4 from "@/assets/research-4.png.asset.json";
import diagram5 from "@/assets/research-5.png.asset.json";
import diagram6 from "@/assets/research-6.png.asset.json";

export const papers = [
  {
    title:
      "Relevance Is Not Admissibility: When Does Source Conditioning Help Web Fact Verification?",
    meta: "2027 // Findings of WSDM 2027 (Accepted)",
    authors: "Gaurav Kumar, Akshay Agarwal, Jasabanta Patro",
    description:
      "Investigates when conditioning on the source of retrieved web evidence improves fact verification, separating whether evidence is topically relevant to a claim from whether it is admissible for deciding the verdict.",
    href: null,
    unavailableLabel: "LINK COMING SOON",
    image: diagram1.url,
  },
  {
    title:
      "Entailed Opinion Matters: Improving the Fact-Checking Performance of Language Models by Relying on their Entailment Ability",
    meta: "2026 // Findings of IJCNLP-AACL 2026 (Accepted)",
    authors:
      "Gaurav Kumar, Ayush Garg, Debajyoti Mazumder, Aditya Kishore, Babu Kumar, Jasabanta Patro",
    description:
      "Introduces a three-stage entailment-driven paradigm that separates supporting and refuting evidence using generative LMs and trains encoder models on entailed justifications, gaining up to 28.6% macro-F1 on LIAR-RAW and 44.3% on RAW-FC.",
    href: "https://arxiv.org/abs/2505.15050",
    unavailableLabel: "UNDER REVIEW",
    image: diagram2.url,
  },
  {
    title: "MultiCheck: Strengthening Web Trust with Unified Multimodal Fact Verification",
    meta: "2026 // The Web Conference (WWW) 2026, Web4Good Track (Accepted)",
    authors: "Aditya Kishore*, Gaurav Kumar*, Jasabanta Patro",
    description:
      "A lightweight multimodal fact-verification framework combining text, image, and OCR signals via element-wise relational fusion and symmetric contrastive alignment, reaching a 0.84 weighted F1 on Factify 2.",
    href: "https://arxiv.org/abs/2508.05097",
    unavailableLabel: "UNDER REVIEW",
    image: diagram3.url,
  },
  {
    title: "On VLMs for Diverse Tasks in Multimodal Meme Classification",
    meta: "2026 // DHOW-MiLLA Workshop, WWW 2026 Companion (Accepted)",
    authors: "Deepesh Gavit, Gaurav Kumar, Debajyoti Mazumder, Samiran Das, Jasabanta Patro",
    description:
      "Benchmarks vision-language models across prompting, LoRA tuning, and VLM-explanation distillation (CoVExFiL) for meme classification, improving sarcasm, offensiveness, and sentiment baselines by up to 26.2%.",
    href: "https://arxiv.org/abs/2505.20937",
    unavailableLabel: "UNDER REVIEW",
    image: diagram4.url,
  },
  {
    title:
      "SEEK: Semantic Evidence Extraction via Adaptive ChunKing for Multilingual Fact-Checking",
    meta: "2026 // Under Review",
    authors: "Gaurav Kumar*, Babu Kumar*, Ayush Garg, Aditya Kishore, Jasabanta Patro",
    description:
      "An adaptive semantic chunking framework that detects topic transitions in full fact-checking articles to preserve coherent multilingual evidence, outperforming sentence, semantic, and snippet baselines on X-FACT and RU22FACT.",
    href: "https://arxiv.org/abs/2605.26755",
    unavailableLabel: "UNDER REVIEW",
    image: diagram5.url,
  },
  {
    title: "Fact Verification over Knowledge Graphs: Compact Retrieval and Structural Shortcuts",
    meta: "2026 // Under Review",
    authors: "Gaurav Kumar et al.",
    description:
      "Proposes Connectivity-Preserving Compact Retrieval (CPCR) to bridge disconnected claim entities with short 1–2 hop connectors—improving FactKG accuracy to 93.54% with 72% fewer tokens while diagnosing label-correlated structural shortcuts.",
    href: null,
    unavailableLabel: "UNDER REVIEW",
    image: diagram6.url,
  },
  {
    title:
      "Same Evidence, Different Verdicts: Separating Reasoning from Verdict Assignment in Fact Verification",
    meta: "2026 // Under Review",
    authors: "Gaurav Kumar et al.",
    description:
      "Examines why models reach conflicting verdicts when given identical evidence, and decouples the reasoning step from final verdict assignment.",
    href: null,
    unavailableLabel: "UNDER REVIEW",
    image: null,
  },
];
