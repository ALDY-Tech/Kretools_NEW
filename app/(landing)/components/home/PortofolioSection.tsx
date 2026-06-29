"use client";

import { useState, useEffect, useRef } from "react";
import { ExternalLink, Calendar, Users, ArrowRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ImageWithFallback } from "../image/ImageWithFallback";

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

const portfolioItems = [
  {
    id: 1,
    title: "Corporate Website Blue Yellow",
    category: "Corporate",
    description:
      "Website perusahaan dengan design modern, CMS terintegrasi, dan fitur multi-bahasa untuk meningkatkan brand awareness secara global.",
    image:
      "https://images.unsplash.com/photo-1516608427826-02bd1660ae12?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb3Jwb3JhdGUlMjB3ZWJzbWVyY2UlMjB3ZWJzaXRlJTIwZGFzaGJvYXJkfGVufDF8fHx8MTc1ODQwMjk2NHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    technologies: ["Next.js", "Postgres", "TypeScript", "Docker"],
    client: "PT Blue Yellow Indonesia",
    year: "2025",
    link: "https://www.blueyellowindonesia.com",
    stats: { users: "100+", performance: "95%" },
  },
  {
    id: 2,
    title: "Corporate Website W&D",
    category: "Corporate",
    description:
      "Website perusahaan dengan design modern, CMS terintegrasi, dan fitur multi-bahasa untuk meningkatkan brand awareness secara global.",
    image:
      "https://images.unsplash.com/photo-1462396240927-52058a6a84ec?q=80&w=1073&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    technologies: ["Next.js", "TypeScript", "Prisma", "PostgreSQL"],
    client: "W&D",
    year: "2025",
    link: "https://sora.kretools.id",
    stats: { users: "200+", performance: "98.5%" },
  },
];

const allCategories = ["Semua", "E-Commerce", "Corporate", "Food & Beverage", "SaaS", "Fintech", "Healthcare"];

const globalStats = [
  { value: "5+", label: "Proyek Selesai", color: "text-blue-600" },
  { value: "500+", label: "Total Users", color: "text-amber-500" },
  { value: "98.9%", label: "Average Uptime", color: "text-blue-600" },
  { value: "95%", label: "Client Retention", color: "text-amber-500" },
];

