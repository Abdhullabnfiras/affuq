import { motion } from "framer-motion";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { IconDefinition } from "@fortawesome/fontawesome-svg-core";

interface ServiceCardProps {
  icon: IconDefinition;
  title: string;
  description: string;
  index: number;
}

const ServiceCard = ({ icon, title, description, index }: ServiceCardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="bg-card border border-input rounded-lg p-8 hover:border-primary transition-colors"
    >
      <div className="w-12 h-12 mb-6 rounded-lg bg-primary flex items-center justify-center">
        <FontAwesomeIcon icon={icon} className="text-xl text-primary-foreground" />
      </div>

      <h3 className="text-xl font-semibold mb-4 text-foreground">
        {title}
      </h3>

      <p className="text-muted-foreground leading-relaxed">
        {description}
      </p>
    </motion.div>
  );
};

export default ServiceCard;