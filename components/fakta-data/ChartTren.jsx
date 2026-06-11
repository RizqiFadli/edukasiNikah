"use client";

import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, Cell
} from "recharts";
import { dataTren } from "@/data/faktaData";
import { motion } from "framer-motion";

export default function ChartTren() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 md:p-8"
    >
      <div className="mb-6">
        <span className="text-xs font-semibold bg-blue-100 text-blue-600 px-3 py-1 rounded-full">
          Tren Tahunan
        </span>
        <h3 className="text-lg font-bold text-gray-800 mt-3">
          Jumlah Dispensasi Pernikahan Dini di Indonesia
        </h3>
        <p className="text-gray-400 text-sm mt-1">
          Berdasarkan data Pengadilan Agama & BKKBN (2019–2024)
        </p>
      </div>

      <ResponsiveContainer width="100%" height={280}>
        <BarChart data={dataTren} margin={{ top: 5, right: 10, left: 0, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
          <XAxis
            dataKey="tahun"
            tick={{ fontSize: 12, fill: "#6b7280" }}
            axisLine={false}
            tickLine={false}
          />
          <YAxis
            tick={{ fontSize: 11, fill: "#6b7280" }}
            axisLine={false}
            tickLine={false}
            tickFormatter={(v) => `${(v / 1000).toFixed(0)}rb`}
          />
          <Tooltip
            formatter={(value) => [`${value.toLocaleString("id-ID")} kasus`, "Jumlah"]}
            labelFormatter={(label) => `Tahun ${label}`}
            contentStyle={{ borderRadius: "10px", border: "none", boxShadow: "0 4px 20px rgba(0,0,0,0.1)" }}
          />
          <Bar dataKey="jumlah" radius={[6, 6, 0, 0]}>
            {dataTren.map((entry, index) => (
              <Cell
                key={index}
                fill={entry.tahun === "2021" ? "#dc2626" : "#16a34a"}
                fillOpacity={entry.tahun === "2021" ? 1 : 0.75}
              />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>

      <p className="text-xs text-gray-400 mt-4 text-center">
        * Tahun 2021 tertinggi — lonjakan akibat pandemi COVID-19
      </p>
    </motion.div>
  );
}