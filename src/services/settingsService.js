import api from './api';

const settingsService = {
  getGeneralSettings: () => api.get('/settings/general'),
  updateGeneralSettings: (data) => api.put('/settings/general', data),
  getSystemSettings: () => api.get('/settings/system'),
  updateSystemSettings: (data) => api.put('/settings/system', data),
  createBackup: () => api.post('/settings/backup'),
  getBackups: () => api.get('/settings/backups'),
  restoreBackup: (data) => api.post('/settings/restore', data),
  deleteBackup: (id) => api.delete(`/settings/backups/${id}`),
};

export default settingsService;
