import { Button } from "@/components/ui/button";

export default function ParcelsMap() {
  const handleParcelInquiry = () => {
    const element = document.getElementById("contact");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="parcels" className="py-20 bg-card">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-primary mb-6" data-testid="parcels-title">
            Available Parcels
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto" data-testid="parcels-description">
            Explore our interactive map to find your perfect homesite. Each parcel is uniquely positioned to maximize privacy, views, and natural features.
          </p>
        </div>
        
        <div className="bg-muted p-8 rounded-2xl shadow-lg">
          <div className="text-center mb-8">
            <p className="text-lg text-muted-foreground mb-4" data-testid="parcels-phase-info">
              Phase One features 21 carefully planned quintas, with future expansion to 80 total homesites
            </p>
            <div className="flex flex-wrap justify-center gap-4 mb-8">
              <div className="flex items-center" data-testid="legend-available">
                <div className="w-4 h-4 bg-green-500 rounded mr-2"></div>
                <span className="text-sm">Available</span>
              </div>
              <div className="flex items-center" data-testid="legend-reserved">
                <div className="w-4 h-4 bg-yellow-500 rounded mr-2"></div>
                <span className="text-sm">Reserved</span>
              </div>
              <div className="flex items-center" data-testid="legend-sold">
                <div className="w-4 h-4 bg-red-500 rounded mr-2"></div>
                <span className="text-sm">Sold</span>
              </div>
            </div>
          </div>
          
          <div className="text-center">
            <img 
              src="https://arboredencr.com/wp-content/uploads/2015/11/mapa-arbor-eden.jpg" 
              alt="Arbor Eden Parcels Map" 
              className="max-w-full h-auto rounded-lg shadow-lg mx-auto"
              data-testid="img-parcels-map"
            />
          </div>
          
          <div className="text-center mt-8">
            <p className="text-lg text-muted-foreground mb-6" data-testid="parcels-inquiry-text">
              Interested in a specific parcel? Our team can provide detailed information, pricing, and site visits.
            </p>
            <Button 
              onClick={handleParcelInquiry}
              className="bg-primary text-primary-foreground hover:bg-primary/90"
              data-testid="button-request-parcel-info"
            >
              Request Parcel Information
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
