"use server";

import { redirect } from "next/navigation";

import { mapAuthError, type AuthErrorLike } from "@/lib/auth/map-auth-error";
import { getAllowedRedirectPath } from "@/lib/auth/redirect-paths";
import {
  validateCredentials,
  type CredentialsMode,
} from "@/lib/auth/validate-credentials";
import { createClient } from "@/lib/supabase/server";
import type { AuthFormState } from "@/types/auth";

const NOT_SIGNED_IN_MESSAGE =
  "Your account was created, but you are not signed in yet. Try signing in.";

// Returns the error to show, or null when the visitor is signed in.
// This does not call redirect(): redirect() throws, so it must stay outside try/catch.
const requestSession = async (
  mode: CredentialsMode,
  email: string,
  password: string,
): Promise<AuthErrorLike | null> => {
  try {
    const supabase = await createClient();

    if (mode === "sign-up") {
      const { data, error } = await supabase.auth.signUp({ email, password });
      if (error) {
        return error;
      }
      // No session means "Confirm email" is still on in Supabase.
      return data.session ? null : { code: "not_signed_in" };
    }

    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });
    return error;
  } catch {
    return {};
  }
};

const submitCredentials = async (
  mode: CredentialsMode,
  formData: FormData,
): Promise<AuthFormState> => {
  const validation = validateCredentials(
    { email: formData.get("email"), password: formData.get("password") },
    mode,
  );

  if (!validation.ok) {
    return { errors: validation.errors, email: validation.email };
  }

  const error = await requestSession(
    mode,
    validation.email,
    validation.password,
  );

  if (error?.code === "not_signed_in") {
    return { message: NOT_SIGNED_IN_MESSAGE, email: validation.email };
  }
  if (error) {
    return mapAuthError(error, validation.email);
  }

  redirect(getAllowedRedirectPath(formData.get("next")) ?? "/");
};

export const signUp = async (
  _state: AuthFormState,
  formData: FormData,
): Promise<AuthFormState> => submitCredentials("sign-up", formData);

export const signIn = async (
  _state: AuthFormState,
  formData: FormData,
): Promise<AuthFormState> => submitCredentials("sign-in", formData);

export const signOut = async (): Promise<void> => {
  try {
    const supabase = await createClient();
    await supabase.auth.signOut();
  } catch {
    // The visitor still leaves the page signed out of the UI. A failed request
    // must not strand them here, and the session cookie expires on its own.
  }

  redirect("/");
};
