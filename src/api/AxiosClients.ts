import axios from 'axios';

const axiosClient = axios.create({
  baseURL: 'https://techeruditestaging.com/projects/plie-api/public/api/', // Replace with your backend URL
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Optional: Add an interceptor middleware to automatically inject auth tokens
axiosClient.interceptors.request.use(
  async (config) => {
    // If you use tokens, fetch them here (e.g., from AsyncStorage) and inject them:
    // const token = await AsyncStorage.getItem('userToken');
    // if (token) config.headers.Authorization = `Bearer ${token}`;
    return config;
  },
  (error) => Promise.reject(error)
);

export default axiosClient;