import api from './api';

const inventoryService = {
  getOverview: () => api.get('/inventory/overview'),
  getLowStock: (params) => api.get('/inventory/low-stock', { params }),
  getExpiryTracking: (params) => api.get('/inventory/expiry-tracking', { params }),
  adjustStock: (data) => api.post('/inventory/adjust-stock', data),
};

export default inventoryService;
