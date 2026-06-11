import Link from "next/link";
import Image from "next/image";
import { MapPin, Phone, Globe } from "lucide-react";

const menuItems = [
  { label: "Beranda", href: "/" },
  { label: "Fakta & Data", href: "/fakta-data" },
  { label: "Dampak", href: "/dampak" },
  { label: "Prosedur Pernikahan", href: "/tata-cara" },
  { label: "Kuis", href: "/kuis" },
  { label: "Tentang", href: "/tentang" },
];

export default function Footer() {
  return (
    <footer className="bg-green-900 text-white mt-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">

          {/* Kolom 1 — Identitas */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="flex flex-col leading-tight">
                <span className="font-bold text-white text-base">
                  Sistem Edukasi Pernikahan
                </span>
                <span className="text-green-300 text-xs">
                  ITSNU Pekalongan
                </span>
              </div>
            </div>
            <p className="text-green-200 text-sm leading-relaxed">
              Website edukasi pernikahan dini untuk remaja dan mahasiswa.
              Dipersembahkan oleh Institut Teknologi dan Sains Nahdlatul
              Ulama Pekalongan.
            </p>
          </div>

          {/* Kolom 2 — Menu */}
          <div>
            <h4 className="font-semibold text-white mb-4">Menu</h4>
            <ul className="space-y-2">
              {menuItems.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-green-200 text-sm hover:text-white transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Kolom 3 — Kontak */}
          <div>
            <h4 className="font-semibold text-white mb-4">Kontak</h4>
            <ul className="space-y-3 text-green-200 text-sm">
              <li className="flex items-start gap-2">
                <MapPin size={15} className="mt-0.5 shrink-0" />
                <span>
                  Jl. Karangdowo No.9, Kedungwuni, Kabupaten Pekalongan,
                  Jawa Tengah 51173
                </span>
              </li>
              <li className="flex items-center gap-2">
                <Phone size={15} className="shrink-0" />
                <span>0285 7831614</span>
              </li>
              <li className="flex items-center gap-2">
                <Globe size={15} className="shrink-0" />
                <span>itsnupekalongan.ac.id</span>
              </li>
            </ul>
          </div>

        </div>

        {/* Garis Bawah */}
        <div className="border-t border-green-700 mt-10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <span className="text-green-300 text-xs">
              © {new Date().getFullYear()} EdukasiNikah — ITSNU Pekalongan
            </span>
          </div>
          <span className="text-green-400 text-xs">
            Institut Teknologi dan Sains Nahdlatul Ulama Pekalongan
          </span>
        </div>

      </div>
    </footer>
  );
}