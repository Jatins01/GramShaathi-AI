import axios from 'axios';

const API_BASE_URL = 'http://localhost:5000/api';

export const sendChatMessage = async (message, language, history) => {
  const response = await axios.post(`${API_BASE_URL}/chat`, {
    message,
    language,
    history
  });
  return response.data;
};

export const analyzeCropImage = async (imageFile, language) => {
  const formData = new FormData();
  formData.append('image', imageFile);
  formData.append('language', language);
  const response = await axios.post(`${API_BASE_URL}/vision/analyze-image`, formData, {
    headers: { 'Content-Type': 'multipart/form-data' }
  });
  return response.data;
};
