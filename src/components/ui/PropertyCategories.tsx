import { Card, CardContent } from "../ui/card";
import { Building2, Home, Briefcase, Trees } from "lucide-react";
import { motion } from "motion/react";

const categories = [
  {
    icon: Home,
    title: "Apartments",
    description: "Modern living spaces in prime locations",
    count: "850+ Properties",
  },
  {
    icon: Building2,
    title: "Villas",
    description: "Luxurious standalone homes with premium amenities",
    count: "420+ Properties",
  },
  {
    icon: Briefcase,
    title: "Offices",
    description: "Commercial spaces for your business needs",
    count: "320+ Properties",
  },
  {
    icon: Trees,
    title: "Land",
    description: "Investment opportunities and development plots",
    count: "180+ Properties",
  },
];

export function PropertyCategories() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-muted/30">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold text-foreground mb-4">Property Categories</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Browse properties by type to find exactly what you're looking for
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {categories.map((category, index) => {
            const Icon = category.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ y: -8 }}
              >
                <Card className="cursor-pointer group hover:shadow-xl transition-all duration-300">
                  <CardContent className="pt-8 pb-8 text-center">
                    <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-primary/20 transition-colors">
                      <Icon className="w-10 h-10 text-primary" />
                    </div>
                    <h3 className="font-semibold text-xl mb-2">{category.title}</h3>
                    <p className="text-muted-foreground mb-3">{category.description}</p>
                    <p className="text-primary font-medium">{category.count}</p>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
