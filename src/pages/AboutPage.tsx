
import { Card, CardContent } from "../components/ui/card";
import { motion } from "motion/react";
import { Target, Eye, Award, Users } from "lucide-react";
import { AboutSection } from "../components/ui/AboutSection";
import { WhyChooseUs } from "../components/ui/WhyChooseUs";

const team = [
  {
    name: "Sarah Mitchell",
    role: "CEO & Founder",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400",
    bio: "25 years of real estate expertise",
  },
  {
    name: "David Chen",
    role: "Head of Sales",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400",
    bio: "Closed over $500M in transactions",
  },
  {
    name: "Emily Rodriguez",
    role: "Marketing Director",
    image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400",
    bio: "Award-winning marketing strategist",
  },
  {
    name: "James Wilson",
    role: "Operations Manager",
    image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400",
    bio: "Streamlining excellence since 2015",
  },
];

const values = [
  {
    icon: Target,
    title: "Our Mission",
    description:
      "To provide exceptional real estate services that exceed client expectations and transform the home buying experience into a seamless journey.",
  },
  {
    icon: Eye,
    title: "Our Vision",
    description:
      "To be the most trusted and innovative real estate agency, setting new standards for excellence and customer satisfaction in the industry.",
  },
  {
    icon: Award,
    title: "Our Values",
    description:
      "Integrity, transparency, and dedication to client success guide everything we do. We believe in building lasting relationships based on trust.",
  },
  {
    icon: Users,
    title: "Our Team",
    description:
      "A diverse group of passionate professionals committed to helping you find not just a house, but a home where memories are made.",
  },
];

export function AboutPage() {
  return (
    <div className="min-h-screen">
      <div className="bg-gradient-to-r from-primary/10 to-accent/10 py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-5xl font-bold text-foreground mb-6">About Golal Estates</h1>
            <p className="text-muted-foreground text-xl leading-relaxed">
              For over 15 years, we've been helping people find their perfect homes and make their
              real estate dreams come true. Our commitment to excellence and personalized service
              has made us a trusted name in the industry.
            </p>
          </motion.div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20">
          {values.map((value, index) => {
            const Icon = value.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Card className="h-full hover:shadow-lg transition-shadow">
                  <CardContent className="pt-8 pb-8">
                    <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-6">
                      <Icon className="w-8 h-8 text-primary" />
                    </div>
                    <h3 className="text-2xl font-semibold mb-4">{value.title}</h3>
                    <p className="text-muted-foreground leading-relaxed">{value.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </div>

      <AboutSection />
      <WhyChooseUs />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold text-foreground mb-4">Meet Our Leadership Team</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Experienced professionals dedicated to your success
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {team.map((member, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <Card className="text-center hover:shadow-lg transition-shadow overflow-hidden">
                <div className="aspect-square overflow-hidden">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
                  />
                </div>
                <CardContent className="pt-6 pb-6">
                  <h3 className="font-semibold text-xl mb-1">{member.name}</h3>
                  <p className="text-primary font-medium mb-2">{member.role}</p>
                  <p className="text-sm text-muted-foreground">{member.bio}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
