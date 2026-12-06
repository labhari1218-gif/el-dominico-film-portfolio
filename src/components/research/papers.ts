import diagram1 from "@/assets/research-1.png.asset.json";
import diagram2 from "@/assets/research-2.png.asset.json";
import diagram3 from "@/assets/research-3.png.asset.json";
import diagram4 from "@/assets/research-4.png.asset.json";
import diagram5 from "@/assets/research-5.png.asset.json";
import diagram6 from "@/assets/research-6.png.asset.json";

export const papers = [
  {
    shortTitle: "Relevance Is Not Admissibility",
    title:
      "Relevance Is Not Admissibility: When Does Source Conditioning Help Web Fact Verification?",
    meta: "2027 // Findings of WSDM 2027 · ACCEPTED",
    venue: "Findings of WSDM 2027",
    status: "ACCEPTED",
    authors: "Gaurav Kumar, Akshay Agarwal, Jasabanta Patro",
    description:
      "Investigates when conditioning on the source of retrieved web evidence improves fact verification, separating whether evidence is topically relevant to a claim from whether it is admissible for deciding the verdict.",
    insights: [
      {
        label: "PROBLEM / GOAL",
        text: "Web retrieval often conflates topically relevant pages with evidence admissible for a verdict.",
      },
      {
        label: "METHOD",
        text: "Evaluates when conditioning verification models on evidence source identity helps or hurts.",
      },
      {
        label: "KEY FINDING",
        text: "Separates topical relevance from verdict admissibility in web fact verification.",
      },
    ],
    href: null,
    unavailableLabel: "LINK COMING SOON",
    image: diagram1.url,
  },
  {
    shortTitle: "Entailed Opinion Matters",
    title:
      "Entailed Opinion Matters: Improving the Fact-Checking Performance of Language Models by Relying on their Entailment Ability",
    meta: "2026 // Findings of IJCNLP-AACL 2026 · ACCEPTED",
    venue: "Findings of IJCNLP-AACL 2026",
    status: "ACCEPTED",
    authors:
      "Gaurav Kumar, Ayush Garg, Debajyoti Mazumder, Aditya Kishore, Babu Kumar, Jasabanta Patro",
    description:
      "Introduces a three-stage entailment-driven paradigm that separates supporting and refuting evidence using generative LMs and trains encoder models on entailed justifications, gaining up to 28.6% macro-F1 on LIAR-RAW and 44.3% on RAW-FC.",
    insights: [
      {
        label: "PROBLEM / GOAL",
        text: "Contradictory evidence confuses language models during direct veracity prediction.",
      },
      {
        label: "METHOD",
        text: "Three-stage paradigm using GLMs for supporting/refuting entailment justifications to train ELMs.",
      },
      {
        label: "KEY RESULT",
        text: "Up to +28.6% macro-F1 on LIAR-RAW and +44.3% on RAW-FC across languages & modalities.",
      },
    ],
    href: "https://arxiv.org/abs/2505.15050",
    unavailableLabel: "UNDER REVIEW",
    image: diagram2.url,
  },
  {
    shortTitle: "MultiCheck",
    title: "MultiCheck: Strengthening Web Trust with Unified Multimodal Fact Verification",
    meta: "2026 // The Web Conference (WWW) 2026, Web4Good Track · ACCEPTED",
    venue: "The Web Conference (WWW) 2026, Web4Good Track",
    status: "ACCEPTED",
    authors: "Aditya Kishore*, Gaurav Kumar*, Jasabanta Patro",
    description:
      "A lightweight multimodal fact-verification framework combining text, image, and OCR signals via element-wise relational fusion and symmetric contrastive alignment, reaching a 0.84 weighted F1 on Factify 2.",
    insights: [
      {
        label: "PROBLEM / GOAL",
        text: "Online misinformation spans text, images, and OCR where shallow fusion misses subtle contradictions.",
      },
      {
        label: "METHOD",
        text: "Lightweight relational fusion (element-wise difference & product) with symmetric contrastive alignment.",
      },
      {
        label: "KEY RESULT",
        text: "Reaches 0.84 weighted F1 on Factify 2 while remaining robust under noisy OCR.",
      },
    ],
    href: "https://arxiv.org/abs/2508.05097",
    unavailableLabel: "UNDER REVIEW",
    image: diagram3.url,
  },
  {
    shortTitle: "VLMs for Meme Classification",
    title: "On VLMs for Diverse Tasks in Multimodal Meme Classification",
    meta: "2026 // DHOW-MiLLA Workshop, WWW 2026 Companion · ACCEPTED",
    venue: "DHOW-MiLLA Workshop, WWW 2026 Companion",
    status: "ACCEPTED",
    authors: "Deepesh Gavit, Gaurav Kumar, Debajyoti Mazumder, Samiran Das, Jasabanta Patro",
    description:
      "Benchmarks vision-language models across prompting, LoRA tuning, and VLM-explanation distillation (CoVExFiL) for meme classification, improving sarcasm, offensiveness, and sentiment baselines by up to 26.2%.",
    insights: [
      {
        label: "PROBLEM / GOAL",
        text: "Memes rely on implicit visual irony and cultural cues that zero-shot VLMs struggle to classify.",
      },
      {
        label: "METHOD",
        text: "Benchmarks prompting, LoRA tuning, and CoVExFiL (distilling VLM meme explanations into smaller LLMs).",
      },
      {
        label: "KEY RESULT",
        text: "Beats baselines by +8.3% on sarcasm, +3.5% on offensiveness, and +26.2% on sentiment.",
      },
    ],
    href: "https://arxiv.org/abs/2505.20937",
    unavailableLabel: "UNDER REVIEW",
    image: diagram4.url,
  },
  {
    shortTitle: "SEEK",
    title: "SEEK: Semantic Evidence Extraction via Adaptive ChunKing for Multilingual Fact-Checking",
    meta: "2026 // Preprint · UNDER REVIEW",
    venue: "Preprint",
    status: "UNDER REVIEW",
    authors: "Gaurav Kumar*, Babu Kumar*, Ayush Garg, Aditya Kishore, Jasabanta Patro",
    description:
      "An adaptive semantic chunking framework that detects topic transitions in full fact-checking articles to preserve coherent multilingual evidence, outperforming sentence, semantic, and snippet baselines on X-FACT and RU22FACT.",
    insights: [
      {
        label: "PROBLEM / GOAL",
        text: "Search snippets and fixed sentence splits fragment decisive context in long multilingual articles.",
      },
      {
        label: "METHOD",
        text: "Adaptive semantic chunking that detects topic shifts before FAISS retrieval and LoRA LLM verification.",
      },
      {
        label: "KEY RESULT",
        text: "Improves Macro-F1 by up to +10–20% over semantic, sentence, and snippet baselines on X-FACT & RU22FACT.",
      },
    ],
    href: "https://arxiv.org/abs/2605.26755",
    unavailableLabel: "UNDER REVIEW",
    image: diagram5.url,
  },
  {
    shortTitle: "KG Fact Verification (CPCR)",
    title: "Fact Verification over Knowledge Graphs: Compact Retrieval and Structural Shortcuts",
    meta: "2026 // Manuscript · UNDER REVIEW",
    venue: "Manuscript",
    status: "UNDER REVIEW",
    authors: "Gaurav Kumar et al.",
    description:
      "Proposes Connectivity-Preserving Compact Retrieval (CPCR) to bridge disconnected claim entities with short 1–2 hop connectors—improving FactKG accuracy to 93.54% with 72% fewer tokens while diagnosing label-correlated structural shortcuts.",
    insights: [
      {
        label: "PROBLEM / GOAL",
        text: "Broad KG retrieval floods verifiers with distractors, while relevant-only retrieval drops multi-hop links.",
      },
      {
        label: "METHOD",
        text: "Connectivity-Preserving Compact Retrieval (CPCR) adds short 1–2 hop bridges and diagnoses graph shortcuts.",
      },
      {
        label: "KEY RESULT",
        text: "Raises FactKG BERT accuracy to 93.54% (DeBERTa 95.37%) using 72% fewer tokens than broad retrieval.",
      },
    ],
    href: null,
    unavailableLabel: "UNDER REVIEW",
    image: diagram6.url,
  },
  {
    shortTitle: "Same Evidence, Different Verdicts",
    title:
      "Same Evidence, Different Verdicts: Separating Reasoning from Verdict Assignment in Fact Verification",
    meta: "2026 // Manuscript · UNDER REVIEW",
    venue: "Manuscript",
    status: "UNDER REVIEW",
    authors: "Gaurav Kumar et al.",
    description:
      "Examines why models reach conflicting verdicts when given identical evidence, and decouples the reasoning step from final verdict assignment.",
    insights: [
      {
        label: "PROBLEM / GOAL",
        text: "Fact-checking models frequently output conflicting verdicts even when given identical evidence.",
      },
      {
        label: "METHOD",
        text: "Decouples the intermediate evidence-reasoning process from the final verdict-assignment step.",
      },
      {
        label: "KEY FOCUS",
        text: "Diagnoses where decision variance originates to make verdict assignment more consistent.",
      },
    ],
    href: null,
    unavailableLabel: "UNDER REVIEW",
    image: null,
  },
];

export type Paper = (typeof papers)[number];
