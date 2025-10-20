// app/components/Hero.tsx
import Image from "next/image";
import Link from "next/link";
import { FaGithub, FaLinkedin, FaTwitter } from "react-icons/fa";
export const Socials = () => {
  {
    /* Social Icons */
  }
  return (
    <div className="flex md:justify-start mt-8 space-x-4">
      <Link
        href="https://github.com/DemonSowrd09"
        target="_blank"
        rel="noopener noreferrer"
      >
        <FaGithub className="text-3xl text-gray-600 hover:text-gray-900" />
      </Link>
      <Link
        href="https://linkedin.com/harsh-sawaji"
        target="_blank"
        rel="noopener noreferrer"
      >
        <FaLinkedin className="text-3xl text-gray-600 hover:text-blue-700" />
      </Link>
    </div>
  );
};
const Hero = () => {
  return (
    <section
      id="hero"
      className="relative min-h-180 bg-gray-50 pt-18.5 hero-background"
    >
      <div className="rounded-lg items-center p-8 md:text-left max-w-2xl mr-auto">
        <h1 className="text-4xl md:text-6xl font-bold text-gray-800">
          Hi, I'm Harsh Sawaji
        </h1>
        {/* Updated subtitle from resume */}
        <p className="mt-4 text-lg text-gray-600">
          Tenacious software engineer with a strong foundation in AI, data
          analytics, database management, and full-stack development.
        </p>
        <Socials />
        {/* Action Button */}
        <div className="mt-8">
          <a
            href="/portfolio-website/Harsh_Sawaji_Resume.pdf" // Ensure your resume PDF is in the /public folder
            download
            className="bg-gray-800 text-white font-bold py-3 px-6 rounded-md hover:bg-gray-700 transition duration-300"
          >
            Download CV
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;
