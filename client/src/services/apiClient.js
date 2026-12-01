import axios from "axios";

const TOKEN_STORAGE_KEY = "access_token";

const apiClient = axios.create({
    baseURL: import.meta.env.VITE_API_BASE_URL || "/api",
    withCredentials: true,
    headers: {
        "Content-Type": "application/json",
    },
});

// Attach Bearer token as fallback when cross-origin cookies are blocked by browsers
apiClient.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem(TOKEN_STORAGE_KEY);
        if (token && !config.headers.Authorization) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error) => Promise.reject(error)
);

// Response interceptor for token persistence and consistent error extraction
apiClient.interceptors.response.use(
    (response) => {
        const requestUrl = response.config?.url || "";
        if (response.data?.token) {
            localStorage.setItem(TOKEN_STORAGE_KEY, response.data.token);
        } else if (requestUrl.includes("/auth/logout")) {
            localStorage.removeItem(TOKEN_STORAGE_KEY);
        }
        return response.data;
    },
    (error) => {
        if (error.response?.status === 401) {
            localStorage.removeItem(TOKEN_STORAGE_KEY);
        }

        const message =
            error.response?.data?.message ||
            error.response?.data?.error ||
            error.message ||
            "An unexpected error occurred. Please try again.";

        return Promise.reject({
            statusCode: error.response?.status || 500,
            message,
            errors: error.response?.data?.errors || [],
            originalError: error,
        });
    }
);

export default apiClient;
