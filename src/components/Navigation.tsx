import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Menu, X, Download } from 'lucide-react';
import { Sheet, SheetContent, SheetTrigger } from './ui/sheet';
import { Button } from './ui/button';
const Navigation = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
  const handleLogoClick = () => {
    navigate('/');
    setIsOpen(false);
  };
  const handleNavClick = (path: string) => {
    navigate(path);
    setIsOpen(false);
    // Close mobile menu on navigation
    if (window.innerWidth < 768) {
      document.body.style.overflow = 'auto';
    }
  };
  const handleDownloadCV = () => {
    const cvUrl = '/cv.pdf';
    const link = document.createElement('a');
    link.href = cvUrl;
    link.download = 'Alexandre_Repetto_CV.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    setIsOpen(false);
  };
  // Toggle body scroll when mobile menu is open/closed
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }
    
    return () => {
      document.body.style.overflow = 'auto';
    };
  }, [isOpen]);
  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-background/80 backdrop-blur-sm border-b border-border' : ''}`}>
      <div className="container mx-auto px-6 py-6">
        <div className="flex justify-between items-center">
          <button 
            onClick={handleLogoClick} 
            className="tracking-wider hover:text-muted-foreground transition-colors duration-300 md:text-base text-sm font-normal"
            aria-label="Home"
          >
            ALEXANDRE REPETTO
          </button>
          
          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <button 
              onClick={() => handleNavClick('/about')} 
              className="text-muted-foreground hover:text-foreground transition-colors duration-300"
              aria-label="About"
            >
              About
            </button>
            <button 
              onClick={() => handleNavClick('/work')} 
              className="text-muted-foreground hover:text-foreground transition-colors duration-300"
              aria-label="Work"
            >
              Work
            </button>
            <button 
              onClick={handleDownloadCV}
              className="px-4 py-2 border border-foreground rounded-md text-sm hover:bg-foreground hover:text-background transition-colors duration-300 flex items-center gap-2"
              aria-label="Download CV"
            >
              <Download className="h-4 w-4" />
              CV
            </button>
          </div>

          {/* Mobile Navigation */}
          <div className="md:hidden">
            <Sheet open={isOpen} onOpenChange={setIsOpen}>
              <SheetTrigger asChild>
                <Button 
                  variant="ghost" 
                  size="icon"
                  aria-label="Open menu"
                >
                  {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-[300px] sm:w-[400px] p-0">
                <div className="flex flex-col items-start h-full p-6">
                  <button 
                    onClick={handleLogoClick} 
                    className="text-lg font-light tracking-wider hover:text-muted-foreground transition-colors duration-300 mb-12"
                    aria-label="Home"
                  >
                    ALEXANDRE REPETTO
                  </button>
                  <div className="flex flex-col space-y-6 w-full">
                    <button 
                      onClick={() => handleNavClick('/about')} 
                      className="text-2xl font-light text-left py-3 border-b border-border/50 w-full hover:text-foreground transition-colors duration-200"
                      aria-label="About"
                    >
                      About
                    </button>
                    <button 
                      onClick={() => handleNavClick('/work')} 
                      className="text-2xl font-light text-left py-3 border-b border-border/50 w-full hover:text-foreground transition-colors duration-200"
                      aria-label="Work"
                    >
                      Work
                    </button>
                  </div>

                  <div className="mt-auto w-full pt-8 border-t border-border/50">
                    <button
                      onClick={handleDownloadCV}
                      className="w-full py-3 px-4 border border-foreground rounded-md flex items-center justify-center gap-2 hover:bg-foreground hover:text-background transition-colors duration-300"
                      aria-label="Download CV"
                    >
                      <Download className="h-4 w-4" />
                      Download CV
                    </button>
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;