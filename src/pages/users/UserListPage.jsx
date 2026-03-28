import { useState } from 'react';
import { Link } from 'react-router-dom';
import PageHeader from '../../components/common/PageHeader';
import Button from '../../components/common/Button';
import DataTable from '../../components/tables/DataTable';
import StatusBadge from '../../components/common/StatusBadge';
import ConfirmDialog from '../../components/common/ConfirmDialog';
import InputField from '../../components/forms/InputField';
import SelectField from '../../components/forms/SelectField';
import { STATUS_OPTIONS } from '../../constants';

const dummyUsers = [
  { id: 1, full_name: 'Admin User', username: 'admin', email: 'admin@pharmacy.com', phone_number: '+1 234 567 890', role: 'Super Admin', status: 'active' },
  { id: 2, full_name: 'John Smith', username: 'john.smith', email: 'john@pharmacy.com', phone_number: '+1 234 567 891', role: 'Pharmacist', status: 'active' },
  { id: 3, full_name: 'Jane Doe', username: 'jane.doe', email: 'jane@pharmacy.com', phone_number: '+1 234 567 892', role: 'Cashier', status: 'active' },
  { id: 4, full_name: 'Bob Wilson', username: 'bob.wilson', email: 'bob@pharmacy.com', phone_number: '+1 234 567 893', role: 'Manager', status: 'inactive' },
  { id: 5, full_name: 'Sarah Johnson', username: 'sarah.j', email: 'sarah@pharmacy.com', phone_number: '+1 234 567 894', role: 'Pharmacist', status: 'active' },
];

const roleOptions = [
  { value: 'Super Admin', label: 'Super Admin' },
  { value: 'Manager', label: 'Manager' },
  { value: 'Pharmacist', label: 'Pharmacist' },
  { value: 'Cashier', label: 'Cashier' },
];

const columns = [
  { key: 'full_name', label: 'Full Name' },
  { key: 'username', label: 'Username' },
  { key: 'email', label: 'Email' },
  { key: 'phone_number', label: 'Phone' },
  { key: 'role', label: 'Role' },
  { key: 'status', label: 'Status', render: (val) => <StatusBadge status={val} /> },
];

export default function UserListPage() {
  const [users] = useState(dummyUsers);
  const [search, setSearch] = useState('');
  const [filterRole, setFilterRole] = useState('');
  const [filterStatus, setFilterStatus] = useState('');
  const [confirm, setConfirm] = useState({ open: false, user: null });

  const filtered = users.filter((u) => {
    const matchSearch = !search || u.full_name.toLowerCase().includes(search.toLowerCase()) || u.email.toLowerCase().includes(search.toLowerCase()) || u.username.toLowerCase().includes(search.toLowerCase());
    const matchRole = !filterRole || u.role === filterRole;
    const matchStatus = !filterStatus || u.status === filterStatus;
    return matchSearch && matchRole && matchStatus;
  });

  return (
    <div>
      <PageHeader
        title="Users"
        breadcrumbs={[{ label: 'Dashboard', path: '/dashboard' }, { label: 'Users' }]}
        actions={<Button to="/users/create">+ Add User</Button>}
      />
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4 mb-4">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <InputField name="search" placeholder="Search users..." value={search} onChange={(e) => setSearch(e.target.value)} />
          <SelectField name="filterRole" placeholder="All Roles" options={roleOptions} value={filterRole} onChange={(e) => setFilterRole(e.target.value)} />
          <SelectField name="filterStatus" placeholder="All Status" options={STATUS_OPTIONS} value={filterStatus} onChange={(e) => setFilterStatus(e.target.value)} />
        </div>
      </div>
      <DataTable
        columns={columns}
        data={filtered}
        emptyTitle="No users found"
        emptyMessage="Try adjusting your search or filters."
        actions={(row) => (
          <>
            <Link to={`/users/${row.id}`} className="text-indigo-600 hover:text-indigo-800 text-sm font-medium">View</Link>
            <Link to={`/users/edit/${row.id}`} className="text-blue-600 hover:text-blue-800 text-sm font-medium">Edit</Link>
            <button onClick={() => setConfirm({ open: true, user: row })} className="text-yellow-600 hover:text-yellow-800 text-sm font-medium">
              {row.status === 'active' ? 'Deactivate' : 'Activate'}
            </button>
          </>
        )}
      />
      <ConfirmDialog
        open={confirm.open}
        title={`${confirm.user?.status === 'active' ? 'Deactivate' : 'Activate'} User`}
        message={`Are you sure you want to ${confirm.user?.status === 'active' ? 'deactivate' : 'activate'} ${confirm.user?.full_name}?`}
        confirmLabel={confirm.user?.status === 'active' ? 'Deactivate' : 'Activate'}
        variant={confirm.user?.status === 'active' ? 'danger' : 'primary'}
        onConfirm={() => setConfirm({ open: false, user: null })}
        onCancel={() => setConfirm({ open: false, user: null })}
      />
    </div>
  );
}
