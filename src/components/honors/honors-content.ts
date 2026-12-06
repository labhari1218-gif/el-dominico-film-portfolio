import bestTeachingAssistantImg from "@/assets/honors/Best Teaching Assistant Award - IISER Bhopal.png";
import fundamentalsOfMcpImg from "@/assets/honors/Fundamentals of MCP - Hugging Face.png";
import gateQualificationImg from "@/assets/honors/GATE.png";
import deepLearningImg from "@/assets/honors/Fundamentals of Deep Learning - NVIDIA.png";
import faceRecognitionImg from "@/assets/honors/Face Recognition Application - GUVI IITM Research Park.png";
import jnuEntranceImg from "@/assets/honors/JNU Entrance Examination - Jawaharlal Nehru University.png";
import iitKanpurTrainingImg from "@/assets/honors/IIT Kanpur Internshala MSME Research Training.png";

export type Honor = {
  year: string;
  title: string;
  issuer: string;
  description: string;
  credential?: string;
  image?: string;
};

export const honors: Honor[] = [
  {
    year: "2025",
    title: "Best Teaching Assistant Award",
    issuer: "IISER Bhopal (Aug–Nov 2025)",
    description:
      "Recognized for excellence in undergraduate and graduate instruction across Data Science & Engineering courses.",
    image: bestTeachingAssistantImg,
  },
  {
    year: "Jun 2025",
    title: "Fundamentals of MCP",
    issuer: "Hugging Face",
    description: "Model Context Protocol workflows, tool calling, and agentic AI integration.",
    credential: "gaurav22iiserb",
    image: fundamentalsOfMcpImg,
  },
  {
    year: "2021 & 2022",
    title: "GATE Qualification (CSE)",
    issuer: "Graduate Aptitude Test in Engineering",
    description:
      "National-level qualification in Computer Science & Engineering across two consecutive years.",
    image: gateQualificationImg,
  },
  {
    year: "Oct 2021",
    title: "Fundamentals of Deep Learning",
    issuer: "NVIDIA Deep Learning Institute",
    description:
      "Hands-on training in neural networks, CNNs, and GPU-accelerated deep learning workflows.",
    credential: "235f60956520420986c3d04a6dbec2d4",
    image: deepLearningImg,
  },
  {
    year: "Apr 2021",
    title: "Build a Face Recognition Application using Python",
    issuer: "GUVI Geek Networks · IITM Research Park",
    description:
      "Applied computer vision certification building an end-to-end Python face recognition pipeline.",
    credential: "267Z5I9w13qVS146K1",
    image: faceRecognitionImg,
  },
  {
    year: "2020",
    title: "JNU Entrance Examination",
    issuer: "Jawaharlal Nehru University, New Delhi",
    description:
      "Selected through national entrance examination for M.Tech in Statistical Computing (Data Science).",
    image: jnuEntranceImg,
  },
  {
    year: "2018 – 2019",
    title: "Research, Python & Web Development Training",
    issuer: "IIT Kanpur · Internshala · MSME",
    description:
      "Completed 57-day research internship and applied training in Python and full-stack web development.",
    image: iitKanpurTrainingImg,
  },
];
