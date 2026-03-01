import { motion } from "framer-motion";

const Navbar = () => {
  const links = [
    { label: "About", href: "#about" },
    { label: "Skills", href: "#skills" },
    { label: "Ventures", href: "#ventures" },
    { label: "Services", href: "#services" },
    { label: "Contact", href: "#contact" },
  ];

  return (
    <motion.nav
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 2.8 }}
      className="fixed top-0 left-0 right-0 z-40 backdrop-blur-xl bg-background/60 border-b border-glass-border/30"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8 h-16 flex items-center justify-between">
        <a href="#" className="font-heading font-black text-xl text-gradient">MR ROHIT</a>
        <div className="hidden md:flex items-center gap-8">
          {links.map((l) => (
            <a
              key={l.label}
              href={l.href}
              className="text-muted-foreground hover:text-foreground text-sm font-body transition-colors duration-300"
            >
              {l.label}
            </a>
          ))}
        </div>
        <a href="#contact" className="btn-cta !px-5 !py-2 !text-sm">
          Hire Me
        </a>
      </div>
    </motion.nav>
  );
};

export default Navbar;
