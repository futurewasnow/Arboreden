import Navigation from "@/components/navigation";
import Footer from "@/components/footer";
import { Button } from "@/components/ui/button";
import { Play, Download, Share } from "lucide-react";
import { useEffect } from "react";

export default function Gallery() {
  useEffect(() => {
    document.title = "Gallery - Photos & Videos of Arbor Eden Community | Costa Rica";
    
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute("content", "Explore our photo and video gallery showcasing life at Arbor Eden permaculture community in Costa Rica. See the beautiful landscapes, sustainable homes, and community activities.");
    }
  }, []);

  const scrollToContact = () => {
    window.location.href = "/#contact";
  };

  const photoCategories = [
    {
      title: "Community Landscapes",
      images: [
        {
          src: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600",
          alt: "Sunrise over Arbor Eden community with cloud forest backdrop",
          caption: "Sunrise over our beautiful community"
        },
        {
          src: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600",
          alt: "Aerial view of sustainable community layout",
          caption: "Aerial view of our master-planned community"
        },
        {
          src: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600",
          alt: "Lush green valleys surrounding Arbor Eden",
          caption: "The pristine valleys that surround us"
        }
      ]
    },
    {
      title: "Sustainable Living",
      images: [
        {
          src: "https://images.unsplash.com/photo-1518837695005-2083093ee35b?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600",
          alt: "Modern eco-friendly home with solar panels",
          caption: "Sustainable architecture in harmony with nature"
        },
        {
          src: "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600",
          alt: "Organic farming techniques with raised beds",
          caption: "Our productive organic gardens"
        },
        {
          src: "https://images.unsplash.com/photo-1586592707227-0928ed1a3d5c?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600",
          alt: "Permaculture garden with diverse crops",
          caption: "Permaculture in action"
        }
      ]
    },
    {
      title: "Wildlife & Nature",
      images: [
        {
          src: "https://images.unsplash.com/photo-1544735716-392fe2489ffa?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600",
          alt: "Colorful toucan in the cloud forest",
          caption: "Local wildlife thrives in our community"
        },
        {
          src: "https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600",
          alt: "Misty cloud forest canopy",
          caption: "The magical cloud forest canopy"
        },
        {
          src: "https://images.unsplash.com/photo-1571104508999-893933ded431?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600",
          alt: "Dense tropical forest with morning mist",
          caption: "Morning mist through the forest"
        }
      ]
    }
  ];

  const videos = [
    {
      title: "Arbor Eden - Living the Dream",
      embedId: "2zwxo1486dQ",
      description: "Experience life at Arbor Eden through this comprehensive tour of our sustainable community.",
      thumbnail: "https://img.youtube.com/vi/2zwxo1486dQ/maxresdefault.jpg"
    },
    {
      title: "Property Tour - Lot 15",
      embedId: null,
      description: "Take a detailed look at one of our available parcels and see the potential for your future home.",
      thumbnail: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=450"
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      {/* Hero Section */}
      <section className="pt-24 pb-16 bg-gradient-to-br from-primary/10 to-secondary/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-5xl md:text-6xl font-serif font-bold text-primary mb-6" data-testid="gallery-hero-title">
              Gallery
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed" data-testid="gallery-hero-subtitle">
              Explore the beauty of Arbor Eden through our collection of photos and videos showcasing life in our sustainable permaculture community
            </p>
          </div>
        </div>
      </section>

      {/* Video Gallery */}
      <section className="py-20 bg-card">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-primary mb-6" data-testid="videos-section-title">
              Community Videos
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto" data-testid="videos-section-subtitle">
              Watch authentic videos showcasing life at Arbor Eden and the beauty of our location
            </p>
          </div>
          
          <div className="grid lg:grid-cols-2 gap-8">
            {videos.map((video, index) => (
              <div key={index} className="bg-muted p-6 rounded-2xl shadow-lg" data-testid={`video-card-${index}`}>
                <h3 className="text-2xl font-semibold text-foreground mb-4" data-testid={`video-title-${index}`}>
                  {video.title}
                </h3>
                <div className="aspect-video rounded-lg overflow-hidden mb-4">
                  {video.embedId ? (
                    <iframe 
                      src={`https://www.youtube.com/embed/${video.embedId}`}
                      title={video.title}
                      className="w-full h-full"
                      frameBorder="0" 
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                      allowFullScreen
                      data-testid={`iframe-video-${index}`}
                    />
                  ) : (
                    <div 
                      className="w-full h-full bg-cover bg-center flex items-center justify-center relative"
                      style={{ backgroundImage: `url(${video.thumbnail})` }}
                      data-testid={`video-thumbnail-${index}`}
                    >
                      <div className="absolute inset-0 bg-black/30"></div>
                      <Play className="text-white h-16 w-16 relative z-10" />
                      <span className="absolute bottom-4 left-4 bg-black/70 text-white px-2 py-1 rounded text-sm">
                        Coming Soon
                      </span>
                    </div>
                  )}
                </div>
                <p className="text-muted-foreground" data-testid={`video-description-${index}`}>
                  {video.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Photo Gallery */}
      <section className="py-20 bg-muted">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-primary mb-6" data-testid="photos-section-title">
              Photo Gallery
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto" data-testid="photos-section-subtitle">
              Beautiful imagery capturing the essence of sustainable living at Arbor Eden
            </p>
          </div>

          {photoCategories.map((category, categoryIndex) => (
            <div key={categoryIndex} className="mb-16" data-testid={`photo-category-${categoryIndex}`}>
              <h3 className="text-2xl font-semibold text-foreground mb-8 text-center" data-testid={`category-title-${categoryIndex}`}>
                {category.title}
              </h3>
              <div className="grid md:grid-cols-3 gap-6">
                {category.images.map((image, imageIndex) => (
                  <div 
                    key={imageIndex} 
                    className="group relative overflow-hidden rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300"
                    data-testid={`photo-card-${categoryIndex}-${imageIndex}`}
                  >
                    <img 
                      src={image.src}
                      alt={image.alt}
                      className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
                      data-testid={`photo-image-${categoryIndex}-${imageIndex}`}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <div className="absolute bottom-4 left-4 right-4">
                        <p className="text-white text-sm font-medium" data-testid={`photo-caption-${categoryIndex}-${imageIndex}`}>
                          {image.caption}
                        </p>
                      </div>
                      <div className="absolute top-4 right-4 flex gap-2">
                        <button className="p-2 bg-white/20 rounded-full hover:bg-white/30 transition-colors" data-testid={`photo-share-${categoryIndex}-${imageIndex}`}>
                          <Share className="h-4 w-4 text-white" />
                        </button>
                        <button className="p-2 bg-white/20 rounded-full hover:bg-white/30 transition-colors" data-testid={`photo-download-${categoryIndex}-${imageIndex}`}>
                          <Download className="h-4 w-4 text-white" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Community Map */}
      <section className="py-20 bg-card">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-primary mb-6" data-testid="map-section-title">
              Community Map
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto mb-8" data-testid="map-section-subtitle">
              Explore the layout of Arbor Eden and see where your future home could be located
            </p>
          </div>
          
          <div className="bg-muted p-8 rounded-2xl shadow-lg">
            <div className="text-center mb-8">
              <div className="flex flex-wrap justify-center gap-4 mb-8">
                <div className="flex items-center" data-testid="map-legend-available">
                  <div className="w-4 h-4 bg-green-500 rounded mr-2"></div>
                  <span className="text-sm">Available</span>
                </div>
                <div className="flex items-center" data-testid="map-legend-reserved">
                  <div className="w-4 h-4 bg-yellow-500 rounded mr-2"></div>
                  <span className="text-sm">Reserved</span>
                </div>
                <div className="flex items-center" data-testid="map-legend-sold">
                  <div className="w-4 h-4 bg-red-500 rounded mr-2"></div>
                  <span className="text-sm">Sold</span>
                </div>
              </div>
            </div>
            
            <div className="text-center">
              <img 
                src="https://arboredencr.com/wp-content/uploads/2015/11/mapa-arbor-eden.jpg" 
                alt="Arbor Eden Community Master Plan Map" 
                className="max-w-full h-auto rounded-lg shadow-lg mx-auto"
                data-testid="community-map-image"
              />
            </div>
            
            <div className="text-center mt-8">
              <p className="text-lg text-muted-foreground mb-6" data-testid="map-inquiry-text">
                Interested in a specific parcel? Contact us for detailed information, pricing, and site visits.
              </p>
              <Button 
                onClick={scrollToContact}
                className="bg-primary text-primary-foreground hover:bg-primary/90"
                data-testid="button-request-map-info"
              >
                Request Detailed Parcel Information
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary text-primary-foreground">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-serif font-bold mb-6" data-testid="gallery-cta-title">
            Ready to See More?
          </h2>
          <p className="text-xl mb-8 text-primary-foreground/90" data-testid="gallery-cta-description">
            Schedule a virtual tour or visit us in person to experience the beauty of Arbor Eden firsthand. Our team is ready to show you your future home in paradise.
          </p>
          <Button 
            onClick={scrollToContact}
            className="bg-accent text-accent-foreground hover:bg-accent/90 text-lg px-8 py-4"
            data-testid="button-schedule-tour"
          >
            Schedule Your Tour
          </Button>
        </div>
      </section>

      <Footer />
    </div>
  );
}