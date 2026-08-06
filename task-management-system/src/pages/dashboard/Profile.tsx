import DashboardLayout from "../../components/layout/DashboardLayout";
import { useEffect, useState } from "react";
import { getProfile } from "../../services/profileService";
import type { Profile as ProfileType } from "../../types/profile";
import { toast } from "react-hot-toast";
import EditProfileModal from "../../components/profile/EditProfilModal";
import { useLoading } from "../../context/LoadingContext";

// Profile page displays the logged-in user's profile information and allows editing.
function Profile() {
  const [profile, setProfile] = useState<ProfileType | null>(null);
  const { showLoader, hideLoader } = useLoading();
  //edit model
  const [showEditModal, setShowEditModal] = useState(false);

  const loadProfile = async () => {
    try {
      // Show a loading state while fetching user profile data.
      showLoader("Loading profile...");
      const data = await getProfile();
      setProfile(data);
    } catch (error) {
      toast.error("Failed to load profile");
      console.error(error);
    } finally {
      hideLoader();
    }
  };

  useEffect(() => {
    loadProfile();
  }, []);

  //get email from localstorge
  const email = localStorage.getItem("userEmail");

  return (
    <DashboardLayout>
      <div className="mx-auto max-w-2xl rounded-xl bg-white p-8 shadow">
        <h1 className="mb-8 text-3xl font-bold">My Profile</h1>

        <div className="flex items-center gap-6">
          {/*<div className="flex h-24 w-24 items-center justify-center rounded-full bg-blue-600 text-4xl font-bold text-white">
            R
          </div>*/}
          {profile?.profileUrl ? (
            <img
              src={profile.profileUrl}
              alt={profile.fullName}
              className="h-24 w-24 rounded-full object-cover"
            />
          ) : (
            <div className="flex h-24 w-24 items-center justify-center rounded-full bg-blue-600 text-4xl font-bold text-white">
              {profile?.fullName?.charAt(0).toUpperCase()}
            </div>
          )}

          <div>
            <h2 className="text-2xl font-semibold">{profile?.fullName}</h2>

            <p className="text-gray-500">{email}</p>
          </div>
        </div>

        <div className="mt-10 space-y-5">
          <div>
            <p className="text-sm text-gray-500">Full Name</p>

            <p className="font-medium">{profile?.fullName}</p>
          </div>

          <div>
            <p className="text-sm text-gray-500">Email</p>

            <p className="font-medium">{email || "Not avilable"}</p>
          </div>

          <div>
            <p className="text-sm text-gray-500">Gender</p>

            <p className="font-medium">{profile?.gender}</p>
          </div>
        </div>
        <button
          onClick={() => setShowEditModal(true)}
          className="mt-8 rounded-lg bg-blue-600 px-5 py-2 text-white hover:bg-blue-700"
        >
          Edit Profile
        </button>
      </div>
      {/*show edit model*/}
      {showEditModal && profile && (
        <EditProfileModal
          profile={profile}
          onClose={() => setShowEditModal(false)}
          onProfileUpdated={loadProfile}
        />
      )}
    </DashboardLayout>
  );
}

export default Profile;
