export type Project = {
  slug: string;
  name: string;
  description: string;
  fullDescription: string;
  icon: string;
  preview: string;
  date: string;
  url: string;
  githubUrl?: string;
  color?: string;
  screenshots?: string[];
};

export const projects: Project[] = [
  {
    slug: "zakka-sendai",
    name: "Zakka Sendai",
    description: "A Japan-based shop in Sendai for Nepali and South Asian groceries",
    fullDescription:
      "A Japan-based shop in Sendai bringing authentic Nepali and South Asian groceries to the local community.",
    icon: "/logo (2).jpg",
    preview: "/Screenshot 2026-12-25 180724.png",
    screenshots: [
      "/Screenshot 2026-12-25 180536.png",
      "/Screenshot 2026-12-25 180610.png",
      "/Screenshot 2026-12-25 180652.png",
    ],
    color: "#14532d",
    date: "2026",
    url: "",
  },
  {
    slug: "mahalaxmi-traders",
    name: "Mahalaxmi Traders",
    description: "Client project for a trusted hardware and construction business",
    fullDescription:
      "A full-featured business website built for Mahalaxmi Traders, a trusted hardware and construction materials supplier. The site showcases their product catalog, highlights their association with Kajaria — one of India's top tile brands — and provides customers with easy ways to get in touch.",
    icon: "/maha.png",
    preview: "/Screenshot 2026-08-18 172148.png",
    color: "#f97316",
    date: "Jan. 2025",
    url: "https://mahalaxmitraders.com/",
  },
  {
    slug: "web-nepal",
    name: "Web Nepal",
    description: "Platform for learners to learn web development",
    fullDescription:
      "A dedicated interactive platform built to help students and aspiring developers in Nepal learn modern web technologies. Features curated learning tracks, coding roadmaps, and community resources.",
    icon: "/web.png",
    preview: "/webne.png",
    screenshots: [
      "/Screenshot 2026-12-25 183225.png",
      "/image.png",
      "/Screenshot 2026-12-25 183136.png",
    ],
    color: "#263449",
    date: "Mar. 2025",
    url: "https://hackathon-webnepal.netlify.app/",
    githubUrl: "https://github.com/Manish-Tamang/web-nepal.git",
  },
  {
    slug: "saral-sewa",
    name: "Saral-Sewa",
    description: "AI-powered healthcare management system for rural areas of Nepal",
    fullDescription:
      "An AI-powered healthcare management platform created to make medical consultations, patient record tracking, and health assistance accessible and straightforward in rural communities across Nepal.",
    icon: "/logo (2).webp",
    preview: "/image copy 2.png",
    color: "#22c55e",
    date: "Jun. 2025",
    url: "https://saralseewa.vercel.app/",
    githubUrl: "https://github.com/NuxGajurel/Hackathon.git",
  },
  {
    slug: "bloomhaven",
    name: "BloomHaven",
    description: "E-commerce platform for selling bouquets of flowers and plants",
    fullDescription:
      "An elegant modern e-commerce platform designed for selling exquisite bouquets, plants, and floral gifts. Features dynamic shopping cart, product filtering, smooth checkout, and a visually appealing minimalist aesthetic.",
    icon: "/store1.png",
    preview: "/haven2.png",
    color: "#ec4899",
    date: "Mar. 2026",
    url: "https://bloomhaven.vercel.app/",
  },
  {
    slug: "portfolio",
    name: "Portfolio Website",
    description: "Showcasing my skills and projects",
    fullDescription:
      "My personal portfolio website designed with modern aesthetics, dark mode support, smooth micro-animations, and responsive layouts to showcase my developer journey, featured projects, and tech stack.",
    icon: "/nuux.jpg",
    preview: "/port.png",
    color: "#6366f1",
    date: "Jan. 2026",
    url: "https://nuxgajurel.vercel.app/",
  },
  {
    slug: "hook-pilot",
    name: "HookPilot",
    description: "AI tool for faceless creators: script generator, voiceover, auto editor & viral hooks",
    fullDescription:
      "HookPilot helps faceless channel creators scale video production by providing AI script generation, AI voiceovers, automated video editing, shorts maker, and high-converting viral hooks.",
    icon: "/Screenshot 2026-07-10 124044.png",
    preview: "/Screenshot 2026-07-10 124044.png",
    color: "#6366f1",
    date: "Jul. 2026",
    url: "https://github.com/NuxGajurel/HookPilot",
    githubUrl: "https://github.com/NuxGajurel/HookPilot.git",
  },
  {
    slug: "manish-bhandari",
    name: "Manish Bhandari",
    description: "Portfolio for my school mate showing his edit and design",
    fullDescription:
      "A portfolio website for my school mate Manish Bhandari showcasing his video editing and graphic design work. Features his creative edits, design projects, and visual portfolio.",
    icon: "/image copy.png",
    preview: "/image copy.png",
    color: "#f27d26",
    date: "Feb. 2026",
    url: "https://manishbhandari.vercel.app/",
  },
  {
    slug: "personal-blog",
    name: "Personal Blog Site",
    description: "A personal blog site to share thoughts and experiences on web development",
    fullDescription:
      "A minimalist, content-focused blogging platform crafted to share tutorials, engineering articles, thoughts, and lessons learned from building web applications and navigating software development.",
    icon: "/bhai.jpg",
    preview: "/v.png",
    color: "#8b5cf6",
    date: "Jan. 2026",
    url: "https://nuxblogs.vercel.app/",
  },
  {
    slug: "book-store",
    name: "Book Management System",
    description: "A simple book management system for tracking your reading list",
    fullDescription:
      "A full-stack book tracking and cataloging web application that allows users to manage reading goals, organize collections, write book reviews, and manage inventory seamlessly.",
    icon: "/book.jpg",
    preview: "/book.png",
    color: "#eab308",
    date: "Dec. 2025",
    url: "https://github.com/NuxGajurel/BookStore.git",
  },
];
