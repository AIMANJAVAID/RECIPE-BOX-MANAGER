import api from './api';

export const getRecipes = (params) => api.get('/recipes', { params });
export const getRecipe = (id) => api.get(`/recipes/${id}`);
export const createRecipe = (formData) => api.post('/recipes', formData);
export const updateRecipe = (id, formData) => api.put(`/recipes/${id}`, formData);
export const deleteRecipe = (id) => api.delete(`/recipes/${id}`);
