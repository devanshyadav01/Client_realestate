import { useState, useMemo } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { Heart, BedDouble, Bath, Maximize2, SlidersHorizontal, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { properties, formatPrice } from "@/data/properties";

const Properties = () => {
  const [searchParams] = useSearchParams();
  const [showFilters, setShowFilters] = useState(false);
  const [filters, setFilters] = useState({
    location: searchParams.get("location") || "",
    type: searchParams.get("type") || "",
    listingType: searchParams.get("listingType") || "",
    minBeds: "",
    maxPrice: "",
  });

  const filtered = useMemo(() => {
    return properties.filter((p) => {
      if (filters.location && !p.city.toLowerCase().includes(filters.location.toLowerCase()) && !p.location.toLowerCase().includes(filters.location.toLowerCase())) return false;
      if (filters.type && p.type !== filters.type) return false;
      if (filters.listingType && p.listingType !== filters.listingType) return false;
      if (filters.minBeds && p.beds < parseInt(filters.minBeds)) return false;
      if (filters.maxPrice && p.price > parseInt(filters.maxPrice)) return false;
      return true;
    });
  }, [filters]);

  const clearFilters = () => setFilters({ location: "", type: "", listingType: "", minBeds: "", maxPrice: "" });

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Header */}
      <section className="pt-28 pb-8 section-padding !py-0">
        <div className="container-luxury pt-28 pb-8">
          <div className="flex items-end justify-between flex-wrap gap-4">
            <div>
              <p className="text-gold text-sm tracking-[0.2em] uppercase mb-2 font-body">Explore</p>
              <h1 className="font-display text-3xl sm:text-4xl font-bold text-foreground">
                {filters.location ? `Properties in ${filters.location}` : "All Properties"}
              </h1>
              <p className="text-muted-foreground mt-2">{filtered.length} properties found</p>
            </div>
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="flex items-center gap-2 border border-border rounded-xl px-4 py-2.5 text-sm font-medium text-foreground hover:bg-secondary transition-colors"
            >
              <SlidersHorizontal size={16} />
              Filters
            </button>
          </div>
        </div>
      </section>

      {/* Filters */}
      <AnimatePresence>
        {showFilters && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden border-b border-border"
          >
            <div className="container-luxury px-4 sm:px-6 lg:px-8 py-6">
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
                <input
                  type="text"
                  placeholder="Location"
                  value={filters.location}
                  onChange={(e) => setFilters({ ...filters, location: e.target.value })}
                  className="px-4 py-2.5 bg-secondary border border-border rounded-xl text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-gold/50"
                />
                <select
                  value={filters.type}
                  onChange={(e) => setFilters({ ...filters, type: e.target.value })}
                  className="px-4 py-2.5 bg-secondary border border-border rounded-xl text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-gold/50"
                >
                  <option value="">All Types</option>
                  <option value="Villa">Villa</option>
                  <option value="Apartment">Apartment</option>
                  <option value="Penthouse">Penthouse</option>
                  <option value="Townhouse">Townhouse</option>
                  <option value="Beach House">Beach House</option>
                </select>
                <select
                  value={filters.listingType}
                  onChange={(e) => setFilters({ ...filters, listingType: e.target.value })}
                  className="px-4 py-2.5 bg-secondary border border-border rounded-xl text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-gold/50"
                >
                  <option value="">Buy & Rent</option>
                  <option value="Buy">Buy</option>
                  <option value="Rent">Rent</option>
                </select>
                <select
                  value={filters.minBeds}
                  onChange={(e) => setFilters({ ...filters, minBeds: e.target.value })}
                  className="px-4 py-2.5 bg-secondary border border-border rounded-xl text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-gold/50"
                >
                  <option value="">Bedrooms</option>
                  <option value="1">1+</option>
                  <option value="2">2+</option>
                  <option value="3">3+</option>
                  <option value="4">4+</option>
                  <option value="5">5+</option>
                </select>
                <button
                  onClick={clearFilters}
                  className="flex items-center justify-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
                >
                  <X size={14} /> Clear All
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Grid */}
      <section className="section-padding !pt-8">
        <div className="container-luxury">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((property, i) => (
              <motion.div
                key={property.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: i * 0.05 }}
              >
                <Link to={`/property/${property.id}`} className="group block">
                  <div className="bg-card rounded-2xl overflow-hidden shadow-card hover-lift border border-border">
                    <div className="relative h-56 overflow-hidden">
                      <img src={property.image} alt={property.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                      <div className="absolute top-4 left-4 flex gap-2">
                        <span className="gradient-gold text-accent-foreground text-xs font-semibold px-3 py-1 rounded-full">{property.listingType}</span>
                      </div>
                      <button onClick={(e) => e.preventDefault()} className="absolute top-4 right-4 w-9 h-9 rounded-full glass-surface flex items-center justify-center hover:text-gold transition-colors">
                        <Heart size={16} />
                      </button>
                    </div>
                    <div className="p-5">
                      <h3 className="font-display text-lg font-semibold text-card-foreground mb-1 line-clamp-1 group-hover:text-gold transition-colors">{property.title}</h3>
                      <p className="text-muted-foreground text-sm mb-3">{property.location}</p>
                      <div className="flex items-center gap-4 text-muted-foreground text-xs mb-4 pb-4 border-b border-border">
                        <span className="flex items-center gap-1"><BedDouble size={14} /> {property.beds}</span>
                        <span className="flex items-center gap-1"><Bath size={14} /> {property.baths}</span>
                        <span className="flex items-center gap-1"><Maximize2 size={14} /> {property.area} sqft</span>
                      </div>
                      <span className="font-display text-xl font-bold text-gold">{formatPrice(property.price, property.listingType)}</span>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>

          {filtered.length === 0 && (
            <div className="text-center py-20">
              <p className="text-muted-foreground text-lg">No properties found matching your criteria.</p>
              <button onClick={clearFilters} className="mt-4 text-gold text-sm font-medium hover:underline">Clear filters</button>
            </div>
          )}
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Properties;
