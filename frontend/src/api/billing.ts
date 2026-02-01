import api from "./http";

export type Invoice = {
  id: string;
  number: string;
  matterId: string;
  clientId: string;
  status: string;
  totalAmount: number;
  currency: string;
  issuedAt?: string;
  createdAt: string;
};

export async function fetchInvoices() {
  const { data } = await api.get<Invoice[]>("/api/invoices");
  return data;
}
