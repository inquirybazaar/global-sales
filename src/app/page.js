import AboutSection from "@/components/home/AboutSection";
import BrandsCategories from "@/components/home/BrandsCategories";
import FAQSection from "@/components/home/FAQSection";
import Hero from "@/components/home/Hero";
import HowWeWork from "@/components/home/HowWeWork";
import IndustriesSection from "@/components/home/IndustriesSection";
import ScrollVideoSection from "@/components/home/IndustryScroll";
import OilSlider from "@/components/home/OilSlider";
import OurBestSeller from "@/components/home/OurBestSeller";
import StatsMarquee from "@/components/home/StatsMarquee";
import Testimonials from "@/components/home/Testimonials";
import WhyChooseUs from "@/components/home/WhyChooseUs";

export default function Home() {
  return (
    <>
      <Hero />
      <AboutSection />
      <StatsMarquee />
      <OilSlider />
      <IndustriesSection />
      <OurBestSeller />
      <BrandsCategories />
      <WhyChooseUs />
      <ScrollVideoSection />
      <HowWeWork />
      <FAQSection />
      <Testimonials />
    </>
  );
}