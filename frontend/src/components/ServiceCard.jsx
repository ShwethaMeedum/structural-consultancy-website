export default function ServiceCard({ title, desc, icon }) {
  return (
    <div className="relative bg-white p-8 rounded-xl shadow-md border border-gray-200 hover:shadow-xl transition-transform duration-300 hover:-translate-y-1 hover:ring-2 hover:ring-yellow-400/40">
      <div className="text-4xl mb-3">{icon}</div>
      <h3 className="text-2xl font-semibold mb-2 text-gray-900">{title}</h3>
      <p className="text-gray-600">{desc}</p>
      <div className="pointer-events-none absolute inset-0 rounded-xl bg-gradient-to-br from-yellow-50/0 to-yellow-50/60 opacity-0 group-hover:opacity-100 transition-opacity" />
    </div>
  );
}
