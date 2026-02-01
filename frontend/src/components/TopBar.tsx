import { Bell, Search } from "lucide-react";

const TopBar = () => {
  return (
    <header className="flex items-center justify-between border-b border-slate-200 bg-white px-6 py-4">
      <div className="flex items-center gap-3">
        <div className="flex items-center gap-2 rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-500">
          <Search size={16} />
          <input
            className="w-64 border-none bg-transparent outline-none"
            placeholder="Search clients, matters, invoices..."
          />
        </div>
      </div>
      <div className="flex items-center gap-4">
        <button
          className="relative rounded-full border border-slate-200 p-2 text-slate-600 hover:bg-slate-100"
          type="button"
        >
          <Bell size={18} />
          <span className="absolute -right-0.5 -top-0.5 h-2 w-2 rounded-full bg-brand-500" />
        </button>
        <div className="flex items-center gap-3">
          <div className="text-right">
            <p className="text-sm font-semibold">Me R. Lambert</p>
            <p className="text-xs text-slate-500">Avocat associe</p>
          </div>
          <div className="h-10 w-10 rounded-full bg-slate-200" />
        </div>
      </div>
    </header>
  );
};

export default TopBar;
