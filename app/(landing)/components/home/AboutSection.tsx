import { Users, Award, Target, TrendingUp } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { ImageWithFallback } from "../image/ImageWithFallback";

export function AboutSection() {
  const stats = [
    {
      icon: Users,
      number: "50+",
      label: "Klien Puas",
      color: "text-blue-600",
    },
    {
      icon: Award,
      number: "1+",
      label: "Tahun Pengalaman",
      color: "text-yellow-600",
    },
    {
      icon: Target,
      number: "95%",
      label: "Tingkat Kepuasan",
      color: "text-blue-600",
    },
    {
      icon: TrendingUp,
      number: "50+",
      label: "Proyek Selesai",
      color: "text-yellow-600",
    },
  ];

  return (
    <section id="about" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl md:text-4xl mb-6 text-blue-800">
              Tentang <span className="text-yellow-600">Krevean</span>
            </h2>
            <p className="text-lg mb-6 text-gray-700">
              Dengan pengalaman lebih dari 1 tahun di industri, kami telah
              membantu ratusan perusahaan mencapai tujuan bisnis mereka melalui
              solusi inovatif dan strategi yang terbukti efektif.
            </p>
            <p className="text-lg mb-8 text-gray-700">
              Tim profesional kami terdiri dari ahli-ahli berpengalaman yang
              berkomitmen memberikan layanan terbaik dengan standar kualitas
              tinggi dan kepuasan pelanggan sebagai prioritas utama.
            </p>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 gap-4">
              {stats.map((stat, index) => (
                <Card key={index} className="border-none shadow-md">
                  <CardContent className="p-6 text-center">
                    <stat.icon
                      className={`w-8 h-8 mx-auto mb-2 ${stat.color}`}
                    />
                    <div className="text-2xl font-bold text-gray-800 mb-1">
                      {stat.number}
                    </div>
                    <div className="text-sm text-gray-600">{stat.label}</div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="bg-blue-600 rounded-lg p-2 -rotate-2 shadow-xl">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1694702740570-0a31ee1525c7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBvZmZpY2UlMjBidWlsZGluZ3xlbnwxfHx8fDE3NTg0MTM4ODV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Gedung kantor modern"
                className="w-full h-96 object-cover rounded-lg"
                width={1080}
                height={720}
              />
            </div>
            {/* Floating elements */}
            <div className="absolute -top-4 -right-4 w-16 h-16 bg-yellow-400 rounded-full opacity-80"></div>
            <div className="absolute -bottom-6 -left-6 w-12 h-12 bg-blue-400 rounded-full opacity-60"></div>
          </div>
        </div>
      </div>
    </section>
  );
}