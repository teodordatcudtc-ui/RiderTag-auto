import { getSupabaseAdmin } from "@/lib/supabase/admin";
import type { Profile } from "@/types/profile";

type UserRow = {
  id: string;
  email: string;
  password_hash: string;
};

type ProfileRow = {
  id: string;
  user_id: string;
  public_slug: string;
  display_name: string;
  bike_model: string | null;
  bike_year: string | null;
  blood_type: string | null;
  allergies: string | null;
  ice_contact_name: string | null;
  ice_contact_phone: string | null;
  medical_notes: string | null;
  created_at: string;
  updated_at: string;
};

function mapProfile(row: ProfileRow): Profile {
  return {
    id: row.id,
    userId: row.user_id,
    publicSlug: row.public_slug,
    displayName: row.display_name,
    bikeModel: row.bike_model,
    bikeYear: row.bike_year,
    bloodType: row.blood_type,
    allergies: row.allergies,
    iceContactName: row.ice_contact_name,
    iceContactPhone: row.ice_contact_phone,
    medicalNotes: row.medical_notes,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

export async function findUserByEmail(
  email: string
): Promise<UserRow | null> {
  const sb = getSupabaseAdmin();
  const { data, error } = await sb
    .from("app_users")
    .select("id, email, password_hash")
    .eq("email", email)
    .maybeSingle();
  if (error) throw new Error(error.message);
  return data as UserRow | null;
}

export async function createUserWithProfile(input: {
  userId: string;
  email: string;
  passwordHash: string;
  profileId: string;
  publicSlug: string;
  displayName: string;
}): Promise<void> {
  const sb = getSupabaseAdmin();
  const now = new Date().toISOString();

  const { error: uErr } = await sb.from("app_users").insert({
    id: input.userId,
    email: input.email,
    password_hash: input.passwordHash,
    created_at: now,
    updated_at: now,
  });
  if (uErr) throw new Error(uErr.message);

  const { error: pErr } = await sb.from("app_profiles").insert({
    id: input.profileId,
    user_id: input.userId,
    public_slug: input.publicSlug,
    display_name: input.displayName,
    created_at: now,
    updated_at: now,
  });
  if (pErr) {
    await sb.from("app_users").delete().eq("id", input.userId);
    throw new Error(pErr.message);
  }
}

export async function findProfileByUserId(
  userId: string
): Promise<Profile | null> {
  const sb = getSupabaseAdmin();
  const { data, error } = await sb
    .from("app_profiles")
    .select("*")
    .eq("user_id", userId)
    .maybeSingle();
  if (error) throw new Error(error.message);
  if (!data) return null;
  return mapProfile(data as ProfileRow);
}

export async function findProfileByPublicSlug(
  publicSlug: string
): Promise<Profile | null> {
  const sb = getSupabaseAdmin();
  const { data, error } = await sb
    .from("app_profiles")
    .select("*")
    .eq("public_slug", publicSlug)
    .maybeSingle();
  if (error) throw new Error(error.message);
  if (!data) return null;
  return mapProfile(data as ProfileRow);
}

export async function updateProfileForUser(
  userId: string,
  fields: {
    displayName: string;
    bikeModel: string | null;
    bikeYear: string | null;
    bloodType: string | null;
    allergies: string | null;
    iceContactName: string | null;
    iceContactPhone: string | null;
    medicalNotes: string | null;
  }
): Promise<void> {
  const sb = getSupabaseAdmin();
  const now = new Date().toISOString();
  const { error } = await sb
    .from("app_profiles")
    .update({
      display_name: fields.displayName,
      bike_model: fields.bikeModel,
      bike_year: fields.bikeYear,
      blood_type: fields.bloodType,
      allergies: fields.allergies,
      ice_contact_name: fields.iceContactName,
      ice_contact_phone: fields.iceContactPhone,
      medical_notes: fields.medicalNotes,
      updated_at: now,
    })
    .eq("user_id", userId);
  if (error) throw new Error(error.message);
}
