import { HeroSection } from "@/components/home/HeroSection";
import { ProjectsSection } from "@/components/home/ProjectsSection";
import { ServicesSection } from "@/components/home/ServicesSection";
import { ProductsSection } from "@/components/home/ProductsSection";
import { WhyChooseUsSection } from "@/components/home/WhyChooseUsSection";
import { TestimonialsSection } from "@/components/home/TestimonialsSection";
import { FaqSection } from "@/components/home/FaqSection";
import { BlogsSection } from "@/components/home/BlogsSection";
import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";

export default function HomePage() {
  return (
    <main className="flex min-h-screen w-full flex-col bg-[#fdfdfd]">
      <HeroSection />
      <ProjectsSection />
      <ServicesSection />
      <ProductsSection />
      <WhyChooseUsSection />
      <TestimonialsSection />
      <FaqSection />
      <BlogsSection />
      <ContactSection />
      <Footer />
    </main>
  );
}
