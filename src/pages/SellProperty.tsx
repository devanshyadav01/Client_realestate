import { useState } from "react";
import { motion } from "framer-motion";
import { Upload, CheckCircle } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const SellProperty = () => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="container-luxury px-4 pt-32 pb-20 text-center">
          <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}>
            <CheckCircle size={64} className="text-gold mx-auto mb-6" />
            <h1 className="font-display text-3xl font-bold text-foreground mb-4">Listing Submitted!</h1>
            <p className="text-muted-foreground mb-8">Our team will review your property and get back to you within 24 hours.</p>
          </motion.div>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="container-luxury px-4 sm:px-6 lg:px-8 pt-28 pb-20">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-2xl mx-auto">
          <p className="text-gold text-sm tracking-[0.2em] uppercase mb-2 font-body">List Your Property</p>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-foreground mb-2">Sell Your Property</h1>
          <p className="text-muted-foreground mb-10">Fill in the details below and our team will help you reach premium buyers.</p>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-foreground text-sm font-medium mb-1 block">Property Title</label>
                <input required type="text" placeholder="e.g. Modern Villa" className="w-full px-4 py-3 bg-secondary border border-border rounded-xl text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-gold/50" />
              </div>
              <div>
                <label className="text-foreground text-sm font-medium mb-1 block">Location</label>
                <input required type="text" placeholder="City, Neighborhood" className="w-full px-4 py-3 bg-secondary border border-border rounded-xl text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-gold/50" />
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-foreground text-sm font-medium mb-1 block">Price ($)</label>
                <input required type="number" placeholder="1,500,000" className="w-full px-4 py-3 bg-secondary border border-border rounded-xl text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-gold/50" />
              </div>
              <div>
                <label className="text-foreground text-sm font-medium mb-1 block">Property Type</label>
                <select required className="w-full px-4 py-3 bg-secondary border border-border rounded-xl text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-gold/50">
                  <option value="">Select type</option>
                  <option>Villa</option>
                  <option>Apartment</option>
                  <option>Penthouse</option>
                  <option>Townhouse</option>
                  <option>Beach House</option>
                </select>
              </div>
            </div>
            <div>
              <label className="text-foreground text-sm font-medium mb-1 block">Description</label>
              <textarea required rows={4} placeholder="Describe your property..." className="w-full px-4 py-3 bg-secondary border border-border rounded-xl text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-gold/50 resize-none" />
            </div>
            <div>
              <label className="text-foreground text-sm font-medium mb-1 block">Images</label>
              <div className="border-2 border-dashed border-border rounded-xl p-8 text-center hover:border-gold/50 transition-colors cursor-pointer">
                <Upload size={32} className="mx-auto text-muted-foreground mb-2" />
                <p className="text-muted-foreground text-sm">Drag & drop images or click to browse</p>
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-foreground text-sm font-medium mb-1 block">Your Name</label>
                <input required type="text" placeholder="Full name" className="w-full px-4 py-3 bg-secondary border border-border rounded-xl text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-gold/50" />
              </div>
              <div>
                <label className="text-foreground text-sm font-medium mb-1 block">Email</label>
                <input required type="email" placeholder="you@email.com" className="w-full px-4 py-3 bg-secondary border border-border rounded-xl text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-gold/50" />
              </div>
            </div>
            <button type="submit" className="w-full gradient-gold text-accent-foreground py-3.5 rounded-xl font-semibold text-sm hover:opacity-90 transition-opacity">
              Submit Listing
            </button>
          </form>
        </motion.div>
      </div>
      <Footer />
    </div>
  );
};

export default SellProperty;
