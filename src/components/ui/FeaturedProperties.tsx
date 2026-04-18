
import { Button } from "../ui/button";
import { motion } from "motion/react";
import { useState } from "react";
import { PropertyCard } from "./PropertyCard";
import { PropertyDetail } from "./PropertyDetail";


const properties = [
  {
    image: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?q=80&w=800",
    title: "Modern Luxury Villa",
    price: "$1,250,000",
    location: "Beverly Hills, CA",
    bedrooms: 5,
    bathrooms: 4,
    sqft: 4200,
    type: "Buy" as const,
  },
  {
    image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=800",
    title: "Downtown Penthouse",
    price: "$4,500/mo",
    location: "Manhattan, NY",
    bedrooms: 3,
    bathrooms: 2,
    sqft: 2100,
    type: "Rent" as const,
  },
  {
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=800",
    title: "Contemporary Family Home",
    price: "$875,000",
    location: "Austin, TX",
    bedrooms: 4,
    bathrooms: 3,
    sqft: 3500,
    type: "Buy" as const,
  },
  {
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=800",
    title: "Beachfront Apartment",
    price: "$3,200/mo",
    location: "Miami Beach, FL",
    bedrooms: 2,
    bathrooms: 2,
    sqft: 1800,
    type: "Rent" as const,
  },
  {
    image: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?q=80&w=800",
    title: "Mountain View Estate",
    price: "$2,100,000",
    location: "Aspen, CO",
    bedrooms: 6,
    bathrooms: 5,
    sqft: 5800,
    type: "Buy" as const,
  },
  {
    image: "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?q=80&w=800",
    title: "Urban Loft Studio",
    price: "$2,800/mo",
    location: "San Francisco, CA",
    bedrooms: 1,
    bathrooms: 1,
    sqft: 950,
    type: "Rent" as const,
  },
];

export function FeaturedProperties() {
  const [selectedProperty, setSelectedProperty] = useState<typeof properties[0] | null>(null);
  const [detailOpen, setDetailOpen] = useState(false);

  const handlePropertyClick = (property: typeof properties[0]) => {
    setSelectedProperty(property);
    setDetailOpen(true);
  };

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-background">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl font-bold text-foreground mb-4">Featured Properties</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Explore our handpicked selection of premium properties in the most desirable locations
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {properties.map((property, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              onClick={() => handlePropertyClick(property)}
            >
              <PropertyCard {...property} />
            </motion.div>
          ))}
        </div>

        <div className="text-center">
          <Button size="lg" className="bg-primary hover:bg-primary/90">
            View All Properties
          </Button>
        </div>
      </div>

      <PropertyDetail
        open={detailOpen}
        onOpenChange={setDetailOpen}
        property={selectedProperty}
      />
    </section>
  );
}
