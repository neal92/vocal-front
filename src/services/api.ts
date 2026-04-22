import axios, { AxiosInstance, AxiosError } from 'axios';
import { TranslationResponse, HealthStatus } from '../types/api';
import { handleApiError } from '../utils/errors';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000';
const API_TIMEOUT = 60000; // 60 seconds
const isDev = import.meta.env.DEV;

class ApiClient {
  private client: AxiosInstance;

  constructor() {
    this.client = axios.create({
      baseURL: API_BASE_URL,
      timeout: API_TIMEOUT,
      headers: {
        'Content-Type': 'application/json'
      }
    });

    // Request interceptor
    this.client.interceptors.request.use(
      (config) => {
        if (isDev) {
          console.log(`[API] ${config.method?.toUpperCase()} ${config.url}`);
        }
        return config;
      },
      (error) => {
        console.error('[API] Request error:', error);
        return Promise.reject(error);
      }
    );

    // Response interceptor
    this.client.interceptors.response.use(
      (response) => {
        if (isDev) {
          console.log(`[API] Response ${response.status}:`, response.data);
        }
        return response;
      },
      (error: AxiosError) => {
        if (isDev) {
          console.error('[API] Response error:', error.response?.data || error.message);
        }
        return Promise.reject(error);
      }
    );
  }

  async translateAudio(formData: FormData): Promise<TranslationResponse> {
    try {
      const { data } = await this.client.post<TranslationResponse>(
        '/api/translate-audio',
        formData,
        {
          headers: {
            'Content-Type': 'multipart/form-data'
          },
          timeout: 120000 // Extra time for audio processing
        }
      );
      return data;
    } catch (error) {
      const { message, code } = handleApiError(error);
      throw new Error(`${code}: ${message}`);
    }
  }

  async healthCheck(): Promise<HealthStatus> {
    try {
      const { data } = await this.client.get<HealthStatus>('/health');
      return data;
    } catch (error) {
      const { message, code } = handleApiError(error);
      throw new Error(`${code}: ${message}`);
    }
  }
}

export default new ApiClient();
