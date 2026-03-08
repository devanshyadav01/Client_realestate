import { motion } from "framer-motion";
import { Target, Award, Users } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const team = [
  { name: "Victoria Sterling", role: "CEO & Founder", initials: "VS" },
  { name: "Marcus Whitfield", role: "Head of Sales", initials: "MW" },
  { name: "Aria Nakamura", role: "Chief Architect", initials: "AN" },
  { name: "David Chen", role: "Technology Lead", initials: "DC" },
];

const About = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="container-luxury px-4 sm:px-6 lg:px-8 pt-28 pb-20">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center max-w-3xl mx-auto mb-16">
          <p className="text-gold text-sm tracking-[0.2em] uppercase mb-2 font-body">Our Story</p>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-foreground mb-6">About LuxeEstate</h1>
          <p className="text-muted-foreground leading-relaxed">
            Founded in 2018, LuxeEstate has redefined how people discover and invest in premium real estate. We combine cutting-edge technology with deep market expertise to connect discerning buyers with extraordinary properties worldwide.
          </p>
        </motion.div>

        {/* Values */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-20">
          {[
            { icon: Target, title: "Our Mission", desc: "To make luxury real estate accessible, transparent, and seamless for buyers and sellers worldwide." },
            { icon: Award, title: "Our Expertise", desc: "Over $2 billion in property transactions across 50+ cities, backed by certified professionals." },
            { icon: Users, title: "Our Community", desc: "A trusted network of 10,000+ satisfied clients who have found their dream properties through us." },
          ].map((v, i) => (
            <motion.div key={v.title} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 * i }} className="bg-card border border-border rounded-2xl p-8 text-center">
              <div className="w-14 h-14 rounded-xl gradient-gold flex items-center justify-center mx-auto mb-5">
                <v.icon size={24} className="text-accent-foreground" />
              </div>
              <h3 className="font-display text-lg font-semibold text-card-foreground mb-2">{v.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{v.desc}</p>
            </motion.div>
          ))}
        </div>

        {/* Team */}
        <div className="text-center mb-10">
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-foreground mb-4">Our Leadership Team</h2>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {team.map((t, i) => (
            <motion.div key={t.name} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 * i }} className="text-center">
              <div className="w-20 h-20 rounded-full gradient-gold flex items-center justify-center mx-auto mb-4">
                <span className="text-accent-foreground font-display font-bold text-lg">{t.initials}</span>
              </div>
              <h3 className="font-display font-semibold text-foreground">{t.name}</h3>
              <p className="text-muted-foreground text-sm">{t.role}</p>
            </motion.div>
          ))}
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default About;
