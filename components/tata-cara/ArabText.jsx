"use client";

import { motion } from "framer-motion";

export default function ArabText({ arab, latin, arti, label = "" }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="bg-white rounded-xl border border-gray-100 shadow-sm p-6 my-4"
    >
      {label && (
        <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-4">
          {label}
        </p>
      )}

      {/* Teks Arab */}
      <p
        className="text-right text-2xl md:text-3xl leading-loose text-gray-800 font-medium mb-5"
        dir="rtl"
        lang="ar"
      >
        {arab}
      </p>

      <hr className="border-gray-100 mb-4" />

      {/* Latin */}
      <p className="text-sm text-gray-500 italic leading-relaxed mb-3">
        <span className="font-semibold text-gray-600 not-italic">Latin: </span>
        {latin}
      </p>

      {/* Arti */}
      <p className="text-sm text-gray-600 leading-relaxed">
        <span className="font-semibold">Artinya: </span>
        {arti}
      </p>
    </motion.div>
  );
}