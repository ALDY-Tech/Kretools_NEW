"use client";
import {
  Facebook,
  Twitter,
  Instagram,
  Linkedin,
  Mail,
  Phone,
  MapPin,
  ArrowRight,
  Sparkles,
} from "lucide-react";

export function Footer() {
  const socialLinks = [
    { icon: Facebook, href: "#", label: "Facebook" },
    { icon: Twitter, href: "#", label: "Twitter" },
    { icon: Instagram, href: "#", label: "Instagram" },
    { icon: Linkedin, href: "#", label: "LinkedIn" },
  ];

  const quickLinks = [
    { name: "Beranda", href: "#home" },
    { name: "Tentang Kami", href: "#about" },
    { name: "Layanan", href: "#services" },
    { name: "Portfolio", href: "#portfolio" },
    { name: "Testimoni", href: "#testimonials" },
    { name: "Kontak", href: "#contact" },
  ];

  const services = [
    "Konsultasi Bisnis",
    "Manajemen Operasional",
    "Analisis Keuangan",
    "Manajemen Risiko",
    "Inovasi & Pengembangan",
    "Dukungan 24/7",
  ];

  return (
    <footer
      className="relative overflow-hidden"
      style={{
        background:
          "linear-gradient(180deg, #0a0f1e 0%, #0f172a 60%, #0a0f1e 100%)",
      }}
    >
      {/* Background decoration */}
      <div
        className="absolute top-0 left-0 right-0 bottom-0 pointer-events-none opacity-[0.03]"
        style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,1) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,1) 1px, transparent 1px)`,
          backgroundSize: "50px 50px",
        }}
      />
      <div
        className="absolute top-0 left-1/3 w-80 h-80 rounded-full pointer-events-none opacity-10"
        style={{
          background: "radial-gradient(circle, #3b82f6, transparent 70%)",
          filter: "blur(60px)",
        }}
      />
      <div
        className="absolute bottom-0 right-1/4 w-64 h-64 rounded-full pointer-events-none opacity-8"
        style={{
          background: "radial-gradient(circle, #eab308, transparent 70%)",
          filter: "blur(50px)",
        }}
      />

      {/* Top separator */}
      <div className="h-px bg-gradient-to-r from-transparent via-blue-500/30 to-transparent" />

      {/* Newsletter Bar */}
      <div
        className="border-b relative"
        style={{ borderColor: "rgba(255,255,255,0.06)" }}
      >
        <div className="container mx-auto px-4 py-10">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <Sparkles className="w-5 h-5 text-yellow-400" />
                <span className="text-white font-semibold font-[Syne]">
                  Newsletter Krevean
                </span>
              </div>
              <p className="text-blue-300 text-sm">
                Dapatkan insights bisnis terbaru dan penawaran eksklusif langsung di inbox Anda.
              </p>
            </div>
            <div className="flex gap-2 w-full md:w-auto">
              <input
                type="email"
                placeholder="nama@email.com"
                className="flex-1 md:w-72 px-4 py-3 rounded-xl text-sm outline-none transition-all duration-200
                  focus:ring-4 focus:ring-blue-500/20"
                style={{
                  background: "rgba(255,255,255,0.06)",
                  border: "1px solid rgba(255,255,255,0.1)",
                  color: "white",
                }}
                onFocus={(e) => {
                  e.target.style.borderColor = "rgba(59,130,246,0.5)";
                }}
                onBlur={(e) => {
                  e.target.style.borderColor = "rgba(255,255,255,0.1)";
                }}
              />
              <button
                className="btn-shimmer flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold text-blue-900 transition-all duration-300 hover:scale-105"
                style={{ background: "linear-gradient(135deg, #fbbf24, #f97316)" }}
              >
                Subscribe
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="container mx-auto px-4 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Company Info */}
          <div>
            {/* Logo */}
            <div className="flex items-center space-x-3 mb-5 group cursor-pointer">
              <div className="relative">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-yellow-400 to-orange-400 flex items-center justify-center shadow-lg shadow-yellow-400/20 group-hover:scale-110 transition-transform">
                  <span className="text-yellow-900 font-black text-xl font-[Syne]">K</span>
                </div>
                <div className="absolute -inset-1 rounded-xl bg-yellow-400/20 blur-md opacity-0 group-hover:opacity-100 transition-opacity" style={{ zIndex: -1 }} />
              </div>
              <span className="text-xl font-bold font-[Syne] text-white tracking-wide">
                Krevean
              </span>
            </div>

            <p className="text-blue-300/70 text-sm leading-relaxed mb-6">
              Solusi bisnis terpercaya yang membantu perusahaan Anda mencapai
              kesuksesan melalui strategi inovatif dan layanan berkualitas tinggi.
            </p>

            {/* Social links */}
            <div className="flex gap-2">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  aria-label={social.label}
                  className="w-9 h-9 rounded-xl flex items-center justify-center transition-all duration-300 hover:scale-110"
                  style={{
                    background: "rgba(255,255,255,0.06)",
                    border: "1px solid rgba(255,255,255,0.08)",
                    color: "rgba(255,255,255,0.5)",
                  }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLAnchorElement).style.background =
                      "rgba(234,179,8,0.15)";
                    (e.currentTarget as HTMLAnchorElement).style.borderColor =
                      "rgba(234,179,8,0.3)";
                    (e.currentTarget as HTMLAnchorElement).style.color = "#fbbf24";
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLAnchorElement).style.background =
                      "rgba(255,255,255,0.06)";
                    (e.currentTarget as HTMLAnchorElement).style.borderColor =
                      "rgba(255,255,255,0.08)";
                    (e.currentTarget as HTMLAnchorElement).style.color =
                      "rgba(255,255,255,0.5)";
                  }}
                >
                  <social.icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-sm font-bold font-[Syne] mb-5 text-yellow-400 uppercase tracking-wider">
              Navigasi Cepat
            </h4>
            <ul className="space-y-2.5">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    className="text-blue-300/70 hover:text-white text-sm transition-all duration-200 hover:translate-x-1 inline-flex items-center gap-1.5 group"
                  >
                    <span className="w-1 h-1 rounded-full bg-blue-500 group-hover:bg-yellow-400 transition-colors" />
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-sm font-bold font-[Syne] mb-5 text-yellow-400 uppercase tracking-wider">
              Layanan Kami
            </h4>
            <ul className="space-y-2.5">
              {services.map((service, index) => (
                <li key={index}>
                  <span className="text-blue-300/70 hover:text-white text-sm transition-colors cursor-default flex items-center gap-1.5">
                    <span className="w-1 h-1 rounded-full bg-blue-500" />
                    {service}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-sm font-bold font-[Syne] mb-5 text-yellow-400 uppercase tracking-wider">
              Kontak Kami
            </h4>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-lg bg-blue-600/20 flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-4 h-4 text-blue-400" />
                </div>
                <div>
                  <div className="text-white text-sm font-medium">Alamat</div>
                  <span className="text-blue-300/70 text-sm">Jakarta Utara, Indonesia</span>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-lg bg-blue-600/20 flex items-center justify-center flex-shrink-0">
                  <Phone className="w-4 h-4 text-blue-400" />
                </div>
                <div>
                  <div className="text-white text-sm font-medium">Telepon</div>
                  <span className="text-blue-300/70 text-sm">+62 21 1234 5678</span>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-lg bg-blue-600/20 flex items-center justify-center flex-shrink-0">
                  <Mail className="w-4 h-4 text-blue-400" />
                </div>
                <div>
                  <div className="text-white text-sm font-medium">Email</div>
                  <span className="text-blue-300/70 text-sm">info@krevean.com</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div
        className="border-t relative"
        style={{ borderColor: "rgba(255,255,255,0.06)" }}
      >
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-blue-400/50 text-sm">
              © {new Date().getFullYear()}{" "}
              <span className="text-blue-300/70 font-medium">Krevean</span>. Semua
              hak dilindungi undang-undang.
            </p>
            <div className="flex gap-6 text-sm">
              {["Kebijakan Privasi", "Syarat & Ketentuan", "Cookie Policy"].map(
                (item) => (
                  <a
                    key={item}
                    href="#"
                    className="text-blue-400/50 hover:text-blue-200 transition-colors"
                  >
                    {item}
                  </a>
                )
              )}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
