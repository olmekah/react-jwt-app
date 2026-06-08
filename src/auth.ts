const API_URL = "http://localhost:8080/api/auth/login";

export interface LoginResponse {
  token: string;
}
export async function login(username: string, password: string): Promise<LoginResponse> {
  const response = await fetch(API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      username,
      password,
    }),
  });

  if (!response.ok) {
    throw new Error("Login failed");
  }
  
  const data: LoginResponse = await response.json();
  localStorage.setItem("token", data.token);
  return data;
}

export function logout(): void {
  localStorage.removeItem("token");
}

export function getToken(): string | null {
  return localStorage.getItem("token");
}
export function isAuthenticated(): boolean {
  return !!getToken();
}