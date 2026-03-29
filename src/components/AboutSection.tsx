import { motion } from "framer-motion";

const AboutSection = () => {
  return (
    <section id="about" className="section-padding">
      <div className="container mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <p className="text-xs tracking-[0.3em] uppercase text-muted-foreground mb-4">
              More about myself
            </p>
            <div className="editorial-divider mb-8" />
            <h2 className="font-heading text-4xl md:text-5xl font-bold text-foreground leading-tight">
              Building things
              <br />
              for the <span className="italic text-primary">web</span>.
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="space-y-6"
          >
            <p className="text-muted-foreground leading-relaxed">
              I'm passionate about everything that has to do with web development
              and creating digital experiences. Currently pursuing my B.Tech in
              Computer Science Engineering at Malla Reddy University (2024–2028).
            </p>
            <p className="text-muted-foreground leading-relaxed">
              I enjoy working with modern frameworks and tools to solve problems
              through clean code and thoughtful design. My focus spans across frontend
              and backend, with experience in React, Angular, Django, and more.
            </p>
            <div className="pt-6 border-t border-border grid grid-cols-2 gap-6">
              <div>
                <p className="text-xs tracking-[0.2em] uppercase text-muted-foreground mb-2">Education</p>
                <p className="text-sm text-foreground font-medium">B.Tech CSE</p>
                <p className="text-xs text-muted-foreground">Malla Reddy University</p>
              </div>
              <div>
                <p className="text-xs tracking-[0.2em] uppercase text-muted-foreground mb-2">Duration</p>
                <p className="text-sm text-foreground font-medium">2024 — 2028</p>
                <p className="text-xs text-muted-foreground">Currently 2nd Year</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
