import api from './api';

export const getProfile = () => api.get('/users/profile');
export const updateProfile = (formData) => api.put('/users/profile', formData);
