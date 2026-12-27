import type { Metadata } from "next";
import { MessageCircle, Phone, Mail, MapPin, Clock, Linkedin, Instagram, Youtube, Facebook } from "lucide-react";
import { siteConfig } from "@/lib/site-config";
import ContactForm from "./ContactForm";

export const metadata: Metadata = {
  title: "Contact URJA | Request a Call",
  description: "Request a callback or WhatsApp us directly. Japanese language programs, corporate training, and Japan career guidance.",
  openGraph: {
    title: "Contact URJA | Request a Call",
    description: "Request a callback or WhatsApp us directly. Japanese language programs, corporate training, and Japan career guidance.",
    type: "website",
    url: "/contact",
  },
  alternates: {
    canonical: "/contact",
  }
};

export default function ContactPage() {
  const quickCards = [
    { title: "WhatsApp", desc: "Fastest response", action: "Open WhatsApp", link: siteConfig.whatsappUrl, icon: MessageCircle },
    { title: "Call", desc: "Speak to our team", action: "+91 7208090120", link: "tel: +91 7208090120", icon: Phone },
    { title: "Email", desc: "For documents or details", action: "connect@urjalearning.com", link: "https://mail.google.com/mail/?view=cm&fs=1&to=connect@urjalearning.com", icon: Mail },
  ];

  return (
    <div className="flex flex-col flex-1">
      {/* Intro */}
      <section className="py-24 bg-secondary/10 text-center">
        <div className="container mx-auto px-4 max-w-3xl">
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-6">Get in touch</h1>
          <p className="text-xl text-muted-foreground">Request a callback or send us a message. We will respond within one working day.</p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-22 bg-transparent">
        <div className="container mx-auto px-4 max-w-6xl">

          {/* Quick Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
            {quickCards.map((card, i) => {
              const Icon = card.icon;
              return (
                <a key={i} href={card.link} target="_blank" rel="noopener noreferrer" className="bg-card/90 backdrop-blur-sm p-6 rounded-3xl border border-border/50 flex items-center group hover:-translate-y-2 hover:shadow-xl hover:border-primary/20 transition-all duration-300">
                  <div className="w-12 h-12 rounded-full bg-secondary text-foreground flex items-center justify-center shrink-0 mr-4 group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-bold">{card.title}</h3>
                    <p className="text-sm text-muted-foreground mb-1">{card.desc}</p>
                    <p className="text-sm font-semibold text-primary">{card.action} →</p>
                  </div>
                </a>
              );
            })}
          </div>

          <div className="flex flex-col lg:flex-row gap-16">

            {/* Form */}
            <ContactForm />

            {/* Details & Map */}
            <div className="w-full lg:w-2/5 space-y-10">
              <div>
                <h3 className="text-xl font-bold mb-6">Our Office</h3>
                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <MapPin className="w-6 h-6 text-primary shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold mb-1">Location</p>
                      <p className="text-muted-foreground leading-relaxed">Pune, Maharashtra, India.</p>
                    </div>
                  </div>
                  {/* <div className="flex items-start gap-4">
                    <Clock className="w-6 h-6 text-primary shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold mb-1">Hours</p>
                      <p className="text-muted-foreground">[e.g. Mon–Sat, 9am–7pm]</p>
                    </div>
                  </div> */}
                </div>
              </div>



              {/* Follow Us */}
              <div className="pt-6 border-t border-border mt-10">
                <h3 className="text-xl font-bold mb-6">Follow Us</h3>
                <div className="flex gap-4">
                  <a href={siteConfig.linkedinUrl} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="w-12 h-12 bg-secondary rounded-full flex items-center justify-center hover:bg-primary hover:text-primary-foreground hover:scale-110 transition-all duration-300">
                    <Linkedin className="w-5 h-5" />
                  </a>
                  <a href={siteConfig.instagramUrl} target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="w-12 h-12 bg-secondary rounded-full flex items-center justify-center hover:bg-primary hover:text-primary-foreground hover:scale-110 transition-all duration-300">
                    <Instagram className="w-5 h-5" />
                  </a>
                  <a href={siteConfig.youtubeUrl} target="_blank" rel="noopener noreferrer" aria-label="YouTube" className="w-12 h-12 bg-secondary rounded-full flex items-center justify-center hover:bg-primary hover:text-primary-foreground hover:scale-110 transition-all duration-300">
                    <Youtube className="w-5 h-5" />
                  </a>
                  <a href={siteConfig.facebookUrl} target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="w-12 h-12 bg-secondary rounded-full flex items-center justify-center hover:bg-primary hover:text-primary-foreground hover:scale-110 transition-all duration-300">
                    <Facebook className="w-5 h-5" />
                  </a>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>
    </div>
  );
}
