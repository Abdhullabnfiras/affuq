import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Menu, X, Briefcase, Code, User, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { title: "Services", href: "#services", icon: <Briefcase size={18} /> },
    { title: "Skills", href: "#skills", icon: <Code size={18} /> },
    { title: "About", href: "#about", icon: <User size={18} /> },
    { title: "Contact", href: "#contact", icon: <Mail size={18} /> },
  ];

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all ${scrolled ? "bg-background/80 backdrop-blur-sm border-b border-border" : "bg-transparent"}`}>
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center h-20">
          <a href="#" className="text-2xl font-bold text-primary">
            Afuuq
          </a>

          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <a
                key={link.title}
                href={link.href}
                className="flex items-center gap-2 text-foreground hover:text-primary transition-colors"
              >
                {link.icon}
                {link.title}
              </a>
            ))}
          </div>

          <div className="hidden md:block">
            <Button>Get Started</Button>
          </div>

          <div className="md:hidden">
            <button onClick={() => setIsOpen(!isOpen)} className="text-foreground">
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {isOpen && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          className="md:hidden bg-background border-t border-border"
        >
          <div className="px-4 py-6 space-y-4">
            {navLinks.map((link) => (
              <a
                key={link.title}
                href={link.href}
                className="flex items-center gap-2 block text-foreground hover:text-primary transition-colors"
                onClick={() => setIsOpen(false)}
              >
                {link.icon}
                {link.title}
              </a>
            ))}
            <Button className="w-full">Get Started</Button>
          </div>
        </motion.div>
      )}
    </motion.nav>
  );
};

export default Navbar;