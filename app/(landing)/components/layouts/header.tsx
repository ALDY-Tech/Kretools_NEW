"use client";
import { Menu, X, ArrowRight } from "lucide-react";
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";

const navLinks = [
  { name: "Beranda", href: "#home" },
  { name: "Tentang Kami", href: "#about" },
  { name: "Layanan", href: "#services" },
  { name: "Portfolio", href: "#portfolio" },
  { name: "Testimoni", href: "#testimonials" },
  { name: "Kontak", href: "#contact" },
];

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-500 ${
        scrolled
          ? "glass-white shadow-lg shadow-blue-900/10 py-2"
          : "bg-transparent py-4"
      }`}
      style={{
        backgroundColor: scrolled ? undefined : "rgb(37 99 235)",
      }}
    >
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center space-x-3 group cursor-pointer">
            <div className="relative">
              <div
                className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-300 group-hover:scale-110 ${
                  scrolled ? "bg-blue-600" : "bg-yellow-400"
                }`}
              >
                <span
                  className={`font-bold text-xl font-[Syne] ${
                    scrolled ? "text-white" : "text-blue-900"
                  }`}
                >
                  K
                </span>
              </div>
              <div
                className={`absolute -inset-1 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity blur-sm ${
                  scrolled ? "bg-blue-400" : "bg-yellow-300"
                }`}
                style={{ zIndex: -1 }}
              />
            </div>
            <span
              className={`text-xl font-bold font-[Syne] tracking-wide transition-colors duration-300 ${
                scrolled ? "text-blue-900" : "text-white"
              }`}
            >
              Kretools
            </span>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-1">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className={`relative px-4 py-2 text-sm font-medium rounded-lg transition-all duration-200 group ${
                  scrolled
                    ? "text-gray-700 hover:text-blue-600 hover:bg-blue-50"
                    : "text-blue-100 hover:text-white hover:bg-white/10"
                }`}
              >
                {link.name}
                <span
                  className={`absolute bottom-1 left-4 right-4 h-0.5 rounded-full scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left ${
                    scrolled ? "bg-blue-600" : "bg-yellow-400"
                  }`}
                />
              </a>
            ))}
          </nav>

          {/* CTA Button (Desktop) */}
          <div className="hidden md:flex items-center gap-3">
            <Button
              asChild
              className="btn-shimmer bg-blue-600 hover:bg-blue-700 text-white shadow-lg shadow-blue-600/30 rounded-xl font-semibold px-5 gap-2 transition-all duration-300 hover:shadow-blue-600/50 hover:scale-105"
            >
              <a href="#contact">
                Konsultasi Gratis
                <ArrowRight className="w-4 h-4" />
              </a>
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className={`md:hidden p-2 rounded-lg focus:outline-none transition-colors ${
              scrolled
                ? "text-gray-700 hover:bg-gray-100"
                : "text-white hover:bg-white/10"
            }`}
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        <div
          className={`md:hidden overflow-hidden transition-all duration-300 ease-in-out ${
            isMenuOpen ? "max-h-96 opacity-100 mt-4" : "max-h-0 opacity-0"
          }`}
        >
          <div
            className={`rounded-2xl p-4 space-y-1 ${
              scrolled
                ? "bg-white shadow-xl border border-gray-100"
                : "bg-white/10 backdrop-blur-sm border border-white/20"
            }`}
          >
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setIsMenuOpen(false)}
                className={`flex items-center justify-between px-4 py-3 rounded-xl font-medium transition-all duration-200 ${
                  scrolled
                    ? "text-gray-700 hover:text-blue-600 hover:bg-blue-50"
                    : "text-white hover:bg-white/10"
                }`}
              >
                {link.name}
                <ArrowRight className="w-4 h-4 opacity-50" />
              </a>
            ))}
            <div className="pt-2 border-t border-current/10">
              <Button
                asChild
                className="w-full bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-semibold"
              >
                <a href="#contact">Konsultasi Gratis</a>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
