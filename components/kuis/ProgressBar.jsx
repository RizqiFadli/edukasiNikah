export default function ProgressBar({ current, total }) {
  const persen = Math.round((current / total) * 100);
  return (
    <div className="w-full">
      <div className="flex justify-between text-xs text-gray-400 mb-2">
        <span>Soal {current} dari {total}</span>
        <span>{persen}%</span>
      </div>
      <div className="w-full bg-gray-100 rounded-full h-2">
        <div
          className="bg-green-600 h-2 rounded-full transition-all duration-500"
          style={{ width: `${persen}%` }}
        />
      </div>
    </div>
  );
}