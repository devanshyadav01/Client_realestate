import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Search, MapPin, Home, DollarSign, BedDouble } from "lucide-react";
import { motion } from "framer-motion";
import heroImage from "@/assets/hero-villa.jpg";

const HeroSection = () => {
  const navigate = useNavigate();
  const [filters, setFilters] = useState({
    location: "",
    type: "",
    budget: "",
    listingType: "Buy",
  });

  const handleSearch = () => {
    const params = new URLSearchParams();
    if (filters.location) params.set("location", filters.location);
    if (filters.type) params.set("type", filters.type);
    if (filters.budget) params.set("budget", filters.budget);
    if (filters.listingType) params.set("listingType", filters.listingType);
    navigate(`/properties?${params.toString()}`);
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <img src={heroImage} alt="Luxury villa at sunset" className="w-full h-full object-cover" />
        <div className="absolute inset-0 hero-overlay" />
      </div>

      {/* Content */}
      <div className="relative z-10 container-luxury px-4 sm:px-6 lg:px-8 text-center pt-20">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: "easeOut" }}
        >
          <p className="text-gold font-body text-sm sm:text-base tracking-[0.3em] uppercase mb-4">
            Premium Real Estate
          </p>
          <h1 className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-primary-foreground mb-6 leading-tight">
            Find Your Perfect
            <br />
            <span className="text-gold">Home Anywhere</span>
          </h1>
          <p className="text-primary-foreground/80 text-base sm:text-lg max-w-2xl mx-auto mb-12 font-body">
            Explore premium properties, apartments, villas, and investment opportunities across the world's most desirable locations.
          </p>
        </motion.div>

        {/* Search Bar */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.3 }}
          className="max-w-4xl mx-auto"
        >
          {/* Listing type toggle */}
          <div className="flex justify-center gap-2 mb-4">
            {["Buy", "Rent"].map((t) => (
              <button
                key={t}
                onClick={() => setFilters({ ...filters, listingType: t })}
                className={`px-6 py-2 rounded-full text-sm font-semibold transition-all ${
                  filters.listingType === t
                    ? "gradient-gold text-accent-foreground"
                    : "glass-surface text-primary-foreground hover:text-gold"
                }`}
              >
                {t}
              </button>
            ))}
          </div>

          <div className="glass-surface rounded-2xl p-3 sm:p-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              <div className="relative">
                <MapPin size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
                <input
                  type="text"
                  placeholder="Location"
                  value={filters.location}
                  onChange={(e) => setFilters({ ...filters, location: e.target.value })}
                  className="w-full pl-10 pr-4 py-3 bg-background/80 border border-border rounded-xl text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-gold/50"
                />
              </div>
              <div className="relative">
                <Home size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
                <select
                  value={filters.type}
                  onChange={(e) => setFilters({ ...filters, type: e.target.value })}
                  className="w-full pl-10 pr-4 py-3 bg-background/80 border border-border rounded-xl text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-gold/50 appearance-none"
                >
                  <option value="">Property Type</option>
                  <option value="Villa">Villa</option>
                  <option value="Apartment">Apartment</option>
                  <option value="Penthouse">Penthouse</option>
                  <option value="Townhouse">Townhouse</option>
                  <option value="Beach House">Beach House</option>
                </select>
              </div>
              <div className="relative">
                <DollarSign size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
                <select
                  value={filters.budget}
                  onChange={(e) => setFilters({ ...filters, budget: e.target.value })}
                  className="w-full pl-10 pr-4 py-3 bg-background/80 border border-border rounded-xl text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-gold/50 appearance-none"
                >
                  <option value="">Budget</option>
                  <option value="0-1000000">Under $1M</option>
                  <option value="1000000-5000000">$1M - $5M</option>
                  <option value="5000000-10000000">$5M - $10M</option>
                  <option value="10000000+">$10M+</option>
                </select>
              </div>
              <button
                onClick={handleSearch}
                className="gradient-gold text-accent-foreground rounded-xl py-3 px-6 font-semibold text-sm flex items-center justify-center gap-2 hover:opacity-90 transition-opacity"
              >
                <Search size={16} />
                Search
              </button>
            </div>
          </div>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.9, delay: 0.6 }}
          className="flex flex-wrap justify-center gap-8 sm:gap-16 mt-16"
        >
          {[
            { value: "2,500+", label: "Properties" },
            { value: "50+", label: "Cities" },
            { value: "10K+", label: "Happy Clients" },
            { value: "$2B+", label: "Property Value" },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="font-display text-2xl sm:text-3xl font-bold text-gold">{stat.value}</div>
              <div className="text-primary-foreground/60 text-xs sm:text-sm mt-1">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
