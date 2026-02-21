import {
  Briefcase,
  Settings,
  BarChart,
  Shield,
  Lightbulb,
  Headphones,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export function ServicesSection() {
  const services = [
    {
      icon: Briefcase,
      title: "Konsultasi Bisnis",
      description:
        "Strategi bisnis yang tepat untuk mengoptimalkan pertumbuhan dan profitabilitas perusahaan Anda.",
      color: "bg-blue-100 text-blue-600",
    },
    {
      icon: Settings,
      title: "Manajemen Operasional",
      description:
        "Efisiensi operasional melalui sistem dan proses yang terstruktur dan terintegrasi.",
      color: "bg-yellow-100 text-yellow-600",
    },
    {
      icon: BarChart,
      title: "Analisis Keuangan",
      description:
        "Laporan keuangan komprehensif dengan analisis mendalam untuk pengambilan keputusan bisnis.",
      color: "bg-blue-100 text-blue-600",
    },
    {
      icon: Shield,
      title: "Manajemen Risiko",
      description:
        "Identifikasi dan mitigasi risiko bisnis untuk melindungi aset dan keberlanjutan perusahaan.",
      color: "bg-yellow-100 text-yellow-600",
    },
    {
      icon: Lightbulb,
      title: "Inovasi & Pengembangan",
      description:
        "Solusi inovatif dan pengembangan produk untuk meningkatkan daya saing di pasar.",
      color: "bg-blue-100 text-blue-600",
    },
    {
      icon: Headphones,
      title: "Dukungan 24/7",
      description:
        "Tim support yang siap membantu Anda kapan saja dengan respons cepat dan solusi efektif.",
      color: "bg-yellow-100 text-yellow-600",
    },
  ];

  return (
    <section id="services" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl mb-4 text-blue-800">
            Layanan <span className="text-yellow-600">Unggulan</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Kami menyediakan berbagai layanan profesional yang dirancang khusus
            untuk memenuhi kebutuhan bisnis Anda dengan standar kualitas
            terbaik.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <Card
              key={index}
              className="group hover:shadow-xl transition-all duration-300 border-0 shadow-md hover:-translate-y-2"
            >
              <CardHeader>
                <div
                  className={`w-16 h-16 rounded-lg ${service.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}
                >
                  <service.icon className="w-8 h-8" />
                </div>
                <CardTitle className="text-xl text-blue-800 group-hover:text-blue-600 transition-colors">
                  {service.title}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 leading-relaxed">
                  {service.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
