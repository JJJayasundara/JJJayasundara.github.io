import { Button } from "@/components/ui/button";
import { GradientButton } from "@/components/ui/gradient-button";
import { Card } from "@/components/ui/card";
import { ShaderAnimation } from "@/components/ui/shader-animation";
import { ScrollAnimationWrapper } from "@/components/ScrollAnimationWrapper";
import { BeforeAfterGallery } from "@/components/BeforeAfterGallery";
import { CircularTestimonials } from "@/components/ui/circular-testimonials";
import Navigation from "@/components/Navigation";
import { Link } from "wouter";
import { Zap, Droplet, Shield, CheckCircle, ArrowRight } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navigation />

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        <ShaderAnimation />
        <div className="container mx-auto px-4 relative z-10 space-y-8">
          <div className="max-w-3xl mx-auto text-center space-y-6">
            <h1 className="text-5xl md:text-7xl font-bold text-white leading-tight">
              Ist das noch sauber – oder nur Gewohnheit?
            </h1>
            <p className="text-xl md:text-2xl text-gray-200">
              Wir bringen Ihre Außenflächen zurück zum Original-Look. Professionelle Hochdruckreinigung mit schonenden Methoden.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 pt-4">
            <Link href="/contact">
              <GradientButton className="text-lg">
                Jetzt Termin sichern
                <ArrowRight className="ml-2 w-5 h-5" />
              </GradientButton>
            </Link>
            <a href="#contact" className="inline-block">
              <Button size="lg" variant="outline" className="border-accent text-accent hover:bg-accent/10">
                Kostenlose Erstbesichtigung
              </Button>
            </a>
            </div>

            <div className="flex flex-wrap justify-center gap-6 pt-8 text-sm md:text-base">
              <div className="flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-accent" />
                <span className="text-gray-200">Professionelles Equipment</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-accent" />
                <span className="text-gray-200">Schonende Reinigung</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-accent" />
                <span className="text-gray-200">Lokales Startup München</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Portfolio Section */}
      <section className="py-20 bg-background">
        <ScrollAnimationWrapper>
          <div className="container mx-auto px-4 space-y-12">
            <div className="text-center space-y-4">
              <h2 className="text-4xl md:text-5xl font-bold text-foreground">
                Unsere <span className="text-accent">Projekte</span>
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Sehen Sie die Ergebnisse unserer bisherigen Arbeiten
              </p>
            </div>
            <div className="flex justify-center">
              <CircularTestimonials
                testimonials={[
                  {
                    quote: "Hochdruckreinigung - Einfahrt",
                    name: "Vorher",
                    designation: "Vorher",
                    src: "https://d2xsxph8kpxj0f.cloudfront.net/310519663445331416/V7NvZz6AHxsYtVpbJF54rB/WhatsAppImage2026-03-01at5.22.05PM_752cf8a9.jpeg",
                  },
                  {
                    quote: "Hochdruckreinigung - Einfahrt",
                    name: "Nachher",
                    designation: "Nachher",
                    src: "https://d2xsxph8kpxj0f.cloudfront.net/310519663445331416/V7NvZz6AHxsYtVpbJF54rB/WhatsAppImage2026-03-01at5.22.06PM_4bc7fb7c.jpeg",
                  },
                ]}
                autoplay={true}
                colors={{
                  name: "#ffffff",
                  designation: "#0ea5e9",
                  testimony: "#e0e7ff",
                  arrowBackground: "#0f1f2e",
                  arrowForeground: "#0ea5e9",
                  arrowHoverBackground: "#0ea5e9",
                }}
              />
            </div>
          </div>
        </ScrollAnimationWrapper>
      </section>

      {/* Services Section */}
      <section className="py-20 bg-gradient-to-b from-background to-card/30">
        <ScrollAnimationWrapper>
          <div className="container mx-auto px-4 space-y-16">
            <div className="text-center space-y-4">
              <h2 className="text-4xl md:text-5xl font-bold text-foreground">
                Unsere <span className="text-accent">Services</span>
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Professionelle Reinigungslösungen für jeden Bedarf
              </p>
            </div>

              <div className="grid md:grid-cols-3 gap-6">
                <ScrollAnimationWrapper delay={100}>
                  <Card className="bg-background border-border hover:border-accent transition-colors group h-full">
                    <div className="p-6 space-y-4 h-full flex flex-col">
                      <div className="w-12 h-12 bg-accent/20 rounded-lg flex items-center justify-center group-hover:bg-accent/30 transition-colors">
                        <Zap className="w-6 h-6 text-accent" />
                      </div>
                      <h3 className="text-xl font-bold text-foreground">Hochdruckreinigung</h3>
                      <p className="text-muted-foreground text-sm">
                        Reinigung von Höfen, Einfahrten, Terrassen und Fassaden mit professionellem Equipment
                      </p>
                    </div>
                  </Card>
                </ScrollAnimationWrapper>

                <ScrollAnimationWrapper delay={200}>
                  <Card className="bg-background border-border hover:border-accent transition-colors group h-full">
                    <div className="p-6 space-y-4 h-full flex flex-col">
                      <div className="w-12 h-12 bg-accent/20 rounded-lg flex items-center justify-center group-hover:bg-accent/30 transition-colors">
                        <Droplet className="w-6 h-6 text-accent" />
                      </div>
                      <h3 className="text-xl font-bold text-foreground">Balkonreinigung</h3>
                      <p className="text-muted-foreground text-sm">
                        Schonende Reinigung von Balkonen und Terrassen ohne Beschädigungen
                      </p>
                    </div>
                  </Card>
                </ScrollAnimationWrapper>

                <ScrollAnimationWrapper delay={300}>
                  <Card className="bg-background border-border hover:border-accent transition-colors group h-full">
                    <div className="p-6 space-y-4 h-full flex flex-col">
                      <div className="w-12 h-12 bg-accent/20 rounded-lg flex items-center justify-center group-hover:bg-accent/30 transition-colors">
                        <Shield className="w-6 h-6 text-accent" />
                      </div>
                      <h3 className="text-xl font-bold text-foreground">Fensterreinigung</h3>
                      <p className="text-muted-foreground text-sm">
                        Professionelle Fensterreinigung für strahlend saubere Fenster
                      </p>
                    </div>
                  </Card>
                </ScrollAnimationWrapper>
              </div>
            </div>
          </ScrollAnimationWrapper>
      </section>

      {/* Founders Section */}
      <section className="py-20 bg-card/50">
        <ScrollAnimationWrapper>
          <div className="container mx-auto px-4 space-y-12">
            <div className="text-center space-y-4">
              <h2 className="text-4xl md:text-5xl font-bold text-foreground">
                Über <span className="text-accent">Uns</span>
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Die Gründer von Pressure Bros
              </p>
            </div>
            <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
              {/* Founder 1 */}
              <ScrollAnimationWrapper delay={100}>
                <div className="bg-background border border-border rounded-lg overflow-hidden hover:border-accent transition-colors">
                  <div className="w-full h-64 bg-accent/20 flex items-center justify-center">
                    <div className="text-6xl text-accent">👤</div>
                  </div>
                  <div className="p-8 space-y-4">
                    <h3 className="text-2xl font-bold text-foreground">Founder Name 1</h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">Beschreibung des Gründers - Erfahrung, Fähigkeiten und Vision für Pressure Bros</p>
                  </div>
                </div>
              </ScrollAnimationWrapper>
              {/* Founder 2 */}
              <ScrollAnimationWrapper delay={200}>
                <div className="bg-background border border-border rounded-lg overflow-hidden hover:border-accent transition-colors">
                  <div className="w-full h-64 bg-accent/20 flex items-center justify-center">
                    <div className="text-6xl text-accent">👤</div>
                  </div>
                  <div className="p-8 space-y-4">
                    <h3 className="text-2xl font-bold text-foreground">Founder Name 2</h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">Beschreibung des Gründers - Erfahrung, Fähigkeiten und Vision für Pressure Bros</p>
                  </div>
                </div>
              </ScrollAnimationWrapper>
            </div>
          </div>
        </ScrollAnimationWrapper>
      </section>

      {/* Reviews Section */}
      <section className="py-20 bg-background">
        <ScrollAnimationWrapper>
          <div className="container mx-auto px-4 space-y-12">
            <div className="text-center space-y-4">
              <h2 className="text-4xl md:text-5xl font-bold text-foreground">
                Bewertungen
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Was unsere zufriedenen Kunden über uns sagen
              </p>
            </div>
            <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
              <ScrollAnimationWrapper delay={100}>
                <Card className="bg-background border-border hover:border-accent transition-colors">
                  <div className="p-6 space-y-4">
                    <div className="flex gap-1">
                      {[...Array(5)].map((_, i) => (
                        <span key={i} className="text-accent text-lg">★</span>
                      ))}
                    </div>
                    <p className="text-foreground italic">"Pressure Bros hat unsere Terrasse perfekt gereinigt. Professionell, schnell und zuverlässig!"</p>
                    <div className="pt-4 border-t border-border">
                      <p className="font-bold text-foreground">Maria Schmidt</p>
                      <p className="text-sm text-muted-foreground">München</p>
                    </div>
                  </div>
                </Card>
              </ScrollAnimationWrapper>
              <ScrollAnimationWrapper delay={200}>
                <Card className="bg-background border-border hover:border-accent transition-colors">
                  <div className="p-6 space-y-4">
                    <div className="flex gap-1">
                      {[...Array(5)].map((_, i) => (
                        <span key={i} className="text-accent text-lg">★</span>
                      ))}
                    </div>
                    <p className="text-foreground italic">"Hervorragende Arbeit! Unsere Einfahrt sieht wie neu aus. Sehr empfehlenswert!"</p>
                    <div className="pt-4 border-t border-border">
                      <p className="font-bold text-foreground">Thomas Müller</p>
                      <p className="text-sm text-muted-foreground">München</p>
                    </div>
                  </div>
                </Card>
              </ScrollAnimationWrapper>
              <ScrollAnimationWrapper delay={300}>
                <Card className="bg-background border-border hover:border-accent transition-colors">
                  <div className="p-6 space-y-4">
                    <div className="flex gap-1">
                      {[...Array(5)].map((_, i) => (
                        <span key={i} className="text-accent text-lg">★</span>
                      ))}
                    </div>
                    <p className="text-foreground italic">"Die beste Fensterreinigung, die ich je hatte. Absolut professionell und gründlich!"</p>
                    <div className="pt-4 border-t border-border">
                      <p className="font-bold text-foreground">Anna Weber</p>
                      <p className="text-sm text-muted-foreground">München</p>
                    </div>
                  </div>
                </Card>
              </ScrollAnimationWrapper>
            </div>
          </div>
        </ScrollAnimationWrapper>
      </section>

      {/* CTA Banner */}
      <section className="py-16 bg-gradient-to-r from-accent/10 to-accent/5 border-t border-accent/20">
        <div className="container mx-auto px-4 text-center space-y-6">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground">
            Bereit für saubere Außenflächen?
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Kontaktieren Sie uns noch heute für Ihre kostenlose Erstbesichtigung in München
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link href="/contact">
            <GradientButton className="text-lg">
              Kontakt aufnehmen
            </GradientButton>
          </Link>
            <a href="tel:+491515252515" className="inline-block">
              <Button size="lg" variant="outline" className="border-accent text-accent hover:bg-accent/10 w-full sm:w-auto">
                +49 151 5252515
              </Button>
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-card border-t border-border mt-20">
        <div className="container mx-auto px-4 py-12">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <h4 className="font-bold text-foreground mb-4">Pressure Bros</h4>
              <p className="text-muted-foreground text-sm">Professionelle Hochdruckreinigung in München</p>
            </div>
            <div>
              <h4 className="font-bold text-foreground mb-4">Navigation</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="/" className="text-muted-foreground hover:text-accent">Home</a></li>
                <li><a href="/services" className="text-muted-foreground hover:text-accent">Services</a></li>
                <li><a href="/about" className="text-muted-foreground hover:text-accent">About</a></li>
                <li><a href="/contact" className="text-muted-foreground hover:text-accent">Contact</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-foreground mb-4">Kontakt</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="tel:+491515252515" className="hover:text-accent">+49 151 5252515</a></li>
                <li><a href="mailto:PressureBros1000@gmail.com" className="hover:text-accent">PressureBros1000@gmail.com</a></li>
                <li>München, Deutschland</li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-foreground mb-4">Social Media</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="https://instagram.com/PressureBros" className="text-muted-foreground hover:text-accent">Instagram</a></li>
                <li><a href="https://tiktok.com/@PressureBros" className="text-muted-foreground hover:text-accent">TikTok</a></li>
                <li><a href="https://youtube.com/@PressureBros" className="text-muted-foreground hover:text-accent">YouTube</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-border pt-8 text-center text-muted-foreground text-sm">
            <p>&copy; 2026 Pressure Bros. Alle Rechte vorbehalten.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
