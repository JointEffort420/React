export default function Card({ title, subtitle, children }) {
  return (
    <div className="rounded-2xl border bg-white p-6 shadow-sm hover:shadow-md transition-shadow">
      {title && <h2 className="font-semibold text-lg mb-2">{title}</h2>}
      {subtitle && <p className="text-sm text-slate-500 mb-4">{subtitle}</p>}
      {children}
    </div>
  );
}