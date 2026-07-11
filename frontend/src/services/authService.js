import axiosInstance from "../api/axios";

// Login
export const loginUser = async (credentials) => {
  const response = await axiosInstance.post(
    "accounts/login/",
    credentials
  );

  return response.data;
};

// Register
export const registerUser = async (userData) => {
  const response = await axiosInstance.post(
    "accounts/register/",
    userData
  );

  return response.data;
};

// Profile
export const getProfile = async (token) => {
  const response = await axiosInstance.get(
    "accounts/profile/",
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );

  return response.data;
};

// Logout
export const logoutUser = async (
  refreshToken,
  accessToken
) => {
  const response = await axiosInstance.post(
    "accounts/logout/",
    {
      refresh: refreshToken,
    },
    {
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
    }
  );

  return response.data;
};