export const stats = [
  { label: "Active matters", value: "42", change: "+8%", trend: "up" as const },
  { label: "Monthly revenue", value: "96.4k", change: "+12%", trend: "up" as const },
  { label: "Hours tracked", value: "1,248", change: "-4%", trend: "down" as const },
  { label: "Pending invoices", value: "17", change: "+3%", trend: "up" as const }
];

export const clients = [
  { id: "C-1023", name: "Valmont Group", email: "contact@valmont.io", status: "Active" },
  { id: "C-1024", name: "Studio Rivage", email: "hello@rivage.fr", status: "Active" },
  { id: "C-1025", name: "Northwind Tech", email: "legal@northwind.co", status: "On hold" }
];

export const matters = [
  { ref: "MAT-2411", title: "Acquisition Nord", client: "Valmont Group", status: "In progress" },
  { ref: "MAT-2412", title: "Litige commercial", client: "Studio Rivage", status: "Discovery" },
  { ref: "MAT-2413", title: "Compliance RGPD", client: "Northwind Tech", status: "Review" }
];

export const timeEntries = [
  { id: "T-98", matter: "MAT-2411", lawyer: "Me Lambert", minutes: 90, date: "2026-02-01" },
  { id: "T-99", matter: "MAT-2412", lawyer: "Me Granger", minutes: 45, date: "2026-02-01" },
  { id: "T-100", matter: "MAT-2413", lawyer: "Me Lambert", minutes: 120, date: "2026-01-31" }
];

export const invoices = [
  { number: "INV-20260201-1A2B", client: "Valmont Group", amount: "12,800", status: "Draft" },
  { number: "INV-20260125-9D3F", client: "Studio Rivage", amount: "6,250", status: "Sent" },
  { number: "INV-20260118-3C2A", client: "Northwind Tech", amount: "9,120", status: "Paid" }
];

export const documents = [
  { name: "Contrat cadre - Valmont", updated: "2026-01-30", status: "Reviewed" },
  { name: "Memo RGPD - Northwind", updated: "2026-01-29", status: "Draft" },
  { name: "Dossier litige - Rivage", updated: "2026-01-27", status: "Final" }
];

export const agenda = [
  { title: "Audience tribunal", time: "09:00", location: "Paris", type: "Court" },
  { title: "Call client Valmont", time: "11:30", location: "Teams", type: "Call" },
  { title: "Revue dossier MAT-2412", time: "15:00", location: "Bureau", type: "Internal" }
];
