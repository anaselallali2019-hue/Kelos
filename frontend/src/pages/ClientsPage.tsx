import SectionHeader from "../components/SectionHeader";
import { clients } from "../data/mock";

const ClientsPage = () => {
  return (
    <div className="space-y-6">
      <SectionHeader
        title="Clients"
        subtitle="Centralisez toutes les informations clients."
        action={
          <button className="rounded-lg border border-brand-500 px-4 py-2 text-sm font-semibold text-brand-600">
            Add client
          </button>
        }
      />

      <div className="rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="border-b border-slate-200 px-5 py-4 text-sm text-slate-500">
          3 clients actifs
        </div>
        <div className="divide-y divide-slate-100">
          {clients.map((client) => (
            <div key={client.id} className="flex items-center justify-between px-5 py-4">
              <div>
                <p className="text-sm font-semibold text-slate-900">{client.name}</p>
                <p className="text-xs text-slate-500">{client.email}</p>
              </div>
              <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-600">
                {client.status}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ClientsPage;
