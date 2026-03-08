import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { categories } from "@/data/properties";

const PropertyCategories = () => {
  return (
    <section className="section-padding bg-background">
      <div className="container-luxury">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <p className="text-gold text-sm tracking-[0.2em] uppercase mb-3 font-body">Browse Categories</p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground mb-4">Property Categories</h2>
        </motion.div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {categories.map((cat, i) => (
            <motion.div
              key={cat.name}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
            >
              <Link
                to="/properties"
                className="group flex flex-col items-center p-6 rounded-2xl bg-card border border-border hover-lift text-center"
              >
                <span className="text-3xl mb-3">{cat.icon}</span>
                <h3 className="font-display text-sm font-semibold text-card-foreground mb-1 group-hover:text-gold transition-colors">{cat.name}</h3>
                <p className="text-muted-foreground text-xs">{cat.count} listings</p>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PropertyCategories;
