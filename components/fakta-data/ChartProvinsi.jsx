"use client";

import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, Cell
} from "recharts";
import { dataProvinsi, dataASEAN } from "@/data/faktaData";
import { motion } from "framer-motion";

const warna = ["#dc2626", "#ea580c", "#d97706", "#ca8a04", "#16a34a"];

export default function ChartProvinsi() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

      {/* Chart Provinsi */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 md:p-8"
      >
        <div className="mb-6">
          <span className="text-xs font-semibold bg-red-100 text-red-600 px-3 py-1 rounded-full">
            Per Provinsi
          </span>
          <h3 className="text-lg font-bold text-gray-800 mt-3">
            5 Provinsi Tertinggi
          </h3>
          <p className="text-gray-400 text-sm mt-1">
            Persentase pernikahan dini dari total pernikahan
          </p>
        </div>

        <ResponsiveContainer width="100%" height={260}>
          <BarChart
            data={dataProvinsi}
            layout="vertical"
            margin={{ top: 0, right: 20, left: 10, bottom: 0 }}
          >
            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" horizontal={false} />
            <XAxis
              type="number"
              tick={{ fontSize: 11, fill: "#6b7280" }}
              axisLine={false}
              tickLine={false}
              tickFormatter={(v) => `${v}%`}
            />
            <YAxis
              dataKey="provinsi"
              type="category"
              tick={{ fontSize: 10, fill: "#6b7280" }}
              axisLine={false}
              tickLine={false}
              width={120}
            />
            <Tooltip
              formatter={(value) => [`${value}%`, "Persentase"]}
              contentStyle={{ borderRadius: "10px", border: "none", boxShadow: "0 4px 20px rgba(0,0,0,0.1)" }}
            />
            <Bar dataKey="persentase" radius={[0, 6, 6, 0]}>
              {dataProvinsi.map((_, index) => (
                <Cell key={index} fill={warna[index]} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </motion.div>

      {/* Chart ASEAN */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.15 }}
        className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 md:p-8"
      >
        <div className="mb-6">
          <span className="text-xs font-semibold bg-orange-100 text-orange-600 px-3 py-1 rounded-full">
            Perbandingan ASEAN
          </span>
          <h3 className="text-lg font-bold text-gray-800 mt-3">
            Posisi Indonesia di ASEAN
          </h3>
          <p className="text-gray-400 text-sm mt-1">
            Indonesia berada di peringkat ke-2 tertinggi
          </p>
        </div>

        <ResponsiveContainer width="100%" height={260}>
          <BarChart
            data={dataASEAN}
            layout="vertical"
            margin={{ top: 0, right: 20, left: 10, bottom: 0 }}
          >
            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" horizontal={false} />
            <XAxis
              type="number"
              tick={{ fontSize: 11, fill: "#6b7280" }}
              axisLine={false}
              tickLine={false}
              tickFormatter={(v) => `${v}%`}
            />
            <YAxis
              dataKey="negara"
              type="category"
              tick={{ fontSize: 11, fill: "#6b7280" }}
              axisLine={false}
              tickLine={false}
              width={80}
            />
            <Tooltip
              formatter={(value) => [`${value}%`, "Persentase"]}
              contentStyle={{ borderRadius: "10px", border: "none", boxShadow: "0 4px 20px rgba(0,0,0,0.1)" }}
            />
            <Bar dataKey="persentase" radius={[0, 6, 6, 0]}>
              {dataASEAN.map((entry, index) => (
                <Cell
                  key={index}
                  fill={entry.negara === "Indonesia" ? "#dc2626" : "#60a5fa"}
                />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </motion.div>

    </div>
  );
}