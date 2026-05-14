/** Rând `profiles` mapat pentru UI (camelCase). */
export type Profile = {
  id: string;
  userId: string;
  publicSlug: string;
  displayName: string;
  bikeModel: string | null;
  bikeYear: string | null;
  bloodType: string | null;
  allergies: string | null;
  iceContactName: string | null;
  iceContactPhone: string | null;
  medicalNotes: string | null;
  createdAt: string;
  updatedAt: string;
};
