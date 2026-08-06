//register post api scama 
export interface RegisterRequest {
    email: string;
    password:string;
    fullName: string;
    gender:"male" | "female";
}

export interface RegisterResponse {
  message: string;
  auth: {
    id: string;
    email: string;
  },
  profile: {
    fullName: string;
    gender: string;
    //universityName: string;
  }
}

//login api 
export interface LoginRequest {
    email: string;
    password:string;
}

export interface LoginResponse {
    accessToken : string;
}