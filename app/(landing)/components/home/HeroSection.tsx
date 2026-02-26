import { Button } from "@/components/ui/button";
import { ImageWithFallback } from "../image/ImageWithFallback";

export function HeroSection() {
  return (
    <section
      id="home"
      className="bg-gradient-to-br from-blue-600 via-blue-700 to-blue-800 text-white py-20"
    >
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl mb-6">
              Solusi Bisnis <span className="text-yellow-400">Terpercaya</span>{" "}
              untuk Masa Depan
            </h1>
            <p className="text-xl mb-8 text-blue-100">
              Kami menyediakan layanan berkualitas tinggi dengan dedikasi penuh
              untuk membantu mengembangkan bisnis Anda menuju kesuksesan yang
              berkelanjutan.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                size="lg"
                className="bg-yellow-400 text-blue-900 hover:bg-yellow-500"
              >
                Konsultasi Gratis
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="border-white text-[rgba(35,3,3,1)] hover:bg-white hover:text-blue-900 bg-[rgba(253,248,248,1)]"
              >
                Pelajari Lebih Lanjut
              </Button>
            </div>
          </div>
          <div className="relative">
            <div className="bg-yellow-400 rounded-lg p-2 rotate-3 shadow-2xl">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1675434303097-210c75b61d3f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMG9mZmljZSUyMHRlYW18ZW58MXx8fHwxNzU4NDMwMzMwfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Tim profesional bekerja sama"
                width={1080}
                height={720}
                className="w-full h-80 object-cover rounded-lg"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
