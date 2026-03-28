import { useParams } from 'react-router-dom';
import PageHeader from '../../components/common/PageHeader';
import StatusBadge from '../../components/common/StatusBadge';
import Button from '../../components/common/Button';

const dummyRole = {
  id: 2,
  role_name: 'Manager',
  description: 'Manage pharmacy operations and staff',
  status: 'active',
  permissions: [
    'users.view', 'users.create', 'users.edit',
    'medicines.view', 'medicines.create', 'medicines.edit', 'medicines.delete',
    'categories.view', 'categories.create', 'categories.edit',
    'suppliers.view', 'suppliers.create',
    'customers.view', 'customers.create',
    'purchases.view', 'purchases.create',
    'sales.view', 'sales.create',
    'inventory.view',
    'reports.view',
  ],
};

export default function RoleDetailsPage() {
  const { id } = useParams();
  const role = dummyRole;

  const grouped = {};
  role.permissions.forEach((p) => {
    const [mod, action] = p.split('.');
    if (!grouped[mod]) grouped[mod] = [];
    grouped[mod].push(action);
  });

  return (
    <div>
      <PageHeader
        title="Role Details"
        breadcrumbs={[{ label: 'Dashboard', path: '/dashboard' }, { label: 'Roles', path: '/roles' }, { label: 'Role Details' }]}
        actions={<Button to={`/roles/edit/${id}`} variant="secondary">Edit Role</Button>}
      />
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 max-w-3xl">
        <dl className="divide-y divide-gray-100 mb-6">
          <div className="flex py-3">
            <dt className="w-40 text-sm font-medium text-gray-500">Role Name</dt>
            <dd className="text-sm text-gray-800">{role.role_name}</dd>
          </div>
          <div className="flex py-3">
            <dt className="w-40 text-sm font-medium text-gray-500">Description</dt>
            <dd className="text-sm text-gray-800">{role.description}</dd>
          </div>
          <div className="flex py-3">
            <dt className="w-40 text-sm font-medium text-gray-500">Status</dt>
            <dd><StatusBadge status={role.status} /></dd>
          </div>
        </dl>
        <h3 className="text-md font-semibold text-gray-800 mb-3">Assigned Permissions</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {Object.entries(grouped).map(([mod, actions]) => (
            <div key={mod} className="border border-gray-200 rounded-lg p-3">
              <h4 className="text-sm font-semibold text-gray-700 capitalize mb-2">{mod}</h4>
              <div className="flex flex-wrap gap-1">
                {actions.map((a) => (
                  <span key={a} className="px-2 py-0.5 bg-indigo-50 text-indigo-700 rounded text-xs capitalize">{a}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
