// Profile type definitions used across profile editing and display screens.
export interface Profile {
  id: string;
  authId: string;
  fullName: string;
  gender: string;
  profileUrl: string;
  //address: string;
  //universityName: string;
  //city: string;
  //guardianName: string;
  //guardianPhoneNumber: string;
  //personalMobileNumber: string;
}

export interface UpdateProfileRequest {
  fullName: string;
  gender: string;

  //address: string;
  //universityName: string;
  //city: string;

  //guardianName: string;
  //guardianPhoneNumber: string;

  //personalMobileNumber: string;
  profileImage?:FileList;
}