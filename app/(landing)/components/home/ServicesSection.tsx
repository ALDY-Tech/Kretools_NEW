"use client";

import { useEffect, useRef, useState } from "react";
import {
  Briefcase,
  Settings,
  BarChart,
  Shield,
  Lightbulb,
  Headphones,
  ArrowUpRight,
} from "lucide-react";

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

const services = [
  {
    icon: Briefcase,
    title: "Konsultasi Bisnis",
    description:
      "Strategi bisnis yang tepat untuk mengoptimalkan pertumbuhan dan profitabilitas perusahaan Anda.",
    gradient: "from-blue-500 to-cyan-500",
    bgLight: "from-blue-50 to-cyan-50",
    num: "01",
  },
  {
    icon: Settings,
    title: "Manajemen Operasional",
    description:
      "Efisiensi operasional melalui sistem dan proses yang terstruktur dan terintegrasi dengan baik.",
    gradient: "from-amber-400 to-orange-500",
    bgLight: "from-amber-50 to-orange-50",
    num: "02",
  },
  {
    icon: BarChart,
    title: "Analisis Keuangan",
    description:
      "Laporan keuangan komprehensif dengan analisis mendalam untuk pengambilan keputusan bisnis.",
    gradient: "from-indigo-500 to-blue-600",
    bgLight: "from-indigo-50 to-blue-50",
    num: "03",
  },
  {
    icon: Shield,
    title: "Manajemen Risiko",
    description:
      "Identifikasi dan mitigasi risiko bisnis untuk melindungi aset dan keberlanjutan perusahaan.",
    gradient: "from-yellow-400 to-amber-500",
    bgLight: "from-yellow-50 to-amber-50",
    num: "04",
  },
  {
    icon: Lightbulb,
    title: "Inovasi & Pengembangan",
    description:
      "Solusi inovatif dan pengembangan produk untuk meningkatkan daya saing di pasar global.",
    gradient: "from-sky-500 to-blue-500",
    bgLight: "from-sky-50 to-blue-50",
    num: "05",
  },
  {
    icon: Headphones,
    title: "Dukungan 24/7",
    description:
      "Tim support yang siap membantu Anda kapan saja dengan respons cepat dan solusi efektif.",
    gradient: "from-orange-400 to-yellow-500",
    bgLight: "from-orange-50 to-yellow-50",
    num: "06",
  },
];

export function ServicesSection() {
  const { ref, inView } = useInView();

  return (
    <section
      id="services"
      className="py-24 relative overflow-hidden"
      style={{
        background: "linear-gradient(180deg, #f8fafc 0%, #f1f5f9 100%)",
      }}
    >
      {/* Background decoration */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-blue-200 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-blue-200 to-transparent" />

      <div className="container mx-auto px-4" ref={ref}>
        {/* Header */}
        <div
          className={`text-center mb-16 transition-all duration-700 ${
            inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <div className="section-label justify-center mb-4">LAYANAN KAMI</div>
          <h2 className="text-4xl md:text-5xl font-bold font-[Syne] text-gray-900 mb-4">
            Layanan{" "}
            <span
              style={{
                background: "linear-gradient(135deg, #2563eb, #eab308)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              Unggulan
            </span>
          </h2>
          <p className="text-lg text-gray-500 max-w-2xl mx-auto">
            Kami menyediakan berbagai layanan profesional yang dirancang khusus
            untuk memenuhi kebutuhan bisnis Anda dengan standar kualitas terbaik.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <div
              key={index}
              className={`group relative rounded-2xl p-7 bg-white border border-gray-100 cursor-default overflow-hidden
                transition-all duration-500 hover:-translate-y-2 hover:border-transparent hover:shadow-2xl
                ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"}
              `}
              style={{
                transitionDelay: inView ? `${index * 80}ms` : "0ms",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLDivElement).style.boxShadow =
                  "0 25px 60px rgba(37,99,235,0.15)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLDivElement).style.boxShadow = "";
              }}
            >
              {/* Background number */}
              <div
                className={`absolute top-4 right-4 text-6xl font-black font-[Syne] text-transparent bg-gradient-to-br ${service.gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-300`}
                style={{
                  WebkitBackgroundClip: "text",
                  backgroundClip: "text",
                }}
              >
                {service.num}
              </div>

              {/* Gradient background on hover */}
              <div
                className={`absolute inset-0 bg-gradient-to-br ${service.bgLight} opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl`}
              />

              <div className="relative z-10">
                {/* Icon */}
                <div
                  className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${service.gradient} flex items-center justify-center mb-5 shadow-lg group-hover:scale-110 transition-transform duration-300`}
                >
                  <service.icon className="w-7 h-7 text-white" />
                </div>

                {/* Title */}
                <h3 className="text-xl font-bold font-[Syne] text-gray-900 mb-3 group-hover:text-blue-700 transition-colors">
                  {service.title}
                </h3>

                {/* Description */}
                <p className="text-gray-500 leading-relaxed text-sm mb-4">
                  {service.description}
                </p>

                {/* Link */}
                <div className="flex items-center gap-1.5 text-blue-600 text-sm font-semibold opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-300">
                  Selengkapnya
                  <ArrowUpRight className="w-4 h-4" />
                </div>
              </div>

              {/* Bottom gradient line */}
              <div
                className={`absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r ${service.gradient} scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left rounded-b-2xl`}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
