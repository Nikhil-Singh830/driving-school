import Hero from "@/components/sections/Hero";
import AboutSection from "@/components/sections/AboutSection";
import WhyChooseUs from "@/components/sections/WhyChooseUs";
import ProcessSection from "@/components/sections/ProcessSection";
import ServicesSection from "@/components/sections/ServicesSection";
import CoursesSection from "@/components/sections/CoursesSection";
import InstructorsSection from "@/components/sections/InstructorsSection";
import GallerySection from "@/components/sections/GallerySection";
import TestimonialsSection from "@/components/sections/TestimonialsSection";
import FAQSection from "@/components/sections/FAQSection";
import CTABanner from "@/components/sections/CTABanner";
import CoursesHero from "@/components/sections/CoursesHero";

export const metadata = {
  title: "Kanha Driving School | Best Driving School in Jaipur",
  description:
    "Kanha Driving School — Jaipur's #1 RTO-certified driving school. Learn to drive with certified instructors, modern dual-control cars, and flexible schedules. Enroll today!",
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <AboutSection />
      <WhyChooseUs />
      {/* <ProcessSection /> */}
      <ServicesSection limit={3} />
      <CoursesHero />
      {/* <InstructorsSection /> */}
      {/* <GallerySection limit={6} /> */}
      <TestimonialsSection />
      <FAQSection />
      <CTABanner />
    </>
  );
}
