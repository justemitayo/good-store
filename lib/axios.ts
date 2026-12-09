import { useAuthStore } from '@/app/store/auth.store';
import axios from 'axios'

const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL,
  withCredentials: true
});

api.interceptors.request.use((config) => {
  if(config.requiresAuth) {
    const token = useAuthStore.getState().auth?.accessToken
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
  }
  return config
})

api.interceptors.response.use((response) => response, 
  async(error) => {
    const originalRequest = error.config;
    if((error.response?.status === 401 || error.response?.status === 403) && originalRequest.requiresAuth && !originalRequest._retry) {
      originalRequest._retry = true

      try{
        const refreshRes = await axios.get(
          `${process.env.NEXT_PUBLIC_API_URL}/auth/refresh`,
          {withCredentials: true}
        );

        const newAccessToken = refreshRes.data?.data?.accessToken;

        if(newAccessToken) {
          const currentAuth = useAuthStore.getState().auth;
          useAuthStore.getState().updateAuth({
            ...currentAuth,
            accessToken: newAccessToken
          });
          originalRequest.headers.Authorization = `Bearer ${newAccessToken}`;

          return api(originalRequest)
        }
      } catch (err) {
          useAuthStore.getState().clearAuth();
          return Promise.reject(err);
      }
    }

    return Promise.reject(error)

  }
)

export default api