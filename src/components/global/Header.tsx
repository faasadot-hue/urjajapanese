"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { Home, Menu, X } from "lucide-react";

export default function Header() {
  const pathname = usePathname();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navLinks = [
    { href: "/about", label: "About" },
    { href: "/programs", label: "Our Services" },
    { href: "/why-japan", label: "Why Japan" },
    { href: "/faq", label: "FAQ" },
    { href: "/contact", label: "Contact" },
    { href: "/blog", label: "Blogs" }
  ];

  return (
    <header className="fixed top-0 left-0 right-0 h-20 bg-background/80 backdrop-blur-md border-b z-50 transition-all duration-300">
      <div className="container mx-auto px-4 h-full flex items-center justify-between">
        <div className="flex-1 flex items-center">
          <Link href="/" className="flex items-center gap-2 group shrink-0">
            <Image
              src="/logo.png"
              alt="URJA Japanese Learning & Consulting"
              width={160}
              height={55}
              className="object-contain"
              priority
            />
          </Link>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center justify-center gap-6 lg:gap-8">
          <Link
            href="/"
            title="Home"
            aria-label="Home"
            className={cn(
              "transition-all duration-300 hover:scale-110 flex items-center justify-center p-1",
              pathname === "/" ? "text-primary" : "text-muted-foreground hover:text-primary"
            )}
          >
            <Home className="w-5 h-5" />
          </Link>
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "text-sm font-medium transition-colors whitespace-nowrap",
                pathname === link.href ? "text-primary" : "text-muted-foreground hover:text-primary"
              )}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden md:flex flex-1" aria-hidden="true" />

        {/* Mobile menu button */}
        <button
          className="md:hidden p-2 text-foreground"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label="Toggle menu"
        >
          {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Navigation */}
      {isMobileMenuOpen && (
        <div className="md:hidden absolute top-20 left-0 right-0 bg-background border-b shadow-lg py-4 px-4 flex flex-col gap-4">
          <Link
            href="/"
            onClick={() => setIsMobileMenuOpen(false)}
            className={cn(
              "flex items-center gap-3 p-2 rounded-md font-medium transition-colors",
              pathname === "/" ? "text-primary bg-primary/10" : "text-foreground hover:bg-secondary/50"
            )}
          >
            <Home className="w-5 h-5" />
            Home
          </Link>
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setIsMobileMenuOpen(false)}
              className={cn(
                "p-2 rounded-md font-medium transition-colors",
                pathname === link.href ? "text-primary bg-primary/10" : "text-foreground hover:bg-secondary/50"
              )}
            >
              {link.label}
            </Link>
          ))}
        </div>
      )}
    </header>
  );
}
