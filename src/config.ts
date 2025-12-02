// API 配置
export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3001';

export const API_ENDPOINTS = {
  GENERATE_PDF: `${API_BASE_URL}/api/generate-pdf`,
  UPLOAD_MD: `${API_BASE_URL}/api/upload-md`,
  TEXT_TO_PDF: `${API_BASE_URL}/api/text-to-pdf`,
  GENERATE_PDF_FROM_PATH: `${API_BASE_URL}/api/generate-pdf-from-path`,
  HEALTH: `${API_BASE_URL}/api/health`,
};
