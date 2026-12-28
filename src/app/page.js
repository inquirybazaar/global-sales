import AboutSection from "@/components/home/AboutSection";
import BrandsCategories from "@/components/home/BrandsCategories";
import FAQSection from "@/components/home/FAQSection";
import Hero from "@/components/home/Hero";
import HowWeWork from "@/components/home/HowWeWork";
import IndustriesSection from "@/components/home/IndustriesSection";
import OilSlider from "@/components/home/OilSlider";
import Testimonials from "@/components/home/Testimonials";
import WhyChooseUs from "@/components/home/WhyChooseUs";

export default function Home() {
  return (
    <>
      <Hero />
      <AboutSection />
      <OilSlider />
      <IndustriesSection />
      <WhyChooseUs />
      <BrandsCategories />
      <HowWeWork />
      <FAQSection />
      <Testimonials />
    </>
  );
}