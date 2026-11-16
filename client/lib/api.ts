import axios from 'axios';

const getBaseURL = () => {
  if (typeof window !== 'undefined') {
    // Local development
    if (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') {
      const envUrl = process.env.NEXT_PUBLIC_API_URL;
      if (envUrl) {
        return envUrl.endsWith('/api/v1') ? envUrl : `${envUrl}/api/v1`;
      }
      return 'http://localhost:5001/api/v1';
    }
  }

  // Production: target backend VPS directly (not Vercel)
  const customUrl = process.env.NEXT_PUBLIC_API_URL || 'https://api.tempmailnova.com';
  return customUrl.endsWith('/api/v1') ? customUrl : `${customUrl}/api/v1`;
};

const API = axios.create({
  baseURL: getBaseURL(),
  headers: {
    'Content-Type': 'application/json',
  },
});

// Intercept requests to attach JWT Token if running on browser
API.interceptors.request.use(
  (config) => {
    if (typeof window !== 'undefined') {
      const token = localStorage.getItem('tempmail_token');
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
    }
    return config;
  },
  (error) => Promise.reject(error)
);

export function getAttachmentDownloadUrl(attachmentId: string): string {
  const base = getBaseURL();
  return `${base}/email/attachment/${encodeURIComponent(attachmentId)}`;
}

export default API;
