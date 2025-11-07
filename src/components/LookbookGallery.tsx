"use client";

import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

const lookbookImages = [
  {
    id: 1,
    src: "https://images.unsplash.com/photo-1700575306937-0855d570110d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYXNoaW9uJTIwbG9va2Jvb2slMjBlZGl0b3JpYWwlMjBzdHlsZXxlbnwxfHx8fDE3NTk2NTM1NTh8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    title: "Editorial Grace",
    category: "Spring Collection"
  },
  {
    id: 2,
    src: "https://images.unsplash.com/photo-1705232497552-abd05ad64485?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBmYXNoaW9uJTIwcG9ydHJhaXQlMjBtb2RlbHxlbnwxfHx8fDE3NTk2NTM1NTh8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    title: "Timeless Portrait",
    category: "Signature Series"
  },
  {
    id: 3,
    src: "https://images.unsplash.com/photo-1561060511-dc6d28b71f8b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoYXV0ZSUyMGNvdXR1cmUlMjBkcmVzcyUyMGRldGFpbHxlbnwxfHx8fDE3NTk2NTM1NTl8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    title: "Couture Details",
    category: "Artisan Crafts"
  },
  {
    id: 4,
    src: "https://images.unsplash.com/photo-1737452179413-827ba5c0986d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYXNoaW9uJTIwc3R5bGluZyUyMGVsZWdhbnR8ZW58MXx8fHwxNzU5NjUzNTU5fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    title: "Modern Elegance",
    category: "Contemporary Line"
  },
  {
    id: 5,
    src: "https://images.unsplash.com/photo-1583333001978-8c57d752ce5b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYXNoaW9uJTIwY29sbGVjdGlvbiUyMGVsZWdhbnQlMjBkcmVzc3xlbnwxfHx8fDE3NTk2NTM0NTR8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    title: "Ethereal Dreams",
    category: "Evening Wear"
  },
  {
    id: 6,
    src: "https://images.unsplash.com/photo-1614492092395-af5493e6866d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYXNoaW9uJTIwcGhvdG9ncmFwaHklMjBlZGl0b3JpYWx8ZW58MXx8fHwxNzU5NjA4MjExfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    title: "Golden Hour",
    category: "Resort Collection"
  }
];

function ParallaxImage({ image, index }: { image: typeof lookbookImages[0], index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], [100, -100]);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.8, 1, 0.8]);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: index * 0.1 }}
      viewport={{ once: true }}
      className="group cursor-pointer"
    >
      <motion.div
        style={{ y, scale }}
        className="relative overflow-hidden rounded-2xl"
        whileHover={{ scale: 1.02 }}
        transition={{ duration: 0.4 }}
      >
        <div className="relative overflow-hidden">
          <ImageWithFallback
            src={image.src}
            alt={image.title}
            className="w-full h-80 md:h-96 lg:h-[450px] object-cover transition-transform duration-700 group-hover:scale-110"
          />
          
          {/* Glass overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          
          {/* Content overlay */}
          <motion.div
            className="absolute bottom-0 left-0 right-0 p-6 transform translate-y-full group-hover:translate-y-0 transition-transform duration-500"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            <motion.div
              className="glass-strong p-4 rounded-xl"
              whileHover={{ scale: 1.05 }}
            >
              <h3 className="playfair text-xl text-white mb-1">{image.title}</h3>
              <p className="text-sm text-white/80 uppercase tracking-wide">{image.category}</p>
            </motion.div>
          </motion.div>
        </div>

        {/* Floating decoration */}
        <motion.div
          animate={{ 
            rotate: [0, 360],
            scale: [1, 1.1, 1]
          }}
          transition={{ 
            duration: 20,
            repeat: Infinity,
            ease: "linear"
          }}
          className="absolute -top-2 -right-2 w-6 h-6 glass rounded-full opacity-60"
        />
      </motion.div>
    </motion.div>
  );
}

export function LookbookGallery() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const backgroundY = useTransform(scrollYProgress, [0, 1], [0, -200]);

  return (
    <section ref={containerRef} className="py-24 px-6 relative overflow-hidden">
      {/* Parallax background */}
      <motion.div
        style={{ y: backgroundY }}
        className="absolute inset-0 luxury-gradient opacity-20"
      />

      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="playfair text-5xl md:text-6xl text-luxury mb-6">
            Lookbook Gallery
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            A curated collection of our finest moments captured in time
          </p>
        </motion.div>

        {/* Masonry-style grid */}
        <div className="columns-1 md:columns-2 lg:columns-3 xl:columns-4 gap-8 space-y-8">
          {lookbookImages.map((image, index) => (
            <div key={image.id} className="break-inside-avoid">
              <ParallaxImage image={image} index={index} />
            </div>
          ))}
        </div>

        {/* Call to action */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <motion.button
            className="glass-strong px-12 py-4 rounded-full text-luxury hover:scale-105 transition-all duration-300 border border-luxury/20"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            View Complete Gallery
          </motion.button>
        </motion.div>
      </div>

      {/* Decorative elements */}
      <motion.div
        animate={{ 
          rotate: [0, 360],
          scale: [1, 1.2, 1]
        }}
        transition={{ 
          duration: 15,
          repeat: Infinity,
          ease: "linear"
        }}
        className="absolute top-20 right-10 w-32 h-32 border border-luxury/20 rounded-full opacity-30"
      />
      
      <motion.div
        animate={{ 
          y: [0, -30, 0],
          opacity: [0.2, 0.5, 0.2]
        }}
        transition={{ 
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut"
        }}
        className="absolute bottom-20 left-20 w-20 h-20 bg-gradient-to-br from-luxury-gold/20 to-luxury-accent/20 rounded-full blur-xl"
      />
    </section>
  );
}