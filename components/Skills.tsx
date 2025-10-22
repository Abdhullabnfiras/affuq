import { motion } from "framer-motion";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPython, faReact, faAws, faDocker } from "@fortawesome/free-brands-svg-icons";
import { Brain, MessageCircle, Camera, Code, BarChart, Box } from "lucide-react";

const iconMap = {
  "Deep Learning": Brain,
  "Natural Language Processing": MessageCircle,
  "Computer Vision": Camera,
  "Web Development": Code,
  "Data Analysis": BarChart,
  "Web3 & Blockchain": Box,
  "Python": (props) => <FontAwesomeIcon icon={faPython} {...props} />,
  "TensorFlow": Brain,
  "PyTorch": Brain, // Using Brain as a substitute
  "React": (props) => <FontAwesomeIcon icon={faReact} {...props} />,
  "Next.js": Code, // Using Code as a substitute
  "Solidity": Box, // Using Cube as a substitute
  "AWS": (props) => <FontAwesomeIcon icon={faAws} {...props} />,
  "Docker": (props) => <FontAwesomeIcon icon={faDocker} {...props} />,
};

const Skills = () => {
  const skills = [
    { name: "Deep Learning", level: 95 },
    { name: "Natural Language Processing", level: 90 },
    { name: "Computer Vision", level: 88 },
    { name: "Web Development", level: 92 },
    { name: "Data Analysis", level: 94 },
    { name: "Web3 & Blockchain", level: 85 },
  ];

  return (
    <section id="skills" className="py-24 px-4 bg-card">
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-foreground">
            Our Skills
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Extensive expertise in various modern technologies and tools
          </p>
        </motion.div>

        <div className="max-w-4xl mx-auto space-y-8">
          {skills.map((skill, index) => {
            const Icon = iconMap[skill.name];
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <div className="flex justify-between items-center mb-2">
                  <span className="text-lg font-medium text-foreground flex items-center">
                    {Icon && <Icon className="mr-3" style={{ color: '#288384' }} />}
                    {skill.name}
                  </span>
                  <span className="text-lg font-semibold text-primary">
                    {skill.level}%
                  </span>
                </div>
                <div className="h-3 bg-muted rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${skill.level}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, delay: index * 0.1 }}
                    className="h-full bg-primary"
                  />
                </div>
              </motion.div>
            );
          })}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="mt-16 flex flex-wrap justify-center gap-3"
        >
          {["Python", "TensorFlow", "PyTorch", "React", "Next.js", "Solidity", "AWS", "Docker"].map((tech, index) => {
            const Icon = iconMap[tech];
            return (
              <div
                key={index}
                className="px-5 py-2 bg-background border border-input rounded-full text-foreground text-sm font-medium flex items-center"
              >
                {Icon && <Icon className="mr-2" style={{ color: '#288384' }} />}
                {tech}
              </div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;