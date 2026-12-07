export type UserRole = "ADMIN" | "USER" | "KEUANGAN";

export const mockUser = {
  name: "Budi",
  role: "ADMIN",
} as const satisfies { name: string; role: UserRole };
