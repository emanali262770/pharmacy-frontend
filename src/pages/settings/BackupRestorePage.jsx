import { useState } from 'react';
import PageHeader from '../../components/common/PageHeader';
import Button from '../../components/common/Button';

const dummyBackups = [
  { id: 1, filename: 'backup_2025-06-01_02-00.sql', size: '12.4 MB', created_at: '2025-06-01 02:00 AM' },
  { id: 2, filename: 'backup_2025-05-25_02-00.sql', size: '11.8 MB', created_at: '2025-05-25 02:00 AM' },
  { id: 3, filename: 'backup_2025-05-18_02-00.sql', size: '11.2 MB', created_at: '2025-05-18 02:00 AM' },
];

export default function BackupRestorePage() {
  const [backingUp, setBackingUp] = useState(false);
  const [backupSuccess, setBackupSuccess] = useState(false);

  const handleBackup = () => {
    setBackingUp(true);
    setTimeout(() => {
      setBackingUp(false);
      setBackupSuccess(true);
      setTimeout(() => setBackupSuccess(false), 3000);
    }, 2000);
  };

  return (
    <div>
      <PageHeader
        title="Backup & Restore"
        breadcrumbs={[{ label: 'Dashboard', path: '/dashboard' }, { label: 'Settings' }, { label: 'Backup & Restore' }]}
      />

      {backupSuccess && (
        <div className="bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded-lg mb-4">
          Backup created successfully.
        </div>
      )}

      {/* Create Backup */}
      <div className="bg-white rounded-lg shadow p-6 mb-6 max-w-3xl">
        <h3 className="text-lg font-semibold text-gray-800 mb-2">Create Backup</h3>
        <p className="text-gray-500 text-sm mb-4">
          Generate a full database backup. This includes all medicines, sales, purchases, users, and settings data.
        </p>
        <Button onClick={handleBackup} loading={backingUp}>
          {backingUp ? 'Creating Backup...' : 'Create Backup Now'}
        </Button>
      </div>

      {/* Restore */}
      <div className="bg-white rounded-lg shadow p-6 mb-6 max-w-3xl">
        <h3 className="text-lg font-semibold text-gray-800 mb-2">Restore from Backup</h3>
        <p className="text-gray-500 text-sm mb-4">
          Upload a backup file to restore the database. This will overwrite all current data.
        </p>
        <div className="flex items-center gap-4">
          <input
            type="file"
            accept=".sql,.zip"
            className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
          />
          <Button variant="danger">Restore</Button>
        </div>
        <p className="text-xs text-red-500 mt-2">
          Warning: Restoring a backup will replace all existing data. This action cannot be undone.
        </p>
      </div>

      {/* Previous Backups */}
      <div className="bg-white rounded-lg shadow p-6 max-w-3xl">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">Previous Backups</h3>
        {dummyBackups.length === 0 ? (
          <p className="text-gray-500 text-sm">No backups found.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full text-sm">
              <thead>
                <tr className="border-b text-left text-gray-600">
                  <th className="pb-2 pr-4">Filename</th>
                  <th className="pb-2 pr-4">Size</th>
                  <th className="pb-2 pr-4">Created At</th>
                  <th className="pb-2">Actions</th>
                </tr>
              </thead>
              <tbody>
                {dummyBackups.map((backup) => (
                  <tr key={backup.id} className="border-b last:border-b-0">
                    <td className="py-3 pr-4 font-medium text-gray-800">{backup.filename}</td>
                    <td className="py-3 pr-4 text-gray-600">{backup.size}</td>
                    <td className="py-3 pr-4 text-gray-600">{backup.created_at}</td>
                    <td className="py-3">
                      <div className="flex gap-2">
                        <button className="text-blue-600 hover:text-blue-800 text-sm font-medium">Download</button>
                        <button className="text-red-600 hover:text-red-800 text-sm font-medium">Delete</button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
