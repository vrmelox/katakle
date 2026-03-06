import axios from "axios";
import { config } from "process";

export const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8080/api/v1";

export const api = axios.create({
    baseURL: API_URL,
    headers: {
        'Content-Type': 'application/json',
    }
})

const catchMessages = {
    401: 'Unauthorized',
    403: 'Forbidden',
    404: "You've come a long way. Take some coffee while we fix this.",
    500: 'Internal server error',
    502: 'Bad gateway',
    503: 'Service unavailable',
    504: 'Gateway timeout',
}

api.interceptors.request.use(
    (config) => {
        if (typeof window !== 'undefined') {
            const token = localStorage.getItem('token');

            const isAuthEndPoint =
                config.url?.includes('login') ||
                config.url?.includes('register') ||
                config.url?.includes('forgot-password') ||
                config.url?.includes('reset-password');

            if (token && !isAuthEndPoint) {
                config.headers.Authorization = `Bearer ${token}`;
            }
        }
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

api.interceptors.response.use(
    (response) => response,
    (error) => {
        const status = error.response?.status;
        const isAuthError = status === 401 || status === 403;
        const isLoginRequest = error.config.url?.includes('/auth/login');

        if (isAuthError && !isLoginRequest) {
            localStorage.removeItem('token');
            localStorage.removeItem('user');
            window.location.href = '/login';
        } else if (catchMessages[status]) {
            console.error(catchMessages[status]);
            localStorage.setItem('code', status.toString());
        } else if (!isAuthError) {
            console.error('Unexpected error');
            localStorage.setItem('code', '500');
        }
        return Promise.reject(error);
    }
);