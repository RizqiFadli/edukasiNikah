"use client";

import { motion } from "framer-motion";
import { kategoriHasil } from "@/data/kuisData";
import { RotateCcw, Home } from "lucide-react";
import Link from "next/link";

export default function HasilKuis({ skor, total, onUlang }) {
  const kategori = kategoriHasil.find(
    (k) => skor >= k.min && skor <= k.max
  );

  const persentase = Math.round((skor / total) * 100);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
      className="max-w-2xl mx-auto"
    >
      {/* Kartu Hasil */}
      <div className={`rounded-2xl border-2 p-8 md:p-10 text-center mb-6 ${kategori.bg} ${kategori.border}`}>
        <div className="text-6xl mb-4">{kategori.emoji}</div>

        <h2 className="text-2xl font-extrabold text-gray-800 mb-2">
          Hasil Kuis Kamu
        </h2>

        {/* Skor Besar */}
        <div className="my-6">
          <span className={`text-7xl font-extrabold ${kategori.warna}`}>
            {skor}
          </span>
          <span className="text-3xl text-gray-400 font-bold">/{total}</span>
        </div>

        {/* Persentase Bar */}
        <div className="w-full bg-white rounded-full h-3 mb-4 shadow-inner">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${persentase}%` }}
            transition={{ duration: 1, delay: 0.3 }}
            className="bg-green-600 h-3 rounded-full"
          />
        </div>
        <p className="text-sm text-gray-400 mb-6">{persentase}% jawaban benar</p>

        {/* Label Kategori */}
        <div className={`inline-block px-6 py-2 rounded-full text-lg font-bold mb-4 ${kategori.warna} bg-white border ${kategori.border}`}>
          {kategori.label}
        </div>

        {/* Pesan */}
        <p className="text-gray-600 text-sm leading-relaxed max-w-md mx-auto">
          {kategori.pesan}
        </p>
      </div>

      {/* Tombol Aksi */}
      <div className="flex flex-col sm:flex-row gap-3 justify-center">
        <button
          onClick={onUlang}
          className="inline-flex items-center justify-center gap-2 bg-green-700 hover:bg-green-800 text-white font-semibold px-6 py-3 rounded-xl transition-colors"
        >
          <RotateCcw size={16} />
          Ulangi Kuis
        </button>
        <Link
          href="/"
          className="inline-flex items-center justify-center gap-2 border border-gray-200 text-gray-600 hover:bg-gray-50 font-semibold px-6 py-3 rounded-xl transition-colors"
        >
          <Home size={16} />
          Kembali ke Beranda
        </Link>
      </div>
    </motion.div>
  );
}