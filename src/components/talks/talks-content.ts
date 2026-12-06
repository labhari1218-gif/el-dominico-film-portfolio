import www2026Img from "@/assets/workshops/www-2026.png";
import indoml2025Img from "@/assets/workshops/indoml-2025.png";
import indoml2024Img from "@/assets/workshops/indoml-2024.png";

export type TalkCategory = "SYMPOSIUMS & WORKSHOPS" | "SERVICE & COMMUNITY";

export type FeaturePhoto = {
  id: string;
  image: string;
  caption: string;
  title: string;
  subtitle: string;
  alt: string;
  frameClassName: string;
};

export type TalkEntry = {
  id: string;
  year: string;
  title: string;
  roleLocation: string;
  descriptionPrefix?: string;
  italicSegments?: readonly string[];
  description: string;
  category: TalkCategory;
  photo?: {
    image: string;
    caption: string;
    alt: string;
  };
};

export const talkFilters = ["ALL", "SYMPOSIUMS & WORKSHOPS", "SERVICE & COMMUNITY"] as const;

export type TalkFilter = (typeof talkFilters)[number];

export const featurePhotos: readonly FeaturePhoto[] = [
  {
    id: "www-2026",
    image: www2026Img,
    caption: "WWW 2026 // MULTICHECK & VLM PRESENTATIONS",
    title: "The Web Conference (WWW 2026)",
    subtitle: "Presenting Author · Web4Good Track & DHOW-MiLLA Workshop",
    alt: "MultiCheck poster and On VLMs workshop presentation collage at The Web Conference (WWW) 2026",
    frameClassName: "aspect-[10/9]",
  },
  {
    id: "indoml-2025",
    image: indoml2025Img,
    caption: "INDOML 2025 // POSTER PRESENTATION · BITS PILANI HYDERABAD",
    title: "Indian Symposium on Machine Learning (IndoML 2025)",
    subtitle: "Participant & Poster Presenter · BITS Pilani Hyderabad, India",
    alt: "Gaurav Kumar standing beside his entailment-driven fact-checking poster at IndoML 2025",
    frameClassName: "aspect-[4/3]",
  },
  {
    id: "indoml-2024",
    image: indoml2024Img,
    caption: "INDOML 2024 // SYMPOSIUM · BITS PILANI GOA",
    title: "Indian Symposium on Machine Learning (IndoML 2024)",
    subtitle: "Participant · BITS Pilani Goa, India",
    alt: "IndoML 2024 auditorium stage group photo at BITS Pilani Goa",
    frameClassName: "aspect-[16/11]",
  },
];

export const talkEntries: readonly TalkEntry[] = [
  {
    id: "www-2026",
    year: "2026",
    title: "The Web Conference (WWW 2026)",
    roleLocation: "Presenting Author · Web4Good Track & DHOW-MiLLA Workshop",
    description:
      "Presented MultiCheck (unified multimodal fact verification) and On VLMs for Diverse Tasks in Multimodal Meme Classification.",
    italicSegments: ["MultiCheck", "On VLMs for Diverse Tasks in Multimodal Meme Classification"],
    category: "SYMPOSIUMS & WORKSHOPS",
    photo: {
      image: www2026Img,
      caption: "WWW 2026 // MULTICHECK & VLM PRESENTATIONS",
      alt: "MultiCheck poster and On VLMs workshop presentation collage at The Web Conference (WWW) 2026",
    },
  },
  {
    id: "indoml-2025",
    year: "2025",
    title: "Indian Symposium on Machine Learning (IndoML 2025)",
    roleLocation: "Participant & Poster Presenter · BITS Pilani Hyderabad, India",
    description:
      "Presented entailment-driven fact-checking research and engaged with the Indian ML/NLP research community.",
    category: "SYMPOSIUMS & WORKSHOPS",
    photo: {
      image: indoml2025Img,
      caption: "INDOML 2025 // POSTER PRESENTATION · BITS PILANI HYDERABAD",
      alt: "Gaurav Kumar standing beside his entailment-driven fact-checking poster at IndoML 2025",
    },
  },
  {
    id: "indoml-2024",
    year: "2024",
    title: "Indian Symposium on Machine Learning (IndoML 2024)",
    roleLocation: "Participant · BITS Pilani Goa, India",
    description:
      "Participated in national machine learning symposium sessions and research discussions.",
    category: "SYMPOSIUMS & WORKSHOPS",
    photo: {
      image: indoml2024Img,
      caption: "INDOML 2024 // SYMPOSIUM · BITS PILANI GOA",
      alt: "IndoML 2024 auditorium stage group photo at BITS Pilani Goa",
    },
  },
  {
    id: "indoml-2023",
    year: "2023",
    title: "Indian Symposium on Machine Learning (IndoML 2023)",
    roleLocation: "Participant · IIT Bombay, India",
    description: "Attended symposium keynotes, workshops, and technical exchange tracks.",
    category: "SYMPOSIUMS & WORKSHOPS",
  },
  {
    id: "cvit-2023",
    year: "2023",
    title: "CVIT Summer School",
    roleLocation: "Summer School Participant · IIIT Hyderabad, India",
    description:
      "Intensive summer school training in computer vision, deep learning, and multimodal AI.",
    category: "SYMPOSIUMS & WORKSHOPS",
  },
  {
    id: "emnlp-2025",
    year: "2025",
    title: "Volunteer · EMNLP 2025",
    roleLocation: "Conference Volunteer",
    description:
      "Contributed as a conference volunteer supporting organization and coordination activities.",
    category: "SERVICE & COMMUNITY",
  },
  {
    id: "indoml-community",
    year: "2023 – 2025",
    title: "Academic Community · IndoML",
    roleLocation: "Community Contributor",
    description:
      "Contributed to technical discussions and research exchange sessions around current ML and NLP directions.",
    category: "SERVICE & COMMUNITY",
  },
  {
    id: "engineers-day-2025",
    year: "13 SEPT 2025",
    title: "Volunteer & Participant · Engineer's Day",
    roleLocation: "IISER Bhopal",
    description:
      "Participated in technical activities and volunteered in organizing events at IISER Bhopal.",
    category: "SERVICE & COMMUNITY",
  },
  {
    id: "open-reproducibility",
    year: "ONGOING",
    title: "Open Research & Reproducibility",
    roleLocation: "Fact-Checking & NLP Benchmarks",
    description:
      "Maintains transparent experiment reporting and benchmark-focused reproducibility for fact-checking systems.",
    category: "SERVICE & COMMUNITY",
  },
];
