import "server-only";
import { mockUser } from "@/lib/mockAuth";

export function isMockAdmin() {
  return mockUser.role === "ADMIN";
}
