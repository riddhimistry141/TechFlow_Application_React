import api from "../api/axios";
import type { Profile } from "../types/profile";

// Profile service exposes simple get/update methods for the user profile.
export const getProfile = async (): Promise<Profile> => {
  const response = await api.get<Profile>("/profile");
  return response.data;
};

export const updateProfile = async (
  formData: FormData
): Promise<Profile> => {
  const response = await api.patch<Profile>(
    "/profile",
    formData,
    {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    }
  );

  return response.data;
};