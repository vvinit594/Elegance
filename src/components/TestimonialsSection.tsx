"use client";

import { motion } from "motion/react";
import { Star } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

const testimonials = [
  {
    id: 1,
    name: "Isabella Rodriguez",
    role: "Fashion Editor",
    company: "Vogue International",
    image: "https://images.unsplash.com/photo-1621609457465-59201a8d6b7f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYXNoaW9uJTIwaW5mbHVlbmNlciUyMHBvcnRyYWl0JTIwZWxlZ2FudHxlbnwxfHx8fDE3NTk2NTM1OTh8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    quote: "Their attention to detail is unparalleled. Each piece tells a story of craftsmanship that few houses can match in today's fashion landscape."
  },
  {
    id: 2,
    name: "Sophia Chen",
    role: "Style Influencer",
    company: "2.3M Followers",
    image: "https://images.unsplash.com/photo-1575202332411-b01fe9ace7a8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBmYXNoaW9uJTIwYmxvZ2dlciUyMHN0eWxlfGVufDF8fHx8MTc1OTY1MzU5OHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    quote: "Wearing their designs makes me feel like I'm embodying art itself. The way they capture femininity and strength in one piece is magical."
  },
  {
    id: 3,
    name: "Elena Marchetti",
    role: "Creative Director",
    company: "Harper's Bazaar",
    image: "https://images.unsplash.com/photo-1646526802762-d401936cfc16?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbGVnYW50JTIwd29tYW4lMjBwb3J0cmFpdCUyMGZhc2hpb258ZW58MXx8fHwxNzU5NjUzNTk5fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    quote: "A true testament to haute couture excellence. Their pieces are investment treasures that transcend seasonal trends."
  }
];

function TestimonialCard({ testimonial, index }: { testimonial: typeof testimonials[0], index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50, scale: 0.9 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.8, delay: index * 0.2 }}
      viewport={{ once: true }}
      whileHover={{ scale: 1.02, y: -5 }}
      className="group"
    >
      <div className="glass-strong p-8 rounded-3xl relative overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-500">
        {/* Background decoration */}
        <div className="absolute -top-10 -right-10 w-32 h-32 bg-gradient-to-br from-luxury-gold/10 to-luxury-accent/10 rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        
        {/* Stars */}
        <div className="flex gap-1 mb-6">
          {[...Array(5)].map((_, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3, delay: index * 0.2 + i * 0.1 }}
              viewport={{ once: true }}
            >
              <Star className="w-5 h-5 fill-luxury-gold text-luxury-gold" />
            </motion.div>
          ))}
        </div>

        {/* Quote */}
        <motion.blockquote
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: index * 0.2 + 0.3 }}
          viewport={{ once: true }}
          className="text-lg leading-relaxed text-foreground mb-8 italic"
        >
          "{testimonial.quote}"
        </motion.blockquote>

        {/* Author */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: index * 0.2 + 0.5 }}
          viewport={{ once: true }}
          className="flex items-center gap-4"
        >
          <div className="relative">
            <div className="w-16 h-16 rounded-full overflow-hidden ring-2 ring-luxury-accent/30 ring-offset-2 ring-offset-background">
              <ImageWithFallback
                src={testimonial.image}
                alt={testimonial.name}
                className="w-full h-full object-cover"
              />
            </div>
            {/* Reflection effect */}
            <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-white/20 to-transparent pointer-events-none" />
          </div>
          
          <div>
            <h4 className="playfair text-xl text-luxury mb-1">
              {testimonial.name}
            </h4>
            <p className="text-sm text-muted-foreground">
              {testimonial.role}
            </p>
            <p className="text-xs text-luxury-accent uppercase tracking-wide mt-1">
              {testimonial.company}
            </p>
          </div>
        </motion.div>

        {/* Decorative quote mark */}
        <div className="absolute top-6 right-8 text-6xl text-luxury-accent/10 playfair">
          "
        </div>
      </div>
    </motion.div>
  );
}

export function TestimonialsSection() {
  return (
    <section className="py-24 px-6 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 luxury-gradient opacity-30" />
      
      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="playfair text-5xl md:text-6xl text-luxury mb-6">
            Voices of Excellence
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            What industry leaders and style influencers say about our creations
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <TestimonialCard
              key={testimonial.id}
              testimonial={testimonial}
              index={index}
            />
          ))}
        </div>

        {/* Social proof section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
          className="mt-20 text-center"
        >
          <div className="glass-strong p-8 rounded-2xl inline-block">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 items-center">
              <div className="text-center">
                <div className="playfair text-3xl text-luxury mb-2">98%</div>
                <div className="text-sm text-muted-foreground">Client Satisfaction</div>
              </div>
              <div className="text-center">
                <div className="playfair text-3xl text-luxury mb-2">1000+</div>
                <div className="text-sm text-muted-foreground">Happy Clients</div>
              </div>
              <div className="text-center">
                <div className="playfair text-3xl text-luxury mb-2">50+</div>
                <div className="text-sm text-muted-foreground">Press Features</div>
              </div>
              <div className="text-center">
                <div className="playfair text-3xl text-luxury mb-2">25</div>
                <div className="text-sm text-muted-foreground">Awards Won</div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Floating decorations */}
      <motion.div
        animate={{ 
          y: [0, -20, 0],
          rotate: [0, 5, -5, 0]
        }}
        transition={{ 
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut"
        }}
        className="absolute top-32 left-16 w-24 h-24 glass rounded-full opacity-40 hidden lg:block"
      />
      
      <motion.div
        animate={{ 
          scale: [1, 1.1, 1],
          opacity: [0.3, 0.6, 0.3]
        }}
        transition={{ 
          duration: 6,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 2
        }}
        className="absolute bottom-20 right-20 w-20 h-20 bg-gradient-to-br from-luxury-gold/20 to-luxury-accent/20 rounded-full blur-xl hidden lg:block"
      />
    </section>
  );
}