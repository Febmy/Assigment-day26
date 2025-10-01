export default function FeatureCard({ icon, title, text }) {
  return (
    <div className="p-6 rounded-xl bg-gray-50 hover:bg-white border hover:shadow transition">
      <div className="w-12 h-12 mb-4 grid place-items-center rounded-lg bg-yellow-100">
        {icon ?? <span className="font-bold">★</span>}
      </div>
      <h3 className="text-lg font-semibold mb-1">{title}</h3>
      <p className="text-sm text-gray-600">{text}</p>
    </div>
  );
}
