"use client";

import { Star, Quote } from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

const testimonials = [
  {
    name: "Bembi Kris Foklan",
    position: "Founder, PT Blue Yellow",
    content:
      "Kretools telah membantu kami mengoptimalkan personal branding perusahaan dengan sangat baik. Tim mereka profesional dan hasil yang diberikan melebihi ekspektasi kami.",
    rating: 4,
    avatar: "BK",
    gradient: "from-blue-500 to-cyan-500",
  },
  {
    name: "Sari Dewi",
    position: "Direktur Keuangan, Global Trade",
    content:
      "Layanan konsultasi keuangan mereka sangat membantu dalam pengambilan keputusan strategis. Analisis yang detail dan rekomendasi yang actionable.",
    rating: 5,
    avatar: "SD",
    gradient: "from-amber-400 to-orange-500",
  },
  {
    name: "Ahmad Rahman",
    position: "Founder, Creative Solutions",
    content:
      "Dukungan 24/7 mereka luar biasa. Setiap kali ada masalah, tim support selalu siap membantu dengan solusi yang tepat dan cepat.",
    rating: 5,
    avatar: "AR",
    gradient: "from-indigo-500 to-blue-600",
  },
  {
    name: "Rina Marlina",
    position: "CEO, PT Maju Bersama",
    content:
      "Solusi bisnis yang diberikan Kretools benar-benar mengubah cara kami beroperasi. ROI kami meningkat signifikan dalam waktu 3 bulan pertama.",
    rating: 5,
    avatar: "RM",
    gradient: "from-yellow-400 to-amber-500",
  },
  {
    name: "Doni Setiawan",
    position: "COO, Startup Nusantara",
    content:
      "Kretools bukan sekadar vendor, mereka adalah mitra bisnis sejati yang benar-benar peduli dengan pertumbuhan perusahaan kami.",
    rating: 5,
    avatar: "DS",
    gradient: "from-sky-500 to-blue-500",
  },
  {
    name: "Hesti Pratiwi",
    position: "Marketing Dir., Brand Co.",
    content:
      "Tim kreatif Kretools memahami kebutuhan brand kami dengan sangat baik. Hasilnya selalu memuaskan dan tepat sasaran.",
    rating: 4,
    avatar: "HP",
    gradient: "from-orange-400 to-rose-500",
  },
];

function TestimonialCard({
  t,
}: {
  t: (typeof testimonials)[0];
}) {
  return (
    <div
      className="flex-shrink-0 w-80 mx-4 rounded-2xl p-6 relative overflow-hidden"
      style={{
        background: "rgba(255,255,255,0.07)",
        backdropFilter: "blur(16px)",
        WebkitBackdropFilter: "blur(16px)",
        border: "1px solid rgba(255,255,255,0.12)",
      }}
    >
      {/* Quote decoration */}
      <div className="absolute -top-2 -right-2 opacity-10">
        <Quote className="w-20 h-20 text-white" />
      </div>

      {/* Stars */}
      <div className="flex gap-1 mb-4">
        {Array.from({ length: 5 }).map((_, i) => (
          <Star
            key={i}
            className={`w-4 h-4 ${
              i < t.rating
                ? "fill-yellow-400 text-yellow-400"
                : "fill-white/10 text-white/10"
            }`}
          />
        ))}
      </div>

      {/* Content */}
      <p className="text-white/80 text-sm leading-relaxed mb-5 italic">
        &ldquo;{t.content}&rdquo;
      </p>

      {/* Author */}
      <div className="flex items-center gap-3 pt-4 border-t border-white/10">
        <Avatar className="w-10 h-10 ring-2 ring-white/20">
          <AvatarFallback
            className={`bg-gradient-to-br ${t.gradient} text-white text-sm font-bold`}
          >
            {t.avatar}
          </AvatarFallback>
        </Avatar>
        <div>
          <div className="text-white font-semibold text-sm">{t.name}</div>
          <div className="text-white/50 text-xs">{t.position}</div>
        </div>
      </div>
    </div>
  );
}

export function TestimonialsSection() {
  // Duplicate for seamless loop
  const all = [...testimonials, ...testimonials];

  return (
    <section
      id="testimonials"
      className="py-24 overflow-hidden relative"
      style={{
        background:
          "linear-gradient(135deg, #0f172a 0%, #1e3a8a 50%, #0f172a 100%)",
      }}
    >
      {/* Decorative blobs */}
      <div
        className="absolute top-0 left-1/4 w-64 h-64 rounded-full pointer-events-none opacity-20"
        style={{
          background: "radial-gradient(circle, #3b82f6, transparent 70%)",
          filter: "blur(40px)",
        }}
      />
      <div
        className="absolute bottom-0 right-1/4 w-64 h-64 rounded-full pointer-events-none opacity-15"
        style={{
          background: "radial-gradient(circle, #eab308, transparent 70%)",
          filter: "blur(40px)",
        }}
      />

      <div className="container mx-auto px-4 mb-14">
        <div className="text-center">
          <div className="inline-flex items-center gap-2 rounded-full px-4 py-2 mb-6 text-sm text-yellow-300 font-medium border border-yellow-400/30"
            style={{ background: "rgba(255,255,255,0.05)", backdropFilter: "blur(8px)" }}
          >
            <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
            Testimoni Klien
          </div>
          <h2 className="text-4xl md:text-5xl font-bold font-[Syne] text-white mb-4">
            Apa Kata{" "}
            <span
              style={{
                background: "linear-gradient(135deg, #fbbf24, #f97316)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              Klien Kami
            </span>
          </h2>
          <p className="text-blue-300 max-w-2xl mx-auto text-lg">
            Kepuasan klien adalah prioritas utama kami. Berikut adalah testimoni
            dari klien yang telah merasakan manfaat layanan kami.
          </p>
        </div>
      </div>

      {/* Marquee track */}
      <div className="relative">
        {/* Fade edges */}
        <div className="absolute left-0 top-0 bottom-0 w-24 z-10 pointer-events-none"
          style={{ background: "linear-gradient(to right, #0f172a, transparent)" }}
        />
        <div className="absolute right-0 top-0 bottom-0 w-24 z-10 pointer-events-none"
          style={{ background: "linear-gradient(to left, #0f172a, transparent)" }}
        />

        <div
          className="flex animate-marquee"
          style={{ willChange: "transform" }}
        >
          {all.map((t, i) => (
            <TestimonialCard key={i} t={t} />
          ))}
        </div>
      </div>

      {/* Rating summary */}
      <div className="container mx-auto px-4 mt-14">
        <div className="flex flex-wrap justify-center items-center gap-8">
          <div className="text-center">
            <div className="text-5xl font-bold font-[Syne] text-white mb-1">4.9</div>
            <div className="flex justify-center gap-0.5 mb-1">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
              ))}
            </div>
            <div className="text-blue-300 text-sm">Rating Keseluruhan</div>
          </div>
          <div className="w-px h-16 bg-white/10 hidden md:block" />
          <div className="text-center">
            <div className="text-5xl font-bold font-[Syne] text-white mb-1">50+</div>
            <div className="text-blue-300 text-sm">Klien Puas</div>
          </div>
          <div className="w-px h-16 bg-white/10 hidden md:block" />
          <div className="text-center">
            <div className="text-5xl font-bold font-[Syne] text-white mb-1">95%</div>
            <div className="text-blue-300 text-sm">Tingkat Retensi</div>
          </div>
        </div>
      </div>
    </section>
  );
}
