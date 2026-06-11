"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { kuisData } from "@/data/kuisData";
import SoalCard from "@/components/kuis/SoalCard";
import HasilKuis from "@/components/kuis/HasilKuis";
import ProgressBar from "@/components/kuis/ProgressBar";
import { ClipboardList, ArrowRight } from "lucide-react";

export default function KuisPage() {
  const [mulai, setMulai] = useState(false);
  const [indexSoal, setIndexSoal] = useState(0);
  const [skor, setSkor] = useState(0);
  const [dipilih, setDipilih] = useState(null);
  const [selesai, setSelesai] = useState(false);

  const soalSekarang = kuisData[indexSoal];

  function handleJawab(indexOpsi) {
    setDipilih(indexOpsi);
    if (indexOpsi === soalSekarang.jawaban) {
      setSkor((s) => s + 1);
    }
  }

  function handleLanjut() {
    if (indexSoal + 1 >= kuisData.length) {
      setSelesai(true);
    } else {
      setIndexSoal((i) => i + 1);
      setDipilih(null);
    }
  }

  function handleUlang() {
    setMulai(false);
    setIndexSoal(0);
    setSkor(0);
    setDipilih(null);
    setSelesai(false);
  }

  return (
    <div className="min-h-screen bg-gray-50">

      {/* Header */}
      <div className="bg-white border-b border-gray-100 py-12 px-4">
        <div className="max-w-6xl mx-auto">
          <span className="text-xs font-semibold bg-green-100 text-green-700 px-3 py-1 rounded-full">
            Uji Pemahamanmu
          </span>
          <h1 className="text-3xl md:text-4xl font-extrabold text-gray-800 mt-4 mb-3">
            Kuis Kesiapan Menikah
          </h1>
          <p className="text-gray-500 text-base max-w-2xl leading-relaxed">
            Uji seberapa siap kamu menikah dari sisi hukum, syarat, dan
            kesiapan mental. 20 soal pilihan ganda berbasis edukasi.
          </p>
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-4 py-12">

        {/* Halaman Intro */}
        {!mulai && !selesai && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="bg-white rounded-2xl border border-gray-100 shadow-sm p-8 md:p-10 text-center"
          >
            <div className="w-20 h-20 bg-green-100 rounded-2xl flex items-center justify-center mx-auto mb-6">
              <ClipboardList size={40} className="text-green-700" />
            </div>
            <h2 className="text-2xl font-extrabold text-gray-800 mb-3">
              Seberapa Siap Kamu Menikah?
            </h2>
            <p className="text-gray-500 text-sm leading-relaxed mb-8 max-w-md mx-auto">
              Kuis ini terdiri dari <strong>20 soal</strong> yang mencakup
              topik <strong>hukum & syarat pernikahan</strong> serta{" "}
              <strong>psikologi & kesiapan mental</strong>. Setiap jawaban
              akan langsung dijelaskan.
            </p>

            {/* Info Kuis */}
            <div className="grid grid-cols-3 gap-4 mb-8">
              {[
                { angka: "20", label: "Soal" },
                { angka: "2", label: "Topik" },
                { angka: "4", label: "Kategori Hasil" },
              ].map((item, i) => (
                <div key={i} className="bg-gray-50 rounded-xl p-4 border border-gray-100">
                  <div className="text-2xl font-extrabold text-green-700">{item.angka}</div>
                  <div className="text-xs text-gray-400 mt-1">{item.label}</div>
                </div>
              ))}
            </div>

            <button
              onClick={() => setMulai(true)}
              className="inline-flex items-center gap-2 bg-green-700 hover:bg-green-800 text-white font-semibold px-8 py-4 rounded-xl transition-colors text-base"
            >
              Mulai Kuis
              <ArrowRight size={18} />
            </button>
          </motion.div>
        )}

        {/* Halaman Soal */}
        {mulai && !selesai && (
          <div className="space-y-6">
            <ProgressBar current={indexSoal + 1} total={kuisData.length} />

            <SoalCard
              soal={soalSekarang}
              indexSoal={indexSoal}
              onJawab={handleJawab}
              dipilih={dipilih}
            />

            {/* Tombol Lanjut */}
            {dipilih !== null && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
                className="flex justify-end"
              >
                <button
                  onClick={handleLanjut}
                  className="inline-flex items-center gap-2 bg-green-700 hover:bg-green-800 text-white font-semibold px-6 py-3 rounded-xl transition-colors"
                >
                  {indexSoal + 1 >= kuisData.length ? "Lihat Hasil" : "Soal Berikutnya"}
                  <ArrowRight size={16} />
                </button>
              </motion.div>
            )}
          </div>
        )}

        {/* Halaman Hasil */}
        {selesai && (
          <HasilKuis
            skor={skor}
            total={kuisData.length}
            onUlang={handleUlang}
          />
        )}

      </div>
    </div>
  );
}