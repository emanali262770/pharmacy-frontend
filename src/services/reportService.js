import api from './api';

const reportService = {
  getSalesReport: (params) => api.get('/reports/sales', { params }),
  getPurchaseReport: (params) => api.get('/reports/purchases', { params }),
  getInventoryReport: (params) => api.get('/reports/inventory', { params }),
  getExpiryReport: (params) => api.get('/reports/expiry', { params }),
  getProfitReport: (params) => api.get('/reports/profit', { params }),
  exportPdf: (type, params) => api.get(`/reports/${type}/export-pdf`, { params, responseType: 'blob' }),
  exportExcel: (type, params) => api.get(`/reports/${type}/export-excel`, { params, responseType: 'blob' }),
};

export default reportService;
