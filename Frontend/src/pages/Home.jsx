import Card from "../components/Card";

export default function Home() {
  return (
    <section className="space-y-8 animate-in fade-in duration-500">
      {/* Hero Header */}
      <div className="bg-gradient-to-r from-slate-900 to-slate-800 rounded-2xl p-8 text-white">
        <h1 className="text-3xl font-bold">Project Dashboard</h1>
        <p className="text-slate-300 mt-2">Status: <span className="text-green-400">● Online</span></p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card title="Important Endpoints" subtitle="Core API health checks">
           <div className="flex gap-3">
             <button className="bg-slate-100 px-4 py-2 rounded-lg text-sm font-medium">GET /health</button>
             <button className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium">Refresh</button>
           </div>
        </Card>

        <Card title="Repo Structure">
          <ul className="space-y-2 text-sm">
            <li className="flex items-center gap-2">📁 <code className="bg-slate-100 p-1">src/pages</code></li>
            <li className="flex items-center gap-2">📁 <code className="bg-slate-100 p-1">src/layouts</code></li>
          </ul>
        </Card>
      </div>
    </section>
  );
}