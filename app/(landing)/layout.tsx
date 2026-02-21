import type { Metadata } from "next";
import "../globals.css";
import { Header } from "./components/layouts/header";
import { Footer } from "./components/layouts/footer";

export const metadata: Metadata = {
  title: "Kretools Website",
  description: "Bisnis Website",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="antialiased min-h-screen flex flex-col">
        {/* Panggil komponen sebagai tag JSX, bukan variabel */}
        <Header />

        {/* Bungkus children di dalam tag main agar konten selalu mengisi ruang kosong di antara Header dan Footer */}
        <main className="flex-grow">{children}</main>

        <Footer />
      </body>
    </html>
  );
}
