import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faEnvelope, faPhone, faLocationDot, faPaperPlane } from "@fortawesome/free-solid-svg-icons";
import { faWhatsapp, faLinkedin, faTwitter } from "@fortawesome/free-brands-svg-icons";

const Contact = () => {
  const contactInfo = [
    { icon: faEnvelope, label: "Email", value: "info@afuuq.com" },
    { icon: faPhone, label: "Phone", value: "+966 XX XXX XXXX" },
    { icon: faLocationDot, label: "Location", value: "Riyadh, Saudi Arabia" }
  ];

  const socialLinks = [
    { icon: faWhatsapp, href: "#" },
    { icon: faLinkedin, href: "#" },
    { icon: faTwitter, href: "#" }
  ];

  return (
    <section id="contact" className="py-24 px-4 bg-card">
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-foreground">
            Contact Us
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            We're here to help. Reach out and we'll respond as soon as possible
          </p>
        </motion.div>

        <div className="max-w-5xl mx-auto grid lg:grid-cols-2 gap-12">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="bg-background border border-input rounded-lg p-8"
          >
            <h3 className="text-2xl font-bold mb-6 text-foreground">Send Message</h3>
            <form className="space-y-6">
              <div className="space-y-2">
                <label className="text-sm font-medium text-foreground">Name</label>
                <Input placeholder="Your full name" />
              </div>
              
              <div className="space-y-2">
                <label className="text-sm font-medium text-foreground">Email</label>
                <Input type="email" placeholder="email@example.com" />
              </div>
              
              <div className="space-y-2">
                <label className="text-sm font-medium text-foreground">Subject</label>
                <Input placeholder="Message subject" />
              </div>
              
              <div className="space-y-2">
                <label className="text-sm font-medium text-foreground">Message</label>
                <Textarea placeholder="Write your message here..." rows={5} />
              </div>
              
              <Button className="w-full">
                Send Message
                <FontAwesomeIcon icon={faPaperPlane} className="ml-2" />
              </Button>
            </form>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="space-y-6"
          >
            {contactInfo.map((info, index) => (
              <div
                key={index}
                className="bg-background border border-input rounded-lg p-6 flex items-start gap-4"
              >
                <div className="w-12 h-12 rounded-lg bg-primary flex items-center justify-center flex-shrink-0">
                  <FontAwesomeIcon icon={info.icon} className="text-lg text-primary-foreground" />
                </div>
                <div>
                  <h4 className="font-semibold text-foreground mb-1">{info.label}</h4>
                  <p className="text-muted-foreground">{info.value}</p>
                </div>
              </div>
            ))}

            <div className="bg-background border border-input rounded-lg p-6">
              <h4 className="font-semibold text-foreground mb-4">Follow Us</h4>
              <div className="flex gap-3">
                {socialLinks.map((social, index) => (
                  <a
                    key={index}
                    href={social.href}
                    className="w-12 h-12 rounded-full border border-input flex items-center justify-center text-muted-foreground hover:border-primary hover:text-primary transition-colors"
                  >
                    <FontAwesomeIcon icon={social.icon} className="text-xl" />
                  </a>
                ))}
              </div>
            </div>

            <div className="bg-primary/10 border border-primary/20 rounded-lg p-6">
              <h4 className="font-bold text-xl text-foreground mb-2">Ready to Start?</h4>
              <p className="text-muted-foreground mb-4">
                Join thousands of students developing their skills with us
              </p>
              <Button className="w-full">
                Register Now for Free
              </Button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;