import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Globe, Rocket, BarChart3, Building2, Cloud } from "lucide-react";

const services = [
  { icon: Globe, title: "USA Clients", desc: "Premium full-stack development and AI integration for US-based businesses looking for cutting-edge tech.", accent: "primary" },
  { icon: Rocket, title: "Indian Startups", desc: "Affordable, scalable tech solutions for ambitious Indian startups ready to disrupt their markets.", accent: "secondary" },
  { icon: BarChart3, title: "Investors", desc: "MVP development, pitch-ready products, and data-driven platforms for investor-backed ventures.", accent: "gold" },
  { icon: Building2, title: "Agencies", desc: "White-label development and AI automation services for digital marketing and creative agencies.", accent: "primary" },
  { icon: Cloud, title: "SaaS Owners", desc: "End-to-end SaaS architecture, development, and scaling for subscription-based businesses.", accent: "secondary" },
];

const accentColors: Record<string, string> = {
  primary: "hsl(217 91% 60%)",
  secondary: "hsl(263 70% 58%)",
  gold: "hsl(45 93% 47%)",
};

const ServicesSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="services" className="relative" ref={ref}>
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <span className="text-xs uppercase tracking-[0.3em] text-gold font-body">Services</span>
          <h2 className="text-4xl md:text-6xl font-heading font-black mt-4 text-gradient">Who I Work With</h2>
          <p className="text-muted-foreground max-w-xl mx-auto mt-4 font-body">
            Tailored solutions for every client — from Silicon Valley startups to growing Indian businesses.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((s, i) => {
            const Icon = s.icon;
            const color = accentColors[s.accent];
            return (
              <motion.div
                key={s.title}
                initial={{ opacity: 0, y: 40 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="glass-card-hover p-8 group"
              >
                <div
                  className="w-14 h-14 rounded-2xl flex items-center justify-center mb-6 transition-all duration-500 group-hover:scale-110"
                  style={{ background: `${color}12`, border: `1px solid ${color}25` }}
                >
                  <Icon size={26} style={{ color }} />
                </div>
                <h3 className="text-foreground font-heading font-bold text-xl mb-2">{s.title}</h3>
                <p className="text-muted-foreground font-body text-sm leading-relaxed">{s.desc}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
