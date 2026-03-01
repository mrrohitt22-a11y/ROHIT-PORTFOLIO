import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { Code, Brain, ShoppingCart, Workflow, Smartphone, Palette } from "lucide-react";

const skills = [
  { icon: Code, title: "React / Next.js", desc: "Building performant, scalable frontends with modern React ecosystems.", color: "primary" },
  { icon: Brain, title: "AI Tools & LLM", desc: "Integrating GPT, Claude, and custom AI models into production applications.", color: "secondary" },
  { icon: ShoppingCart, title: "Shopify & E-commerce", desc: "End-to-end e-commerce solutions with conversion-optimized storefronts.", color: "gold" },
  { icon: Workflow, title: "n8n Automation", desc: "Designing complex workflow automations that save hundreds of hours.", color: "primary" },
  { icon: Smartphone, title: "Full Stack Apps", desc: "Complete application development from databases to deployed products.", color: "secondary" },
  { icon: Palette, title: "UI/UX & Conversion", desc: "Designing interfaces that convert visitors into loyal customers.", color: "gold" },
];

const colorMap: Record<string, string> = {
  primary: "hsl(217 91% 60%)",
  secondary: "hsl(263 70% 58%)",
  gold: "hsl(45 93% 47%)",
};

const shadowMap: Record<string, string> = {
  primary: "var(--shadow-neon)",
  secondary: "var(--shadow-neon-purple)",
  gold: "var(--shadow-gold)",
};

const SkillCard = ({ skill, index }: { skill: typeof skills[0]; index: number }) => {
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const cardRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left - rect.width / 2) / 20;
    const y = -(e.clientY - rect.top - rect.height / 2) / 20;
    setTilt({ x: y, y: x });
  };

  const handleMouseLeave = () => setTilt({ x: 0, y: 0 });
  const Icon = skill.icon;

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="glass-card p-8 cursor-default transition-shadow duration-500 hover:shadow-lg"
      style={{
        transform: `perspective(1000px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
        transition: "transform 0.15s ease-out, box-shadow 0.5s ease",
        boxShadow: tilt.x !== 0 || tilt.y !== 0 ? shadowMap[skill.color] : "none",
        borderColor: tilt.x !== 0 || tilt.y !== 0 ? `${colorMap[skill.color]}40` : undefined,
      }}
    >
      <div
        className="w-12 h-12 rounded-xl flex items-center justify-center mb-5"
        style={{ background: `${colorMap[skill.color]}15`, border: `1px solid ${colorMap[skill.color]}30` }}
      >
        <Icon size={24} style={{ color: colorMap[skill.color] }} />
      </div>
      <h3 className="text-foreground font-heading font-bold text-xl mb-2">{skill.title}</h3>
      <p className="text-muted-foreground font-body text-sm leading-relaxed">{skill.desc}</p>
    </motion.div>
  );
};

const SkillsSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="skills" className="relative" ref={ref}>
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <span className="text-xs uppercase tracking-[0.3em] text-gold font-body">Expertise</span>
          <h2 className="text-4xl md:text-6xl font-heading font-black mt-4 text-gradient">Skills & Tech Stack</h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skills.map((s, i) => (
            <SkillCard key={s.title} skill={s} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
