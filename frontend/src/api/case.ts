import api from "./http";

export type Client = {
  id: string;
  name: string;
  email?: string;
  phone?: string;
  address?: string;
  createdAt: string;
};

export type Matter = {
  id: string;
  reference: string;
  title: string;
  status: string;
  clientId: string;
  openedAt: string;
  updatedAt: string;
};

export async function fetchClients() {
  const { data } = await api.get<Client[]>("/api/clients");
  return data;
}

export async function fetchMatters() {
  const { data } = await api.get<Matter[]>("/api/matters");
  return data;
}
