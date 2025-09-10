import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";

export default function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
    setIsMobileMenuOpen(false);
  };

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      isScrolled ? "bg-background/95 backdrop-blur-md shadow-sm" : "bg-transparent"
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center">
            <button 
              onClick={() => scrollToSection("home")}
              className="text-2xl font-serif font-bold text-primary hover:text-primary/80 transition-colors"
              data-testid="logo-arbor-eden"
            >
              Arbor Eden
            </button>
          </div>
          
          <div className="hidden md:flex items-center space-x-6">
            <a href="/" className="text-foreground hover:text-primary transition-colors duration-200 font-medium" data-testid="nav-home">Home</a>
            <a href="/about" className="text-foreground hover:text-primary transition-colors duration-200 font-medium" data-testid="nav-about">About</a>
            <a href="/dream" className="text-foreground hover:text-primary transition-colors duration-200 font-medium" data-testid="nav-dream">The Dream</a>
            <a href="/neighbourhood" className="text-foreground hover:text-primary transition-colors duration-200 font-medium" data-testid="nav-neighbourhood">Neighbourhood</a>
            <a href="/gallery" className="text-foreground hover:text-primary transition-colors duration-200 font-medium" data-testid="nav-gallery">Gallery</a>
            <a href="/blog" className="text-foreground hover:text-primary transition-colors duration-200 font-medium" data-testid="nav-blog">Blog</a>
            <button onClick={() => scrollToSection("contact")} className="text-foreground hover:text-primary transition-colors duration-200 font-medium" data-testid="nav-contact">Contact</button>
          </div>
          
          <div className="hidden md:block">
            <Button 
              onClick={() => scrollToSection("contact")} 
              className="bg-primary text-primary-foreground hover:bg-primary/90"
              data-testid="button-request-info"
            >
              Request Info
            </Button>
          </div>
          
          <div className="md:hidden">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              data-testid="button-mobile-menu"
            >
              {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </Button>
          </div>
        </div>
        
        {isMobileMenuOpen && (
          <div className="md:hidden bg-background border-t border-border">
            <div className="px-2 pt-2 pb-3 space-y-1">
              <a href="/" className="block w-full text-left px-3 py-2 text-foreground hover:text-primary transition-colors" data-testid="mobile-nav-home">Home</a>
              <a href="/about" className="block w-full text-left px-3 py-2 text-foreground hover:text-primary transition-colors" data-testid="mobile-nav-about">About</a>
              <a href="/dream" className="block w-full text-left px-3 py-2 text-foreground hover:text-primary transition-colors" data-testid="mobile-nav-dream">The Dream</a>
              <a href="/neighbourhood" className="block w-full text-left px-3 py-2 text-foreground hover:text-primary transition-colors" data-testid="mobile-nav-neighbourhood">Neighbourhood</a>
              <a href="/gallery" className="block w-full text-left px-3 py-2 text-foreground hover:text-primary transition-colors" data-testid="mobile-nav-gallery">Gallery</a>
              <a href="/blog" className="block w-full text-left px-3 py-2 text-foreground hover:text-primary transition-colors" data-testid="mobile-nav-blog">Blog</a>
              <button onClick={() => scrollToSection("contact")} className="block w-full text-left px-3 py-2 text-foreground hover:text-primary transition-colors" data-testid="mobile-nav-contact">Contact</button>
              <Button onClick={() => scrollToSection("contact")} className="w-full mt-4 bg-primary text-primary-foreground" data-testid="mobile-button-request-info">
                Request Info
              </Button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
