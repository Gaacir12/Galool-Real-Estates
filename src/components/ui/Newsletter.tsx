import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { motion } from "motion/react";
import { Mail } from "lucide-react";

export function Newsletter() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-primary/10 to-accent/10">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-6">
            <Mail className="w-8 h-8 text-white" />
          </div>
          <h2 className="text-4xl font-bold text-foreground mb-4">Subscribe to Our Newsletter</h2>
          <p className="text-muted-foreground text-lg mb-8 max-w-2xl mx-auto">
            Stay updated with the latest property listings, market insights, and exclusive offers
            delivered straight to your inbox
          </p>
          <div className="flex flex-col sm:flex-row gap-4 max-w-xl mx-auto">
            <Input
              type="email"
              placeholder="Enter your email address"
              className="flex-1 h-12 bg-card"
            />
            <Button size="lg" className="bg-primary hover:bg-primary/90 h-12 px-8">
              Subscribe
            </Button>
          </div>
          <p className="text-sm text-muted-foreground mt-4">
            We respect your privacy. Unsubscribe at any time.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
