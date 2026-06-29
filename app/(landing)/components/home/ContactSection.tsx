"use client";

import { useEffect, useRef, useState } from "react";
import {
  Mail,
  Phone,
  MapPin,
  Clock,
  ArrowRight,
  Send,
  Facebook,
  Instagram,
  Linkedin,
  Twitter,
} from "lucide-react";
import { Button } from "@/components/ui/button";

function useInView(threshold = 0.1) {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setInView(true); obs.disconnect(); } },
      { threshold }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [threshold]);
  return { ref, inView };
}

const contactInfo = [
  {
    icon: Phone,
    title: "Telepon",
    content: "+62 21 1234 5678",
    sub: "Senin - Jumat",
    gradient: "from-blue-500 to-cyan-500",
  },
  {
    icon: Mail,
    title: "Email",
    content: "info@krevean.com",
    sub: "Balasan < 24 jam",
    gradient: "from-amber-400 to-orange-500",
  },
  {
    icon: MapPin,
    title: "Alamat",
    content: "Jakarta Utara",
    sub: "Indonesia",
    gradient: "from-indigo-500 to-blue-600",
  },
  {
    icon: Clock,
    title: "Jam Operasional",
    content: "09:00 - 18:00",
    sub: "Senin - Jumat",
    gradient: "from-yellow-400 to-amber-500",
  },
];

const socialLinks = [
  { icon: Facebook, href: "#", label: "Facebook" },
  { icon: Twitter, href: "#", label: "Twitter" },
  { icon: Instagram, href: "#", label: "Instagram" },
  { icon: Linkedin, href: "#", label: "LinkedIn" },
];

