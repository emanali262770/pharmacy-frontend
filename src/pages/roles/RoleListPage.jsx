import { useState } from 'react';
import { Link } from 'react-router-dom';
import PageHeader from '../../components/common/PageHeader';
import Button from '../../components/common/Button';
import DataTable from '../../components/tables/DataTable';
import StatusBadge from '../../components/common/StatusBadge';

const dummyRoles = [
  { id: 1, role_name: 'Super Admin', description: 'Full system access with all permissions', status: 'active' },
  { id: 2, role_name: 'Manager', description: 'Manage pharmacy operations and staff', status: 'active' },
  { id: 3, role_name: 'Pharmacist', description: 'Handle medicine dispensing and inventory', status: 'active' },
  { id: 4, role_name: 'Cashier', description: 'Process sales and handle payments', status: 'active' },
  { id: 5, role_name: 'Viewer', description: 'Read-only access to reports', status: 'inactive' },
];

const columns = [
  { key: 'role_name', label: 'Role Name' },
  { key: 'description', label: 'Description' },
  { key: 'status', label: 'Status', render: (val) => <StatusBadge status={val} /> },
];

export default function RoleListPage() {
  const [roles] = useState(dummyRoles);

  return (
    <div>
      <PageHeader
        title="Roles"
        breadcrumbs={[{ label: 'Dashboard', path: '/dashboard' }, { label: 'Roles' }]}
        actions={<Button to="/roles/create">+ Add Role</Button>}
      />
      <DataTable
        columns={columns}
        data={roles}
        emptyTitle="No roles found"
        actions={(row) => (
          <>
            <Link to={`/roles/${row.id}`} className="text-indigo-600 hover:text-indigo-800 text-sm font-medium">View</Link>
            <Link to={`/roles/edit/${row.id}`} className="text-blue-600 hover:text-blue-800 text-sm font-medium">Edit</Link>
          </>
        )}
      />
    </div>
  );
}
