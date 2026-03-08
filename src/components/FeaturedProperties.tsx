import { Link } from "react-router-dom";
import { Heart, BedDouble, Bath, Maximize2 } from "lucide-react";
import { motion } from "framer-motion";
import { properties, formatPrice } from "@/data/properties";

const PropertyCard = ({ property, index }: { property: typeof properties[0]; index: number }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
    >
      <Link to={`/property/${property.id}`} className="group block">
        <div className="bg-card rounded-2xl overflow-hidden shadow-card hover-lift border border-border">
          {/* Image */}
          <div className="relative h-64 overflow-hidden">
            <img
              src={property.image}
              alt={property.title}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            />
            <div className="absolute top-4 left-4 flex gap-2">
              <span className="gradient-gold text-accent-foreground text-xs font-semibold px-3 py-1 rounded-full">
                {property.listingType}
              </span>
              <span className="glass-surface text-foreground text-xs font-semibold px-3 py-1 rounded-full">
                {property.type}
              </span>
            </div>
            <button
              onClick={(e) => { e.preventDefault(); }}
              className="absolute top-4 right-4 w-9 h-9 rounded-full glass-surface flex items-center justify-center hover:text-gold transition-colors"
            >
              <Heart size={16} />
            </button>
          </div>

          {/* Info */}
          <div className="p-5">
            <div className="flex items-start justify-between mb-2">
              <h3 className="font-display text-lg font-semibold text-card-foreground line-clamp-1 group-hover:text-gold transition-colors">
                {property.title}
              </h3>
            </div>
            <p className="text-muted-foreground text-sm mb-3">{property.location}</p>
            <p className="text-muted-foreground text-xs mb-4 line-clamp-2">{property.shortDescription}</p>

            <div className="flex items-center gap-4 text-muted-foreground text-xs mb-4 pb-4 border-b border-border">
              <span className="flex items-center gap-1"><BedDouble size={14} /> {property.beds} Beds</span>
              <span className="flex items-center gap-1"><Bath size={14} /> {property.baths} Baths</span>
              <span className="flex items-center gap-1"><Maximize2 size={14} /> {property.area} sqft</span>
            </div>

            <div className="flex items-center justify-between">
              <span className="font-display text-xl font-bold text-gold">
                {formatPrice(property.price, property.listingType)}
              </span>
              <span className="text-xs text-muted-foreground font-medium">View Details →</span>
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
};

const FeaturedProperties = () => {
  const featured = properties.filter((p) => p.featured);

  return (
    <section className="section-padding bg-background">
      <div className="container-luxury">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <p className="text-gold text-sm tracking-[0.2em] uppercase mb-3 font-body">Curated Selection</p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground mb-4">Featured Properties</h2>
          <p className="text-muted-foreground max-w-xl mx-auto">Hand-picked premium properties from the world's most sought-after locations.</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {featured.map((property, i) => (
            <PropertyCard key={property.id} property={property} index={i} />
          ))}
        </div>

        <div className="text-center mt-12">
          <Link to="/properties" className="inline-flex items-center gap-2 gradient-gold text-accent-foreground px-8 py-3 rounded-xl font-semibold text-sm hover:opacity-90 transition-opacity">
            View All Properties
          </Link>
        </div>
      </div>
    </section>
  );
};

export default FeaturedProperties;