export function PortfolioSection() {
  const [activeCategory, setActiveCategory] = useState("Semua");
  const { ref, inView } = useInView();

  const filtered =
    activeCategory === "Semua"
      ? portfolioItems
      : portfolioItems.filter((p) => p.category === activeCategory);

  return (
    <section
      id="portfolio"
      className="py-24 relative overflow-hidden"
      style={{
        background: "linear-gradient(180deg, #ffffff 0%, #f0f4ff 100%)",
      }}
    >
      {/* Background decoration */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, rgba(37,99,235,0.04) 0%, transparent 70%)",
        }}
      />

      <div className="container mx-auto px-4" ref={ref}>
        {/* Header */}
        <div
          className={`text-center mb-12 transition-all duration-700 ${
            inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <div className="section-label justify-center mb-4">PORTFOLIO KAMI</div>
          <h2 className="text-4xl md:text-5xl font-bold font-[Syne] text-gray-900 mb-4">
            Hasil Karya{" "}
            <span
              style={{
                background: "linear-gradient(135deg, #2563eb, #eab308)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              Terbaik
            </span>
          </h2>
          <p className="text-lg text-gray-500 max-w-2xl mx-auto">
            Lihat hasil karya terbaik kami dalam mengembangkan solusi digital
            yang inovatif dan berkualitas tinggi.
          </p>
        </div>

        {/* Category Filter — pill tabs */}
        <div
          className={`flex flex-wrap justify-center gap-2 mb-12 transition-all duration-700 delay-200 ${
            inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          }`}
        >
          {allCategories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-5 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 ${
                activeCategory === cat
                  ? "bg-blue-600 text-white shadow-lg shadow-blue-600/30 scale-105"
                  : "bg-white text-gray-600 border border-gray-200 hover:border-blue-300 hover:text-blue-600 hover:shadow-md"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Portfolio Grid */}
        <div className="grid md:grid-cols-2 gap-8 mb-16">
          {filtered.length > 0 ? (
            filtered.map((item, i) => (
              <div
                key={item.id}
                className={`group relative rounded-3xl overflow-hidden bg-white border border-gray-100
                  shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2
                  ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"}
                `}
                style={{ transitionDelay: inView ? `${i * 100 + 300}ms` : "0ms" }}
              >
                {/* Image */}
                <div className="relative overflow-hidden h-56">
                  <ImageWithFallback
                    src={item.image}
                    alt={item.title}
                    width={800}
                    height={600}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  {/* Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-gray-900/80 via-gray-900/20 to-transparent opacity-60 group-hover:opacity-80 transition-opacity" />

                  {/* Top badge */}
                  <div className="absolute top-4 left-4">
                    <Badge className="bg-blue-600/90 text-white border-0 backdrop-blur-sm text-xs font-semibold px-3 py-1">
                      {item.category}
                    </Badge>
                  </div>

                  {/* Hover button — link ke website */}
                  <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <a
                      href={item.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-9 h-9 rounded-full bg-white/20 backdrop-blur-sm border border-white/30 flex items-center justify-center text-white hover:bg-white hover:text-blue-600 transition-colors"
                      aria-label={`Buka ${item.title}`}
                    >
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  </div>

                  {/* Bottom title overlay */}
                  <div className="absolute bottom-0 left-0 right-0 p-5 translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                    <h3 className="text-xl font-bold font-[Syne] text-white">
                      {item.title}
                    </h3>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <p className="text-gray-500 text-sm leading-relaxed mb-4 line-clamp-2">
                    {item.description}
                  </p>

                  {/* Tech badges */}
                  <div className="flex flex-wrap gap-2 mb-5">
                    {item.technologies.slice(0, 4).map((tech, ti) => (
                      <span
                        key={ti}
                        className="px-3 py-1 rounded-full text-xs font-semibold bg-blue-50 text-blue-700 border border-blue-100"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Stats row */}
                  <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                    <div className="flex items-center gap-4 text-sm text-gray-400">
                      <div className="flex items-center gap-1.5">
                        <Calendar className="w-4 h-4" />
                        <span>{item.year}</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <Users className="w-4 h-4" />
                        <span>{item.stats.users} users</span>
                      </div>
                    </div>
                    <a
                      href={item.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-600 hover:text-blue-700 transition-colors group/link"
                    >
                      Lihat Detail
                      <ArrowRight className="w-3.5 h-3.5 group-hover/link:translate-x-0.5 transition-transform" />
                    </a>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="col-span-2 text-center py-16 text-gray-400">
              <div className="text-4xl mb-4">🚧</div>
              <p className="text-lg font-medium">Proyek kategori ini segera hadir</p>
            </div>
          )}
        </div>

        {/* Global Stats */}
        <div
          className={`rounded-3xl border border-gray-100 bg-white p-8 shadow-lg transition-all duration-700 delay-500 ${
            inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {globalStats.map((s, i) => (
              <div key={i} className="text-center group">
                <div
                  className={`text-4xl font-bold font-[Syne] ${s.color} mb-1 group-hover:scale-110 transition-transform duration-300`}
                >
                  {s.value}
                </div>
                <p className="text-gray-500 text-sm">{s.label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div
          className={`mt-14 text-center transition-all duration-700 delay-600 ${
            inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <h3 className="text-2xl md:text-3xl font-bold font-[Syne] mb-4 text-gray-900">
            Siap Memulai Proyek{" "}
            <span
              style={{
                background: "linear-gradient(135deg, #2563eb, #eab308)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              Berikutnya?
            </span>
          </h3>
          <p className="text-gray-500 mb-8 max-w-xl mx-auto">
            Mari diskusikan kebutuhan proyek Anda dan wujudkan solusi digital
            yang sesuai dengan visi bisnis Anda.
          </p>
          <Button
            asChild
            size="lg"
            className="btn-shimmer bg-blue-600 hover:bg-blue-700 text-white font-bold px-10 py-6 rounded-2xl shadow-lg shadow-blue-600/30 hover:shadow-blue-600/50 transition-all duration-300 hover:scale-105 gap-2"
          >
            <a href="#contact">
              Mulai Konsultasi
              <ArrowRight className="w-5 h-5" />
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
}