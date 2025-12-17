// lib/api-client.ts
import { redirect } from "next/navigation";
import { cookies } from "next/headers";

interface FetchOptions extends RequestInit {
  requiresAuth?: boolean;
}

class ApiClient {
  private baseURL: string;

  constructor(baseURL: string) {
    this.baseURL = baseURL;
  }

  private async getToken(): Promise<string | null> {
    // Server component uchun cookies dan olish
    if (typeof window === "undefined") {
      const cookieStore = await cookies();
      return cookieStore.get("token")?.value || null;
    }
    // Client component uchun localStorage dan olish
    return localStorage.getItem("token");
  }

  private async handleResponse(response: Response) {
    // 401 - Unauthorized
    if (response.status === 401) {
      // Client side
      if (typeof window !== "undefined") {
        localStorage.removeItem("token");
        window.location.href = "/login";
      } else {
        // Server side
        redirect("/login");
      }
    }

    // 403 - Forbidden
    if (response.status === 403) {
      if (typeof window !== "undefined") {
        window.location.href = "/forbidden";
      } else {
        redirect("/forbidden");
      }
    }

    // Boshqa error'lar
    if (!response.ok) {
      const error = await response.json().catch(() => ({
        message: "Network error",
      }));
      throw new Error(error.message || `HTTP Error: ${response.status}`);
    }

    return response.json();
  }

  async request<T>(endpoint: string, options: FetchOptions = {}): Promise<T> {
    const { requiresAuth = true, headers = {}, ...restOptions } = options;

    const url = `${this.baseURL}${endpoint}`;

    const config: RequestInit = {
      ...restOptions,
      headers: {
        "Content-Type": "application/json",
        ...headers,
      },
    };

    // Token qo'shish
    if (requiresAuth) {
      const token = await this.getToken();
      if (token) {
        config.headers = {
          ...config.headers,
          Authorization: `Bearer ${token}`,
        };
      }
    }

    try {
      const response = await fetch(url, config);
      return await this.handleResponse(response);
    } catch (error) {
      console.error("API Request failed:", error);
      throw error;
    }
  }

  // GET so'rov
  async get<T>(endpoint: string, options?: FetchOptions): Promise<T> {
    return this.request<T>(endpoint, { ...options, method: "GET" });
  }

  // POST so'rov
  async post<T>(
    endpoint: string,
    data?: any,
    options?: FetchOptions
  ): Promise<T> {
    return this.request<T>(endpoint, {
      ...options,
      method: "POST",
      body: JSON.stringify(data),
    });
  }

  // PUT so'rov
  async put<T>(
    endpoint: string,
    data?: any,
    options?: FetchOptions
  ): Promise<T> {
    return this.request<T>(endpoint, {
      ...options,
      method: "PUT",
      body: JSON.stringify(data),
    });
  }

  // DELETE so'rov
  async delete<T>(endpoint: string, options?: FetchOptions): Promise<T> {
    return this.request<T>(endpoint, { ...options, method: "DELETE" });
  }

  // PATCH so'rov
  async patch<T>(
    endpoint: string,
    data?: any,
    options?: FetchOptions
  ): Promise<T> {
    return this.request<T>(endpoint, {
      ...options,
      method: "PATCH",
      body: JSON.stringify(data),
    });
  }
}

// Singleton instance
const request = new ApiClient(
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:3600"
);

export { request };
