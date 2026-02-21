import API from './api';

export const getItems = async (params) => {
    const { data } = await API.get('/items', { params });
    return data;
};

export const getItem = async (id) => {
    const { data } = await API.get(`/items/${id}`);
    return data;
};

export const createItem = async (itemData) => {
    const { data } = await API.post('/items', itemData);
    return data;
};

export const updateItem = async (id, itemData) => {
    const { data } = await API.put(`/items/${id}`, itemData);
    return data;
};

export const deleteItem = async (id) => {
    const { data } = await API.delete(`/items/${id}`);
    return data;
};
