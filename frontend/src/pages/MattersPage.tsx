import SectionHeader from "../components/SectionHeader";
import { matters } from "../data/mock";

const MattersPage = () => {
  return (
    <div className="space-y-6">
      <SectionHeader
        title="Matters"
        subtitle="Suivi des dossiers et des etapes."
        action={
          <button className="rounded-lg bg-brand-500 px-4 py-2 text-sm font-semibold text-white">
            New matter
          </button>
        }
      />

      <div className="rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="grid grid-cols-12 border-b border-slate-200 px-5 py-3 text-xs font-semibold uppercase tracking-widest text-slate-400">
          <div className="col-span-3">Reference</div>
          <div className="col-span-4">Title</div>
          <div className="col-span-3">Client</div>
          <div className="col-span-2">Status</div>
        </div>
        {matters.map((matter) => (
          <div
            key={matter.ref}
            className="grid grid-cols-12 items-center border-b border-slate-100 px-5 py-4 text-sm"
          >
            <div className="col-span-3 font-semibold text-slate-900">{matter.ref}</div>
            <div className="col-span-4 text-slate-700">{matter.title}</div>
            <div className="col-span-3 text-slate-500">{matter.client}</div>
            <div className="col-span-2">
              <span className="rounded-full bg-brand-50 px-3 py-1 text-xs font-semibold text-brand-700">
                {matter.status}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MattersPage;
