import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import cityNewYork from "@/assets/city-newyork.jpg";
import cityDubai from "@/assets/city-dubai.jpg";
import cityLondon from "@/assets/city-london.jpg";
import citySingapore from "@/assets/city-singapore.jpg";

const cityImages: Record<string, string> = {
  "city-newyork": cityNewYork,
  "city-dubai": cityDubai,
  "city-london": cityLondon,
  "city-singapore": citySingapore,
};

const cities = [
  { name: "New York", count: 234, image: "city-newyork" },
  { name: "Dubai", count: 189, image: "city-dubai" },
  { name: "London", count: 312, image: "city-london" },
  { name: "Singapore", count: 156, image: "city-singapore" },
];

const ExploreLocations = () => {
  return (
    <section className="section-padding bg-secondary">
      <div className="container-luxury">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <p className="text-gold text-sm tracking-[0.2em] uppercase mb-3 font-body">Worldwide Reach</p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground mb-4">Explore by Location</h2>
          <p className="text-muted-foreground max-w-xl mx-auto">Discover properties in the world's most prestigious cities.</p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {cities.map((city, i) => (
            <motion.div
              key={city.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              <Link
                to={`/properties?location=${encodeURIComponent(city.name)}`}
                className="group block relative h-80 rounded-2xl overflow-hidden hover-lift"
              >
                <img
                  src={cityImages[city.image]}
                  alt={city.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 via-foreground/20 to-transparent" />
                <div className="absolute bottom-6 left-6">
                  <h3 className="font-display text-xl font-bold text-primary-foreground mb-1">{city.name}</h3>
                  <p className="text-primary-foreground/70 text-sm">{city.count} Properties</p>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ExploreLocations;
