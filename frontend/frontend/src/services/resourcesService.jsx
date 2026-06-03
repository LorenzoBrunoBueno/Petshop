import api from "./api";

const unwrap = (response) => response.data.data;

export const petService = {
    list: () => api.get('/pets').then(unwrap),
    getByID: (id) => api.get(`/pets/${id}`).then(unwrap),
    create: (payload) => api.post('/pets', payload).then(unwrap),
    update: (id, payload) => api.put(`/pets/${id}`, payload).then(unwrap),
    remove: (id) => api.delete(`/pets/${id}`).then(unwrap)
}

export const ownerService = {
    list: () => api.get('/owners').then(unwrap),
    getByID: (id) => api.get(`/owners/${id}`).then(unwrap),
    create: (payload) => api.post('/owners', payload).then(unwrap),
    update: (id, payload) => api.put(`/owners/${id}`, payload).then(unwrap),
    remove: (id) => api.delete(`/owners/${id}`).then(unwrap)
}