import HeroSection from "@/components/HeroSection";
import ProblemsScrollytelling from "@/components/ProblemsScrollytelling";
import SolutionSection from "@/components/SolutionSection";
import AppSection from "@/components/AppSection";
import NeeroHardwareSection from "@/components/NeeroHardwareSection";
import PricingSection from "@/components/PricingSection";
import WelfareSection from "@/components/WelfareSection";
import CTASection from "@/components/CTASection";
import Footer from "@/components/Footer";
import Navigation from "@/components/Navigation";

export default function Home() {
  return (
    <div className="min-h-screen">
      <Navigation transparentOnDark={true} />
      <main>
        <HeroSection />
        <ProblemsScrollytelling />
        <SolutionSection />
        <AppSection />
        <NeeroHardwareSection />
        <WelfareSection />
        <PricingSection />
        <CTASection />
      </main>
      <Footer />
    </div>
  );
}
