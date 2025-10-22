import { motion } from "framer-motion";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faLinkedin, faGithub, faTwitter } from "@fortawesome/free-brands-svg-icons";
import { faAward, faBriefcase, faGraduationCap } from "@fortawesome/free-solid-svg-icons";
import founderImage from "@/assets/founder.jpg";

const About = () => {
  return (
    <section id="about" className="py-24 px-4">
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-foreground">
            About Us
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Expert team of innovators in AI and technical education
          </p>
        </motion.div>

        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="bg-card border border-input rounded-lg overflow-hidden"
          >
            <div className="grid md:grid-cols-2 gap-8">
              <div className="h-[400px] md:h-full">
                <img
                  src={founderImage}
                  alt="Founder"
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="p-8 md:p-12 flex flex-col justify-center">
                <h3 className="text-3xl font-bold mb-2 text-foreground">
                  Abdhulla Firas Saleh
                </h3>
                <p className="text-lg text-primary mb-6">
                  Founder & CEO
                </p>

                <p className="text-muted-foreground leading-relaxed mb-8">
                  AI and Machine Learning Expert with over 4 years of experience in developing innovative, data-driven solutions. Passionate about advancing technology, sharing knowledge, and building strong technical competencies. Skilled in designing and deploying intelligent systems that drive efficiency and innovation across various industries.
                </p>

                <div className="space-y-4 mb-8">
                  {[
                    { icon: faGraduationCap, text: "Full-Stack Developer & AI Enthusiast" },
                    { icon: faBriefcase, text: "2+ years experience in AI" },
                    { icon: faAward, text: "Building practical AI and software solutions" },
                  ].map((item, index) => (
                    <div
                      key={index}
                      className="flex items-center gap-3 text-foreground"
                    >
                      <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                        <FontAwesomeIcon icon={item.icon} className="text-primary" />
                      </div>
                      <span className="text-sm">{item.text}</span>
                    </div>
                  ))}
                </div>

                <div className="flex gap-3">
                  {[
                    { icon: faLinkedin, href: "#" },
                    { icon: faGithub, href: "#" },
                    { icon: faTwitter, href: "#" }
                  ].map((social, index) => (
                    <a
                      key={index}
                      href={social.href}
                      className="w-10 h-10 rounded-full border border-input flex items-center justify-center text-muted-foreground hover:border-primary hover:text-primary transition-colors"
                    >
                      <FontAwesomeIcon icon={social.icon} />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;