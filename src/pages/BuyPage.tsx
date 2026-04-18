
import { motion } from "motion/react";
import { useState } from "react";
import { SearchFilter } from "../components/ui/SearchFilter";
import { PropertyCard } from "../components/ui/PropertyCard";
import { PropertyDetail } from "../components/ui/PropertyDetail";


const buyProperties = [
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
    image: "https://images.unsplash.com/photo-1605276374104-dee2a0ed3cd6?q=80&w=800",
    title: "Coastal Retreat",
    price: "$1,850,000",
    location: "Malibu, CA",
    bedrooms: 5,
    bathrooms: 4,
    sqft: 4800,
    type: "Buy" as const,
  },
  {
    image: "https://images.unsplash.com/photo-1628624747186-a941c476b7ef?q=80&w=800",
    title: "Elegant Estate",
    price: "$3,200,000",
    location: "Greenwich, CT",
    bedrooms: 7,
    bathrooms: 6,
    sqft: 6500,
    type: "Buy" as const,
  },
  {
    image: "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?q=80&w=800",
    title: "Suburban Paradise",
    price: "$725,000",
    location: "Charlotte, NC",
    bedrooms: 4,
    bathrooms: 3,
    sqft: 3200,
    type: "Buy" as const,
  },
];

export function BuyPage() {
  const [selectedProperty, setSelectedProperty] = useState<typeof buyProperties[0] | null>(null);
  const [detailOpen, setDetailOpen] = useState(false);

  const handlePropertyClick = (property: typeof buyProperties[0]) => {
    setSelectedProperty(property);
    setDetailOpen(true);
  };

  return (
    <div className="min-h-screen">
      <div className="bg-gradient-to-r from-primary/10 to-accent/10 py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h1 className="text-5xl font-bold text-foreground mb-4">Properties for Sale</h1>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Discover your dream home from our exclusive collection of properties
            </p>
          </motion.div>
          <SearchFilter />
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex items-center justify-between mb-8">
          <p className="text-muted-foreground">
            Showing <span className="font-semibold text-foreground">{buyProperties.length}</span> properties
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {buyProperties.map((property, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              onClick={() => handlePropertyClick(property)}
            >
              <PropertyCard {...property} />
            </motion.div>
          ))}
        </div>
      </div>

      <PropertyDetail
        open={detailOpen}
        onOpenChange={setDetailOpen}
        property={selectedProperty}
      />
    </div>
  );
}
