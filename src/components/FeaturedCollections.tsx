"use client";

import { motion } from "motion/react";
import { Card } from "./ui/card";
import { Button } from "./ui/button";
import { ImageWithFallback } from "./figma/ImageWithFallback";

const collections = [
  {
    id: 1,
    title: "Ethereal Dreams",
    description: "Delicate silhouettes inspired by morning mist",
    image: "https://images.unsplash.com/photo-1583333001978-8c57d752ce5b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYXNoaW9uJTIwY29sbGVjdGlvbiUyMGVsZWdhbnQlMjBkcmVzc3xlbnwxfHx8fDE3NTk2NTM0NTR8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    price: "From $2,800"
  },
  {
    id: 2,
    title: "Midnight Reverie",
    description: "Dramatic evening wear for the modern goddess",
    image: "https://images.unsplash.com/photo-1543801328-1c18c6d2a67d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoYXV0ZSUyMGNvdXR1cmUlMjBmYXNoaW9uJTIwZGVzaWdufGVufDF8fHx8MTc1OTY1MzQ1NXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    price: "From $3,200"
  },
  {
    id: 3,
    title: "Golden Hour",
    description: "Warm tones that capture the essence of sunset",
    image: "https://images.unsplash.com/photo-1614492092395-af5493e6866d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYXNoaW9uJTIwcGhvdG9ncmFwaHklMjBlZGl0b3JpYWx8ZW58MXx8fHwxNzU5NjA4MjExfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    price: "From $2,500"
  },
  {
    id: 4,
    title: "Luxe Accessories",
    description: "Handcrafted pieces to complete your look",
    image: "https://images.unsplash.com/photo-1586878341523-7acb55eb8c12?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBmYXNoaW9uJTIwYWNjZXNzb3JpZXMlMjBqZXdlbHJ5fGVufDF8fHx8MTc1OTU4NDczNnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    price: "From $450"
  }
];

export function FeaturedCollections() {
  return (
    <section className="py-24 px-6 relative">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="playfair text-5xl md:text-6xl text-luxury mb-6">
            Featured Collections
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Each piece tells a story of craftsmanship, elegance, and timeless beauty
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {collections.map((collection, index) => (
            <motion.div
              key={collection.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.02 }}
              className="group cursor-pointer"
            >
              <Card className="glass overflow-hidden border-0 shadow-lg hover:shadow-2xl transition-all duration-500">
                <div className="relative overflow-hidden">
                  <ImageWithFallback
                    src={collection.image}
                    alt={collection.title}
                    className="w-full h-80 object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  
                  <motion.div
                    className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                    whileHover={{ scale: 1.1 }}
                  >
                    <Button className="glass-strong text-white border-white/30 hover:bg-white/20 rounded-full px-6">
                      View Collection
                    </Button>
                  </motion.div>
                </div>

                <div className="p-6">
                  <h3 className="playfair text-2xl mb-2 text-luxury">
                    {collection.title}
                  </h3>
                  <p className="text-muted-foreground mb-4 leading-relaxed">
                    {collection.description}
                  </p>
                  <p className="text-lg text-luxury font-medium">
                    {collection.price}
                  </p>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Background Decoration */}
      <div className="absolute -top-20 -right-20 w-80 h-80 rounded-full bg-gradient-to-br from-luxury-rose/20 to-luxury-lavender/20 blur-3xl opacity-30" />
      <div className="absolute -bottom-20 -left-20 w-60 h-60 rounded-full bg-gradient-to-br from-luxury-champagne/30 to-luxury-gold/20 blur-3xl opacity-40" />
    </section>
  );
}