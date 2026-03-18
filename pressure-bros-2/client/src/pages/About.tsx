import { Button } from "@/components/ui/button";
import { GradientButton } from "@/components/ui/gradient-button";
import Navigation from "@/components/Navigation";
import { Link } from "wouter";
import { Heart, Zap, Users, Award, ArrowRight } from "lucide-react";

/**
 * Design Philosophy: Premium Dark Minimal
 * - Company story and values
 * - Team focus with trust elements
 * - Strong CTA for contact
 */

export default function About() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      {/* Page Header */}
      <section className="pt-32 pb-16 bg-gradient-to-b from-card/50 to-background">
        <div className="container mx-auto px-4 text-center space-y-4">
          <h1 className="text-5xl md:text-6xl font-bold text-foreground">
            Über <span className="text-accent">Pressure Bros</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Ein lokales Startup aus München mit Leidenschaft für Sauberkeit und Qualität
          </p>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20 border-b border-border">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h2 className="text-4xl font-bold text-foreground">
                Unsere <span className="text-accent">Geschichte</span>
              </h2>

              <p className="text-lg text-muted-foreground leading-relaxed">
                Pressure Bros wurde gegründet mit einer einfachen Idee: Professionelle Reinigungsdienste sollten zuverlässig, gründlich und fair sein. Wir sind ein junges Team aus München, das sich leidenschaftlich für Sauberkeit und Kundenzufriedenheit einsetzt.
              </p>

              <p className="text-lg text-muted-foreground leading-relaxed">
                Wir haben mit modernstem Equipment und bewährten Methoden angefangen, um Außenflächen wieder zum Strahlen zu bringen. Jedes Projekt ist für uns eine Gelegenheit, unseren hohen Standards zu entsprechen und langfristige Kundenbeziehungen aufzubauen.
              </p>

              <p className="text-lg text-muted-foreground leading-relaxed">
                Heute sind wir stolz, Hunderte von zufriedenen Kunden in München und Umgebung zu haben. Unser Erfolg basiert auf Zuverlässigkeit, Qualität und dem persönlichen Engagement unseres Teams.
              </p>

              <Link href="/contact">
                <GradientButton>
                  Kontaktieren Sie uns
                  <ArrowRight className="ml-2 w-4 h-4" />
                </GradientButton>
              </Link>
            </div>

            <div className="bg-card rounded-lg p-8 border border-border space-y-8">
              <div className="space-y-4">
                <div className="w-12 h-12 bg-accent/20 rounded-lg flex items-center justify-center">
                  <Zap className="w-6 h-6 text-accent" />
                </div>
                <h3 className="text-xl font-bold text-foreground">Gegründet 2024</h3>
                <p className="text-muted-foreground">
                  Mit der Vision, München sauberer und schöner zu machen
                </p>
              </div>

              <div className="space-y-4 pt-8 border-t border-border">
                <div className="w-12 h-12 bg-accent/20 rounded-lg flex items-center justify-center">
                  <Users className="w-6 h-6 text-accent" />
                </div>
                <h3 className="text-xl font-bold text-foreground">Junges Team</h3>
                <p className="text-muted-foreground">
                  Leidenschaftlich, zuverlässig und kundenorientiert
                </p>
              </div>

              <div className="space-y-4 pt-8 border-t border-border">
                <div className="w-12 h-12 bg-accent/20 rounded-lg flex items-center justify-center">
                  <Award className="w-6 h-6 text-accent" />
                </div>
                <h3 className="text-xl font-bold text-foreground">Qualitätsstandards</h3>
                <p className="text-muted-foreground">
                  Professionelles Equipment und bewährte Methoden
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 border-b border-border">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-foreground mb-4">
              Unsere <span className="text-accent">Werte</span>
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Diese Prinzipien leiten unsere Arbeit jeden Tag
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Zuverlässigkeit */}
            <div className="bg-card rounded-lg p-8 border border-border space-y-4 hover:border-accent transition-colors">
              <div className="w-12 h-12 bg-accent/20 rounded-lg flex items-center justify-center">
                <Award className="w-6 h-6 text-accent" />
              </div>
              <h3 className="text-xl font-bold text-foreground">Zuverlässigkeit</h3>
              <p className="text-muted-foreground">
                Wir halten unsere Zusagen ein. Pünktlichkeit und Verlässlichkeit sind für uns nicht verhandelbar.
              </p>
            </div>

            {/* Qualität */}
            <div className="bg-card rounded-lg p-8 border border-border space-y-4 hover:border-accent transition-colors">
              <div className="w-12 h-12 bg-accent/20 rounded-lg flex items-center justify-center">
                <Zap className="w-6 h-6 text-accent" />
              </div>
              <h3 className="text-xl font-bold text-foreground">Qualität</h3>
              <p className="text-muted-foreground">
                Wir verwenden nur professionelles Equipment und bewährte Methoden für die besten Ergebnisse.
              </p>
            </div>

            {/* Kundenservice */}
            <div className="bg-card rounded-lg p-8 border border-border space-y-4 hover:border-accent transition-colors">
              <div className="w-12 h-12 bg-accent/20 rounded-lg flex items-center justify-center">
                <Heart className="w-6 h-6 text-accent" />
              </div>
              <h3 className="text-xl font-bold text-foreground">Kundenservice</h3>
              <p className="text-muted-foreground">
                Ihre Zufriedenheit ist unser Erfolg. Wir hören zu, verstehen Ihre Bedürfnisse und liefern Lösungen.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-foreground mb-4">
              Warum <span className="text-accent">Pressure Bros?</span>
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Das macht uns unterschiedlich
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="space-y-6">
              <div className="flex gap-4">
                <div className="flex-shrink-0">
                  <div className="flex items-center justify-center h-10 w-10 rounded-lg bg-accent/20">
                    <span className="text-accent font-bold">1</span>
                  </div>
                </div>
                <div>
                  <h3 className="text-lg font-bold text-foreground">Lokales Startup</h3>
                  <p className="text-muted-foreground">
                    Wir sind Teil der München Community und verstehen die lokalen Bedürfnisse
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex-shrink-0">
                  <div className="flex items-center justify-center h-10 w-10 rounded-lg bg-accent/20">
                    <span className="text-accent font-bold">2</span>
                  </div>
                </div>
                <div>
                  <h3 className="text-lg font-bold text-foreground">Modernes Equipment</h3>
                  <p className="text-muted-foreground">
                    Professionelle Hochdruckanlagen und spezialisierte Reinigungsmittel
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex-shrink-0">
                  <div className="flex items-center justify-center h-10 w-10 rounded-lg bg-accent/20">
                    <span className="text-accent font-bold">3</span>
                  </div>
                </div>
                <div>
                  <h3 className="text-lg font-bold text-foreground">Schonende Methoden</h3>
                  <p className="text-muted-foreground">
                    Wir schützen Ihre Oberflächen während wir sie reinigen
                  </p>
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <div className="flex gap-4">
                <div className="flex-shrink-0">
                  <div className="flex items-center justify-center h-10 w-10 rounded-lg bg-accent/20">
                    <span className="text-accent font-bold">4</span>
                  </div>
                </div>
                <div>
                  <h3 className="text-lg font-bold text-foreground">Kostenlose Besichtigung</h3>
                  <p className="text-muted-foreground">
                    Wir besichtigen Ihre Flächen kostenlos und erstellen ein unverbindliches Angebot
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex-shrink-0">
                  <div className="flex items-center justify-center h-10 w-10 rounded-lg bg-accent/20">
                    <span className="text-accent font-bold">5</span>
                  </div>
                </div>
                <div>
                  <h3 className="text-lg font-bold text-foreground">Transparente Preise</h3>
                  <p className="text-muted-foreground">
                    Keine versteckten Kosten, faire Preise für professionelle Arbeit
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex-shrink-0">
                  <div className="flex items-center justify-center h-10 w-10 rounded-lg bg-accent/20">
                    <span className="text-accent font-bold">6</span>
                  </div>
                </div>
                <div>
                  <h3 className="text-lg font-bold text-foreground">Kundenzufriedenheit</h3>
                  <p className="text-muted-foreground">
                    Hunderte zufriedene Kunden in München und Umgebung
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-accent/10 to-accent/5 border-t border-accent/20">
        <div className="container mx-auto px-4 text-center space-y-6">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground">
            Lassen Sie sich von uns überzeugen
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Kostenlose Erstbesichtigung und unverbindliches Angebot
          </p>
          <Link href="/contact">
            <GradientButton className="text-lg">
              Jetzt kontaktieren
              <ArrowRight className="ml-2 w-5 h-5" />
            </GradientButton>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-card border-t border-border py-12">
        <div className="container mx-auto px-4">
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
