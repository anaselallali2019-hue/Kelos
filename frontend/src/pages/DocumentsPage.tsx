import SectionHeader from "../components/SectionHeader";
import { documents } from "../data/mock";

const DocumentsPage = () => {
  return (
    <div className="space-y-6">
      <SectionHeader
        title="Documents"
        subtitle="Classement, templates et signature."
        action={
          <button className="rounded-lg border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-700">
            Upload document
          </button>
        }
      />

      <div className="rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="grid grid-cols-12 border-b border-slate-200 px-5 py-3 text-xs font-semibold uppercase tracking-widest text-slate-400">
          <div className="col-span-6">Document</div>
          <div className="col-span-3">Updated</div>
          <div className="col-span-3">Status</div>
        </div>
        {documents.map((doc) => (
          <div
            key={doc.name}
            className="grid grid-cols-12 items-center border-b border-slate-100 px-5 py-4 text-sm"
          >
            <div className="col-span-6 font-semibold text-slate-900">{doc.name}</div>
            <div className="col-span-3 text-slate-500">{doc.updated}</div>
            <div className="col-span-3">
              <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-600">
                {doc.status}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default DocumentsPage;
