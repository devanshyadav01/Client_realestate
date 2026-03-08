import { motion } from "framer-motion";
import { ShieldCheck, Users, Lock, Sparkles } from "lucide-react";

const benefits = [
  { icon: ShieldCheck, title: "Verified Listings", desc: "Every property is thoroughly verified for authenticity and quality." },
  { icon: Users, title: "Trusted Agents", desc: "Work with certified, experienced real estate professionals." },
  { icon: Lock, title: "Secure Transactions", desc: "End-to-end encrypted transactions with escrow protection." },
  { icon: Sparkles, title: "AI Recommendations", desc: "Smart suggestions based on your preferences and browsing history." },
];

const WhyChooseUs = () => {
  return (
    <section className="section-padding bg-secondary">
      <div className="container-luxury">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <p className="text-gold text-sm tracking-[0.2em] uppercase mb-3 font-body">Our Promise</p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground mb-4">Why Choose LuxeEstate</h2>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {benefits.map((b, i) => (
            <motion.div
              key={b.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="bg-card border border-border rounded-2xl p-8 text-center hover-lift"
            >
              <div className="w-14 h-14 rounded-xl gradient-gold flex items-center justify-center mx-auto mb-5">
                <b.icon size={24} className="text-accent-foreground" />
              </div>
              <h3 className="font-display text-lg font-semibold text-card-foreground mb-2">{b.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{b.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
