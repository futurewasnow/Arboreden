export default function Footer() {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <footer className="bg-foreground text-background py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          <div>
            <div className="text-2xl font-serif font-bold text-accent mb-4" data-testid="footer-logo">
              Arbor Eden
            </div>
            <p className="text-background/80 leading-relaxed" data-testid="footer-description">
              A sustainable permaculture community in Costa Rica's Monteverde Cloud Forest region, designed for self-sufficient living and environmental harmony.
            </p>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold mb-4" data-testid="footer-links-title">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <button 
                  onClick={() => scrollToSection("community")} 
                  className="text-background/80 hover:text-accent transition-colors duration-200"
                  data-testid="footer-link-community"
                >
                  Community
                </button>
              </li>
              <li>
                <button 
                  onClick={() => scrollToSection("parcels")} 
                  className="text-background/80 hover:text-accent transition-colors duration-200"
                  data-testid="footer-link-parcels"
                >
                  Available Parcels
                </button>
              </li>
              <li>
                <button 
                  onClick={() => scrollToSection("sustainable")} 
                  className="text-background/80 hover:text-accent transition-colors duration-200"
                  data-testid="footer-link-sustainable"
                >
                  Sustainable Living
                </button>
              </li>
              <li>
                <button 
                  onClick={() => scrollToSection("videos")} 
                  className="text-background/80 hover:text-accent transition-colors duration-200"
                  data-testid="footer-link-videos"
                >
                  Videos
                </button>
              </li>
              <li>
                <button 
                  onClick={() => scrollToSection("contact")} 
                  className="text-background/80 hover:text-accent transition-colors duration-200"
                  data-testid="footer-link-contact"
                >
                  Contact
                </button>
              </li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold mb-4" data-testid="footer-resources-title">Resources</h3>
            <ul className="space-y-2">
              <li>
                <a 
                  href="http://southwoodscenter.com/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-background/80 hover:text-accent transition-colors duration-200"
                  data-testid="footer-link-dan-halsey"
                >
                  Dan Halsey - Permaculture Designer
                </a>
              </li>
              <li>
                <button className="text-background/80 hover:text-accent transition-colors duration-200" data-testid="footer-link-organic">
                  Organic Food Benefits
                </button>
              </li>
              <li>
                <button className="text-background/80 hover:text-accent transition-colors duration-200" data-testid="footer-link-guide">
                  Sustainable Living Guide
                </button>
              </li>
              <li>
                <button className="text-background/80 hover:text-accent transition-colors duration-200" data-testid="footer-link-investment">
                  Investment Information
                </button>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-background/20 pt-8 text-center">
          <p className="text-background/60" data-testid="footer-copyright">
            Copyright 2024 Arbor Eden. All rights reserved. | Email: info@arboredencr.com
          </p>
        </div>
      </div>
    </footer>
  );
}
