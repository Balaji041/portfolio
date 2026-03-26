import type { Resume } from "./types";

const API_BASE = import.meta.env.VITE_API_URL ?? "";

export async function fetchResume(): Promise<Resume> {
  const res = await fetch(`${API_BASE}/api/resume`);
  if (!res.ok) throw new Error("Failed to load resume");
  return res.json();
}

export async function submitContact(body: {
  name: string;
  email: string;
  message: string;
}): Promise<void> {
  const res = await fetch(`${API_BASE}/api/contact`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error((data as { error?: string }).error ?? "Could not send message");
  }
}
