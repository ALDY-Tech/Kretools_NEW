"use client"; // Tambahkan ini jika kamu nantinya ingin membuat tombol filter kategori berfungsi

import { ExternalLink, Calendar, Users } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ImageWithFallback } from "../image/ImageWithFallback";

export function PortfolioSection() {
  const portfolioItems = [
    {
      id: 1,
      title: "Corporate Website Blue Yellow",
      category: "Corporate",
      description:
        "Website perusahaan dengan design modern, CMS terintegrasi, dan fitur multi-bahasa untuk meningkatkan brand awareness secara global.",
      image:
        "https://images.unsplash.com/photo-1516608427826-02bd1660ae12?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb3Jwb3JhdGUlMjB3ZWJzbWVyY2UlMjB3ZWJzaXRlJTIwZGFzaGJvYXJkfGVufDF8fHx8MTc1ODQwMjk2NHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      technologies: ["Next", "Postgres", "Typescript", "Docker"],
      client: "PT Blue Yellow Indonesia",
      year: "2025",
      stats: {
        users: "100+",
        performance: "95%",
      },
    },
    {
      id: 2,
      title: "Corporate Website ",
      category: "Corporate",
      description:
        "Website perusahaan dengan design modern, CMS terintegrasi, dan fitur multi-bahasa untuk meningkatkan brand awareness secara global.",
      image:
        "https://images.unsplash.com/photo-1462396240927-52058a6a84ec?q=80&w=1073&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      technologies: ["Next.js", "TypeScript", "Prisma", "PostgreSQL"],
      client: "W&D ",
      year: "2025",
      stats: {
        users: "200+",
        performance: "98.5%",
      },
    },
  ];

  const categories = [
    "Semua",
    "E-Commerce",
    "Corporate",
    "Food & Beverage",
    "SaaS",
    "Fintech",
    "Healthcare",
  ];

  return (
    <section
      id="portfolio"
      className="py-20 bg-gradient-to-br from-gray-50 to-blue-50"
    >
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl mb-4 text-blue-800 font-bold">
            Portfolio <span className="text-yellow-600">Kami</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Lihat hasil karya terbaik kami dalam mengembangkan solusi digital
            yang inovatif dan berkualitas tinggi untuk berbagai industri.
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((category, index) => (
            <Button
              key={index}
              variant={index === 0 ? "default" : "outline"}
              className={`${
                index === 0
                  ? "bg-blue-600 text-white hover:bg-blue-700"
                  : "border-blue-200 text-blue-600 hover:bg-blue-50"
              }`}
            >
              {category}
            </Button>
          ))}
        </div>

        {/* Portfolio Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {portfolioItems.map((item) => (
            <Card
              key={item.id}
              className="group overflow-hidden border-0 shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 flex flex-col"
            >
              <div className="relative overflow-hidden w-full h-48">
                {/* DITAMBAHKAN: width dan height untuk ImageWithFallback */}
                <ImageWithFallback
                  src={item.image}
                  alt={item.title}
                  width={800}
                  height={600}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="absolute top-4 left-4">
                  <Badge className="bg-blue-600 text-white border-0">
                    {item.category}
                  </Badge>
                </div>
                <div className="absolute bottom-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <Button
                    size="sm"
                    className="bg-white text-blue-600 hover:bg-blue-50"
                  >
                    <ExternalLink className="w-4 h-4" />
                  </Button>
                </div>
              </div>

              {/* DITAMBAHKAN: flex-grow agar tinggi card rata jika teksnya panjang/pendek */}
              <CardContent className="p-6 flex flex-col flex-grow">
                <h3 className="text-xl font-bold mb-2 text-blue-800 group-hover:text-blue-600 transition-colors">
                  {item.title}
                </h3>
                <p className="text-gray-600 mb-4 line-clamp-3 flex-grow">
                  {item.description}
                </p>

                {/* Technologies */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {item.technologies.slice(0, 3).map((tech, techIndex) => (
                    <Badge
                      key={techIndex}
                      variant="secondary"
                      className="text-xs bg-yellow-100 text-yellow-700 hover:bg-yellow-200 border-0"
                    >
                      {tech}
                    </Badge>
                  ))}
                  {item.technologies.length > 3 && (
                    <Badge
                      variant="secondary"
                      className="text-xs bg-gray-100 text-gray-600 border-0"
                    >
                      +{item.technologies.length - 3}
                    </Badge>
                  )}
                </div>

                {/* DIPERBAIKI: Struktur div untuk info dan client */}
                <div className="mt-auto">
                  {/* Project Info */}
                  <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
                    <div className="flex items-center space-x-1">
                      <Calendar className="w-4 h-4" />
                      <span>{item.year}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Users className="w-4 h-4" />
                      <span>{item.stats.users} users</span>
                    </div>
                  </div>

                  {/* Client Info */}
                  <div className="border-t border-gray-100 pt-4">
                    <p className="font-medium text-blue-800 mb-1">
                      {item.client}
                    </p>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-500">
                        Uptime: {item.stats.performance}
                      </span>
                      <Button
                        variant="link"
                        className="text-yellow-600 hover:text-yellow-700 p-0 h-auto font-semibold"
                      >
                        Lihat Detail →
                      </Button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Stats Section */}
        <div className="mt-20 bg-white rounded-2xl p-8 shadow-lg border border-gray-100">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-3xl md:text-4xl font-bold text-blue-600 mb-2">5+</div>
              <p className="text-gray-600 text-sm md:text-base">Proyek Selesai</p>
            </div>
            <div>
              <div className="text-3xl md:text-4xl font-bold text-yellow-600 mb-2">
                500+
              </div>
              <p className="text-gray-600 text-sm md:text-base">Total Users</p>
            </div>
            <div>
              <div className="text-3xl md:text-4xl font-bold text-blue-600 mb-2">98.9%</div>
              <p className="text-gray-600 text-sm md:text-base">Average Uptime</p>
            </div>
            <div>
              <div className="text-3xl md:text-4xl font-bold text-yellow-600 mb-2">95%</div>
              <p className="text-gray-600 text-sm md:text-base">Client Retention</p>
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="mt-16 text-center">
          <h3 className="text-2xl md:text-3xl font-bold mb-4 text-blue-800">
            Siap Memulai Proyek{" "}
            <span className="text-yellow-600">Berikutnya?</span>
          </h3>
          <p className="text-gray-600 mb-8 max-w-2xl mx-auto text-lg">
            Mari diskusikan kebutuhan proyek Anda dan wujudkan solusi digital
            yang sesuai dengan visi bisnis Anda.
          </p>
          <Button
            size="lg"
            className="bg-blue-600 hover:bg-blue-700 text-white font-bold px-8 py-6 rounded-full shadow-lg hover:shadow-xl transition-all"
          >
            Mulai Konsultasi
          </Button>
        </div>
      </div>
    </section>
  );
}