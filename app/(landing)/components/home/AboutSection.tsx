"use client";

import { useEffect, useRef, useState } from "react";
import { Users, Award, Target, TrendingUp, CheckCircle } from "lucide-react";
import { ImageWithFallback } from "../image/ImageWithFallback";

function useInView(threshold = 0.2) {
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

const strengths = [
  "Tim berpengalaman & berdedikasi tinggi",
  "Solusi custom sesuai kebutuhan bisnis Anda",
  "Transparansi penuh dalam setiap proses",
  "Dukungan purna jual yang responsif",
];

export function AboutSection() {
  const { ref, inView } = useInView();

  const stats = [
    {
      icon: Users,
      number: "50+",
      label: "Klien Puas",
      gradient: "from-blue-500 to-cyan-500",
      glow: "rgba(59,130,246,0.3)",
    },
    {
      icon: Award,
      number: "1+",
      label: "Tahun Pengalaman",
      gradient: "from-yellow-400 to-orange-500",
      glow: "rgba(234,179,8,0.3)",
    },
    {
      icon: Target,
      number: "95%",
      label: "Tingkat Kepuasan",
      gradient: "from-blue-500 to-indigo-600",
      glow: "rgba(99,102,241,0.3)",
    },
    {
      icon: TrendingUp,
      number: "50+",
      label: "Proyek Selesai",
      gradient: "from-amber-400 to-yellow-500",
      glow: "rgba(251,191,36,0.3)",
    },
  ];

  return (
    <section id="about" className="py-24 bg-white overflow-hidden">
      <div className="container mx-auto px-4" ref={ref}>
        {/* Section header */}
        <div className={`text-center mb-16 transition-all duration-700 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <div className="section-label justify-center mb-4">TENTANG KAMI</div>
          <h2 className="text-4xl md:text-5xl font-bold font-[Syne] text-gray-900">
            Tentang{" "}
            <span
              style={{
                background: "linear-gradient(135deg, #2563eb, #eab308)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              Kretools
            </span>
          </h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left: Text + Stats */}
          <div className={`transition-all duration-700 delay-200 ${inView ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-12"}`}>
            <p className="text-lg text-gray-600 leading-relaxed mb-4">
              Dengan pengalaman lebih dari 1 tahun di industri, kami telah
              membantu puluhan perusahaan mencapai tujuan bisnis mereka melalui
              solusi inovatif dan strategi yang terbukti efektif.
            </p>
            <p className="text-lg text-gray-600 leading-relaxed mb-8">
              Tim profesional kami terdiri dari ahli-ahli berpengalaman yang
              berkomitmen memberikan layanan terbaik dengan standar kualitas
              tinggi dan kepuasan pelanggan sebagai prioritas utama.
            </p>

            {/* Strengths */}
            <div className="space-y-3 mb-10">
              {strengths.map((s, i) => (
                <div key={i} className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-blue-600 flex-shrink-0" />
                  <span className="text-gray-700">{s}</span>
                </div>
              ))}
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 gap-4">
              {stats.map((stat, index) => (
                <div
                  key={index}
                  className={`relative group rounded-2xl p-5 cursor-default transition-all duration-300 hover:-translate-y-1 overflow-hidden border border-gray-100 hover:border-transparent`}
                  style={{
                    background: "white",
                    boxShadow: "0 4px 20px rgba(0,0,0,0.06)",
                  }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLDivElement).style.boxShadow = `0 12px 40px ${stat.glow}`;
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLDivElement).style.boxShadow =
                      "0 4px 20px rgba(0,0,0,0.06)";
                  }}
                >
                  {/* Gradient icon */}
                  <div
                    className={`w-10 h-10 rounded-xl bg-gradient-to-br ${stat.gradient} flex items-center justify-center mb-3 group-hover:scale-110 transition-transform duration-300`}
                  >
                    <stat.icon className="w-5 h-5 text-white" />
                  </div>
                  <div className="text-2xl font-bold font-[Syne] text-gray-900 mb-0.5">
                    {stat.number}
                  </div>
                  <div className="text-sm text-gray-500">{stat.label}</div>
                  {/* Corner accent */}
                  <div
                    className={`absolute -bottom-4 -right-4 w-16 h-16 rounded-full bg-gradient-to-br ${stat.gradient} opacity-5 group-hover:opacity-15 transition-opacity`}
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Right: Image */}
          <div className={`relative transition-all duration-700 delay-400 ${inView ? "opacity-100 translate-x-0" : "opacity-0 translate-x-12"}`}>
            {/* Image wrapper */}
            <div className="relative mx-6 lg:mx-0">
              {/* Decorative background shape */}
              <div
                className="absolute -inset-6 rounded-3xl opacity-10"
                style={{
                  background:
                    "linear-gradient(135deg, #2563eb 0%, #eab308 100%)",
                }}
              />

              <div className="relative rounded-3xl p-1.5 bg-gradient-to-br from-blue-600 to-blue-800 shadow-2xl shadow-blue-600/20">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1694702740570-0a31ee1525c7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBvZmZpY2UlMjBidWlsZGluZ3xlbnwxfHx8fDE3NTg0MTM4ODV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                  alt="Gedung kantor modern"
                  className="w-full h-64 md:h-96 object-cover rounded-2xl"
                  width={1080}
                  height={720}
                />
                <div className="absolute inset-1.5 rounded-2xl bg-gradient-to-t from-blue-900/40 to-transparent" />
              </div>

              {/* Floating badge */}
              <div className="absolute -top-4 -right-4 sm:-top-5 sm:-right-5 bg-white rounded-2xl px-4 py-2.5 shadow-xl border border-gray-100">
                <div className="text-xs text-gray-400 mb-0.5">Since</div>
                <div className="text-2xl font-bold font-[Syne] text-blue-700">
                  2024
                </div>
              </div>

              {/* Floating badge 2 */}
              <div className="absolute -bottom-4 -left-4 sm:-bottom-5 sm:-left-5 bg-gradient-to-br from-yellow-400 to-orange-400 rounded-2xl px-4 py-2.5 shadow-xl">
                <div className="text-xs text-yellow-900 font-medium mb-0.5">
                  Kepuasan Klien
                </div>
                <div className="text-2xl font-bold font-[Syne] text-yellow-900">
                  95%
                </div>
              </div>

              {/* Decorative dots */}
              <div
                className="absolute -bottom-8 right-8 w-16 h-16 opacity-30"
                style={{
                  backgroundImage:
                    "radial-gradient(circle, #2563eb 1.5px, transparent 1.5px)",
                  backgroundSize: "8px 8px",
                }}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}