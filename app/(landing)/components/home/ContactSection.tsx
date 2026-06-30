"use client";

import { useEffect, useRef, useState } from "react";
import {
  Mail,
  Phone,
  MapPin,
  Clock,
  ArrowRight,
  Send,
  Instagram,
  Linkedin,
} from "lucide-react";
import { Button } from "@/components/ui/button";

// ✅ Ganti dengan nomor WhatsApp bisnis Anda (format: 628xxxxxxxxx, tanpa + atau spasi)
const WA_NUMBER = "6281905534664";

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
    content: "info@kretools.com",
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
  { icon: Instagram, href: "#", label: "Instagram" },
  { icon: Linkedin, href: "#", label: "LinkedIn" },
];

export function ContactSection() {
  const { ref, inView } = useInView();
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);

  // Controlled form state
  const [nama, setNama] = useState("");
  const [email, setEmail] = useState("");
  const [telepon, setTelepon] = useState("");
  const [subjek, setSubjek] = useState("");
  const [pesan, setPesan] = useState("");

  const waLinkRef = useRef<HTMLAnchorElement>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Format pesan WhatsApp
    const lines: string[] = [
      `Halo Kretools!`,
      ``,
      `Nama: ${nama}`,
      `Email: ${email}`,
      ...(telepon ? [`Telepon: ${telepon}`] : []),
      ...(subjek ? [`Subjek: ${subjek}`] : []),
      ``,
      `Pesan:`,
      pesan,
    ];

    const text = lines.join("\n");
    const url = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(text)}`;

    // Set href langsung ke DOM (synchronous) lalu klik
    if (waLinkRef.current) {
      waLinkRef.current.href = url;
      waLinkRef.current.click();
    }

    setSending(true);
    setTimeout(() => {
      setSending(false);
      setSent(true);
    }, 800);
  };

  return (
    <>
      <section id="contact" className="py-0 relative overflow-hidden">
      <div ref={ref} className="grid lg:grid-cols-2">
        {/* Left — Dark Info Panel */}
        <div
          className={`relative flex flex-col justify-center px-6 sm:px-10 py-16 lg:py-20 transition-all duration-700 ${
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
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-10">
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
          className={`flex flex-col justify-center px-6 sm:px-10 py-16 lg:py-20 bg-white transition-all duration-700 delay-200 ${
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
                      value={nama}
                      onChange={(e) => setNama(e.target.value)}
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
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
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
                    value={telepon}
                    onChange={(e) => setTelepon(e.target.value)}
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
                    value={subjek}
                    onChange={(e) => setSubjek(e.target.value)}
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
                    value={pesan}
                    onChange={(e) => setPesan(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 text-gray-900 placeholder:text-gray-400 text-sm
                      outline-none transition-all duration-200 resize-none
                      focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10"
                  />
                </div>

                <Button
                  type="submit"
                  disabled={sending}
                  className="btn-shimmer w-full bg-green-600 hover:bg-green-700 text-white font-bold py-6 rounded-2xl
                    shadow-lg shadow-green-600/30 hover:shadow-green-600/50 transition-all duration-300 hover:scale-[1.02]
                    disabled:opacity-70 disabled:cursor-not-allowed disabled:scale-100 gap-2 text-base"
                >
                  {sending ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      Membuka WhatsApp...
                    </>
                  ) : (
                    <>
                      {/* WhatsApp icon SVG */}
                      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                      </svg>
                      Kirim via WhatsApp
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

      {/* Hidden anchor untuk WhatsApp redirect */}
      <a
        ref={waLinkRef}
        href="#"
        target="_blank"
        rel="noopener noreferrer"
        aria-hidden="true"
        className="hidden"
      />
    </>
  );
}
