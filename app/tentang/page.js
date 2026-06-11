"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import {
  Target,
  Eye,
  BookOpen,
  Users,
  MapPin,
  Phone,
  Globe,
  ExternalLink,
} from "lucide-react";

const timData = [
  {
    nama: "Muhammad Rizqi Fadli",
    nim: "NIM: 102230109",
    foto: "/tim/fadli.jpg",
  },
  {
    nama: "Fathimah Najwa Chusna",
    nim: "NIM: 1022301010",
    foto: "/tim/najwa.jpg",
  },
  {
    nama: "Muhammad Naufal Felda Faith",
    nim: "NIM: 102230093",
    foto: "/tim/felda.jpg",
  },
];

const referensiData = [
  {
    lembaga: "BKKBN",
    judul: "Data Pernikahan Dini Indonesia 2023",
    url: "https://www.bkkbn.go.id",
  },
  {
    lembaga: "BPS",
    judul: "Survei Sosial Ekonomi Nasional (Susenas)",
    url: "https://www.bps.go.id",
  },
  {
    lembaga: "UNICEF Indonesia",
    judul: "Child Marriage in Indonesia Report",
    url: "https://www.unicef.org/indonesia",
  },
  {
    lembaga: "Kemen PPPA",
    judul: "Strategi Nasional Pencegahan Perkawinan Anak",
    url: "https://www.kemenpppa.go.id",
  },
  {
    lembaga: "Mahkamah Agung RI",
    judul: "Data Dispensasi Perkawinan 2019–2024",
    url: "https://www.mahkamahagung.go.id",
  },
];

