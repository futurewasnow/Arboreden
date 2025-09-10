import { Button } from "@/components/ui/button";
import { Play } from "lucide-react";

export default function HeroSection() {
  const scrollToParcels = () => {
    const element = document.getElementById("parcels");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const scrollToVideos = () => {
    const element = document.getElementById("videos");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section 
      id="home" 
      className="relative min-h-screen flex items-center justify-center bg-cover bg-center bg-fixed"
      style={{
        backgroundImage: `linear-gradient(rgba(45, 91, 61, 0.4), rgba(45, 91, 61, 0.4)), url('https://images.unsplash.com/photo-1606146485555-dd51a3485abd?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1920&h=1080')`
      }}
    >
      <div className="absolute inset-0 bg-gradient-to-b from-primary/20 to-primary/40"></div>
      <div className="relative z-10 text-center text-white max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-5xl md:text-7xl font-serif font-bold mb-6 leading-tight" data-testid="hero-title">
          Welcome to Arbor Eden
        </h1>
        <p className="text-xl md:text-2xl mb-4 font-light" data-testid="hero-subtitle">
          A New Kind of Community
        </p>
        <p className="text-lg md:text-xl mb-8 max-w-3xl mx-auto leading-relaxed" data-testid="hero-description">
          Discover sustainable living in Costa Rica's Monteverde Cloud Forest. Own your piece of paradise in a permaculture community designed by renowned expert Dan Halsey.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button 
            onClick={scrollToParcels}
            size="lg"
            className="bg-accent text-accent-foreground hover:bg-accent/90 text-lg font-semibold px-8 py-4 h-auto transition-all duration-300 hover:scale-105"
            data-testid="button-view-parcels"
          >
            View Available Parcels
          </Button>
          <Button 
            onClick={scrollToVideos}
            variant="outline"
            size="lg"
            className="border-2 border-white/90 text-white bg-black/20 hover:bg-white hover:text-primary text-lg font-semibold px-8 py-4 h-auto transition-all duration-300 backdrop-blur-sm"
            data-testid="button-watch-video"
          >
            <Play className="mr-2 h-5 w-5" />
            Watch Community Video
          </Button>
        </div>
      </div>
    </section>
  );
}
