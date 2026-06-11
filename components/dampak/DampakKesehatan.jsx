"use client";

import { motion } from "framer-motion";
import { CheckCircle2, Heart, BookOpen, Wallet, Brain } from "lucide-react";

const ikonDampak = {
  kesehatan: <Heart size={14} />,
  pendidikan: <BookOpen size={14} />,
  ekonomi: <Wallet size={14} />,
  psikologi: <Brain size={14} />,
};

export default function DampakSection({ data }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6 }}
      className={`rounded-2xl border p-8 md:p-10 ${data.warna.bg} ${data.warna.border}`}
    >
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">

        {/* Kiri — Teks */}
        <div>
          {/* Badge — pakai ikon lucide */}
          <span className={`inline-flex items-center gap-2 text-xs font-semibold px-3 py-1 rounded-full ${data.warna.badge}`}>
            {ikonDampak[data.id]}
            {data.label}
          </span>

          {/* Judul */}
          <h2 className="text-2xl md:text-3xl font-extrabold text-gray-800 mt-4 mb-4">
            {data.judul}
          </h2>

          {/* Deskripsi */}
          <p className="text-gray-600 text-sm leading-relaxed mb-6">
            {data.deskripsi}
          </p>

          {/* Poin Penting */}
          <ul className="space-y-3">
            {data.poinPenting.map((poin, i) => (
              <li key={i} className="flex items-start gap-3">
                <CheckCircle2
                  size={18}
                  className={`mt-0.5 shrink-0 ${data.warna.icon}`}
                />
                <span className="text-gray-600 text-sm">{poin}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Kanan — Statistik */}
        <div className="grid grid-cols-1 gap-4">
          {data.statistik.map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="bg-white rounded-xl p-6 shadow-sm border border-white"
            >
              <div className={`text-4xl font-extrabold mb-1 ${data.warna.stat}`}>
                {stat.angka}
              </div>
              <div className="text-gray-500 text-sm leading-relaxed">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </motion.div>
  );
}