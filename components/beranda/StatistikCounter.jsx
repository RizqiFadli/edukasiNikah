"use client";

import CountUp from "react-countup";
import { useInView } from "react-intersection-observer";
import { statistikData } from "@/data/statistik";
import { BookOpen } from "lucide-react";

export default function StatistikCounter() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.3 });

  return (
    <section ref={ref} className="py-16 px-4 bg-white">
      <div className="max-w-6xl mx-auto">

        {/* Latar Belakang */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-8 md:p-10 mb-12">
          <div className="flex items-center gap-3 mb-5">
            <div className="w-10 h-10 rounded-xl bg-green-100 flex items-center justify-center">
              <BookOpen size={20} className="text-green-700" />
            </div>
            <h2 className="text-xl font-bold text-gray-800">Latar Belakang</h2>
          </div>
          <div className="text-gray-600 text-sm leading-relaxed space-y-3">
            <p>
              Indonesia masih menghadapi tantangan serius terkait pernikahan
              dini. Berdasarkan data UNICEF, Indonesia menempati peringkat ke-2
              tertinggi di ASEAN dengan lebih dari 1.100 pernikahan dini terjadi
              setiap harinya.
            </p>
            <p>
              Kurangnya akses informasi yang mudah dipahami oleh remaja menjadi
              salah satu faktor utama tingginya angka pernikahan dini. Banyak
              remaja tidak menyadari dampak serius yang ditimbulkan, baik dari
              sisi kesehatan, pendidikan, ekonomi, maupun psikologi.
            </p>
            <p>
              Website <strong>EdukasiNikah</strong> hadir sebagai media edukasi
              berbasis data yang menyajikan informasi faktual dan mudah
              dipahami, sekaligus memberikan panduan tata cara pernikahan yang
              benar menurut syariat Islam dan peraturan perundang-undangan yang
              berlaku di Indonesia.
            </p>
          </div>
        </div>

        {/* Statistik Counter */}
        <div className="text-center mb-10">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-800">
            Fakta yang Perlu Kamu Ketahui
          </h2>
          <p className="text-gray-400 mt-2 text-sm">
            Data resmi dari BKKBN, BPS, dan UNICEF
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {statistikData.map((item, index) => (
            <div
              key={index}
              className="bg-gray-50 rounded-2xl p-8 text-center border border-gray-100 hover:shadow-md transition-shadow"
            >
              <div className={`text-5xl font-extrabold mb-1 ${item.warna}`}>
                {inView ? (
                  <CountUp
                    end={item.angka}
                    duration={2.5}
                    separator="."
                  />
                ) : (
                  "0"
                )}
              </div>
              <div className="text-gray-400 text-sm mb-3">{item.satuan}</div>
              <div className="font-semibold text-gray-700 text-base mb-2">
                {item.label}
              </div>
              <p className="text-gray-400 text-xs leading-relaxed">
                {item.deskripsi}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}