import api from './api';

export const getShoppingLists = () => api.get('/shopping-lists');
export const getShoppingList = (id) => api.get(`/shopping-lists/${id}`);
export const createShoppingList = (data) => api.post('/shopping-lists', data);
export const createFromRecipes = (data) => api.post('/shopping-lists/from-recipes', data);
export const updateShoppingList = (id, data) => api.put(`/shopping-lists/${id}`, data);
export const toggleItem = (listId, itemId, data) =>
  api.patch(`/shopping-lists/${listId}/items/${itemId}`, data);
export const deleteShoppingList = (id) => api.delete(`/shopping-lists/${id}`);
