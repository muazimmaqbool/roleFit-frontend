import axios from "axios";

// axios.create() is used to create a custom Axios instance with predefined configuration.
// instead of writing the complete URL and configuration every time you make an API request,
// you configure them once using axios.create().
const api = axios.create({
  //baseURL: import.meta.env.VITE_API_URL_LOCAL, //locally
  baseURL: import.meta.env.VITE_API_URL_PROD,
  withCredentials: true,
  //by default axios doesn't give cookies access to server, so we made withCredentials:true
  //now server can read and set data in cookies
});

//these all four functions/api calls are used inside useAuth.js hook
export async function register({ username, email, password }) {
  try {
    const response = await api.post("/api/auth/register", {
      username,
      email,
      password,
    });
    return response.data;
  } catch (err) {
    console.log("error while register api:", err);
  }
}

export async function login({ email, password }) {
  try {
    const response = await api.post("/api/auth/login", {
      email,
      password,
    });

    return {
      success: true,
      data: response.data,
    };

  } catch (err) {
    console.log("Login error:", err);

    return {
      success: false,
      message:
        err.response?.data?.message ||
        "Something went wrong. Please try again.",
    };
  }
}

export async function logout() {
  try {
    const response = await api.post("/api/auth/logout");

    return response.data;
  } catch (err) {
    console.log("error while logout", err);
  }
}

export async function getMe() {
  try {
    const response = await api.get("/api/auth/get-me");

    return response.data;
  } catch (err) {
    console.log("error while get-me api", err);
  }
}
