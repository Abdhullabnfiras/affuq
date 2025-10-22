import { motion } from "framer-motion";
import ServiceCard from "./ServiceCard";
import { faBrain, faCode, faRobot, faChartLine } from "@fortawesome/free-solid-svg-icons";

const Services = () => {
  const services = [
    {
      icon: faBrain,
      title: "Machine Learning",
      description: "Advanced courses in machine learning and neural networks with practical applications"
    },
    {
      icon: faCode,
      title: "Programming",
      description: "Learn modern programming languages and frameworks with industry experts"
    },
    {
      icon: faRobot,
      title: "Artificial Intelligence",
      description: "Explore AI through practical projects in NLP and computer vision"
    },
    {
      icon: faChartLine,
      title: "Data Analysis",
      description: "Master data analysis and visualization using cutting-edge tools"
    }
  ];

  return (
    <section id="services" className="py-24 px-4">
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-foreground">
            Our Services
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Comprehensive educational services in modern technologies
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
          {services.map((service, index) => (
            <ServiceCard
              key={index}
              icon={service.icon}
              title={service.title}
              description={service.description}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;