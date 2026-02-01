import SectionHeader from "../components/SectionHeader";
import { agenda } from "../data/mock";

const CalendarPage = () => {
  return (
    <div className="space-y-6">
      <SectionHeader
        title="Calendar"
        subtitle="Planning des audiences, reunions et delais."
        action={
          <button className="rounded-lg bg-brand-500 px-4 py-2 text-sm font-semibold text-white">
            New event
          </button>
        }
      />

      <div className="grid gap-6 lg:grid-cols-3">
        {agenda.map((event) => (
          <div
            key={event.title}
            className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
          >
            <p className="text-xs uppercase tracking-widest text-slate-400">{event.time}</p>
            <h3 className="mt-2 text-lg font-semibold text-slate-900">{event.title}</h3>
            <p className="text-sm text-slate-500">{event.location}</p>
            <span className="mt-3 inline-flex rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600">
              {event.type}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CalendarPage;
