import { useParams, Link } from 'react-router-dom';
import PageHeader from '../../components/common/PageHeader';
import StatusBadge from '../../components/common/StatusBadge';
import Button from '../../components/common/Button';

const dummyUser = {
  id: 2,
  full_name: 'John Smith',
  username: 'john.smith',
  email: 'john@pharmacy.com',
  phone_number: '+1 234 567 891',
  role: 'Pharmacist',
  status: 'active',
  created_at: '2025-08-15',
};

export default function ViewUserPage() {
  const { id } = useParams();
  const user = dummyUser;

  const fields = [
    { label: 'Full Name', value: user.full_name },
    { label: 'Username', value: user.username },
    { label: 'Email', value: user.email },
    { label: 'Phone Number', value: user.phone_number },
    { label: 'Role', value: user.role },
    { label: 'Created At', value: user.created_at },
  ];

  return (
    <div>
      <PageHeader
        title="User Details"
        breadcrumbs={[{ label: 'Dashboard', path: '/dashboard' }, { label: 'Users', path: '/users' }, { label: 'User Details' }]}
        actions={<Button to={`/users/edit/${id}`} variant="secondary">Edit User</Button>}
      />
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 max-w-2xl">
        <dl className="divide-y divide-gray-100">
          {fields.map((f) => (
            <div key={f.label} className="flex py-3">
              <dt className="w-40 text-sm font-medium text-gray-500">{f.label}</dt>
              <dd className="text-sm text-gray-800">{f.value || '—'}</dd>
            </div>
          ))}
          <div className="flex py-3">
            <dt className="w-40 text-sm font-medium text-gray-500">Status</dt>
            <dd><StatusBadge status={user.status} /></dd>
          </div>
        </dl>
      </div>
    </div>
  );
}
