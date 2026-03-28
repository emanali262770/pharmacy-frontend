import api from './api';

const permissionService = {
  getAll: (params) => api.get('/permissions', { params }),
  getByRole: (roleId) => api.get(`/roles/${roleId}/permissions`),
  assignToRole: (roleId, permissions) => api.post(`/roles/${roleId}/permissions`, { permissions }),
};

export default permissionService;
