import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';

class AxiosService {
  constructor() {
    this.axiosInstance = axios.create({
      baseURL: process.env.API_BASE_URL || 'http://localhost:8080',
      timeout: 30000,
      headers: {
        'Content-Type': 'application/json',
      },
    });

    // Set default authorization header if token exists
    this.addAuthorizationToken();
  }

  // 🔹 Load token from AsyncStorage and set Authorization header
  async addAuthorizationToken() {
    try {
      const token = await AsyncStorage.getItem('token');
      if (token) {
        this.axiosInstance.defaults.headers.common['Authorization'] = token;
      }
    } catch (err) {
      console.warn('Error loading token:', err);
    }
  }

  // 🔹 Universal Request Handler
  async makeRequest(method, url, body = {}, config = {}, token = null, cancelTokenSource = null) {
    const requestConfig = {
      method,
      url,
      data: body,
      ...config,
    };

    if (cancelTokenSource) {
      requestConfig.cancelToken = cancelTokenSource.token;
    }

    if (token && !requestConfig.headers?.['Authorization']) {
      requestConfig.headers = {
        ...requestConfig.headers,
        Authorization: token,
      };
    }

    try {
      const response = await this.axiosInstance.request(requestConfig);
      return response;
    } catch (error) {
      // 🔹 Handle session timeout or expired token (custom 440)
      if (error?.response?.status === 440) {
        await AsyncStorage.multiRemove(['token', 'refreshToken', 'userDetails']);
      }

      // 🔹 Axios error
      if (axios.isAxiosError(error)) {
        const statusCode = error.response?.status || 500;
        const message =
          error.response?.data?.message ||
          error.message ||
          'An unexpected error occurred';
        const data = error.response?.data || null;

        const structuredError = new Error(message);
        structuredError.statusCode = statusCode;
        structuredError.data = data;
        throw structuredError;
      }

      // 🔹 Non-Axios (network / unknown)
      const statusCode = error.statusCode || 500;
      const message = error.message || 'Internal server error';
      const data = error.data || null;

      const structuredError = new Error(message);
      structuredError.statusCode = statusCode;
      structuredError.data = data;
      throw structuredError;
    }
  }

  // 🔹 Create Cancel Token (for cancelling requests manually)
  createCancelTokenSource() {
    return axios.CancelToken.source();
  }
}

const http = new AxiosService();

export default http;
