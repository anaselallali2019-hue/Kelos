import SectionHeader from "../components/SectionHeader";

const SettingsPage = () => {
  return (
    <div className="space-y-6">
      <SectionHeader title="Settings" subtitle="Configuration du cabinet." />

      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="grid gap-4 md:grid-cols-2">
          <div>
            <label className="text-xs uppercase tracking-widest text-slate-400">
              Cabinet name
            </label>
            <input
              className="mt-2 w-full rounded-lg border border-slate-200 px-3 py-2 text-sm"
              defaultValue="Kleos Vision"
            />
          </div>
          <div>
            <label className="text-xs uppercase tracking-widest text-slate-400">
              Default currency
            </label>
            <input
              className="mt-2 w-full rounded-lg border border-slate-200 px-3 py-2 text-sm"
              defaultValue="EUR"
            />
          </div>
          <div className="md:col-span-2">
            <label className="text-xs uppercase tracking-widest text-slate-400">
              Billing footer
            </label>
            <textarea
              className="mt-2 w-full rounded-lg border border-slate-200 px-3 py-2 text-sm"
              rows={4}
              defaultValue="Conditions generales de facturation..."
            />
          </div>
        </div>
        <button className="mt-6 rounded-lg bg-brand-500 px-4 py-2 text-sm font-semibold text-white">
          Save changes
        </button>
      </div>
    </div>
  );
};

export default SettingsPage;
