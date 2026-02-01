import SectionHeader from "../components/SectionHeader";
import { invoices } from "../data/mock";

const BillingPage = () => {
  return (
    <div className="space-y-6">
      <SectionHeader
        title="Billing"
        subtitle="Factures, paiements et relances."
        action={
          <button className="rounded-lg bg-brand-500 px-4 py-2 text-sm font-semibold text-white">
            New invoice
          </button>
        }
      />

      <div className="rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="grid grid-cols-12 border-b border-slate-200 px-5 py-3 text-xs font-semibold uppercase tracking-widest text-slate-400">
          <div className="col-span-3">Invoice</div>
          <div className="col-span-4">Client</div>
          <div className="col-span-2">Amount</div>
          <div className="col-span-3">Status</div>
        </div>
        {invoices.map((invoice) => (
          <div
            key={invoice.number}
            className="grid grid-cols-12 items-center border-b border-slate-100 px-5 py-4 text-sm"
          >
            <div className="col-span-3 font-semibold text-slate-900">{invoice.number}</div>
            <div className="col-span-4 text-slate-700">{invoice.client}</div>
            <div className="col-span-2 text-slate-700">{invoice.amount} EUR</div>
            <div className="col-span-3">
              <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600">
                {invoice.status}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default BillingPage;
