// app/components/Projects.tsx
import Image from "next/image";
import Link from "next/link";
import { FaGithub } from "react-icons/fa";

// Data with semi-transparent accent colors
const projectsData = [
  {
    title: "Text-to-Image Generation",
    description: [
      "Designed and trained a Generative Adversarial Network (GAN) for text-to-image synthesis using PyTorch.",
      "Created a cross-platform mobile application with Flutter for user interaction.",
      "Deployed the machine learning model on Kaggle for public access and demonstration.",
    ],
    tags: ["Generative AI", "Python", "PyTorch", "Flutter"],
    image: "/portfolio-website/images/GAN.png",
    githubUrl:
      "https://colab.research.google.com/drive/1Z6_Xl_malSgazsjxto2YYJhXZ6ZIq0Ux",
    accentColor: "bg-purple-400/20",
  },
  {
    title: "Data Forecasting Model",
    description: [
      "Constructed a predictive model for forecasting future values from time-series data.",
      "Conducted in-depth exploratory data analysis (EDA) to identify trends and seasonality.",
      "Implemented and evaluated SMA and SARIMA models for time-series prediction.",
    ],
    tags: ["Python", "Pandas", "Numpy", "Scipy"],
    image: "/portfolio-website/images/forecasting.png",
    githubUrl:
      "https://colab.research.google.com/drive/1axg27_JZ_YRfOHGjgik2QPROP2HsstOt",
    accentColor: "bg-blue-400/20",
  },
  {
    title: "Car Parking Management System",
    description: [
      "Engineered a full-stack web application for streamlined parking management.",
      "Implemented a QR-code-based booking system for efficient slot reservation.",
      "Built a responsive and dynamic front-end with Next.js.",
      "Developed a robust GraphQL API backend using Node.js and Express.",
    ],
    tags: ["Next.js", "Node.js", "GraphQL", "Redis", "PostgreSQL"],
    image: "/portfolio-website/images/cpms.png",
    githubUrl: "https://github.com/DemonSword09/Car-Parking-Management-System",
    accentColor: "bg-green-400/20",
  },
];

const Projects = () => {
  return (
    // Gradient background for the glass effect
    <section
      id="projects"
      className="py-20 bg-gradient-to-br from-gray-200 to-gray-400"
    >
      <div className="container mx-auto px-6">
        <h2 className="text-3xl font-bold text-center text-gray-800 mb-16">
          My Projects
        </h2>
        <div className="space-y-12">
          {projectsData.map((project, index) => (
            // This single div is now both the CARD and the FLEX container
            <div
              key={project.title}
              className={`
                flex flex-col md:flex-row items-center gap-8 p-8 rounded-2xl 
                border border-white/30 shadow-lg backdrop-blur-md 
                ${project.accentColor} 
                ${index % 2 !== 0 ? "md:flex-row-reverse" : ""}
              `}
            >
              {/* Image Column */}
              <div className="md:w-1/2 w-full relative aspect-video rounded-lg shadow-lg overflow-hidden group">
                <Image
                  src={project.image}
                  alt={`${project.title} screenshot`}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>

              {/* Text Content Column */}
              <div className="md:w-1/2 w-full text-center md:text-left text-white">
                <h3 className="text-2xl font-bold mb-4">{project.title}</h3>
                <ul className="list-disc list-inside text-gray-200 mb-6 space-y-2">
                  {project.description.map((point, i) => (
                    <li key={i}>{point}</li>
                  ))}
                </ul>
                <div className="flex flex-wrap gap-2 justify-center md:justify-start mb-6">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="bg-white/20 text-white text-sm font-semibold px-3 py-1 rounded-full"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <Link
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center font-semibold text-white hover:text-gray-300 transition-colors"
                >
                  Explore Project <FaGithub className="ml-2" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
