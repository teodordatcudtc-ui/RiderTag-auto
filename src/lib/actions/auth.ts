"use server";

import bcrypt from "bcryptjs";
import { nanoid } from "nanoid";
import { redirect } from "next/navigation";
import {
  createUserWithProfile,
  findUserByEmail,
} from "@/lib/db";
import { createSession } from "@/lib/session";

function normalizeEmail(email: string) {
  return email.trim().toLowerCase();
}

export async function registerAction(
  _prev: { error?: string } | null,
  formData: FormData
): Promise<{ error?: string } | null> {
  const email = normalizeEmail(String(formData.get("email") ?? ""));
  const password = String(formData.get("password") ?? "");
  const displayName = String(formData.get("displayName") ?? "").trim();

  if (!email || !email.includes("@")) {
    return { error: "Introdu o adresă de email validă." };
  }
  if (password.length < 8) {
    return { error: "Parola trebuie să aibă minim 8 caractere." };
  }
  if (displayName.length < 2) {
    return { error: "Introdu numele afișat (minim 2 caractere)." };
  }

  try {
    const existing = await findUserByEmail(email);
    if (existing) {
      return { error: "Există deja un cont cu acest email." };
    }

    const passwordHash = await bcrypt.hash(password, 12);
    const publicSlug = nanoid(16);
    const userId = nanoid(21);
    const profileId = nanoid(21);

    await createUserWithProfile({
      userId,
      email,
      passwordHash,
      profileId,
      publicSlug,
      displayName,
    });

    await createSession(userId);
  } catch {
    return { error: "Nu am putut crea contul. Verifică baza de date și variabilele Supabase." };
  }
  redirect("/dashboard");
}

export async function loginAction(
  _prev: { error?: string } | null,
  formData: FormData
): Promise<{ error?: string } | null> {
  const email = normalizeEmail(String(formData.get("email") ?? ""));
  const password = String(formData.get("password") ?? "");

  if (!email || !password) {
    return { error: "Completează email și parolă." };
  }

  try {
    const user = await findUserByEmail(email);
    if (!user) {
      return { error: "Date de autentificare incorecte." };
    }

    const ok = await bcrypt.compare(password, user.password_hash);
    if (!ok) {
      return { error: "Date de autentificare incorecte." };
    }

    await createSession(user.id);
  } catch {
    return { error: "Eroare la autentificare. Verifică conexiunea la Supabase." };
  }
  redirect("/dashboard");
}
