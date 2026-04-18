
import { motion } from "motion/react";
import { useState } from "react";
import { SearchFilter } from "../components/ui/SearchFilter";
import { PropertyCard } from "../components/ui/PropertyCard";
import { PropertyDetail } from "../components/ui/PropertyDetail";


const rentProperties = [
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
    image: "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?q=80&w=800",
    title: "Urban Loft Studio",
    price: "$2,800/mo",
    location: "San Francisco, CA",
    bedrooms: 1,
    bathrooms: 1,
    sqft: 950,
    type: "Rent" as const,
  },
  {
    image: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?q=80&w=800",
    title: "Luxury Condo",
    price: "$5,200/mo",
    location: "Chicago, IL",
    bedrooms: 3,
    bathrooms: 3,
    sqft: 2400,
    type: "Rent" as const,
  },
  {
    image: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?q=80&w=800",
    title: "Modern Townhouse",
    price: "$3,800/mo",
    location: "Seattle, WA",
    bedrooms: 4,
    bathrooms: 3,
    sqft: 2800,
    type: "Rent" as const,
  },
  {
    image: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?q=80&w=800",
    title: "Cozy Apartment",
    price: "$2,400/mo",
    location: "Portland, OR",
    bedrooms: 2,
    bathrooms: 1,
    sqft: 1200,
    type: "Rent" as const,
  },
];

export function RentPage() {
  const [selectedProperty, setSelectedProperty] = useState<typeof rentProperties[0] | null>(null);
  const [detailOpen, setDetailOpen] = useState(false);

  const handlePropertyClick = (property: typeof rentProperties[0]) => {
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
            <h1 className="text-5xl font-bold text-foreground mb-4">Properties for Rent</h1>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Find your perfect rental property from our curated selection
            </p>
          </motion.div>
          <SearchFilter />
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex items-center justify-between mb-8">
          <p className="text-muted-foreground">
            Showing <span className="font-semibold text-foreground">{rentProperties.length}</span> properties
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {rentProperties.map((property, index) => (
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
