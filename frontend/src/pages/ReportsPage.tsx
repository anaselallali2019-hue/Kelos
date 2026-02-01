import SectionHeader from "../components/SectionHeader";

const ReportsPage = () => {
  return (
    <div className="space-y-6">
      <SectionHeader
        title="Reports"
        subtitle="Pilotage du cabinet par KPI."
        action={
          <button className="rounded-lg border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-700">
            Export PDF
          </button>
        }
      />

      <div className="grid gap-4 lg:grid-cols-3">
        {["Revenue", "Utilization", "Client satisfaction"].map((item) => (
          <div
            key={item}
            className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
          >
            <p className="text-xs uppercase tracking-widest text-slate-400">{item}</p>
            <p className="mt-4 text-2xl font-semibold text-slate-900">+12%</p>
            <p className="mt-1 text-sm text-slate-500">Last 30 days</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ReportsPage;
