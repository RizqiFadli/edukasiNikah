import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata = {
  title: "EdukasiNikah — Edukasi Pernikahan Dini",
  description:
    "Website edukasi pernikahan dini untuk remaja dan mahasiswa oleh ITSNU Pekalongan",
};

export default function RootLayout({ children }) {
  return (
    <html lang="id">
      <body className={jakarta.className}>
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}