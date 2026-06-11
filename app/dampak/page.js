import DampakKesehatan from "@/components/dampak/DampakKesehatan";
import DampakPendidikan from "@/components/dampak/DampakPendidikan";
import DampakEkonomi from "@/components/dampak/DampakEkonomi";
import DampakPsikologi from "@/components/dampak/DampakPsikologi";
import { dampakData } from "@/data/dampakData";

export const metadata = {
  title: "Dampak — EdukasiNikah",
};

export default function Dampak() {
  const ComponentMap = {
    kesehatan: DampakKesehatan,
    pendidikan: DampakPendidikan,
    ekonomi: DampakEkonomi,
    psikologi: DampakPsikologi,
  };

  return (
    <div className="min-h-screen bg-gray-50">

      {/* Header Halaman */}
      <div className="bg-white border-b border-gray-100 py-12 px-4">
        <div className="max-w-6xl mx-auto">
          <span className="text-xs font-semibold bg-red-100 text-red-600 px-3 py-1 rounded-full">
            Dampak Nyata
          </span>
          <h1 className="text-3xl md:text-4xl font-extrabold text-gray-800 mt-4 mb-3">
            Dampak Pernikahan Dini
          </h1>
          <p className="text-gray-500 text-base max-w-2xl leading-relaxed">
            Pernikahan dini bukan hanya soal usia — ini soal masa depan. Pelajari
            dampak nyata yang dialami oleh jutaan remaja di Indonesia.
          </p>

          {/* Navigasi Anchor */}
          <div className="flex flex-wrap gap-2 mt-6">
            {dampakData.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className="text-xs font-medium px-4 py-2 rounded-full bg-gray-100 text-gray-600 hover:bg-gray-200 transition-colors"
              >
                {item.emoji} {item.label}
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Section Dampak */}
      <div className="max-w-6xl mx-auto px-4 py-12 space-y-10">
        {dampakData.map((item) => {
          const Component = ComponentMap[item.id];
          return (
            <div key={item.id} id={item.id} className="scroll-mt-24">
              <Component data={item} />
            </div>
          );
        })}

        {/* Penutup */}
        <div className="bg-green-700 rounded-2xl p-8 text-center text-white">
          <h3 className="text-xl font-bold mb-3">
            Masih Ada Waktu untuk Memilih Masa Depan yang Lebih Baik
          </h3>
          <p className="text-green-100 text-sm max-w-xl mx-auto leading-relaxed">
            Pendidikan adalah investasi terbaik. Tunda pernikahan, raih ilmu
            setinggi mungkin, dan bangun keluarga yang siap secara fisik,
            mental, dan finansial.
          </p>
        </div>
      </div>

    </div>
  );
}