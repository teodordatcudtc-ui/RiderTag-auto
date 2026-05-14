"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { findProfileByUserId, updateProfileForUser } from "@/lib/db";
import { clearSession, getSessionUserId } from "@/lib/session";

export async function updateProfileAction(
  _prev: { error?: string; ok?: boolean } | null,
  formData: FormData
): Promise<{ error?: string; ok?: boolean } | null> {
  const userId = await getSessionUserId();
  if (!userId) return { error: "Nu ești autentificat." };

  const displayName = String(formData.get("displayName") ?? "").trim();
  const bikeModel = String(formData.get("bikeModel") ?? "").trim() || null;
  const bikeYear = String(formData.get("bikeYear") ?? "").trim() || null;
  const bloodType = String(formData.get("bloodType") ?? "").trim() || null;
  const allergies = String(formData.get("allergies") ?? "").trim() || null;
  const iceContactName = String(formData.get("iceContactName") ?? "").trim() || null;
  const iceContactPhone = String(formData.get("iceContactPhone") ?? "").trim() || null;
  const medicalNotes = String(formData.get("medicalNotes") ?? "").trim() || null;

  if (displayName.length < 2) {
    return { error: "Numele afișat este obligatoriu." };
  }

  try {
    await updateProfileForUser(userId, {
      displayName,
      bikeModel,
      bikeYear,
      bloodType,
      allergies,
      iceContactName,
      iceContactPhone,
      medicalNotes,
    });

    revalidatePath("/dashboard");
    revalidatePath("/dashboard/profil");
    revalidatePath("/dashboard/sticker");
    const profile = await findProfileByUserId(userId);
    if (profile) revalidatePath(`/p/${profile.publicSlug}`);
  } catch {
    return { error: "Nu am putut salva. Verifică Supabase și tabelele app_*." };
  }
  return { ok: true as const };
}

export async function logoutAction() {
  await clearSession();
  redirect("/");
}
