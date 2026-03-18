import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Droplet, Menu, X } from "lucide-react";
import { useState } from "react";

export default function Navigation() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <Link href="/">
          <a className="flex items-center gap-2 text-xl md:text-2xl font-bold text-accent hover:opacity-80 transition-opacity">
            <img src="https://d2xsxph8kpxj0f.cloudfront.net/310519663445331416/V7NvZz6AHxsYtVpbJF54rB/IMG_7860_3336ce51.JPG" alt="Pressure Bros" className="w-8 md:w-10 h-8 md:h-10" />
            <span className="hidden sm:inline">Pressure Bros</span>
          </a>
        </Link>

        <nav className="hidden md:flex items-center gap-8">
          <Link href="/">
            <a className="text-foreground hover:text-accent transition-colors font-medium">Home</a>
          </Link>
          <Link href="/services">
            <a className="text-foreground hover:text-accent transition-colors font-medium">Services</a>
          </Link>
          <Link href="/about">
            <a className="text-foreground hover:text-accent transition-colors font-medium">About</a>
          </Link>
          <Link href="/contact">
            <a className="text-foreground hover:text-accent transition-colors font-medium">Contact</a>
          </Link>
        </nav>

        <div className="flex items-center gap-4">
          <Link href="/contact">
            <Button className="hidden sm:block bg-accent text-accent-foreground hover:bg-accent/90 text-sm">
              Jetzt Termin sichern
            </Button>
          </Link>
          
          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden text-foreground hover:text-accent transition-colors"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-card border-t border-border">
          <nav className="container mx-auto px-4 py-4 space-y-4 flex flex-col">
            <Link href="/">
              <a 
                className="text-foreground hover:text-accent transition-colors font-medium block py-2"
                onClick={() => setMobileMenuOpen(false)}
              >
                Home
              </a>
            </Link>
            <Link href="/services">
              <a 
                className="text-foreground hover:text-accent transition-colors font-medium block py-2"
                onClick={() => setMobileMenuOpen(false)}
              >
                Services
              </a>
            </Link>
            <Link href="/about">
              <a 
                className="text-foreground hover:text-accent transition-colors font-medium block py-2"
                onClick={() => setMobileMenuOpen(false)}
              >
                About
              </a>
            </Link>
            <Link href="/contact">
              <a 
                className="text-foreground hover:text-accent transition-colors font-medium block py-2"
                onClick={() => setMobileMenuOpen(false)}
              >
                Contact
              </a>
            </Link>
            <Link href="/contact">
              <Button 
                className="w-full bg-accent text-accent-foreground hover:bg-accent/90"
                onClick={() => setMobileMenuOpen(false)}
              >
                Jetzt Termin sichern
              </Button>
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
