"use client";

import { mockUser } from "@/lib/mockAuth";
export type { UserRole } from "@/lib/mockAuth";

export function useAuth() {
  return { user: mockUser };
}
