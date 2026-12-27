import Link from "next/link";
import Image from "next/image";
import { siteConfig } from "@/lib/site-config";
import { Linkedin, Instagram, Youtube, Facebook } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-foreground text-background pt-16 pb-8">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Col 1: Company Info */}
          <div>
            <div className="mb-6 bg-white p-4 rounded-xl inline-block">
              <Image
                src="/logo.png"
                alt="URJA Japanese Learning & Consulting"
                width={140}
                height={48}
                className="object-contain"
              />
            </div>
            <div className="space-y-3 text-muted/80 text-sm">
              <p>URJA Japanese Learning & Consulting</p>
              <p>Contact no. : +91 7208090120</p>
              <p>Email : <a href="https://mail.google.com/mail/?view=cm&fs=1&to=connect@urjalearning.com" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors">connect@urjalearning.com</a></p>
              <p>Address : Pune, Maharashtra</p>
            </div>
          </div>

          {/* Col 2: Our Services */}
          <div>
            <h4 className="font-semibold mb-6 text-white">Our Services</h4>
            <ul className="space-y-3 text-muted/80 text-sm flex flex-col">
              <Link href="/programs/jlpt-coaching" className="hover:text-primary transition-colors w-fit">JLPT Coaching</Link>
              <Link href="/programs/kaiwa" className="hover:text-primary transition-colors w-fit">Conversation</Link>
              <Link href="/programs/business-japanese" className="hover:text-primary transition-colors w-fit">Business Japanese</Link>
              <Link href="/programs/business-culture" className="hover:text-primary transition-colors w-fit">Business Culture</Link>
              <Link href="/programs/corporate-training" className="hover:text-primary transition-colors w-fit">Corporate Training</Link>
              <Link href="/programs/train-the-trainers" className="hover:text-primary transition-colors w-fit">Train the Trainers</Link>
              <Link href="/programs/translation-interpretation" className="hover:text-primary transition-colors w-fit">Translation & Interpretation</Link>
              <Link href="/programs/bilingual-hiring" className="hover:text-primary transition-colors w-fit">Hiring a Bilingual Professional</Link>
            </ul>
          </div>

          {/* Col 3: Company */}
          <div>
            <h4 className="font-semibold mb-6 text-white">Company</h4>
            <ul className="space-y-3 text-muted/80 text-sm flex flex-col">
              <Link href="/about" className="hover:text-primary transition-colors w-fit">About</Link>
              <Link href="/why-japan" className="hover:text-primary transition-colors w-fit">Why Japan</Link>
              <Link href="/faq" className="hover:text-primary transition-colors w-fit">FAQ</Link>

              <Link href="/contact" className="hover:text-primary transition-colors w-fit">Contact</Link>
              <Link href="/blog" className="hover:text-primary transition-colors w-fit">Blog</Link>
            </ul>
          </div>

          {/* Col 4: Connect */}
          <div>
            <h4 className="font-semibold mb-6 text-white">Connect</h4>
            <ul className="space-y-4 text-muted/80 text-sm flex flex-col">
              <a href={siteConfig.whatsappUrl} target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors w-fit">WhatsApp: {siteConfig.whatsappNumber}</a>
              <div className="flex gap-4 pt-2">
                <a
                  href={siteConfig.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-primary hover:text-primary-foreground hover:scale-110 transition-all duration-300 text-white"
                >
                  <Linkedin className="w-5 h-5" />
                </a>
                <a
                  href={siteConfig.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-primary hover:text-primary-foreground hover:scale-110 transition-all duration-300 text-white"
                >
                  <Instagram className="w-5 h-5" />
                </a>
                <a
                  href={siteConfig.youtubeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="YouTube"
                  className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-primary hover:text-primary-foreground hover:scale-110 transition-all duration-300 text-white"
                >
                  <Youtube className="w-5 h-5" />
                </a>
                <a
                  href={siteConfig.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook"
                  className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-primary hover:text-primary-foreground hover:scale-110 transition-all duration-300 text-white"
                >
                  <Facebook className="w-5 h-5" />
                </a>
              </div>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between text-sm text-muted/60">
          <p>© 2026 URJA Japanese Learning & Consulting. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
