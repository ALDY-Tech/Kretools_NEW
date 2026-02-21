import { Mail, Phone, MapPin, Clock } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

export function ContactSection() {
  const contactInfo = [
    {
      icon: Phone,
      title: "Telepon",
      content: "+62 21 1234 5678",
      color: "text-blue-600",
    },
    {
      icon: Mail,
      title: "Email",
      content: "info@krevean.com",
      color: "text-yellow-600",
    },
    {
      icon: MapPin,
      title: "Alamat",
      content: "Jl. Sudirman No. 123, Jakarta Utara",
      color: "text-blue-600",
    },
    {
      icon: Clock,
      title: "Jam Operasional",
      content: "Senin - Jumat: 09:00 - 18:00",
      color: "text-yellow-600",
    },
  ];

  return (
    <section id="contact" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl mb-4 text-blue-800">
            Hubungi <span className="text-yellow-600">Kami</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Siap membantu Anda mengembangkan bisnis? Jangan ragu untuk
            menghubungi tim kami untuk konsultasi gratis dan diskusi lebih
            lanjut.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Info */}
          <div>
            <h3 className="text-2xl mb-8 text-blue-800">Informasi Kontak</h3>
            <div className="grid sm:grid-cols-2 gap-6 mb-8">
              {contactInfo.map((info, index) => (
                <Card
                  key={index}
                  className="border-none shadow-md hover:shadow-lg transition-shadow"
                >
                  <CardHeader className="pb-3">
                    <div className="flex items-center space-x-3">
                      <div
                        className={`w-10 h-10 rounded-lg bg-gray-100 flex items-center justify-center`}
                      >
                        <info.icon className={`w-5 h-5 ${info.color}`} />
                      </div>
                      <CardTitle className="text-lg text-blue-800">
                        {info.title}
                      </CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent className="pt-0">
                    <p className="text-gray-600">{info.content}</p>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Map Placeholder */}
            <div className="bg-gradient-to-br from-blue-100 to-yellow-100 h-64 rounded-lg flex items-center justify-center">
              <div className="text-center">
                <MapPin className="w-12 h-12 text-blue-600 mx-auto mb-2" />
                <p className="text-blue-800">Peta Lokasi Kantor</p>
                <p className="text-gray-600 text-sm">
                  Jakarta Utara, Indonesia
                </p>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div>
            <Card className="border-none shadow-lg">
              <CardHeader>
                <CardTitle className="text-2xl text-blue-800">
                  Kirim Pesan
                </CardTitle>
                <p className="text-gray-600">
                  Isi form di bawah ini dan kami akan segera menghubungi Anda.
                </p>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm text-blue-800 mb-2">
                      Nama Lengkap
                    </label>
                    <Input placeholder="Masukkan nama lengkap" />
                  </div>
                  <div>
                    <label className="block text-sm text-blue-800 mb-2">
                      Email
                    </label>
                    <Input type="email" placeholder="nama@email.com" />
                  </div>
                </div>
                <div>
                  <label className="block text-sm text-blue-800 mb-2">
                    Nomor Telepon
                  </label>
                  <Input placeholder="+62 812 3456 7890" />
                </div>
                <div>
                  <label className="block text-sm text-blue-800 mb-2">
                    Subjek
                  </label>
                  <Input placeholder="Subjek pesan" />
                </div>
                <div>
                  <label className="block text-sm text-blue-800 mb-2">
                    Pesan
                  </label>
                  <Textarea
                    placeholder="Tulis pesan Anda di sini..."
                    className="min-h-32"
                  />
                </div>
                <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white">
                  Kirim Pesan
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