export function ContactSection() {
  const { ref, inView } = useInView();
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSending(true);
    setTimeout(() => {
      setSending(false);
      setSent(true);
    }, 1800);
  };

  return (
    <section id="contact" className="py-0 relative overflow-hidden">
      <div ref={ref} className="grid lg:grid-cols-2 min-h-[700px]">
        {/* Left — Dark Info Panel */}
        <div
          className={`relative flex flex-col justify-center px-10 py-20 transition-all duration-700 ${
            inView ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-12"
          }`}
          style={{
            background:
              "linear-gradient(135deg, #0f172a 0%, #1e3a8a 60%, #1d4ed8 100%)",
          }}
        >
          {/* Background decoration */}
          <div
            className="absolute top-0 left-0 right-0 bottom-0 pointer-events-none opacity-10"
            style={{
              backgroundImage: `linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px),
                linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)`,
              backgroundSize: "40px 40px",
            }}
          />
          <div
            className="absolute -bottom-20 -right-20 w-64 h-64 rounded-full pointer-events-none opacity-20"
            style={{
              background: "radial-gradient(circle, #eab308, transparent 70%)",
              filter: "blur(40px)",
            }}
          />

          <div className="relative z-10 max-w-md">
            <div className="inline-flex items-center gap-2 rounded-full px-4 py-2 mb-6 text-sm text-yellow-300 font-medium border border-yellow-400/30"
              style={{ background: "rgba(255,255,255,0.05)" }}
            >
              <Send className="w-4 h-4" />
              Hubungi Kami
            </div>

            <h2 className="text-4xl md:text-5xl font-bold font-[Syne] text-white mb-4">
              Mulai{" "}
              <span
                style={{
                  background: "linear-gradient(135deg, #fbbf24, #f97316)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                Diskusi
              </span>
              <br />
              Bersama Kami
            </h2>
            <p className="text-blue-200 mb-10 leading-relaxed">
              Siap membantu Anda mengembangkan bisnis? Jangan ragu untuk
              menghubungi tim kami untuk konsultasi gratis dan diskusi lebih lanjut.
            </p>

            {/* Contact Cards */}
            <div className="grid grid-cols-2 gap-3 mb-10">
              {contactInfo.map((info, i) => (
                <div
                  key={i}
                  className="rounded-2xl p-4 transition-all duration-300 hover:-translate-y-1"
                  style={{
                    background: "rgba(255,255,255,0.07)",
                    backdropFilter: "blur(12px)",
                    border: "1px solid rgba(255,255,255,0.1)",
                  }}
                >
                  <div
                    className={`w-9 h-9 rounded-xl bg-gradient-to-br ${info.gradient} flex items-center justify-center mb-3`}
                  >
                    <info.icon className="w-4 h-4 text-white" />
                  </div>
                  <div className="text-white/50 text-xs mb-0.5">{info.title}</div>
                  <div className="text-white text-sm font-semibold leading-tight">{info.content}</div>
                  <div className="text-white/40 text-xs mt-0.5">{info.sub}</div>
                </div>
              ))}
            </div>

            {/* Social Links */}
            <div>
              <p className="text-white/50 text-xs mb-3 uppercase tracking-widest">
                Follow Us
              </p>
              <div className="flex gap-3">
                {socialLinks.map((s, i) => (
                  <a
                    key={i}
                    href={s.href}
                    aria-label={s.label}
                    className="w-9 h-9 rounded-xl flex items-center justify-center text-white/60 hover:text-white transition-all duration-300 hover:scale-110"
                    style={{
                      background: "rgba(255,255,255,0.07)",
                      border: "1px solid rgba(255,255,255,0.1)",
                    }}
                    onMouseEnter={(e) => {
                      (e.currentTarget as HTMLAnchorElement).style.background =
                        "rgba(234,179,8,0.2)";
                      (e.currentTarget as HTMLAnchorElement).style.borderColor =
                        "rgba(234,179,8,0.4)";
                    }}
                    onMouseLeave={(e) => {
                      (e.currentTarget as HTMLAnchorElement).style.background =
                        "rgba(255,255,255,0.07)";
                      (e.currentTarget as HTMLAnchorElement).style.borderColor =
                        "rgba(255,255,255,0.1)";
                    }}
                  >
                    <s.icon className="w-4 h-4" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Right — Contact Form */}
        <div
          className={`flex flex-col justify-center px-10 py-20 bg-white transition-all duration-700 delay-200 ${
            inView ? "opacity-100 translate-x-0" : "opacity-0 translate-x-12"
          }`}
        >
          <div className="max-w-md mx-auto w-full">
            <div className="section-label mb-4">KIRIM PESAN</div>
            <h3 className="text-3xl font-bold font-[Syne] text-gray-900 mb-2">
              Kami siap mendengarkan
            </h3>
            <p className="text-gray-500 mb-8">
              Isi form di bawah ini dan kami akan menghubungi Anda dalam 1x24 jam.
            </p>

            {sent ? (
              <div className="text-center py-12">
                <div className="text-6xl mb-4">✅</div>
                <h4 className="text-xl font-bold font-[Syne] text-gray-900 mb-2">
                  Pesan Terkirim!
                </h4>
                <p className="text-gray-500">
                  Tim kami akan menghubungi Anda segera. Terima kasih!
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                      Nama Lengkap
                    </label>
                    <input
                      type="text"
                      placeholder="Nama Anda"
                      required
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 text-gray-900 placeholder:text-gray-400 text-sm
                        outline-none transition-all duration-200
                        focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                      Email
                    </label>
                    <input
                      type="email"
                      placeholder="nama@email.com"
                      required
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 text-gray-900 placeholder:text-gray-400 text-sm
                        outline-none transition-all duration-200
                        focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                    Nomor Telepon
                  </label>
                  <input
                    type="tel"
                    placeholder="+62 812 3456 7890"
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 text-gray-900 placeholder:text-gray-400 text-sm
                      outline-none transition-all duration-200
                      focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                    Subjek
                  </label>
                  <input
                    type="text"
                    placeholder="Subjek pesan Anda"
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 text-gray-900 placeholder:text-gray-400 text-sm
                      outline-none transition-all duration-200
                      focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                    Pesan
                  </label>
                  <textarea
                    placeholder="Ceritakan kebutuhan bisnis Anda..."
                    rows={4}
                    required
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 text-gray-900 placeholder:text-gray-400 text-sm
                      outline-none transition-all duration-200 resize-none
                      focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10"
                  />
                </div>

                <Button
                  type="submit"
                  disabled={sending}
                  className="btn-shimmer w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-6 rounded-2xl
                    shadow-lg shadow-blue-600/30 hover:shadow-blue-600/50 transition-all duration-300 hover:scale-[1.02]
                    disabled:opacity-70 disabled:cursor-not-allowed disabled:scale-100 gap-2 text-base"
                >
                  {sending ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      Mengirim...
                    </>
                  ) : (
                    <>
                      Kirim Pesan
                      <ArrowRight className="w-5 h-5" />
                    </>
                  )}
                </Button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
