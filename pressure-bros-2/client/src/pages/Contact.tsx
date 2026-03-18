import { Button } from "@/components/ui/button";
import { GradientButton } from "@/components/ui/gradient-button";
import { Card } from "@/components/ui/card";
import Navigation from "@/components/Navigation";
import { Link } from "wouter";
import { Phone, Mail, MapPin, Clock } from "lucide-react";
import { useState } from "react";

/**
 * Design Philosophy: Premium Dark Minimal
 * - Contact form with clear fields
 * - Multiple contact methods
 * - Trust-building elements
 */

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    service: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real application, this would send data to a backend
    console.log("Form submitted:", formData);
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: "", email: "", phone: "", service: "", message: "" });
    }, 3000);
  };

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      {/* Page Header */}
      <section className="pt-32 pb-16 bg-gradient-to-b from-card/50 to-background">
        <div className="container mx-auto px-4 text-center space-y-4">
          <h1 className="text-5xl md:text-6xl font-bold text-foreground">
            Kontaktieren Sie <span className="text-accent">uns</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Kostenlose Erstbesichtigung und unverbindliches Angebot
          </p>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8 mb-20">
            {/* Phone */}
            <Card className="bg-card border-border p-8 hover:border-accent transition-colors">
              <div className="space-y-4">
                <div className="w-12 h-12 bg-accent/20 rounded-lg flex items-center justify-center">
                  <Phone className="w-6 h-6 text-accent" />
                </div>
                <h3 className="text-xl font-bold text-foreground">Telefonisch</h3>
                <div className="space-y-2">
                  <a href="tel:+491515252515" className="block text-accent hover:underline font-semibold">
                    +49 151 5252515
                  </a>
                  <a href="tel:+48152283600" className="block text-accent hover:underline font-semibold">
                    +48 152 2836 00
                  </a>
                </div>
                <p className="text-muted-foreground text-sm">
                  Montag - Freitag: 8:00 - 18:00 Uhr<br />
                  Samstag: 9:00 - 13:00 Uhr
                </p>
              </div>
            </Card>

            {/* Email */}
            <Card className="bg-card border-border p-8 hover:border-accent transition-colors">
              <div className="space-y-4">
                <div className="w-12 h-12 bg-accent/20 rounded-lg flex items-center justify-center">
                  <Mail className="w-6 h-6 text-accent" />
                </div>
                <h3 className="text-xl font-bold text-foreground">E-Mail</h3>
                <a href="mailto:PressureBros1000@gmail.com" className="block text-accent hover:underline font-semibold break-all">
                  PressureBros1000@gmail.com
                </a>
                <p className="text-muted-foreground text-sm">
                  Wir antworten innerhalb von 24 Stunden
                </p>
              </div>
            </Card>

            {/* Location */}
            <Card className="bg-card border-border p-8 hover:border-accent transition-colors">
              <div className="space-y-4">
                <div className="w-12 h-12 bg-accent/20 rounded-lg flex items-center justify-center">
                  <MapPin className="w-6 h-6 text-accent" />
                </div>
                <h3 className="text-xl font-bold text-foreground">Standort</h3>
                <p className="text-foreground font-semibold">
                  München, Bayern
                </p>
                <p className="text-muted-foreground text-sm">
                  Kostenlose Erstbesichtigung in München und Umgebung
                </p>
              </div>
            </Card>
          </div>

          {/* Contact Form */}
          <div className="grid md:grid-cols-2 gap-12">
            <div className="space-y-6">
              <h2 className="text-4xl font-bold text-foreground">
                Kontaktformular
              </h2>
              <p className="text-muted-foreground text-lg">
                Füllen Sie das Formular aus und wir melden uns schnellstmöglich bei Ihnen. Kostenlose Besichtigung inklusive.
              </p>

              {submitted && (
                <div className="bg-accent/20 border border-accent/50 rounded-lg p-4">
                  <p className="text-accent font-semibold">
                    ✓ Vielen Dank! Wir werden uns bald bei Ihnen melden.
                  </p>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-4">
                {/* Name */}
                <div>
                  <label className="block text-sm font-semibold text-foreground mb-2">
                    Name *
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full bg-input border border-border rounded-lg px-4 py-3 text-foreground placeholder-muted-foreground focus:outline-none focus:border-accent transition-colors"
                    placeholder="Ihr Name"
                  />
                </div>

                {/* Email */}
                <div>
                  <label className="block text-sm font-semibold text-foreground mb-2">
                    E-Mail *
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full bg-input border border-border rounded-lg px-4 py-3 text-foreground placeholder-muted-foreground focus:outline-none focus:border-accent transition-colors"
                    placeholder="ihre@email.de"
                  />
                </div>

                {/* Phone */}
                <div>
                  <label className="block text-sm font-semibold text-foreground mb-2">
                    Telefon *
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    className="w-full bg-input border border-border rounded-lg px-4 py-3 text-foreground placeholder-muted-foreground focus:outline-none focus:border-accent transition-colors"
                    placeholder="+49 151 ..."
                  />
                </div>

                {/* Service */}
                <div>
                  <label className="block text-sm font-semibold text-foreground mb-2">
                    Service *
                  </label>
                  <select
                    name="service"
                    value={formData.service}
                    onChange={handleChange}
                    required
                    className="w-full bg-input border border-border rounded-lg px-4 py-3 text-foreground focus:outline-none focus:border-accent transition-colors"
                  >
                    <option value="">-- Wählen Sie einen Service --</option>
                    <option value="hochdruck">Hochdruckreinigung</option>
                    <option value="balkon">Balkonreinigung</option>
                    <option value="fenster">Fensterreinigung</option>
                    <option value="andere">Andere</option>
                  </select>
                </div>

                {/* Message */}
                <div>
                  <label className="block text-sm font-semibold text-foreground mb-2">
                    Nachricht *
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={5}
                    className="w-full bg-input border border-border rounded-lg px-4 py-3 text-foreground placeholder-muted-foreground focus:outline-none focus:border-accent transition-colors resize-none"
                    placeholder="Beschreiben Sie Ihr Anliegen..."
                  ></textarea>
                </div>

                <GradientButton
                  type="submit"
                  className="w-full h-12 font-semibold"
                >
                  Anfrage senden
                </GradientButton>
              </form>
            </div>

            {/* Info Box */}
            <div className="space-y-6">
              <Card className="bg-card border-border p-8">
                <h3 className="text-2xl font-bold text-foreground mb-6">
                  Schnelle Antwort garantiert
                </h3>

                <div className="space-y-6">
                  <div className="flex gap-4">
                    <div className="flex-shrink-0">
                      <div className="flex items-center justify-center h-10 w-10 rounded-lg bg-accent/20">
                        <Clock className="h-5 w-5 text-accent" />
                      </div>
                    </div>
                    <div>
                      <h4 className="font-bold text-foreground">Schnelle Besichtigung</h4>
                      <p className="text-muted-foreground text-sm">
                        Wir kommen innerhalb von 48 Stunden zu Ihnen
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <div className="flex-shrink-0">
                      <div className="flex items-center justify-center h-10 w-10 rounded-lg bg-accent/20">
                        <Phone className="h-5 w-5 text-accent" />
                      </div>
                    </div>
                    <div>
                      <h4 className="font-bold text-foreground">Persönliche Beratung</h4>
                      <p className="text-muted-foreground text-sm">
                        Unser Team beantwortet alle Ihre Fragen
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <div className="flex-shrink-0">
                      <div className="flex items-center justify-center h-10 w-10 rounded-lg bg-accent/20">
                        <Mail className="h-5 w-5 text-accent" />
                      </div>
                    </div>
                    <div>
                      <h4 className="font-bold text-foreground">Kostenloses Angebot</h4>
                      <p className="text-muted-foreground text-sm">
                        Unverbindliches Angebot basierend auf Besichtigung
                      </p>
                    </div>
                  </div>
                </div>
              </Card>

              <Card className="bg-accent/10 border border-accent/20 p-8">
                <h4 className="font-bold text-foreground mb-3">Öffnungszeiten</h4>
                <div className="space-y-2 text-sm text-muted-foreground">
                  <p><span className="font-semibold text-foreground">Montag - Freitag:</span> 8:00 - 18:00 Uhr</p>
                  <p><span className="font-semibold text-foreground">Samstag:</span> 9:00 - 13:00 Uhr</p>
                  <p><span className="font-semibold text-foreground">Sonntag:</span> Geschlossen</p>
                </div>
              </Card>

              <Card className="bg-card border-border p-8">
                <h4 className="font-bold text-foreground mb-4">Folgen Sie uns</h4>
                <div className="flex gap-4">
                  <a href="https://instagram.com/PressureBros" className="text-accent hover:text-accent/80 font-semibold">
                    Instagram
                  </a>
                  <a href="https://tiktok.com/@PressureBros" className="text-accent hover:text-accent/80 font-semibold">
                    TikTok
                  </a>
                  <a href="https://youtube.com/@PressureBros" className="text-accent hover:text-accent/80 font-semibold">
                    YouTube
                  </a>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-16 bg-gradient-to-r from-accent/10 to-accent/5 border-t border-accent/20">
        <div className="container mx-auto px-4 text-center space-y-6">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground">
            Noch Fragen?
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Rufen Sie uns an oder senden Sie uns eine E-Mail – wir helfen gerne weiter
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="tel:+491515252515" className="inline-block">
              <Button size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90 w-full sm:w-auto">
                +49 151 5252515 anrufen
              </Button>
            </a>
            <a href="mailto:PressureBros1000@gmail.com" className="inline-block">
              <Button size="lg" variant="outline" className="border-accent text-accent hover:bg-accent/10 w-full sm:w-auto">
                E-Mail senden
              </Button>
            </a>
          </div>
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