export default function Tentang() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header Halaman */}
      <div className="bg-white border-b border-gray-100 py-12 px-4">
        <div className="max-w-6xl mx-auto">
          <span className="text-xs font-semibold bg-green-100 text-green-700 px-3 py-1 rounded-full">
            Tentang Kami
          </span>
          <h1 className="text-3xl md:text-4xl font-extrabold text-gray-800 mt-4 mb-3">
            Tentang EdukasiNikah
          </h1>
          <p className="text-gray-500 text-base max-w-2xl leading-relaxed">
            Website edukasi pernikahan dini yang dikembangkan oleh mahasiswa
            Institut Teknologi dan Sains Nahdlatul Ulama (ITSNU) Pekalongan.
          </p>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-12 space-y-8">

        {/* Visi & Misi */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-green-700 rounded-2xl p-8 text-white"
          >
            <div className="flex items-center gap-3 mb-5">
              <div className="w-10 h-10 rounded-xl bg-green-600 flex items-center justify-center">
                <Eye size={20} className="text-white" />
              </div>
              <h2 className="text-xl font-bold">Visi</h2>
            </div>
            <p className="text-green-100 text-sm leading-relaxed">
              Menjadi platform edukasi pernikahan dini terpercaya yang membantu
              remaja Indonesia membuat keputusan terbaik untuk masa depan mereka
              melalui informasi yang akurat, mudah diakses, dan berbasis data
              ilmiah.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="bg-white rounded-2xl border border-gray-100 shadow-sm p-8"
          >
            <div className="flex items-center gap-3 mb-5">
              <div className="w-10 h-10 rounded-xl bg-yellow-100 flex items-center justify-center">
                <Target size={20} className="text-yellow-600" />
              </div>
              <h2 className="text-xl font-bold text-gray-800">Misi</h2>
            </div>
            <ul className="space-y-2 text-gray-600 text-sm">
              {[
                "Menyajikan data dan fakta pernikahan dini secara visual dan mudah dipahami",
                "Mengedukasi remaja tentang dampak pernikahan dini secara komprehensif",
                "Memberikan panduan tata cara pernikahan yang benar dan lengkap",
                "Mendorong remaja untuk mengutamakan pendidikan sebelum menikah",
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-2">
                  <span className="w-5 h-5 rounded-full bg-yellow-100 text-yellow-600 text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                    {i + 1}
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </motion.div>
        </div>

        {/* Tim Pembuat */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-white rounded-2xl border border-gray-100 shadow-sm p-8 md:p-10"
        >
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-xl bg-blue-100 flex items-center justify-center">
              <Users size={20} className="text-blue-600" />
            </div>
            <h2 className="text-xl font-bold text-gray-800">
              Anggota Kelompok
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {timData.map((anggota, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                className="bg-gray-50 rounded-2xl p-6 flex flex-col items-center text-center border border-gray-100 hover:shadow-md transition-shadow"
              >
                {/* Foto Profil */}
                <div className="w-24 h-24 rounded-full overflow-hidden border-4 border-white shadow-md mb-4 bg-green-100">
                  {anggota.foto ? (
                    <Image
                      src={anggota.foto}
                      alt={anggota.nama}
                      width={96}
                      height={96}
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        e.currentTarget.style.display = "none";
                        e.currentTarget.nextSibling.style.display = "flex";
                      }}
                    />
                  ) : null}
                  {/* Fallback inisial jika foto belum ada */}
                  <div
                    className="w-full h-full flex items-center justify-center"
                    style={{ display: anggota.foto ? "none" : "flex" }}
                  >
                    <span className="text-green-700 font-bold text-2xl">
                      {anggota.nama.charAt(0)}
                    </span>
                  </div>
                </div>

                {/* Nama */}
                <p className="font-bold text-gray-800 text-base text-center leading-snug mb-1">
                  {anggota.nama}
                </p>

                {/* NIM */}
                <p className="text-gray-400 text-xs text-center">
                  {anggota.nim}
                </p>
              </motion.div>
            ))}
          </div>

          <div className="mt-6 p-4 bg-green-50 rounded-xl border border-green-100 text-center">
            <p className="text-sm text-green-700 font-medium">
              Institut Teknologi dan Sains Nahdlatul Ulama (ITSNU) Pekalongan
            </p>
            <p className="text-xs text-green-600 mt-1">
              Prodi Informatika — Tahun Akademik 2025/2026
            </p>
          </div>
        </motion.div>

        {/* Referensi */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-white rounded-2xl border border-gray-100 shadow-sm p-8 md:p-10"
        >
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-xl bg-purple-100 flex items-center justify-center">
              <BookOpen size={20} className="text-purple-600" />
            </div>
            <h2 className="text-xl font-bold text-gray-800">
              Referensi & Sumber Data
            </h2>
          </div>

          <div className="space-y-3">
            {referensiData.map((ref, i) => (
              <a
                key={i}
                href={ref.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between p-4 rounded-xl border border-gray-100 hover:border-green-200 hover:bg-green-50 transition-all group"
              >
                <div className="flex items-center gap-3">
                  <span className="text-xs font-bold bg-green-100 text-green-700 px-2 py-1 rounded-md">
                    {ref.lembaga}
                  </span>
                  <span className="text-sm text-gray-600 group-hover:text-gray-800">
                    {ref.judul}
                  </span>
                </div>
                <ExternalLink
                  size={14}
                  className="text-gray-300 group-hover:text-green-600 shrink-0"
                />
              </a>
            ))}
          </div>
        </motion.div>

        {/* Info Kampus */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-green-700 rounded-2xl p-8 text-white"
        >
          <h2 className="text-xl font-bold mb-6">
            Institut Teknologi dan Sains Nahdlatul Ulama Pekalongan
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="flex items-start gap-3">
              <MapPin size={18} className="text-green-300 shrink-0 mt-0.5" />
              <div>
                <p className="text-xs text-green-300 mb-1">Alamat</p>
                <p className="text-sm text-green-100">
                  Jl. Karangdowo No.9, Kedungwuni, Kabupaten Pekalongan, Jawa
                  Tengah 51173
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Phone size={18} className="text-green-300 shrink-0 mt-0.5" />
              <div>
                <p className="text-xs text-green-300 mb-1">Telepon</p>
                <p className="text-sm text-green-100">0285 7831614</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Globe size={18} className="text-green-300 shrink-0 mt-0.5" />
              <div>
                <p className="text-xs text-green-300 mb-1">Website</p>
                <p className="text-sm text-green-100">
                  itsnupekalongan.ac.id
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
