import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { TrendingUp, Users, DollarSign, Eye } from "lucide-react";

const ventures = [
  {
    title: "E-commerce Brand",
    category: "Shopify Store",
    desc: "Premium DTC brand scaled to 6 figures with conversion-optimized design and automation.",
    stats: [
      { icon: DollarSign, label: "Revenue", value: "6 Figures+" },
      { icon: TrendingUp, label: "Growth", value: "3x YoY" },
    ],
    gradient: "from-primary to-secondary",
  },
  {
    title: "AI Ad Agency",
    category: "Agency Concept",
    desc: "AI-powered creative agency delivering performance marketing at scale using generative AI.",
    stats: [
      { icon: Users, label: "Clients", value: "50+" },
      { icon: TrendingUp, label: "ROAS", value: "4.2x Avg" },
    ],
    gradient: "from-secondary to-neon-purple",
  },
  {
    title: "YouTube Automation",
    category: "Content Channel",
    desc: "Faceless YouTube channel powered by AI content generation and automated publishing pipelines.",
    stats: [
      { icon: Eye, label: "Views", value: "1M+" },
      { icon: Users, label: "Subs", value: "25K+" },
    ],
    gradient: "from-gold to-accent",
  },
  {
    title: "SaaS Platform",
    category: "SaaS Product",
    desc: "B2B SaaS tool for workflow automation serving startups and SMBs across India and USA.",
    stats: [
      { icon: Users, label: "Users", value: "2K+" },
      { icon: TrendingUp, label: "MRR", value: "Growing" },
    ],
    gradient: "from-primary to-gold",
  },
];

const VenturesSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="ventures" className="relative overflow-hidden" ref={ref}>
      <div className="py-24 lg:py-32">
        <div className="section-container !pb-12">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7 }}
            className="text-center mb-16"
          >
            <span className="text-xs uppercase tracking-[0.3em] text-gold font-body">Portfolio</span>
            <h2 className="text-4xl md:text-6xl font-heading font-black mt-4 text-gradient">Ventures & Brands</h2>
          </motion.div>
        </div>

        {/* Horizontal scroll on mobile, grid on desktop */}
        <div className="px-6 lg:px-8 max-w-7xl mx-auto">
          <div className="flex gap-6 overflow-x-auto pb-6 snap-x snap-mandatory scrollbar-hide lg:grid lg:grid-cols-2 lg:overflow-visible">
            {ventures.map((v, i) => (
              <motion.div
                key={v.title}
                initial={{ opacity: 0, y: 40 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="min-w-[320px] snap-center lg:min-w-0 group"
              >
                <div className="glass-card-hover p-8 h-full relative overflow-hidden">
                  {/* Gradient accent */}
                  <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${v.gradient} opacity-60 group-hover:opacity-100 transition-opacity`} />

                  <span className="text-xs uppercase tracking-[0.2em] text-muted-foreground font-body">{v.category}</span>
                  <h3 className="text-foreground font-heading font-bold text-2xl mt-2 mb-3">{v.title}</h3>
                  <p className="text-muted-foreground font-body text-sm leading-relaxed mb-6">{v.desc}</p>

                  {/* Stats */}
                  <div className="flex gap-6">
                    {v.stats.map((s) => {
                      const Icon = s.icon;
                      return (
                        <div key={s.label} className="flex items-center gap-2">
                          <Icon size={16} className="text-primary" />
                          <div>
                            <div className="text-foreground font-heading font-bold text-sm">{s.value}</div>
                            <div className="text-muted-foreground text-xs">{s.label}</div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default VenturesSection;
