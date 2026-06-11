"use client";

import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import ArabText from "./ArabText";

export default function StepCard({ data, index }) {
  return (
    <motion.div
      id={data.id}
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6 }}
      className={`rounded-2xl border p-8 md:p-10 scroll-mt-24 ${data.warna.bg} ${data.warna.border}`}
    >
      {/* Header */}
      <div className="flex items-start gap-4 mb-6">
        <span className={`text-6xl font-extrabold leading-none ${data.warna.nomor}`}>
          {data.nomor}
        </span>
        <div>
          <span className={`inline-flex items-center gap-1 text-xs font-semibold px-3 py-1 rounded-full mb-2 ${data.warna.badge}`}>
            {data.emoji} {data.subjudul}
          </span>
          <h2 className="text-2xl md:text-3xl font-extrabold text-gray-800">
            {data.judul}
          </h2>
        </div>
      </div>

      {/* Deskripsi */}
      <p className="text-gray-600 text-sm leading-relaxed mb-6">
        {data.deskripsi}
      </p>

      {/* Teks Arab (Niat & Doa) */}
      {data.arab && !data.arab.ijab && (
        <ArabText arab={data.arab} latin={data.latin} arti={data.arti} />
      )}

      {/* Prosesi Akad */}
      {data.prosesi && (
        <div className="bg-white rounded-xl border border-gray-100 p-6 mb-4 shadow-sm">
          <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-4">
            Urutan Prosesi
          </p>
          <ol className="space-y-3">
            {data.prosesi.map((langkah, i) => (
              <li key={i} className="flex items-start gap-3">
                <span className="w-6 h-6 rounded-full bg-purple-100 text-purple-700 text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                  {i + 1}
                </span>
                <span className="text-gray-600 text-sm">{langkah}</span>
              </li>
            ))}
          </ol>
        </div>
      )}

      {/* Ijab Kabul */}
      {data.arab?.ijab && (
        <div className="space-y-4">
          <ArabText
            arab={data.arab.ijab}
            latin={data.arab.ijabLatin}
            arti={data.arab.ijabArti}
            label="Lafaz Ijab (Wali)"
          />
          <ArabText
            arab={data.arab.kabul}
            latin={data.arab.kabulLatin}
            arti={data.arab.kabulArti}
            label="Lafaz Kabul (Calon Suami)"
          />
        </div>
      )}

      {/* List Konten */}
      {data.konten && data.konten.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-2">
          {data.konten.map((bagian, i) => (
            <div
              key={i}
              className="bg-white rounded-xl border border-gray-100 p-6 shadow-sm"
            >
              <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-4">
                {bagian.subjudul}
              </p>
              <ul className="space-y-2">
                {bagian.items.map((item, j) => (
                  <li key={j} className="flex items-start gap-2">
                    <CheckCircle2
                      size={16}
                      className={`mt-0.5 shrink-0 ${data.warna.icon}`}
                    />
                    <span className="text-gray-600 text-sm">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      )}
    </motion.div>
  );
}