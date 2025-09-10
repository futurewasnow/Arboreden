import { Button } from "@/components/ui/button";
import { Play } from "lucide-react";

export default function VideoGallery() {
  const scrollToContact = () => {
    const element = document.getElementById("contact");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="videos" className="py-20 bg-muted">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-primary mb-6" data-testid="videos-title">
            Experience Arbor Eden
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto" data-testid="videos-subtitle">
            See our community in action through these authentic videos showcasing life at Arbor Eden
          </p>
        </div>
        
        <div className="grid lg:grid-cols-2 gap-8">
          <div className="bg-card p-6 rounded-2xl shadow-lg" data-testid="video-card-1">
            <h3 className="text-2xl font-semibold text-foreground mb-4" data-testid="video-title-1">
              Living the Dream
            </h3>
            <div className="aspect-video rounded-lg overflow-hidden mb-4">
              <iframe 
                src="https://www.youtube.com/embed/2zwxo1486dQ" 
                title="Sustainable Community Arbor Eden | Costa Rica - Living The Dream!" 
                className="w-full h-full"
                frameBorder="0" 
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                allowFullScreen
                data-testid="iframe-video-1"
              />
            </div>
            <p className="text-muted-foreground" data-testid="video-description-1">
              Discover what makes Arbor Eden special through this comprehensive tour of our sustainable community and its features.
            </p>
          </div>
          
          <div className="bg-card p-6 rounded-2xl shadow-lg" data-testid="video-card-2">
            <h3 className="text-2xl font-semibold text-foreground mb-4" data-testid="video-title-2">
              Lot 15 Showcase
            </h3>
            <div className="aspect-video rounded-lg overflow-hidden mb-4 bg-muted flex items-center justify-center">
              <div className="text-center">
                <Play className="text-primary h-16 w-16 mb-4 mx-auto" />
                <p className="text-muted-foreground" data-testid="video-placeholder-text">
                  Arbor Eden Cr - Lot 15
                </p>
              </div>
            </div>
            <p className="text-muted-foreground" data-testid="video-description-2">
              Take a detailed look at one of our available parcels and see the potential for your future home.
            </p>
          </div>
        </div>
        
        <div className="text-center mt-12">
          <Button 
            onClick={scrollToContact}
            className="bg-primary text-primary-foreground hover:bg-primary/90"
            data-testid="button-virtual-tour"
          >
            Schedule a Virtual Tour
          </Button>
        </div>
      </div>
    </section>
  );
}
