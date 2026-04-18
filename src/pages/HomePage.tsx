import { FeaturedCities } from "../components/ui/FeaturedCities";
import { FeaturedProperties } from "../components/ui/FeaturedProperties";
import { Hero } from "../components/ui/Hero";
import { Newsletter } from "../components/ui/Newsletter";
import { PropertyCategories } from "../components/ui/PropertyCategories";
import { Testimonials } from "../components/ui/Testimonials";
import { WhyChooseUs } from "../components/ui/WhyChooseUs";


export function HomePage() {
  return (
    <>
      <Hero/>
      <FeaturedProperties />
      <WhyChooseUs />
      <PropertyCategories />
      <FeaturedCities />
      <Testimonials />
      <Newsletter />
    </>
  );
}
