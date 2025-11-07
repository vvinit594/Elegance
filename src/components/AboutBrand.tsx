"use client";

import { motion } from "motion/react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

export function AboutBrand() {
  return (
    <section className="py-24 px-6 relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <motion.h2 
              className="playfair text-5xl md:text-6xl text-luxury mb-8 leading-tight"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
            >
              Crafting Dreams
              <span className="block text-foreground">Into Reality</span>
            </motion.h2>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              viewport={{ once: true }}
              className="space-y-6 text-lg leading-relaxed text-muted-foreground"
            >
              <p>
                Founded in the heart of Paris, our atelier represents the pinnacle of haute couture craftsmanship. 
                Each creation is a testament to our unwavering commitment to excellence and artistic vision.
              </p>
              
              <p>
                We believe that fashion is more than mere clothing—it's an expression of identity, 
                a celebration of individuality, and an art form that transcends time.
              </p>

              <p>
                Our master artisans, with decades of experience, meticulously handcraft each piece using 
                only the finest materials sourced from the most prestigious mills around the world.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              viewport={{ once: true }}
              className="mt-12 flex flex-wrap gap-8"
            >
              <div className="text-center">
                <div className="playfair text-4xl text-luxury mb-2">25+</div>
                <div className="text-sm text-muted-foreground uppercase tracking-wide">Years of Excellence</div>
              </div>
              <div className="text-center">
                <div className="playfair text-4xl text-luxury mb-2">500+</div>
                <div className="text-sm text-muted-foreground uppercase tracking-wide">Exclusive Designs</div>
              </div>
              <div className="text-center">
                <div className="playfair text-4xl text-luxury mb-2">50+</div>
                <div className="text-sm text-muted-foreground uppercase tracking-wide">Countries Served</div>
              </div>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="relative">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1704729105381-f579cfcefd63?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYXNoaW9uJTIwZGVzaWduZXIlMjBhdGVsaWVyJTIwc3R1ZGlvfGVufDF8fHx8MTc1OTY1MzQ1NXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Fashion Atelier"
                className="w-full h-96 lg:h-[500px] object-cover rounded-3xl shadow-2xl"
              />
              
              {/* Glass overlay card */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, delay: 0.6 }}
                viewport={{ once: true }}
                className="absolute -bottom-8 -left-8 glass-strong p-8 rounded-2xl shadow-2xl max-w-sm"
              >
                <h4 className="playfair text-2xl text-luxury mb-3">Our Philosophy</h4>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  "True elegance is not about being noticed, it's about being remembered."
                </p>
                <div className="mt-4 flex items-center gap-3">
                  <div className="w-2 h-2 rounded-full bg-luxury-gold"></div>
                  <span className="text-xs text-luxury uppercase tracking-wide">Signature Collection</span>
                </div>
              </motion.div>
            </div>

            {/* Floating decorative elements */}
            <motion.div
              animate={{ 
                y: [0, -10, 0],
                rotate: [0, 3, -3, 0]
              }}
              transition={{ 
                duration: 5,
                repeat: Infinity,
                ease: "easeInOut"
              }}
              className="absolute -top-6 -right-6 w-24 h-24 glass rounded-full opacity-60"
            />
          </motion.div>
        </div>
      </div>

      {/* Background decorations */}
      <div className="absolute top-20 left-10 w-2 h-20 bg-gradient-to-b from-luxury-gold to-transparent opacity-30" />
      <div className="absolute bottom-20 right-10 w-2 h-32 bg-gradient-to-t from-luxury-accent to-transparent opacity-20" />
    </section>
  );
}