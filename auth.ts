import bcrypt from "bcrypt";
import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";
import Google from "next-auth/providers/google";
import { z } from "zod";
import { isUserRole } from "@/lib/authTypes";
import { db } from "@/src/prisma/db";

const googleEmailSchema = z.email().transform((email) => email.trim().toLowerCase());

const credentialsSchema = z.object({
  email: z.email().transform((email) => email.trim().toLowerCase()),
  password: z
    .string()
    .min(1)
    .max(256)
    .refine((password) => Buffer.byteLength(password, "utf8") <= 72),
});

const googleProviders =
  process.env.AUTH_GOOGLE_ID && process.env.AUTH_GOOGLE_SECRET
    ? [
        Google({
          authorization: {
            params: {
              scope: "openid email",
            },
          },
        }),
      ]
    : [];

export const { handlers, auth, signIn, signOut } = NextAuth({
  providers: [
    Credentials({
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Kata sandi", type: "password" },
      },
      async authorize(credentials) {
        const parsed = credentialsSchema.safeParse(credentials);
        if (!parsed.success) return null;

        const user = await db.orm.public.User
          .where({ email: parsed.data.email })
          .select("id", "nama", "email", "password", "role")
          .first();

        if (!user?.password) return null;
        if (!(await bcrypt.compare(parsed.data.password, user.password))) {
          return null;
        }

        return {
          id: user.id,
          name: user.nama,
          email: user.email,
          role: user.role,
        };
      },
    }),
    ...googleProviders,
  ],
  pages: {
    signIn: "/login",
  },
  session: {
    strategy: "jwt",
    maxAge: 8 * 60 * 60,
  },
  callbacks: {
    async signIn({ user, account, profile }) {
      if (account?.provider !== "google") return true;
      if (!profile || profile.email_verified !== true || !user.email) {
        return false;
      }

      const email = googleEmailSchema.safeParse(user.email);
      if (!email.success) return false;

      const appUser = await db.orm.public.User
        .where({ email: email.data })
        .select("id")
        .first();
      return Boolean(appUser);
    },
    async jwt({ token, user, account }) {
      if (account?.provider === "google") {
        const email = googleEmailSchema.safeParse(user.email);
        if (!email.success) {
          throw new Error("Google account email is missing or invalid.");
        }

        const appUser = await db.orm.public.User
          .where({ email: email.data })
          .select("id", "role")
          .first();
        if (!appUser) {
          throw new Error("Google account is not provisioned for this app.");
        }

        token.sub = appUser.id;
        token.role = appUser.role;
      } else if (user) {
        token.sub = user.id;
        token.role = user.role;
      }
      return token;
    },
    session({ session, token }) {
      if (session.user && token.sub && isUserRole(token.role)) {
        session.user.id = token.sub;
        session.user.role = token.role;
      }
      return session;
    },
  },
});
