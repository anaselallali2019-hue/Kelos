import SectionHeader from "../components/SectionHeader";
import { timeEntries } from "../data/mock";

const TimeTrackingPage = () => {
  return (
    <div className="space-y-6">
      <SectionHeader
        title="Time tracking"
        subtitle="Enregistrez le temps facture pour chaque dossier."
        action={
          <button className="rounded-lg border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-700">
            Log time
          </button>
        }
      />

      <div className="rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="grid grid-cols-12 border-b border-slate-200 px-5 py-3 text-xs font-semibold uppercase tracking-widest text-slate-400">
          <div className="col-span-2">Entry</div>
          <div className="col-span-3">Matter</div>
          <div className="col-span-3">Lawyer</div>
          <div className="col-span-2">Minutes</div>
          <div className="col-span-2">Date</div>
        </div>
        {timeEntries.map((entry) => (
          <div
            key={entry.id}
            className="grid grid-cols-12 items-center border-b border-slate-100 px-5 py-4 text-sm"
          >
            <div className="col-span-2 font-semibold text-slate-900">{entry.id}</div>
            <div className="col-span-3 text-slate-700">{entry.matter}</div>
            <div className="col-span-3 text-slate-500">{entry.lawyer}</div>
            <div className="col-span-2 text-slate-700">{entry.minutes}</div>
            <div className="col-span-2 text-slate-500">{entry.date}</div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TimeTrackingPage;
