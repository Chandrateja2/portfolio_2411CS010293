import { Github, Linkedin, Mail } from "lucide-react";

const Footer = () => (
  <footer className="border-t border-border py-10 px-6">
    <div className="container mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
      <p className="text-xs text-muted-foreground tracking-wide">
        © 2025 Chandra Teja Kotapally. All Rights Reserved.
      </p>
      <div className="flex items-center gap-6">
        {[
          { icon: Github, href: "https://github.com/Chandrateja2" },
          { icon: Linkedin, href: "https://linkedin.com/in/chandrateja-kotapally" },
          { icon: Mail, href: "mailto:2411cs010293@mallareddyuniversity.ac.in" },
        ].map((s, i) => (
          <a
            key={i}
            href={s.href}
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted-foreground hover:text-foreground transition-colors"
          >
            <s.icon size={16} />
          </a>
        ))}
      </div>
    </div>
  </footer>
);

export default Footer;
