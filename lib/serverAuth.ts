import "server-only";
import { auth } from "@/auth";
import type { AuthenticatedUser, UserRole } from "@/lib/authTypes";
import { db } from "@/src/prisma/db";

export async function getAuthenticatedUser(): Promise<AuthenticatedUser | null> {
  const session = await auth();
  const userId = session?.user?.id;
  if (!userId) return null;

  const user = await db.orm.public.User
    .where({ id: userId })
    .select("id", "nama", "email", "role")
    .first();

  if (!user) return null;

  return {
    id: user.id,
    name: user.nama,
    email: user.email,
    role: user.role,
  };
}

export async function requireRole(
  ...allowedRoles: UserRole[]
): Promise<AuthenticatedUser> {
  const user = await getAuthenticatedUser();
  if (!user) {
    throw new Error("Unauthorized");
  }
  if (!allowedRoles.includes(user.role)) {
    throw new Error("Forbidden");
  }
  return user;
}
