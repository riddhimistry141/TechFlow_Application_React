import type { Profile } from "../../types/profile";
import ProfileForm from "./ProfileForm";
import { updateProfile } from "../../services/profileService";
import toast from "react-hot-toast";
import { useLoading } from "../../context/LoadingContext";

// EditProfileModal wraps ProfileForm in a modal and submits updates to the profile API.
type EditProfileModalProps = {
  profile: Profile;
  onClose: () => void;
  onProfileUpdated: () => void;
};

function EditProfileModal({ profile, onClose, onProfileUpdated }: EditProfileModalProps) {
  const { showLoader, hideLoader } = useLoading();

  const handleUpdateProfile = async (
    formData: FormData
  ) => {
    // Show loader and send the updated profile data to the backend.
    try {
      showLoader("Updating profile...");
      await updateProfile(formData);

      toast.success("Profile updated successfully");

    onProfileUpdated();

    onClose();
  } catch (error) {
    toast.error("Failed to update profile");
    console.error(error);
  } finally {
    hideLoader();
  }
};
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
      <div className="w-full max-w-2xl rounded-xl bg-white p-6 shadow-xl">
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-2xl font-bold">Edit Profile</h2>

          <button onClick={onClose} className="text-2xl">
            ×
          </button>
        </div>

        <ProfileForm profile={profile} onSubmit={handleUpdateProfile} />
      </div>
    </div>
  );
}

export default EditProfileModal;
