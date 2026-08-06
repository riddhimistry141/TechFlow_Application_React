import { useForm } from "react-hook-form";
import Input from "../common/Input";
import Button from "../common/Button";
import type { Profile, UpdateProfileRequest } from "../../types/profile";
//import { useState } from "react";

// ProfileForm handles user profile updating including optional image upload.
type ProfileFormProps = {
  profile: Profile;
  onSubmit: (data: FormData) => void;
};

function ProfileForm({ profile, onSubmit }: ProfileFormProps) {
  const { register, handleSubmit } = useForm<UpdateProfileRequest>({
    defaultValues: profile,
  });
  //const [selectedImage, setSelectedImage] = useState<File | null>(null);

  const submitForm = (data: UpdateProfileRequest) => {
    // Convert the profile update payload to FormData for file upload support.
    const formData = new FormData();

    formData.append("fullName", data.fullName);
    formData.append("gender", data.gender);
    /* formData.append("address", data.address);
     formData.append("city", data.city); 
     formData.append("universityName", data.universityName); 
     formData.append("guardianName", data.guardianName);
     formData.append( 
       "guardianPhoneNumber", 
       data.guardianPhoneNumber
     ); 
     formData.append(
       "personalMobileNumber",
       data.personalMobileNumber
     ); */

    if (data.profileImage?.[0]) {
      formData.append("profileImage", data.profileImage[0]);
    }

    onSubmit(formData);
  };

  return (
    <form onSubmit={handleSubmit(submitForm)} className="space-y-4">
      <label htmlFor="profile-fullname" className="block text-sm font-medium text-gray-700">
        Full Name
      </label>
      <Input id="profile-fullname" placeholder="Full Name" {...register("fullName")} />

      {/*<Input
        placeholder="Address"
        {...register("address")}
      />

      <Input
        placeholder="City"
        {...register("city")}
      />

      <Input
        placeholder="University"
        {...register("universityName")}
      />

      <Input
        placeholder="Guardian Name"
        {...register("guardianName")}
      />

      <Input
        placeholder="Guardian Phone"
        {...register("guardianPhoneNumber")}
      />

      <Input
        placeholder="Mobile Number"
        {...register("personalMobileNumber")}
      />*/}

<label htmlFor="profile-gender" className="block text-sm font-medium text-gray-700">
        Gender
      </label>
      <select id="profile-gender" className="w-full rounded-lg border p-3" {...register("gender")}> 
        <option value="male">Male</option>
        <option value="female">Female</option>
      </select>

      <div>
        <label htmlFor="profile-image" className="mb-2 block font-medium">
          Profile Image
        </label>

        <input
          id="profile-image"
          type="file"
          accept="image/png,image/jpeg"
          {...register("profileImage")}
        />
      </div>

      <Button title="Update Profile" variant="primary" type="submit" />
    </form>
  );
}

export default ProfileForm;
