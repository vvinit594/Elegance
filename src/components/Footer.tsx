"use client";

import { motion } from "motion/react";
import { Instagram, Facebook, Twitter, Youtube, Heart } from "lucide-react";

const footerLinks = {
  Collections: [
    "Signature Series",
    "Ethereal Dreams",
    "Midnight Reverie",
    "Golden Hour",
    "Luxe Accessories"
  ],
  Services: [
    "Bespoke Design",
    "Personal Styling",
    "Alterations",
    "Consultations",
    "Care Guide"
  ],
  Company: [
    "About Us",
    "Careers",
    "Press",
    "Sustainability",
    "Size Guide"
  ],
  Support: [
    "Contact Us",
    "FAQs",
    "Shipping",
    "Returns",
    "Privacy Policy"
  ]
};

const socialLinks = [
  { icon: Instagram, href: "#", label: "Instagram" },
  { icon: Facebook, href: "#", label: "Facebook" },
  { icon: Twitter, href: "#", label: "Twitter" },
  { icon: Youtube, href: "#", label: "YouTube" }
];

export function Footer() {
  return (
    <footer className="relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 luxury-gradient opacity-60" />
      
      <div className="relative z-10 pt-20 pb-8 px-6">
        <div className="max-w-7xl mx-auto">
          {/* Main Footer Content */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 mb-16">
            {/* Brand Section */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="lg:col-span-2"
            >
              <h2 className="playfair text-4xl text-luxury mb-6">
                Élegance
              </h2>
              <p className="text-muted-foreground mb-8 leading-relaxed max-w-md">
                Where artistry meets couture. Crafting timeless pieces that celebrate 
                the feminine spirit and redefine luxury fashion for the modern woman.
              </p>
              
              {/* Social Links */}
              <div className="flex space-x-4">
                {socialLinks.map((social, index) => (
                  <motion.a
                    key={social.label}
                    href={social.href}
                    initial={{ opacity: 0, scale: 0 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.4, delay: index * 0.1 }}
                    viewport={{ once: true }}
                    whileHover={{ scale: 1.2, rotate: 5 }}
                    className="glass w-12 h-12 rounded-full flex items-center justify-center text-luxury hover:text-luxury-gold transition-colors duration-300"
                    aria-label={social.label}
                  >
                    <social.icon className="w-5 h-5" />
                  </motion.a>
                ))}
              </div>
            </motion.div>

            {/* Footer Links */}
            {Object.entries(footerLinks).map(([category, links], categoryIndex) => (
              <motion.div
                key={category}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: categoryIndex * 0.1 }}
                viewport={{ once: true }}
              >
                <h3 className="text-luxury mb-6 tracking-wide">
                  {category}
                </h3>
                <ul className="space-y-3">
                  {links.map((link, linkIndex) => (
                    <motion.li
                      key={link}
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.4, delay: (categoryIndex * 0.1) + (linkIndex * 0.05) }}
                      viewport={{ once: true }}
                    >
                      <a
                        href="#"
                        className="text-muted-foreground hover:text-luxury transition-colors duration-300 text-sm leading-relaxed"
                      >
                        {link}
                      </a>
                    </motion.li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>

          {/* Newsletter Section */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            viewport={{ once: true }}
            className="glass-strong p-8 rounded-3xl mb-12"
          >
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
              <div>
                <h3 className="playfair text-3xl text-luxury mb-4">
                  Stay Inspired
                </h3>
                <p className="text-muted-foreground">
                  Join our exclusive circle for early access to collections, 
                  styling tips, and behind-the-scenes stories from our atelier.
                </p>
              </div>
              <div className="flex gap-3">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="flex-1 glass border border-luxury/20 rounded-full px-6 py-3 bg-white/20 placeholder:text-muted-foreground/70 focus:outline-none focus:border-luxury/40 transition-colors duration-300"
                />
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="glass-strong px-8 py-3 rounded-full text-luxury hover:text-luxury-gold transition-colors duration-300"
                >
                  Subscribe
                </motion.button>
              </div>
            </div>
          </motion.div>

          {/* Bottom Bar */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            viewport={{ once: true }}
            className="flex flex-col md:flex-row items-center justify-between pt-8 border-t border-luxury/20"
          >
            <div className="flex items-center gap-2 text-sm text-muted-foreground mb-4 md:mb-0">
              <span>© 2024 Élegance. Crafted with</span>
              <Heart className="w-4 h-4 text-luxury fill-current" />
              <span>in Paris</span>
            </div>
            
            <div className="flex items-center space-x-6 text-sm">
              <a href="#" className="text-muted-foreground hover:text-luxury transition-colors duration-300">
                Terms & Conditions
              </a>
              <a href="#" className="text-muted-foreground hover:text-luxury transition-colors duration-300">
                Privacy Policy
              </a>
              <a href="#" className="text-muted-foreground hover:text-luxury transition-colors duration-300">
                Cookie Policy
              </a>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Decorative Elements */}
      <motion.div
        animate={{ 
          rotate: [0, 360],
          scale: [1, 1.1, 1]
        }}
        transition={{ 
          duration: 25,
          repeat: Infinity,
          ease: "linear"
        }}
        className="absolute -top-20 -right-20 w-60 h-60 border border-luxury/10 rounded-full opacity-20"
      />
      
      <motion.div
        animate={{ 
          y: [0, -20, 0],
          opacity: [0.1, 0.3, 0.1]
        }}
        transition={{ 
          duration: 12,
          repeat: Infinity,
          ease: "easeInOut"
        }}
        className="absolute -bottom-10 -left-10 w-40 h-40 bg-gradient-to-br from-luxury-gold/20 to-luxury-accent/20 rounded-full blur-3xl"
      />
    </footer>
  );
}