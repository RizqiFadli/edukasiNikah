"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, BookOpen, AlertTriangle } from "lucide-react";

export default function HeroSection() {
  return (
    <section className="bg-gradient-to-br from-green-50 via-white to-yellow-50 py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">

          {/* Teks Kiri */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
          >
            {/* Badge */}
            <div className="inline-flex items-center gap-2 bg-green-100 text-green-700 text-xs font-semibold px-3 py-1 rounded-full mb-5">
              <AlertTriangle size={12} />
              Edukasi Pernikahan Dini
            </div>

            {/* Judul */}
            <h1 className="text-4xl md:text-5xl font-extrabold text-gray-800 leading-tight mb-5">
              Pahami Dulu,{" "}
              <span className="text-green-700">Sebelum</span>{" "}
              Memutuskan
            </h1>

            {/* Deskripsi */}
            <p className="text-gray-500 text-base leading-relaxed mb-8">
              Pernikahan dini membawa dampak serius bagi kesehatan, pendidikan,
              dan masa depan. Pelajari faktanya, kenali risikonya, dan buat
              keputusan terbaik untuk hidupmu.
            </p>

            {/* Tombol CTA */}
            <div className="flex flex-wrap gap-3">
              <Link
                href="/fakta-data"
                className="inline-flex items-center gap-2 bg-green-700 hover:bg-green-800 text-white font-semibold px-6 py-3 rounded-lg transition-colors duration-200"
              >
                Lihat Fakta & Data
                <ArrowRight size={16} />
              </Link>
              <Link
                href="/dampak"
                className="inline-flex items-center gap-2 border border-green-700 text-green-700 hover:bg-green-50 font-semibold px-6 py-3 rounded-lg transition-colors duration-200"
              >
                Pelajari Dampaknya
              </Link>
            </div>
          </motion.div>

          {/* Ilustrasi Kanan */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="flex justify-center"
          >
            <div className="relative w-72 h-72 md:w-96 md:h-96">
              {/* Lingkaran dekorasi */}
              <div className="absolute inset-0 bg-green-100 rounded-full opacity-50" />
              <div className="absolute inset-8 bg-green-200 rounded-full opacity-40" />

              {/* Ikon tengah */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="bg-white rounded-3xl shadow-xl p-10 flex flex-col items-center gap-3">
                  <BookOpen size={64} className="text-green-700" />
                  <span className="font-bold text-green-700 text-lg text-center">
                    EdukasiNikah
                  </span>
                  <span className="text-gray-400 text-xs text-center">
                    ITSNU Pekalongan
                  </span>
                </div>
              </div>

              {/* Badge mengambang */}
              <div className="absolute top-4 right-0 bg-red-500 text-white text-xs font-bold px-3 py-1 rounded-full shadow-md">
                #2 di ASEAN
              </div>
              <div className="absolute bottom-8 left-0 bg-yellow-400 text-gray-800 text-xs font-bold px-3 py-1 rounded-full shadow-md">
                1.161 / hari
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}