import { motion } from "framer-motion";
import { ExternalLink, Github, Clock } from "lucide-react";

const projects = [
  {
    num: "01",
    title: "Online Musical Instrument Store",
    desc: "An e-commerce platform for musical instruments, developed during 1st year. Features product listings, cart, and responsive design.",
    tags: ["HTML", "CSS", "JavaScript"],
    status: "completed" as const,
  },
  {
    num: "02",
    title: "My Locker",
    desc: "A secure document storage app with user & admin login via Email OTP authentication. Users can securely store documents; admins can track activity.",
    tags: ["React", "Django", "Auth"],
    status: "completed" as const,
  },
  {
    num: "03",
    title: "Stock Price Prediction",
    desc: "An AI/ML project focused on predicting stock market trends using machine learning techniques and data analysis.",
    tags: ["Python", "AI/ML", "Data Science"],
    status: "ongoing" as const,
  },
];

const ProjectsSection = () => {
  return (
    <section id="projects" className="section-padding border-t border-border">
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <p className="text-xs tracking-[0.3em] uppercase text-muted-foreground mb-4">
            Recent works
          </p>
          <h2 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold text-foreground">
            Projects
          </h2>
        </motion.div>

        <div className="space-y-0 border-t border-border">
          {projects.map((p, i) => (
            <motion.div
              key={p.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="grid md:grid-cols-[80px_1fr_1fr] gap-6 md:gap-10 py-10 border-b border-border group hover:bg-card/30 transition-colors duration-300 px-4 md:px-6"
            >
              <div className="flex items-start">
                <span className="text-xs text-muted-foreground font-medium">
                  {p.num}<span className="text-muted-foreground/50">/{projects.length.toString().padStart(2, "0")}</span>
                </span>
              </div>
              <div>
                <div className="flex items-center gap-3 mb-3">
                  <h3 className="font-heading text-xl md:text-2xl font-bold text-foreground group-hover:text-primary transition-colors duration-300">
                    {p.title}
                  </h3>
                  {p.status === "ongoing" && (
                    <span className="inline-flex items-center gap-1 text-[10px] tracking-wider uppercase text-primary font-medium px-2 py-0.5 border border-primary/30">
                      <Clock size={10} /> Ongoing
                    </span>
                  )}
                </div>
                <div className="flex flex-wrap gap-2">
                  {p.tags.map((t) => (
                    <span key={t} className="text-[10px] tracking-wider uppercase text-muted-foreground">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
              <div className="flex flex-col justify-between">
                <p className="text-sm text-muted-foreground leading-relaxed mb-4">{p.desc}</p>
                <div className="flex gap-4">
                  <a href="#" className="inline-flex items-center gap-1 text-xs text-muted-foreground hover:text-primary transition-colors">
                    <ExternalLink size={12} /> View
                  </a>
                  <a
                    href="https://github.com/Chandrateja2"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs text-muted-foreground hover:text-primary transition-colors"
                  >
                    <Github size={12} /> GitHub
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
