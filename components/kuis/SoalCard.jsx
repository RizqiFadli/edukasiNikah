"use client";

import { motion } from "framer-motion";

export default function SoalCard({ soal, indexSoal, onJawab, dipilih }) {
  return (
    <motion.div
      key={indexSoal}
      initial={{ opacity: 0, x: 40 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -40 }}
      transition={{ duration: 0.35 }}
      className="bg-white rounded-2xl border border-gray-100 shadow-sm p-8"
    >
      {/* Badge Topik */}
      <span className="text-xs font-semibold bg-green-100 text-green-700 px-3 py-1 rounded-full">
        {soal.topik}
      </span>

      {/* Pertanyaan */}
      <h3 className="text-base md:text-lg font-bold text-gray-800 mt-4 mb-6 leading-relaxed">
        {indexSoal + 1}. {soal.soal}
      </h3>

      {/* Pilihan Jawaban */}
      <div className="space-y-3">
        {soal.opsi.map((opsi, i) => {
          let style =
            "border border-gray-200 text-gray-700 hover:border-green-400 hover:bg-green-50";

          if (dipilih !== null) {
            if (i === soal.jawaban) {
              style = "border-2 border-green-500 bg-green-50 text-green-700 font-semibold";
            } else if (i === dipilih && dipilih !== soal.jawaban) {
              style = "border-2 border-red-400 bg-red-50 text-red-600";
            } else {
              style = "border border-gray-100 text-gray-400";
            }
          }

          return (
            <button
              key={i}
              onClick={() => dipilih === null && onJawab(i)}
              disabled={dipilih !== null}
              className={`w-full text-left px-5 py-4 rounded-xl text-sm transition-all duration-200 ${style}`}
            >
              <span className="font-bold mr-3 text-gray-400">
                {["A", "B", "C", "D"][i]}.
              </span>
              {opsi}
            </button>
          );
        })}
      </div>

      {/* Penjelasan setelah menjawab */}
      {dipilih !== null && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className={`mt-5 p-4 rounded-xl text-sm leading-relaxed ${
            dipilih === soal.jawaban
              ? "bg-green-50 border border-green-200 text-green-700"
              : "bg-red-50 border border-red-200 text-red-700"
          }`}
        >
          <span className="font-bold mr-1">
            {dipilih === soal.jawaban ? "✅ Benar!" : "❌ Kurang tepat."}
          </span>
          {soal.penjelasan}
        </motion.div>
      )}
    </motion.div>
  );
}