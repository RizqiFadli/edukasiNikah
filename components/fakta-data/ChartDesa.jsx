"use client";

import {
  PieChart, Pie, Cell, Tooltip,
  ResponsiveContainer, Legend
} from "recharts";
import { dataDesaKota } from "@/data/faktaData";
import { motion } from "framer-motion";

export default function ChartDesa() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: 0.1 }}
      className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 md:p-8"
    >
      <div className="mb-6">
        <span className="text-xs font-semibold bg-green-100 text-green-700 px-3 py-1 rounded-full">
          Perbandingan Wilayah
        </span>
        <h3 className="text-lg font-bold text-gray-800 mt-3">
          Pernikahan Dini: Desa vs Kota
        </h3>
        <p className="text-gray-400 text-sm mt-1">
          Mayoritas terjadi di wilayah pedesaan
        </p>
      </div>

      <ResponsiveContainer width="100%" height={260}>
        <PieChart>
          <Pie
            data={dataDesaKota}
            cx="50%"
            cy="50%"
            innerRadius={70}
            outerRadius={110}
            paddingAngle={4}
            dataKey="value"
            label={({ name, value }) => `${name} ${value}%`}
            labelLine={true}
          >
            {dataDesaKota.map((entry, index) => (
              <Cell key={index} fill={entry.fill} />
            ))}
          </Pie>
          <Tooltip
            formatter={(value) => [`${value}%`, "Persentase"]}
            contentStyle={{ borderRadius: "10px", border: "none", boxShadow: "0 4px 20px rgba(0,0,0,0.1)" }}
          />
        </PieChart>
      </ResponsiveContainer>

      {/* Legend manual */}
      <div className="flex justify-center gap-6 mt-2">
        <div className="flex items-center gap-2 text-sm text-gray-600">
          <div className="w-3 h-3 rounded-full bg-green-600" />
          Pedesaan (72%)
        </div>
        <div className="flex items-center gap-2 text-sm text-gray-600">
          <div className="w-3 h-3 rounded-full bg-yellow-400" />
          Perkotaan (28%)
        </div>
      </div>
    </motion.div>
  );
}