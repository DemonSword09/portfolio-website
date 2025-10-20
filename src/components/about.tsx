// app/components/About.tsx
import {
  SiJavascript,
  SiTypescript,
  SiReact,
  SiNodedotjs,
  SiExpress,
  SiPostgresql,
  SiMongodb,
  SiMysql,
  SiRedis,
  SiPython,
  SiPandas,
  SiNumpy,
  SiScikitlearn,
  SiTensorflow,
  SiGit,
  SiGithub,
  SiDocker,
  SiLinux,
  SiHtml5,
  SiCss3,
  SiSap,
} from "react-icons/si";
import { FaJava, FaDatabase } from "react-icons/fa";

// Define the skills with their names and corresponding icons
const skills = [
  { name: "Python", icon: <SiPython size={48} /> },
  { name: "JavaScript", icon: <SiJavascript size={48} /> },
  { name: "TypeScript", icon: <SiTypescript size={48} /> },
  { name: "Java", icon: <FaJava size={48} /> },
  { name: "HTML5", icon: <SiHtml5 size={48} /> },
  { name: "CSS3", icon: <SiCss3 size={48} /> },
  { name: "SQL", icon: <FaDatabase size={48} /> },
  { name: "React", icon: <SiReact size={48} /> },
  { name: "Node.js", icon: <SiNodedotjs size={48} /> },
  { name: "Express", icon: <SiExpress size={48} /> },
  { name: "PostgreSQL", icon: <SiPostgresql size={48} /> },
  { name: "MongoDB", icon: <SiMongodb size={48} /> },
  { name: "MySQL", icon: <SiMysql size={48} /> },
  { name: "HANA", icon: <SiSap size={48} /> },
  { name: "Redis", icon: <SiRedis size={48} /> },
  { name: "Pandas", icon: <SiPandas size={48} /> },
  { name: "NumPy", icon: <SiNumpy size={48} /> },
  { name: "Scikit-learn", icon: <SiScikitlearn size={48} /> },
  { name: "TensorFlow", icon: <SiTensorflow size={48} /> },
  { name: "Git", icon: <SiGit size={48} /> },
  { name: "GitHub", icon: <SiGithub size={48} /> },
  { name: "Docker", icon: <SiDocker size={48} /> },
  { name: "Linux", icon: <SiLinux size={48} /> },
];

const About = () => {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <h2 className="text-3xl font-bold text-center text-gray-800 mb-8">
          About Me
        </h2>
        <p className="text-lg text-gray-600 max-w-3xl mx-auto text-center leading-relaxed">
          Eager to learn and skillful at translating technical expertise to
          solve complex challenges, with hands-on experience building end-to-end
          software applications that emphasize performance, usability, and
          maintainability. Passionate about turning ideas into practical
          solutions and continuously expanding technical skills across diverse
          domains to deliver real-world impact.
        </p>

        <div className="mt-16">
          <h3 className="text-2xl font-bold text-center text-gray-800 mb-12">
            Technical Skills
          </h3>
          {/* New icon grid */}
          <div className="flex flex-wrap justify-center items-center gap-x-8 gap-y-10 max-w-4xl mx-auto">
            {skills.map((skill) => (
              <div
                key={skill.name}
                className="flex flex-col items-center text-center group"
              >
                <div className="text-gray-600 group-hover:text-black transition-colors duration-300">
                  {skill.icon}
                </div>
                <p className="mt-2 text-sm font-medium text-gray-700">
                  {skill.name}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
