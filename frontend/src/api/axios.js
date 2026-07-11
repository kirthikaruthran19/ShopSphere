import axios from "axios";

const API = axios.create({
    baseURL: "http://127.0.0.1:8000/api/",
    headers: {
        "Content-Type": "application/json",
    },
});

API.interceptors.request.use((config) => {
    const token = localStorage.getItem("accessToken");

    // Don't attach Authorization if there is no token
    if (!token) {
        return config;
    }

    try {
        // Decode JWT payload
        const payload = JSON.parse(atob(token.split(".")[1]));

        // If token has expired, remove it
        if (payload.exp * 1000 < Date.now()) {
            localStorage.removeItem("accessToken");
            localStorage.removeItem("refreshToken");
            localStorage.removeItem("user");

            return config;
        }

        config.headers.Authorization = `Bearer ${token}`;
    } catch (err) {
        // Invalid token
        localStorage.removeItem("accessToken");
        localStorage.removeItem("refreshToken");
        localStorage.removeItem("user");
    }

    return config;
});

export default API;