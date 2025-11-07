"use client";

import { motion } from "motion/react";
import { useState } from "react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";
import { Mail, MapPin, Phone, Send } from "lucide-react";

export function ContactSubscribe() {
  const [email, setEmail] = useState("");
  const [isSubscribed, setIsSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubscribed(true);
    setTimeout(() => setIsSubscribed(false), 3000);
    setEmail("");
  };

  return (
    <section className="py-24 px-6 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 luxury-gradient opacity-40" />
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-luxury-rose/20 via-transparent to-luxury-lavender/20" />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          {/* Contact Information */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="playfair text-5xl md:text-6xl text-luxury mb-8">
              Get in Touch
            </h2>
            <p className="text-xl text-muted-foreground mb-12 leading-relaxed">
              Let's create something extraordinary together. Whether you're looking for a bespoke piece 
              or have questions about our collections, we're here to help.
            </p>

            <div className="space-y-8">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                viewport={{ once: true }}
                className="flex items-center gap-4 group"
              >
                <div className="glass w-14 h-14 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                  <MapPin className="w-6 h-6 text-luxury" />
                </div>
                <div>
                  <h4 className="text-lg text-luxury mb-1">Visit Our Atelier</h4>
                  <p className="text-muted-foreground">123 Rue de la Paix, Paris 75001, France</p>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                viewport={{ once: true }}
                className="flex items-center gap-4 group"
              >
                <div className="glass w-14 h-14 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                  <Phone className="w-6 h-6 text-luxury" />
                </div>
                <div>
                  <h4 className="text-lg text-luxury mb-1">Private Consultation</h4>
                  <p className="text-muted-foreground">+33 1 42 61 73 15</p>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                viewport={{ once: true }}
                className="flex items-center gap-4 group"
              >
                <div className="glass w-14 h-14 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                  <Mail className="w-6 h-6 text-luxury" />
                </div>
                <div>
                  <h4 className="text-lg text-luxury mb-1">Email Inquiries</h4>
                  <p className="text-muted-foreground">atelier@eleganceredefined.com</p>
                </div>
              </motion.div>
            </div>

            {/* Newsletter Subscription */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              viewport={{ once: true }}
              className="mt-16"
            >
              <div className="glass-strong p-8 rounded-3xl">
                <h3 className="playfair text-3xl text-luxury mb-4">
                  Stay in the Loop
                </h3>
                <p className="text-muted-foreground mb-6">
                  Be the first to know about our latest collections, exclusive events, and behind-the-scenes stories.
                </p>
                
                <form onSubmit={handleSubscribe} className="flex gap-3">
                  <div className="flex-1">
                    <Input
                      type="email"
                      placeholder="Enter your email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="glass border-luxury/20 focus:border-luxury/40 bg-white/30 placeholder:text-muted-foreground/70"
                      required
                    />
                  </div>
                  <Button
                    type="submit"
                    className="glass-strong hover:scale-105 transition-all duration-300 px-6"
                    disabled={isSubscribed}
                  >
                    {isSubscribed ? (
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        className="flex items-center gap-2"
                      >
                        ✓ Subscribed
                      </motion.div>
                    ) : (
                      <Send className="w-5 h-5" />
                    )}
                  </Button>
                </form>
              </div>
            </motion.div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <div className="glass-strong p-8 lg:p-12 rounded-3xl">
              <h3 className="playfair text-3xl text-luxury mb-8">
                Send us a Message
              </h3>
              
              <form className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.3 }}
                    viewport={{ once: true }}
                  >
                    <label className="block text-sm text-luxury mb-2">First Name</label>
                    <Input
                      placeholder="Your first name"
                      className="glass border-luxury/20 focus:border-luxury/40 bg-white/30 placeholder:text-muted-foreground/70"
                    />
                  </motion.div>
                  
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.4 }}
                    viewport={{ once: true }}
                  >
                    <label className="block text-sm text-luxury mb-2">Last Name</label>
                    <Input
                      placeholder="Your last name"
                      className="glass border-luxury/20 focus:border-luxury/40 bg-white/30 placeholder:text-muted-foreground/70"
                    />
                  </motion.div>
                </div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.5 }}
                  viewport={{ once: true }}
                >
                  <label className="block text-sm text-luxury mb-2">Email Address</label>
                  <Input
                    type="email"
                    placeholder="your.email@example.com"
                    className="glass border-luxury/20 focus:border-luxury/40 bg-white/30 placeholder:text-muted-foreground/70"
                  />
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.6 }}
                  viewport={{ once: true }}
                >
                  <label className="block text-sm text-luxury mb-2">Subject</label>
                  <Input
                    placeholder="How can we help you?"
                    className="glass border-luxury/20 focus:border-luxury/40 bg-white/30 placeholder:text-muted-foreground/70"
                  />
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.7 }}
                  viewport={{ once: true }}
                >
                  <label className="block text-sm text-luxury mb-2">Message</label>
                  <Textarea
                    placeholder="Tell us about your vision..."
                    rows={6}
                    className="glass border-luxury/20 focus:border-luxury/40 bg-white/30 placeholder:text-muted-foreground/70 resize-none"
                  />
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.8 }}
                  viewport={{ once: true }}
                >
                  <Button
                    type="submit"
                    className="w-full glass-strong hover:scale-105 transition-all duration-300 py-3 text-lg"
                  >
                    Send Message
                  </Button>
                </motion.div>
              </form>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Decorative elements */}
      <motion.div
        animate={{ 
          rotate: [0, 360],
          scale: [1, 1.2, 1]
        }}
        transition={{ 
          duration: 20,
          repeat: Infinity,
          ease: "linear"
        }}
        className="absolute top-20 right-20 w-40 h-40 border border-luxury/10 rounded-full opacity-30 hidden lg:block"
      />
      
      <motion.div
        animate={{ 
          y: [0, -30, 0],
          opacity: [0.2, 0.5, 0.2]
        }}
        transition={{ 
          duration: 10,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 3
        }}
        className="absolute bottom-32 left-10 w-32 h-32 bg-gradient-to-br from-luxury-gold/20 to-luxury-accent/20 rounded-full blur-2xl"
      />
    </section>
  );
}