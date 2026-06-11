import ChartTren from "@/components/fakta-data/ChartTren";
import ChartDesa from "@/components/fakta-data/ChartDesa";
import ChartProvinsi from "@/components/fakta-data/ChartProvinsi";

export const metadata = {
  title: "Fakta & Data — EdukasiNikah",
};

export default function FaktaData() {
  return (
    <div className="min-h-screen bg-gray-50">

      {/* Header Halaman */}
      <div className="bg-white border-b border-gray-100 py-12 px-4">
        <div className="max-w-6xl mx-auto">
          <span className="text-xs font-semibold bg-blue-100 text-blue-600 px-3 py-1 rounded-full">
            Data & Statistik
          </span>
          <h1 className="text-3xl md:text-4xl font-extrabold text-gray-800 mt-4 mb-3">
            Fakta Pernikahan Dini di Indonesia
          </h1>
          <p className="text-gray-500 text-base max-w-2xl leading-relaxed">
            Data dan statistik resmi tentang pernikahan dini di Indonesia.
            Sumber: BKKBN, BPS, UNICEF, dan WHO.
          </p>
        </div>
      </div>

      {/* Konten Chart */}
      <div className="max-w-6xl mx-auto px-4 py-12 space-y-8">
        <ChartTren />
        <ChartDesa />
        <ChartProvinsi />

        {/* Sumber Data */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
          <h4 className="font-semibold text-gray-700 mb-3">Sumber Data</h4>
          <ul className="text-sm text-gray-500 space-y-1">
            <li>• Badan Kependudukan dan Keluarga Berencana Nasional (BKKBN)</li>
            <li>• Badan Pusat Statistik (BPS) — Survei Sosial Ekonomi Nasional</li>
            <li>• UNICEF Indonesia — Child Marriage Report</li>
            <li>• Kementerian Pemberdayaan Perempuan dan Perlindungan Anak</li>
            <li>• Mahkamah Agung RI — Data Dispensasi Pernikahan</li>
          </ul>
        </div>
      </div>

    </div>
  );
}