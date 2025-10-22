import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRight } from "@fortawesome/free-solid-svg-icons";

import Waves from "./Waves";

const Hero = () => {
  return (
    <section className="min-h-screen flex items-center justify-center px-4 relative overflow-hidden">
      <div className="container mx-auto text-center max-w-4xl z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="space-y-6"
        >
          <div className="relative inline-block">
            <h1 className="text-6xl md:text-7xl lg:text-8xl font-bold text-foreground mb-6">
              Afuuq
            </h1>
          </div>

          <p className="text-2xl md:text-3xl text-muted-foreground mb-2">
            AI & Education Platform
          </p>

          <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-6">
            Empowering the next generation through AI-driven learning and innovation.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button size="lg">
              Get Started
              <FontAwesomeIcon icon={faArrowRight} className="ml-2" />
            </Button>
            <Button variant="outline" size="lg">
              Learn More
            </Button>
          </div>
        </motion.div>
      </div>
      <Waves />
      <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-background to-transparent" />
    </section>
  );
};

export default Hero;