import { useAuth } from '../../context/AuthContext';
import PageHeader from '../../components/common/PageHeader';
import StatusBadge from '../../components/common/StatusBadge';

export default function ProfilePage() {
  const { user } = useAuth();

  const fields = [
    { label: 'Full Name', value: user?.full_name },
    { label: 'Username', value: user?.username },
    { label: 'Email', value: user?.email },
    { label: 'Phone Number', value: user?.phone_number },
    { label: 'Role', value: user?.role_name },
  ];

  return (
    <div>
      <PageHeader
        title="My Profile"
        breadcrumbs={[{ label: 'Dashboard', path: '/dashboard' }, { label: 'My Profile' }]}
      />
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 max-w-2xl">
        <div className="flex items-center gap-4 mb-6">
          <div className="w-16 h-16 bg-indigo-100 text-indigo-700 rounded-full flex items-center justify-center font-bold text-2xl">
            {user?.full_name?.charAt(0) || 'U'}
          </div>
          <div>
            <h2 className="text-xl font-semibold text-gray-800">{user?.full_name}</h2>
            <p className="text-sm text-gray-500">{user?.role_name}</p>
          </div>
        </div>
        <dl className="divide-y divide-gray-100">
          {fields.map((f) => (
            <div key={f.label} className="flex py-3">
              <dt className="w-40 text-sm font-medium text-gray-500">{f.label}</dt>
              <dd className="text-sm text-gray-800">{f.value || '—'}</dd>
            </div>
          ))}
          <div className="flex py-3">
            <dt className="w-40 text-sm font-medium text-gray-500">Status</dt>
            <dd><StatusBadge status={user?.status} /></dd>
          </div>
        </dl>
      </div>
    </div>
  );
}
