export const userRoles = ["ADMIN", "USER", "KEUANGAN"] as const;

export type UserRole = (typeof userRoles)[number];

export type AuthenticatedUser = {
  id: string;
  name: string;
  email: string;
  role: UserRole;
};

export function isUserRole(value: unknown): value is UserRole {
  return (
    typeof value === "string" &&
    userRoles.includes(value as UserRole)
  );
}
