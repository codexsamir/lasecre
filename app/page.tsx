import { Navbar } from "@/components/sections/navbar";
import { HeroSection } from "@/components/sections/hero";
import { TrustSection } from "@/components/sections/trust";
import { FeaturesSection } from "@/components/sections/features";
import { ServicesOverview } from "@/components/sections/services-overview";
import { TestimonialsSection } from "@/components/sections/testimonials";
import { CTASection } from "@/components/sections/cta";
import { NewsletterSection } from "@/components/sections/newsletter";
import { Footer } from "@/components/sections/footer";

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main className="bg-brand-background">
        <HeroSection />
        <TrustSection />
        <FeaturesSection />
        <ServicesOverview />
        <TestimonialsSection />
        <CTASection />
        <NewsletterSection />
      </main>
      <Footer />
    </>
  );
}
