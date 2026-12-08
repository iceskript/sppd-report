"use server";

import { AuthError } from "next-auth";
import { signIn, signOut } from "@/auth";

export type SignInState = {
  error: string | null;
};

export async function signInWithCredentials(
  _previousState: SignInState,
  formData: FormData,
): Promise<SignInState> {
  const email = formData.get("email");
  const password = formData.get("password");

  if (typeof email !== "string" || typeof password !== "string") {
    return { error: "Masukkan email dan kata sandi." };
  }

  try {
    await signIn("credentials", {
      email,
      password,
      redirectTo: "/",
    });
  } catch (error) {
    if (error instanceof AuthError) {
      return { error: "Email atau kata sandi tidak valid." };
    }
    throw error;
  }

  return { error: null };
}

export async function signInWithGoogle(
  _previousState: SignInState,
): Promise<SignInState> {
  void _previousState;

  try {
    await signIn("google", { redirectTo: "/" });
  } catch (error) {
    if (error instanceof AuthError) {
      return {
        error: "Google sign-in could not be completed. Check your account and try again.",
      };
    }
    throw error;
  }

  return { error: null };
}

export async function signOutUser() {
  await signOut({ redirectTo: "/login" });
}
