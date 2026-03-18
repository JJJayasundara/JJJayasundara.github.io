import { Button } from "@/components/ui/button";
import { GradientButton } from "@/components/ui/gradient-button";
import { Card } from "@/components/ui/card";
import Navigation from "@/components/Navigation";
import { Link } from "wouter";
import { Zap, Droplet, Shield, CheckCircle, ArrowRight } from "lucide-react";

/**
 * Design Philosophy: Premium Dark Minimal
 * - Detailed service breakdown with benefits
 * - Card-based layout with accent highlights
 * - Strong CTA elements throughout
 */

export default function Services() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      {/* Page Header */}
      <section className="pt-32 pb-16 bg-gradient-to-b from-card/50 to-background">
        <div className="container mx-auto px-4 text-center space-y-4">
          <h1 className="text-5xl md:text-6xl font-bold text-foreground">
            Unsere <span className="text-accent">Services</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Professionelle Reinigungslösungen für jeden Bedarf – schonend, gründlich und zuverlässig
          </p>
        </div>
      </section>

      {/* Hochdruckreinigung */}
      <section className="py-20 border-b border-border">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 bg-accent/20 rounded-lg flex items-center justify-center">
                  <Zap className="w-8 h-8 text-accent" />
                </div>
                <h2 className="text-4xl font-bold text-foreground">Hochdruckreinigung</h2>
              </div>

              <p className="text-lg text-muted-foreground">
                Unsere Hochdruckreinigung entfernt hartnäckige Verschmutzungen, Algen und Moos von allen Außenflächen. Mit modernem Equipment und professionellen Techniken erzielen wir glänzende Ergebnisse.
              </p>

              <div className="space-y-4">
                <h3 className="text-xl font-bold text-foreground">Bereiche:</h3>
                <ul className="space-y-3">
                  <li className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold text-foreground">Hofeinfahrten & Parkplätze</p>
                      <p className="text-muted-foreground text-sm">Entfernung von Öl, Schmutz und Algenbelag</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold text-foreground">Terrassen & Balkone</p>
                      <p className="text-muted-foreground text-sm">Schonende Reinigung von Holz und Stein</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold text-foreground">Fassaden & Wände</p>
                      <p className="text-muted-foreground text-sm">Entfernung von Graffiti und Verschmutzungen</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold text-foreground">Dachrinnen & Dachflächen</p>
                      <p className="text-muted-foreground text-sm">Sichere Reinigung in der Höhe</p>
                    </div>
                  </li>
                </ul>
              </div>

              <div className="space-y-4 pt-6 border-t border-border">
                <h3 className="text-xl font-bold text-foreground">Vorteile:</h3>
                <ul className="space-y-2 text-muted-foreground">
                  <li className="flex items-center gap-2">
                    <span className="w-2 h-2 bg-accent rounded-full"></span>
                    Langanhaltende Sauberkeit
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-2 h-2 bg-accent rounded-full"></span>
                    Schutz vor Algen- und Moosbefall
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-2 h-2 bg-accent rounded-full"></span>
                    Wertsteigerung Ihrer Immobilie
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-2 h-2 bg-accent rounded-full"></span>
                    Umweltfreundliche Reinigungsmittel
                  </li>
                </ul>
              </div>
            </div>

            <div className="bg-card rounded-lg p-8 border border-border space-y-6">
              <div className="space-y-4">
                <h3 className="text-2xl font-bold text-foreground">Hochdruckreinigung buchen</h3>
                <p className="text-muted-foreground">
                  Kontaktieren Sie uns für ein unverbindliches Angebot. Wir besichtigen Ihre Flächen kostenlos.
                </p>
              </div>
                <Link href="/contact">
                  <GradientButton className="w-full h-12">
                    Jetzt anfragen
                  </GradientButton>
                </Link>
              <div className="space-y-3 text-sm">
                <div>
                  <p className="text-muted-foreground">Telefon</p>
                  <a href="tel:+491515252515" className="text-accent font-semibold hover:underline">
                    +49 151 5252515
                  </a>
                </div>
                <div>
                  <p className="text-muted-foreground">Email</p>
                  <a href="mailto:PressureBros1000@gmail.com" className="text-accent font-semibold hover:underline">
                    PressureBros1000@gmail.com
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Balkonreinigung */}
      <section className="py-20 border-b border-border">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="bg-card rounded-lg p-8 border border-border space-y-6 md:order-2">
              <div className="space-y-4">
                <h3 className="text-2xl font-bold text-foreground">Balkonreinigung buchen</h3>
                <p className="text-muted-foreground">
                  Spezialisierte Reinigung für sichere und saubere Balkone. Kostenlose Besichtigung.
                </p>
              </div>
              <Link href="/contact">
                <a>
                  <Button className="w-full bg-accent text-accent-foreground hover:bg-accent/90 h-12">
                    Jetzt anfragen
                  </Button>
                </a>
              </Link>
            </div>

            <div className="space-y-6 md:order-1">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 bg-accent/20 rounded-lg flex items-center justify-center">
                  <Droplet className="w-8 h-8 text-accent" />
                </div>
                <h2 className="text-4xl font-bold text-foreground">Balkonreinigung</h2>
              </div>

              <p className="text-lg text-muted-foreground">
                Balkone sind oft schwer zugänglich und erfordern spezielle Sicherheitsmaßnahmen. Unsere Experten reinigen Ihre Balkone gründlich und sicher.
              </p>

              <div className="space-y-4">
                <h3 className="text-xl font-bold text-foreground">Was wir reinigen:</h3>
                <ul className="space-y-3">
                  <li className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold text-foreground">Balkonbeläge</p>
                      <p className="text-muted-foreground text-sm">Fliesen, Holz, Kunststoff – schonend gereinigt</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold text-foreground">Balkongeländer</p>
                      <p className="text-muted-foreground text-sm">Glas, Metall oder Kunststoff – strahlend sauber</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold text-foreground">Balkonwände</p>
                      <p className="text-muted-foreground text-sm">Entfernung von Verschmutzungen und Algen</p>
                    </div>
                  </li>
                </ul>
              </div>

              <div className="space-y-4 pt-6 border-t border-border">
                <h3 className="text-xl font-bold text-foreground">Sicherheit & Qualität:</h3>
                <ul className="space-y-2 text-muted-foreground">
                  <li className="flex items-center gap-2">
                    <span className="w-2 h-2 bg-accent rounded-full"></span>
                    Versicherte Arbeit in der Höhe
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-2 h-2 bg-accent rounded-full"></span>
                    Professionelle Sicherheitsausrüstung
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-2 h-2 bg-accent rounded-full"></span>
                    Materialschonende Verfahren
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Fensterreinigung */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 bg-accent/20 rounded-lg flex items-center justify-center">
                  <Shield className="w-8 h-8 text-accent" />
                </div>
                <h2 className="text-4xl font-bold text-foreground">Fensterreinigung</h2>
              </div>

              <p className="text-lg text-muted-foreground">
                Kristallklare Fenster lassen mehr Licht in Ihre Räume und verbessern das Erscheinungsbild Ihrer Immobilie. Wir reinigen alle Fenstertypen professionell.
              </p>

              <div className="space-y-4">
                <h3 className="text-xl font-bold text-foreground">Unsere Leistungen:</h3>
                <ul className="space-y-3">
                  <li className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold text-foreground">Fensterrahmen & Scheiben</p>
                      <p className="text-muted-foreground text-sm">Gründliche Reinigung innen und außen</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold text-foreground">Dachfenster</p>
                      <p className="text-muted-foreground text-sm">Sichere Reinigung schwer erreichbarer Fenster</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold text-foreground">Glasfassaden</p>
                      <p className="text-muted-foreground text-sm">Professionelle Reinigung großer Glasflächen</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold text-foreground">Wintergärten & Veranden</p>
                      <p className="text-muted-foreground text-sm">Spezialisierte Reinigung von Glaskonstruktionen</p>
                    </div>
                  </li>
                </ul>
              </div>

              <div className="space-y-4 pt-6 border-t border-border">
                <h3 className="text-xl font-bold text-foreground">Ergebnisse:</h3>
                <ul className="space-y-2 text-muted-foreground">
                  <li className="flex items-center gap-2">
                    <span className="w-2 h-2 bg-accent rounded-full"></span>
                    Maximale Helligkeit und Transparenz
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-2 h-2 bg-accent rounded-full"></span>
                    Streifenfreie, glänzende Oberflächen
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-2 h-2 bg-accent rounded-full"></span>
                    Verlängerung der Fensterlebensdauer
                  </li>
                </ul>
              </div>
            </div>

            <div className="bg-card rounded-lg p-8 border border-border space-y-6">
              <div className="space-y-4">
                <h3 className="text-2xl font-bold text-foreground">Fensterreinigung buchen</h3>
                <p className="text-muted-foreground">
                  Lassen Sie Ihre Fenster von Profis reinigen. Kostenlose Besichtigung und Angebot.
                </p>
              </div>
              <Link href="/contact">
                <a>
                  <Button className="w-full bg-accent text-accent-foreground hover:bg-accent/90 h-12">
                    Jetzt anfragen
                  </Button>
                </a>
              </Link>
              <div className="bg-accent/10 rounded-lg p-4 border border-accent/20">
                <p className="text-sm text-muted-foreground mb-2">
                  <span className="font-semibold text-foreground">Tipp:</span> Regelmäßige Fensterreinigung (2x pro Jahr) hält Ihre Fenster länger sauber und schützt das Glas.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-accent/10 to-accent/5 border-t border-accent/20 mt-20">
        <div className="container mx-auto px-4 text-center space-y-6">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground">
            Welcher Service passt zu Ihnen?
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Kontaktieren Sie uns für eine kostenlose Beratung und Besichtigung
          </p>
          <Link href="/contact">
            <GradientButton className="text-lg">
              Kostenlose Erstbesichtigung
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
              <h4 className="font-bold text-foreground mb-4">Services</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#hochdruck" className="text-muted-foreground hover:text-accent">Hochdruckreinigung</a></li>
                <li><a href="#balkon" className="text-muted-foreground hover:text-accent">Balkonreinigung</a></li>
                <li><a href="#fenster" className="text-muted-foreground hover:text-accent">Fensterreinigung</a></li>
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
