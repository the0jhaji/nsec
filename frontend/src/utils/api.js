import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api/v1';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  }
});

// Journals API
export const journalAPI = {
  getAll: (page = 1, limit = 20, subject = null, level = null) => {
    let url = `/journals?page=${page}&limit=${limit}`;
    if (subject) url += `&subject=${subject}`;
    if (level) url += `&level=${level}`;
    return api.get(url);
  },

  getById: (id) => api.get(`/journals/${id}`),

  getByIssn: (issn) => api.get(`/journals/issn/${issn}`),

  create: (data) => api.post('/journals', data),

  update: (id, data) => api.put(`/journals/${id}`, data),

  delete: (id) => api.delete(`/journals/${id}`),

  search: (query) => api.get(`/journals/search?q=${query}`),

  getBySubject: (subject, page = 1, limit = 20) =>
    api.get(`/journals/subject/${subject}?page=${page}&limit=${limit}`),

  getByLevel: (level, page = 1, limit = 20) =>
    api.get(`/journals/level/${level}?page=${page}&limit=${limit}`),

  getStats: () => api.get('/journals/stats'),
};

export default api;
