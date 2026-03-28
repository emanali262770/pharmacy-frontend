import { useState } from 'react';
import PageHeader from '../../components/common/PageHeader';
import Button from '../../components/common/Button';
import DataTable from '../../components/tables/DataTable';
import StatusBadge from '../../components/common/StatusBadge';
import InputField from '../../components/forms/InputField';

const dummyPermissions = [
  { id: 1, permission_name: 'users.view', module: 'users', description: 'View users list', status: 'active' },
  { id: 2, permission_name: 'users.create', module: 'users', description: 'Create new user', status: 'active' },
  { id: 3, permission_name: 'users.edit', module: 'users', description: 'Edit existing user', status: 'active' },
  { id: 4, permission_name: 'users.delete', module: 'users', description: 'Delete user', status: 'active' },
  { id: 5, permission_name: 'medicines.view', module: 'medicines', description: 'View medicines list', status: 'active' },
  { id: 6, permission_name: 'medicines.create', module: 'medicines', description: 'Add new medicine', status: 'active' },
  { id: 7, permission_name: 'medicines.edit', module: 'medicines', description: 'Edit medicine', status: 'active' },
  { id: 8, permission_name: 'medicines.delete', module: 'medicines', description: 'Delete medicine', status: 'active' },
  { id: 9, permission_name: 'sales.view', module: 'sales', description: 'View sales', status: 'active' },
  { id: 10, permission_name: 'sales.create', module: 'sales', description: 'Create sale', status: 'active' },
  { id: 11, permission_name: 'purchases.view', module: 'purchases', description: 'View purchases', status: 'active' },
  { id: 12, permission_name: 'purchases.create', module: 'purchases', description: 'Create purchase', status: 'active' },
  { id: 13, permission_name: 'inventory.view', module: 'inventory', description: 'View inventory', status: 'active' },
  { id: 14, permission_name: 'reports.view', module: 'reports', description: 'View reports', status: 'active' },
  { id: 15, permission_name: 'settings.view', module: 'settings', description: 'View settings', status: 'active' },
  { id: 16, permission_name: 'settings.edit', module: 'settings', description: 'Edit settings', status: 'active' },
];

const columns = [
  { key: 'permission_name', label: 'Permission' },
  { key: 'module', label: 'Module', render: (val) => <span className="capitalize">{val}</span> },
  { key: 'description', label: 'Description' },
  { key: 'status', label: 'Status', render: (val) => <StatusBadge status={val} /> },
];

export default function PermissionListPage() {
  const [search, setSearch] = useState('');
  const filtered = dummyPermissions.filter((p) =>
    !search || p.permission_name.toLowerCase().includes(search.toLowerCase()) || p.module.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <PageHeader
        title="Permissions"
        breadcrumbs={[{ label: 'Dashboard', path: '/dashboard' }, { label: 'Permissions' }]}
        actions={<Button to="/permissions/assign">Assign Permissions</Button>}
      />
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4 mb-4">
        <InputField name="search" placeholder="Search permissions..." value={search} onChange={(e) => setSearch(e.target.value)} />
      </div>
      <DataTable columns={columns} data={filtered} emptyTitle="No permissions found" />
    </div>
  );
}
