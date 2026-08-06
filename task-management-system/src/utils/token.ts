const TOKEN_KEY = "accessToken";

// Save the auth access token in local storage for later use.
export const saveToken = (token: string) => {
  localStorage.setItem(TOKEN_KEY, token);
};

// Read the stored auth token so API requests can include it.
export const getToken = () => {
  return localStorage.getItem(TOKEN_KEY);
};

// Clear auth data when the user logs out.
export const removeToken = () => {
  localStorage.removeItem(TOKEN_KEY);
  localStorage.removeItem("userEmail");
};