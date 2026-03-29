import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowDown, Download, Mail } from "lucide-react";
import profileImg from "@/assets/profile.jpg";

const roles = [
  "Full Stack Developer",
  "Frontend Developer",
  "Backend Developer",
  "UI Designer",
];

const HeroSection = () => {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayed, setDisplayed] = useState("");
  const [typing, setTyping] = useState(true);

  useEffect(() => {
    const role = roles[roleIndex];
    let timeout: ReturnType<typeof setTimeout>;

    if (typing) {
      if (displayed.length < role.length) {
        timeout = setTimeout(() => setDisplayed(role.slice(0, displayed.length + 1)), 80);
      } else {
        timeout = setTimeout(() => setTyping(false), 1500);
      }
    } else {
      if (displayed.length > 0) {
        timeout = setTimeout(() => setDisplayed(displayed.slice(0, -1)), 40);
      } else {
        setRoleIndex((i) => (i + 1) % roles.length);
        setTyping(true);
      }
    }
    return () => clearTimeout(timeout);
  }, [displayed, typing, roleIndex]);

  return (
    <section className="relative min-h-screen flex items-center section-padding overflow-hidden">
      {/* Muted background gradient */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_hsla(270,30%,55%,0.06)_0%,_transparent_60%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,_hsla(300,20%,45%,0.04)_0%,_transparent_60%)]" />

      <div className="container mx-auto relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-8 items-center">
          {/* Text — left */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="order-2 lg:order-1"
          >
            <p className="text-xs tracking-[0.3em] uppercase text-muted-foreground mb-8">
              Portfolio — 2025
            </p>

            <h1 className="font-heading text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-bold leading-[0.95] mb-8 text-foreground">
              Chandra
              <br />
              Teja
              <span className="text-primary">,</span>
            </h1>

            <p className="text-muted-foreground max-w-md leading-relaxed mb-8 text-sm md:text-base">
              B.Tech CSE student at Malla Reddy University, passionate about building
              full stack web applications with React, Django, and modern technologies.
            </p>

            <div className="h-6 mb-10">
              <span className="text-sm text-muted-foreground tracking-wide">
                Aspiring{" "}
                <span className="text-primary font-medium">
                  {displayed}
                  <span className="border-r border-primary animate-blink ml-0.5" />
                </span>
              </span>
            </div>

            <div className="editorial-divider mb-10" />

            <div className="flex flex-wrap gap-4">
              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-6 py-3 text-sm font-medium bg-primary text-primary-foreground hover:opacity-90 transition-opacity"
              >
                <Mail size={16} />
                Contact Me
              </a>
              <a
                href="#"
                className="inline-flex items-center gap-2 px-6 py-3 text-sm font-medium border border-border text-foreground hover:border-primary transition-colors"
              >
                <Download size={16} />
                Resume
              </a>
            </div>
          </motion.div>

          {/* Image — right */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="order-1 lg:order-2 flex justify-center lg:justify-end"
          >
            <div className="relative w-72 h-80 md:w-80 md:h-96 lg:w-[360px] lg:h-[440px]">
              <div className="absolute inset-0 bg-primary/10 translate-x-4 translate-y-4" />
              <img
                src={profileImg}
                alt="Chandra Teja Kotapally"
                className="relative w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
                width={512}
                height={512}
              />
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="absolute bottom-10 left-6"
        >
          <a href="#about" className="text-muted-foreground hover:text-primary transition-colors">
            <ArrowDown size={20} />
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
