import Navigation from "@/components/navigation";
import HeroSection from "@/components/hero-section";
import CommunityOverview from "@/components/community-overview";
import PropertyFeatures from "@/components/property-features";
import ParcelsMap from "@/components/parcels-map";
import SustainableLiving from "@/components/sustainable-living";
import OrganicFood from "@/components/organic-food";
import VideoGallery from "@/components/video-gallery";
import InvestmentSection from "@/components/investment-section";
import ContactSection from "@/components/contact-section";
import Footer from "@/components/footer";
import { useEffect } from "react";

export default function Home() {
  useEffect(() => {
    document.title = "Arbor Eden - Permaculture Community in Costa Rica | Sustainable Living & Land Investment";
    
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute("content", "Discover Arbor Eden, a sustainable permaculture community in Costa Rica's Monteverde Cloud Forest. Own your piece of paradise with 1.25+ acres featuring fish ponds, organic gardens, and eco-friendly living designed by renowned permaculturist Dan Halsey.");
    }
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <HeroSection />
      <CommunityOverview />
      <PropertyFeatures />
      <ParcelsMap />
      <SustainableLiving />
      <OrganicFood />
      <VideoGallery />
      <InvestmentSection />
      <ContactSection />
      <Footer />
    </div>
  );
}
