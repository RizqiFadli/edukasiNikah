"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { BarChart2, AlertTriangle, BookMarked, Info } from "lucide-react";

const menuData = [
  {
    icon: <BarChart2 size={28} />,
    title: "Fakta & Data",
    desc: "Statistik dan grafik pernikahan dini di Indonesia berdasarkan data resmi.",
    href: "/fakta-data",
    warna: "bg-blue-50 text-blue-600 border-blue-100",
    iconBg: "bg-blue-100",
  },
  {
    icon: <AlertTriangle size={28} />,
    title: "Dampak",
    desc: "Dampak nyata terhadap kesehatan, pendidikan, ekonomi, dan psikologi.",
    href: "/dampak",
    warna: "bg-red-50 text-red-600 border-red-100",
    iconBg: "bg-red-100",
  },
  {
    icon: <BookMarked size={28} />,
    title: "Prosedur Pernikahan",
    desc: "Panduan lengkap niat nikah, akad, doa, wali, saksi, dan mahar.",
    href: "/tata-cara",
    warna: "bg-green-50 text-green-700 border-green-100",
    iconBg: "bg-green-100",
  },
  {
    icon: <Info size={28} />,
    title: "Tentang",
    desc: "Latar belakang, visi misi, dan tim pembuat website EdukasiNikah.",
    href: "/tentang",
    warna: "bg-yellow-50 text-yellow-600 border-yellow-100",
    iconBg: "bg-yellow-100",
  },
];

export default function MenuCard() {
  return (
    <section className="py-16 px-4 bg-gray-50">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-10">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-800">
            Jelajahi Konten
          </h2>
          <p className="text-gray-400 mt-2 text-sm">
            Pilih topik yang ingin kamu pelajari
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {menuData.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Link href={item.href}>
                <div className={`rounded-2xl border p-6 h-full hover:shadow-md transition-all duration-200 cursor-pointer ${item.warna}`}>
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 ${item.iconBg}`}>
                    {item.icon}
                  </div>
                  <h3 className="font-bold text-base mb-2">{item.title}</h3>
                  <p className="text-xs leading-relaxed opacity-75">{item.desc}</p>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}