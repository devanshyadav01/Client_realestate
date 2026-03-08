import { useState } from "react";
import { motion } from "framer-motion";
import { MapPin, Phone, Mail, CheckCircle } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const Contact = () => {
  const [submitted, setSubmitted] = useState(false);

  if (submitted) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="container-luxury px-4 pt-32 pb-20 text-center">
          <CheckCircle size={64} className="text-gold mx-auto mb-6" />
          <h1 className="font-display text-3xl font-bold text-foreground mb-4">Message Sent!</h1>
          <p className="text-muted-foreground">We'll get back to you within 24 hours.</p>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="container-luxury px-4 sm:px-6 lg:px-8 pt-28 pb-20">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center max-w-2xl mx-auto mb-14">
          <p className="text-gold text-sm tracking-[0.2em] uppercase mb-2 font-body">Get In Touch</p>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-foreground mb-4">Contact Us</h1>
          <p className="text-muted-foreground">Have questions about a property or our services? We'd love to hear from you.</p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {/* Info */}
          <div className="space-y-6">
            {[
              { icon: MapPin, label: "Office", value: "123 Luxury Avenue\nNew York, NY 10001" },
              { icon: Phone, label: "Phone", value: "+1 (800) 555-LUXE" },
              { icon: Mail, label: "Email", value: "hello@luxestate.com" },
            ].map((item) => (
              <div key={item.label} className="bg-card border border-border rounded-2xl p-6 flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl gradient-gold flex items-center justify-center shrink-0">
                  <item.icon size={18} className="text-accent-foreground" />
                </div>
                <div>
                  <p className="font-semibold text-card-foreground text-sm">{item.label}</p>
                  <p className="text-muted-foreground text-sm whitespace-pre-line">{item.value}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Form */}
          <div className="lg:col-span-2">
            <form onSubmit={(e) => { e.preventDefault(); setSubmitted(true); }} className="bg-card border border-border rounded-2xl p-6 sm:p-8 space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-foreground text-sm font-medium mb-1 block">Name</label>
                  <input required type="text" placeholder="Your name" className="w-full px-4 py-3 bg-secondary border border-border rounded-xl text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-gold/50" />
                </div>
                <div>
                  <label className="text-foreground text-sm font-medium mb-1 block">Email</label>
                  <input required type="email" placeholder="you@email.com" className="w-full px-4 py-3 bg-secondary border border-border rounded-xl text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-gold/50" />
                </div>
              </div>
              <div>
                <label className="text-foreground text-sm font-medium mb-1 block">Subject</label>
                <input required type="text" placeholder="How can we help?" className="w-full px-4 py-3 bg-secondary border border-border rounded-xl text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-gold/50" />
              </div>
              <div>
                <label className="text-foreground text-sm font-medium mb-1 block">Message</label>
                <textarea required rows={5} placeholder="Your message..." className="w-full px-4 py-3 bg-secondary border border-border rounded-xl text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-gold/50 resize-none" />
              </div>
              <button type="submit" className="w-full gradient-gold text-accent-foreground py-3.5 rounded-xl font-semibold text-sm hover:opacity-90 transition-opacity">
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default Contact;
