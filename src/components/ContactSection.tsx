import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Phone, Linkedin, Github, ArrowRight } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const ContactSection = () => {
  const { toast } = useToast();
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({ title: "Message sent!", description: "Thank you for reaching out. I'll get back to you soon." });
    setForm({ name: "", email: "", message: "" });
  };

  const socials = [
    { label: "Twitter", href: "#" },
    { label: "LinkedIn", href: "https://linkedin.com/in/chandrateja-kotapally" },
    { label: "GitHub", href: "https://github.com/Chandrateja2" },
  ];

  return (
    <section id="contact" className="section-padding border-t border-border">
      <div className="container mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <div>
              <p className="text-sm text-muted-foreground mb-4">
                Want to reach out about a project,
                <br />
                collaboration or just want to say friendly hello?
              </p>
              <a
                href="mailto:2411cs010293@mallareddyuniversity.ac.in"
                className="font-heading text-2xl md:text-3xl lg:text-4xl font-bold text-foreground hover:text-primary transition-colors duration-300 break-all"
              >
                <span className="text-primary">✉</span>
                2411cs010293
                <br className="md:hidden" />
                @mallareddyuniversity.ac.in
              </a>
            </div>

            <div className="flex items-center gap-3 text-sm text-muted-foreground">
              <Phone size={14} />
              <span>6281169251</span>
            </div>

            <div className="pt-6 space-y-3">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between py-2 border-b border-border text-sm text-muted-foreground hover:text-foreground transition-colors group"
                >
                  <span>{s.label}</span>
                  <ArrowRight size={14} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                </a>
              ))}
            </div>
          </motion.div>

          <motion.form
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.15 }}
            onSubmit={handleSubmit}
            className="space-y-5"
          >
            <p className="text-xs tracking-[0.3em] uppercase text-muted-foreground mb-6">
              Send a message
            </p>
            <input
              type="text"
              placeholder="Name"
              required
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="w-full px-0 py-3 bg-transparent text-foreground placeholder:text-muted-foreground border-b border-border focus:border-primary focus:outline-none transition-colors text-sm"
            />
            <input
              type="email"
              placeholder="Email"
              required
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className="w-full px-0 py-3 bg-transparent text-foreground placeholder:text-muted-foreground border-b border-border focus:border-primary focus:outline-none transition-colors text-sm"
            />
            <textarea
              placeholder="Message"
              required
              rows={4}
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              className="w-full px-0 py-3 bg-transparent text-foreground placeholder:text-muted-foreground border-b border-border focus:border-primary focus:outline-none transition-colors text-sm resize-none"
            />
            <button
              type="submit"
              className="inline-flex items-center gap-2 px-6 py-3 text-sm font-medium bg-primary text-primary-foreground hover:opacity-90 transition-opacity mt-4"
            >
              Send Message
              <ArrowRight size={16} />
            </button>
          </motion.form>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
