import SectionHeader from "../components/SectionHeader";
import StatCard from "../components/StatCard";
import { agenda, matters, stats } from "../data/mock";

const DashboardPage = () => {
  return (
    <div className="space-y-6">
      <SectionHeader
        title="Dashboard"
        subtitle="Vue generale de votre activite cabinet."
        action={
          <button className="rounded-lg bg-brand-500 px-4 py-2 text-sm font-semibold text-white">
            New matter
          </button>
        }
      />

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => (
          <StatCard key={stat.label} {...stat} />
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <h2 className="text-lg font-semibold text-slate-900">Active matters</h2>
          <div className="mt-4 space-y-3">
            {matters.map((matter) => (
              <div
                key={matter.ref}
                className="flex items-center justify-between rounded-xl border border-slate-100 bg-slate-50 px-4 py-3"
              >
                <div>
                  <p className="text-sm font-semibold text-slate-900">{matter.title}</p>
                  <p className="text-xs text-slate-500">
                    {matter.ref} · {matter.client}
                  </p>
                </div>
                <span className="rounded-full bg-brand-50 px-3 py-1 text-xs font-semibold text-brand-700">
                  {matter.status}
                </span>
              </div>
            ))}
          </div>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <h2 className="text-lg font-semibold text-slate-900">Today agenda</h2>
          <div className="mt-4 space-y-3">
            {agenda.map((item) => (
              <div
                key={item.title}
                className="rounded-xl border border-slate-100 bg-slate-50 px-4 py-3"
              >
                <p className="text-sm font-semibold text-slate-900">{item.title}</p>
                <p className="text-xs text-slate-500">
                  {item.time} · {item.location}
                </p>
                <span className="mt-2 inline-flex rounded-full bg-slate-200 px-2 py-0.5 text-xs">
                  {item.type}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;
