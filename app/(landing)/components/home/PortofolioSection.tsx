import { ExternalLink, Calendar, Users } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ImageWithFallback } from "../image/ImageWithFallback";

export function PortfolioSection() {
  const portfolioItems = [
    {
      id: 1,
      title: "E-Commerce Platform ModernStore",
      category: "E-Commerce",
      description:
        "Platform perdagangan online dengan fitur manajemen inventory, sistem pembayaran terintegrasi, dan dashboard analytics untuk meningkatkan penjualan.",
      image:
        "https://images.unsplash.com/photo-1642132652860-471b4228023e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlY29tbWVyY2UlMjB3ZWJzaXRlJTIwZGFzaGJvYXJkfGVufDF8fHx8MTc1ODQwMjk2NHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      technologies: ["React", "Node.js", "MongoDB", "Stripe"],
      client: "PT Retail Sukses",
      year: "2024",
      stats: {
        users: "50K+",
        performance: "99.9%",
      },
    },
    {
      id: 2,
      title: "Corporate Website TechCorp",
      category: "Corporate",
      description:
        "Website perusahaan dengan design modern, CMS terintegrasi, dan fitur multi-bahasa untuk meningkatkan brand awareness secara global.",
      image:
        "https://images.unsplash.com/photo-1516608427826-02bd1660ae12?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb3Jwb3JhdGUlMjB3ZWJzaXRlJTIwaG9tZXBhZ2V8ZW58MXx8fHwxNzU4NDUyMTE4fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      technologies: ["Next.js", "TypeScript", "Prisma", "PostgreSQL"],
      client: "TechCorp Indonesia",
      year: "2024",
      stats: {
        users: "25K+",
        performance: "98.5%",
      },
    },
    {
      id: 3,
      title: "Restaurant App FoodieDelight",
      category: "Food & Beverage",
      description:
        "Aplikasi web untuk restoran dengan sistem reservasi online, menu digital, dan integrasi delivery untuk meningkatkan customer experience.",
      image:
        "https://images.unsplash.com/photo-1682778418768-16081e4470a1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyZXN0YXVyYW50JTIwd2Vic2l0ZSUyMGRlc2lnbnxlbnwxfHx8fDE3NTgzOTQ1ODR8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      technologies: ["Vue.js", "Laravel", "MySQL", "PWA"],
      client: "FoodieDelight Chain",
      year: "2023",
      stats: {
        users: "15K+",
        performance: "97.8%",
      },
    },
    {
      id: 4,
      title: "SaaS Platform DataInsight",
      category: "SaaS",
      description:
        "Platform analitik data dengan dashboard interaktif, real-time reporting, dan machine learning untuk business intelligence.",
      image:
        "https://images.unsplash.com/photo-1575388902449-6bca946ad549?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzYWFzJTIwcGxhdGZvcm0lMjBpbnRlcmZhY2V8ZW58MXx8fHwxNzU4NDE4Mjk3fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      technologies: ["React", "Python", "TensorFlow", "AWS"],
      client: "DataInsight Solutions",
      year: "2023",
      stats: {
        users: "100K+",
        performance: "99.5%",
      },
    },
    {
      id: 5,
      title: "Mobile Banking App FinanceSecure",
      category: "Fintech",
      description:
        "Aplikasi mobile banking dengan keamanan tinggi, fitur transfer instant, dan manajemen investasi untuk nasabah digital.",
      image:
        "https://images.unsplash.com/photo-1658953229625-aad99d7603b4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2JpbGUlMjBhcHAlMjBpbnRlcmZhY2V8ZW58MXx8fHwxNzU4NDQ2MTg4fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      technologies: ["React Native", "Node.js", "Blockchain", "OAuth"],
      client: "Bank Digital Nusantara",
      year: "2024",
      stats: {
        users: "200K+",
        performance: "99.9%",
      },
    },
    {
      id: 6,
      title: "Healthcare Portal MediCare",
      category: "Healthcare",
      description:
        "Portal kesehatan dengan sistem booking dokter, telemedicine, dan manajemen rekam medis digital untuk pelayanan kesehatan modern.",
      image:
        "https://images.unsplash.com/photo-1707836916010-3c4ad261936c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3ZWJzaXRlJTIwbW9ja3VwJTIwZGVzaWdufGVufDF8fHx8MTc1ODQ1MjExMHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      technologies: ["Angular", "Spring Boot", "PostgreSQL", "WebRTC"],
      client: "RS MediCare Group",
      year: "2023",
      stats: {
        users: "75K+",
        performance: "98.9%",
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
          <h2 className="text-3xl md:text-4xl mb-4 text-blue-800">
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
              className="group overflow-hidden border-0 shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2"
            >
              <div className="relative overflow-hidden">
                <ImageWithFallback
                  src={item.image}
                  alt={item.title}
                  className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="absolute top-4 left-4">
                  <Badge className="bg-blue-600 text-white">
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

              <CardContent className="p-6">
                <h3 className="text-xl mb-2 text-blue-800 group-hover:text-blue-600 transition-colors">
                  {item.title}
                </h3>
                <p className="text-gray-600 mb-4 line-clamp-3">
                  {item.description}
                </p>

                {/* Technologies */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {item.technologies.slice(0, 3).map((tech, techIndex) => (
                    <Badge
                      key={techIndex}
                      variant="secondary"
                      className="text-xs bg-yellow-100 text-yellow-700"
                    >
                      {tech}
                    </Badge>
                  ))}
                  {item.technologies.length > 3 && (
                    <Badge
                      variant="secondary"
                      className="text-xs bg-gray-100 text-gray-600"
                    >
                      +{item.technologies.length - 3}
                    </Badge>
                  )}
                </div>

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
                <div className="border-t pt-4">
                  <p className="font-medium text-blue-800 mb-1">
                    {item.client}
                  </p>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-500">
                      Uptime: {item.stats.performance}
                    </span>
                    <Button
                      variant="link"
                      className="text-yellow-600 hover:text-yellow-700 p-0 h-auto"
                    >
                      Lihat Detail →
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Stats Section */}
        <div className="mt-20 bg-white rounded-2xl p-8 shadow-lg">
          <div className="grid md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-3xl font-bold text-blue-600 mb-2">150+</div>
              <p className="text-gray-600">Proyek Selesai</p>
            </div>
            <div>
              <div className="text-3xl font-bold text-yellow-600 mb-2">
                500K+
              </div>
              <p className="text-gray-600">Total Users</p>
            </div>
            <div>
              <div className="text-3xl font-bold text-blue-600 mb-2">98.9%</div>
              <p className="text-gray-600">Average Uptime</p>
            </div>
            <div>
              <div className="text-3xl font-bold text-yellow-600 mb-2">95%</div>
              <p className="text-gray-600">Client Retention</p>
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="mt-16 text-center">
          <h3 className="text-2xl mb-4 text-blue-800">
            Siap Memulai Proyek{" "}
            <span className="text-yellow-600">Berikutnya?</span>
          </h3>
          <p className="text-gray-600 mb-8 max-w-2xl mx-auto">
            Mari diskusikan kebutuhan proyek Anda dan wujudkan solusi digital
            yang sesuai dengan visi bisnis Anda.
          </p>
          <Button
            size="lg"
            className="bg-blue-600 hover:bg-blue-700 text-white"
          >
            Mulai Konsultasi
          </Button>
        </div>
      </div>
    </section>
  );
}
