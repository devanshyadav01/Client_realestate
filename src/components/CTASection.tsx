import { Link } from "react-router-dom";
import { motion } from "framer-motion";

const CTASection = () => {
  return (
    <section className="relative py-24 sm:py-32 overflow-hidden">
      <div className="absolute inset-0 gradient-dark" />
      <div className="absolute inset-0 opacity-10" style={{ backgroundImage: "radial-gradient(circle at 30% 50%, hsl(40 60% 50% / 0.3), transparent 50%)" }} />

      <div className="relative z-10 container-luxury px-4 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-primary-foreground mb-6">
            Ready to Find Your
            <br />
            <span className="text-gold">Dream Home?</span>
          </h2>
          <p className="text-primary-foreground/70 max-w-xl mx-auto mb-10 text-base sm:text-lg">
            Whether you're buying, selling, or investing — we're here to make your real estate journey seamless.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/properties"
              className="gradient-gold text-accent-foreground px-8 py-3.5 rounded-xl font-semibold text-sm hover:opacity-90 transition-opacity"
            >
              Browse Properties
            </Link>
            <Link
              to="/sell"
              className="border border-primary-foreground/30 text-primary-foreground px-8 py-3.5 rounded-xl font-semibold text-sm hover:bg-primary-foreground/10 transition-colors"
            >
              List Your Property
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default CTASection;
