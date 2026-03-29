import { motion } from "framer-motion";
import { Globe, Server, Palette } from "lucide-react";

const services = [
  {
    icon: Globe,
    title: "Frontend Development",
    desc: "Building responsive, interactive interfaces with React, Angular, and modern CSS.",
  },
  {
    icon: Server,
    title: "Backend Development",
    desc: "Developing robust server-side systems using Django, REST APIs, and databases.",
  },
  {
    icon: Palette,
    title: "UI/UX Design",
    desc: "Creating user-friendly, visually appealing designs focused on great experience.",
  },
];

const ServicesSection = () => {
  return (
    <section id="services" className="section-padding border-t border-border">
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <p className="text-xs tracking-[0.3em] uppercase text-muted-foreground mb-4">
            What I offer
          </p>
          <div className="editorial-divider mb-8" />
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-foreground leading-tight">
            Services
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-px bg-border">
          {services.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.12 }}
              className="bg-background p-8 md:p-10 group hover:bg-card transition-colors duration-500"
            >
              <s.icon size={24} className="text-primary mb-6" />
              <h3 className="font-heading text-lg font-semibold text-foreground mb-3">
                {s.title}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{s.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
