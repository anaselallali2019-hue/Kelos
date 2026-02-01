import axios from "axios";

const identityApi = axios.create({
  baseURL: import.meta.env.VITE_IDENTITY_URL ?? "http://localhost:8083",
  timeout: 10000
});

export type LoginRequest = {
  email: string;
  password: string;
};

export type LoginResponse = {
  token: string;
  expiresAt: string;
  user: {
    id: string;
    email: string;
    roles: string[];
  };
};

export async function login(request: LoginRequest) {
  const { data } = await identityApi.post<LoginResponse>("/api/auth/login", request);
  return data;
}
