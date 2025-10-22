import Hero from "@/components/Hero";
import Services from "@/components/Services";
import Skills from "@/components/Skills";
import About from "@/components/About";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Hero />
      <Services />
      <Skills />
      <About />
      <Contact />
      <Footer />
    </div>
  );
};

export default Index;