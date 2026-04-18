import { Button } from "../ui/button";
import { motion } from "motion/react";
import { CheckCircle } from "lucide-react";

const achievements = [
  "15+ Years of Excellence",
  "10,000+ Happy Clients",
  "5,000+ Properties Sold",
  "50+ Expert Agents",
];

export function AboutSection() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-background">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="relative h-[500px] rounded-2xl overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1560518883-ce09059eeffa?q=80&w=800"
                alt="About Golal Estates"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl font-bold text-foreground mb-6">About Golal Estates</h2>
            <p className="text-muted-foreground text-lg mb-6">
              We are a premier real estate agency dedicated to helping you find your dream property.
              With over 15 years of experience in the industry, we have built a reputation for
              excellence, integrity, and outstanding customer service.
            </p>
            <p className="text-muted-foreground text-lg mb-8">
              Our team of expert agents is committed to understanding your unique needs and guiding
              you through every step of the buying, selling, or renting process. We combine market
              expertise with personalized attention to deliver results that exceed expectations.
            </p>

            <div className="grid grid-cols-2 gap-4 mb-8">
              {achievements.map((achievement, index) => (
                <div key={index} className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-primary mt-1 flex-shrink-0" />
                  <span className="text-foreground font-medium">{achievement}</span>
                </div>
              ))}
            </div>

            <Button size="lg" className="bg-primary hover:bg-primary/90">
              Learn More About Us
            </Button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
