import { useParams, Link } from "react-router-dom";
import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { ArrowLeft, Heart, BedDouble, Bath, Maximize2, Calendar, MapPin, Car, Waves, Dumbbell, Shield, Fence, Trees, Smartphone, UserCircle, Phone, Mail, ChevronLeft, ChevronRight } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { properties, formatPrice } from "@/data/properties";

const amenityIcons: Record<string, any> = {
  Parking: Car, Pool: Waves, Gym: Dumbbell, Security: Shield, Balcony: Fence, Garden: Trees, "Smart Home": Smartphone, Concierge: UserCircle, "Beach Access": Waves, "Wine Cellar": Waves, Fireplace: Waves,
};

const PropertyDetail = () => {
  const { id } = useParams();
  const property = properties.find((p) => p.id === id);
  const [currentImage, setCurrentImage] = useState(0);
  const [loanAmount, setLoanAmount] = useState(property ? Math.round(property.price * 0.8) : 0);
  const [interestRate, setInterestRate] = useState(6.5);
  const [loanTerm, setLoanTerm] = useState(30);

  const monthlyPayment = useMemo(() => {
    const principal = loanAmount;
    const monthlyRate = interestRate / 100 / 12;
    const numPayments = loanTerm * 12;
    if (monthlyRate === 0) return principal / numPayments;
    return (principal * monthlyRate * Math.pow(1 + monthlyRate, numPayments)) / (Math.pow(1 + monthlyRate, numPayments) - 1);
  }, [loanAmount, interestRate, loanTerm]);

  const similar = properties.filter((p) => p.id !== id).slice(0, 3);

  if (!property) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <h1 className="font-display text-2xl font-bold text-foreground mb-4">Property Not Found</h1>
          <Link to="/properties" className="text-gold hover:underline">Browse Properties</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <div className="container-luxury px-4 sm:px-6 lg:px-8 pt-24 pb-16">
        {/* Back */}
        <Link to="/properties" className="inline-flex items-center gap-2 text-muted-foreground text-sm hover:text-foreground transition-colors mb-6">
          <ArrowLeft size={16} /> Back to Properties
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main */}
          <div className="lg:col-span-2 space-y-8">
            {/* Gallery */}
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="relative rounded-2xl overflow-hidden">
              <div className="relative h-[400px] sm:h-[500px]">
                <img src={property.images[currentImage]} alt={property.title} className="w-full h-full object-cover" />
                {property.images.length > 1 && (
                  <>
                    <button onClick={() => setCurrentImage((currentImage - 1 + property.images.length) % property.images.length)} className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full glass-surface flex items-center justify-center hover:bg-background/90 transition">
                      <ChevronLeft size={20} />
                    </button>
                    <button onClick={() => setCurrentImage((currentImage + 1) % property.images.length)} className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full glass-surface flex items-center justify-center hover:bg-background/90 transition">
                      <ChevronRight size={20} />
                    </button>
                  </>
                )}
                <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
                  {property.images.map((_, i) => (
                    <button key={i} onClick={() => setCurrentImage(i)} className={`w-2.5 h-2.5 rounded-full transition-all ${i === currentImage ? "bg-gold w-6" : "bg-background/50"}`} />
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Info */}
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
              <div className="flex items-start justify-between flex-wrap gap-4 mb-4">
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <span className="gradient-gold text-accent-foreground text-xs font-semibold px-3 py-1 rounded-full">{property.listingType}</span>
                    <span className="bg-secondary text-secondary-foreground text-xs font-semibold px-3 py-1 rounded-full">{property.type}</span>
                  </div>
                  <h1 className="font-display text-2xl sm:text-3xl font-bold text-foreground">{property.title}</h1>
                  <p className="text-muted-foreground flex items-center gap-1 mt-2"><MapPin size={14} /> {property.location}</p>
                </div>
                <div className="text-right">
                  <p className="font-display text-3xl font-bold text-gold">{formatPrice(property.price, property.listingType)}</p>
                  {property.listingType === "Rent" && <p className="text-muted-foreground text-sm">per month</p>}
                </div>
              </div>

              {/* Quick stats */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 py-6 border-y border-border">
                <div className="flex items-center gap-3"><BedDouble size={20} className="text-gold" /><div><p className="text-foreground font-semibold">{property.beds}</p><p className="text-muted-foreground text-xs">Bedrooms</p></div></div>
                <div className="flex items-center gap-3"><Bath size={20} className="text-gold" /><div><p className="text-foreground font-semibold">{property.baths}</p><p className="text-muted-foreground text-xs">Bathrooms</p></div></div>
                <div className="flex items-center gap-3"><Maximize2 size={20} className="text-gold" /><div><p className="text-foreground font-semibold">{property.area}</p><p className="text-muted-foreground text-xs">Sq Ft</p></div></div>
                <div className="flex items-center gap-3"><Calendar size={20} className="text-gold" /><div><p className="text-foreground font-semibold">{property.yearBuilt}</p><p className="text-muted-foreground text-xs">Year Built</p></div></div>
              </div>
            </motion.div>

            {/* Description */}
            <div>
              <h2 className="font-display text-xl font-semibold text-foreground mb-4">Description</h2>
              <p className="text-muted-foreground leading-relaxed">{property.description}</p>
            </div>

            {/* Amenities */}
            <div>
              <h2 className="font-display text-xl font-semibold text-foreground mb-4">Amenities</h2>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {property.amenities.map((a) => {
                  const Icon = amenityIcons[a] || Shield;
                  return (
                    <div key={a} className="flex items-center gap-3 bg-secondary rounded-xl px-4 py-3">
                      <Icon size={18} className="text-gold" />
                      <span className="text-foreground text-sm">{a}</span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Mortgage Calculator */}
            {property.listingType === "Buy" && (
              <div className="bg-card border border-border rounded-2xl p-6">
                <h2 className="font-display text-xl font-semibold text-card-foreground mb-6">Mortgage Calculator</h2>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
                  <div>
                    <label className="text-muted-foreground text-xs mb-1 block">Loan Amount</label>
                    <input type="number" value={loanAmount} onChange={(e) => setLoanAmount(Number(e.target.value))} className="w-full px-4 py-2.5 bg-secondary border border-border rounded-xl text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-gold/50" />
                  </div>
                  <div>
                    <label className="text-muted-foreground text-xs mb-1 block">Interest Rate (%)</label>
                    <input type="number" step="0.1" value={interestRate} onChange={(e) => setInterestRate(Number(e.target.value))} className="w-full px-4 py-2.5 bg-secondary border border-border rounded-xl text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-gold/50" />
                  </div>
                  <div>
                    <label className="text-muted-foreground text-xs mb-1 block">Loan Term (years)</label>
                    <input type="number" value={loanTerm} onChange={(e) => setLoanTerm(Number(e.target.value))} className="w-full px-4 py-2.5 bg-secondary border border-border rounded-xl text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-gold/50" />
                  </div>
                </div>
                <div className="bg-secondary rounded-xl p-4 text-center">
                  <p className="text-muted-foreground text-sm mb-1">Estimated Monthly Payment</p>
                  <p className="font-display text-3xl font-bold text-gold">${Math.round(monthlyPayment).toLocaleString()}</p>
                </div>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Agent Card */}
            <div className="bg-card border border-border rounded-2xl p-6 sticky top-24">
              <h3 className="font-display text-lg font-semibold text-card-foreground mb-4">Contact Agent</h3>
              <div className="flex items-center gap-4 mb-6">
                <div className="w-14 h-14 rounded-full gradient-gold flex items-center justify-center">
                  <UserCircle size={28} className="text-accent-foreground" />
                </div>
                <div>
                  <p className="font-semibold text-card-foreground">{property.agent.name}</p>
                  <p className="text-muted-foreground text-xs">Licensed Agent</p>
                </div>
              </div>
              <div className="space-y-3 mb-6">
                <a href={`tel:${property.agent.phone}`} className="flex items-center gap-3 text-muted-foreground text-sm hover:text-foreground transition-colors">
                  <Phone size={14} className="text-gold" /> {property.agent.phone}
                </a>
                <a href={`mailto:${property.agent.email}`} className="flex items-center gap-3 text-muted-foreground text-sm hover:text-foreground transition-colors">
                  <Mail size={14} className="text-gold" /> {property.agent.email}
                </a>
              </div>
              <button className="w-full gradient-gold text-accent-foreground py-3 rounded-xl font-semibold text-sm hover:opacity-90 transition-opacity mb-3">
                Schedule Viewing
              </button>
              <button className="w-full border border-border text-foreground py-3 rounded-xl font-semibold text-sm hover:bg-secondary transition-colors flex items-center justify-center gap-2">
                <Heart size={16} /> Save Property
              </button>
            </div>
          </div>
        </div>

        {/* Similar */}
        <div className="mt-16">
          <h2 className="font-display text-2xl font-bold text-foreground mb-8">Similar Properties</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {similar.map((p) => (
              <Link key={p.id} to={`/property/${p.id}`} className="group">
                <div className="bg-card rounded-2xl overflow-hidden shadow-card hover-lift border border-border">
                  <div className="h-48 overflow-hidden">
                    <img src={p.image} alt={p.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                  </div>
                  <div className="p-4">
                    <h3 className="font-display font-semibold text-card-foreground mb-1 line-clamp-1 group-hover:text-gold transition-colors">{p.title}</h3>
                    <p className="text-muted-foreground text-sm mb-2">{p.location}</p>
                    <p className="font-display text-lg font-bold text-gold">{formatPrice(p.price, p.listingType)}</p>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default PropertyDetail;
