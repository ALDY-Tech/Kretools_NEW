import { Star, Quote } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

export function TestimonialsSection() {
  const testimonials = [
    {
      name: "Bembi Kris Foklan",
      position: "Founder, PT Blue Yellow",
      content:
        "Krevean telah membantu kami mengoptimalkan personal branding perusahaan dengan sangat baik. Tim mereka profesional dan hasil yang diberikan melebihi ekspektasi.",
      rating: 4,
      avatar: "BK",
    },
    {
      name: "Sari Dewi",
      position: "Direktur Keuangan, Global Trade",
      content:
        "Layanan konsultasi keuangan mereka sangat membantu dalam pengambilan keputusan strategis. Analisis yang detail dan rekomendasi yang actionable.",
      rating: 5,
      avatar: "SD",
    },
    {
      name: "Ahmad Rahman",
      position: "Founder, Creative Solutions",
      content:
        "Dukungan 24/7 mereka luar biasa. Setiap kali ada masalah, tim support selalu siap membantu dengan solusi yang tepat dan cepat.",
      rating: 5,
      avatar: "AR",
    },
  ];

  return (
    <section
      id="testimonials"
      className="py-20 bg-gradient-to-r from-blue-50 to-yellow-50"
    >
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl mb-4 text-blue-800">
            Apa Kata <span className="text-yellow-600">Klien Kami</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Kepuasan klien adalah prioritas utama kami. Berikut adalah testimoni
            dari beberapa klien yang telah merasakan manfaat layanan kami.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <Card
              key={index}
              className="border-0 shadow-lg hover:shadow-xl transition-shadow duration-300 bg-white"
            >
              <CardContent className="p-8">
                <div className="flex items-center mb-4">
                  <Quote className="w-8 h-8 text-yellow-400 mr-2" />
                  <div className="flex space-x-1">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star
                        key={i}
                        className="w-5 h-5 fill-yellow-400 text-yellow-400"
                      />
                    ))}
                  </div>
                </div>

                <p className="text-gray-700 mb-6 leading-relaxed italic">
                  "{testimonial.content}"
                </p>

                <div className="flex items-center">
                  <Avatar className="w-12 h-12 mr-4">
                    <AvatarImage src="" />
                    <AvatarFallback className="bg-blue-600 text-white">
                      {testimonial.avatar}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <h4 className="text-blue-800 font-semibold">
                      {testimonial.name}
                    </h4>
                    <p className="text-gray-500 text-sm">
                      {testimonial.position}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
