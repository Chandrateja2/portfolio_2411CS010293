import { motion } from "framer-motion";
import { TrendingUp } from "lucide-react";

const ExperienceSection = () => {
  return (
    <section id="experience" className="section-padding border-t border-border">
      <div className="container mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <p className="text-xs tracking-[0.3em] uppercase text-muted-foreground mb-4">
              Professional path
            </p>
            <div className="editorial-divider mb-8" />
            <h2 className="font-heading text-4xl md:text-5xl font-bold text-foreground leading-tight">
              Experience
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.15 }}
            className="space-y-8"
          >
            <div className="border-l-2 border-primary/30 pl-6">
              <p className="text-xs tracking-[0.2em] uppercase text-primary mb-2">Current</p>
              <h3 className="font-heading text-xl font-semibold text-foreground mb-2">
                Fresher — Small Intern
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Recently started working as a small intern, gaining hands-on experience
                in real-world development projects. Actively improving skills and
                contributing to team objectives.
              </p>
            </div>

            <div className="flex items-center gap-3 text-sm text-primary">
              <TrendingUp size={16} />
              <span className="tracking-wide">Actively gaining practical experience</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;
