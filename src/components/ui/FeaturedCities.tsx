import { Card } from "../ui/card";
import { motion } from "motion/react";
import { MapPin } from "lucide-react";

const cities = [
  {
    name: "Los Angeles",
    properties: 1240,
    image: "https://images.unsplash.com/photo-1534190239940-9ba8944ea261?q=80&w=800",
  },
  {
    name: "New York",
    properties: 2150,
    image: "https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?q=80&w=800",
  },
  {
    name: "Miami",
    properties: 890,
    image: "https://images.unsplash.com/photo-1506966953602-c20cc11f75e3?q=80&w=800",
  },
  {
    name: "Chicago",
    properties: 1560,
    image: "https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?q=80&w=800",
  },
];

export function FeaturedCities() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-background">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold text-foreground mb-4">Explore by Location</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Discover properties in the most sought-after cities
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {cities.map((city, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -8 }}
            >
              <Card className="overflow-hidden cursor-pointer group">
                <div className="relative h-64 object-cover">
                  <img
                    src={city.image}
                    alt={city.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent"></div>
                  <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                    <div className="flex items-center gap-2 mb-2">
                      <MapPin className="w-5 h-5" />
                      <h3 className="text-2xl font-bold">{city.name}</h3>
                    </div>
                    <p className="text-white/90">{city.properties} Properties</p>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
