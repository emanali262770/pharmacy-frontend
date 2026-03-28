import { useState } from 'react';
import { Link } from 'react-router-dom';
import PageHeader from '../../components/common/PageHeader';
import Button from '../../components/common/Button';
import DataTable from '../../components/tables/DataTable';
import StatusBadge from '../../components/common/StatusBadge';
import InputField from '../../components/forms/InputField';

const dummyCustomers = [
  { id: 1, customer_name: 'John Doe', phone_number: '+1 555 200 3001', email: 'john.doe@email.com', address: '45 Oak Street, New York', status: 'active' },
  { id: 2, customer_name: 'Jane Smith', phone_number: '+1 555 200 3002', email: 'jane.smith@email.com', address: '78 Pine Road, Chicago', status: 'active' },
  { id: 3, customer_name: 'Robert Brown', phone_number: '+1 555 200 3003', email: 'robert.b@email.com', address: '12 Maple Ave, Houston', status: 'active' },
  { id: 4, customer_name: 'Emily Wilson', phone_number: '+1 555 200 3004', email: 'emily.w@email.com', address: '56 Cedar Blvd, Phoenix', status: 'inactive' },
  { id: 5, customer_name: 'Michael Lee', phone_number: '+1 555 200 3005', email: 'michael.l@email.com', address: '90 Birch Lane, Dallas', status: 'active' },
];

const columns = [
  { key: 'customer_name', label: 'Customer Name' },
  { key: 'phone_number', label: 'Phone' },
  { key: 'email', label: 'Email' },
  { key: 'address', label: 'Address' },
  { key: 'status', label: 'Status', render: (val) => <StatusBadge status={val} /> },
];

export default function CustomerListPage() {
  const [search, setSearch] = useState('');
  const filtered = dummyCustomers.filter((c) =>
    !search || c.customer_name.toLowerCase().includes(search.toLowerCase()) || c.phone_number.includes(search)
  );

  return (
    <div>
      <PageHeader
        title="Customers"
        breadcrumbs={[{ label: 'Dashboard', path: '/dashboard' }, { label: 'Customers' }]}
        actions={<Button to="/customers/create">+ Add Customer</Button>}
      />
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4 mb-4">
        <InputField name="search" placeholder="Search customers..." value={search} onChange={(e) => setSearch(e.target.value)} />
      </div>
      <DataTable
        columns={columns}
        data={filtered}
        emptyTitle="No customers found"
        actions={(row) => (
          <>
            <Link to={`/customers/${row.id}`} className="text-indigo-600 hover:text-indigo-800 text-sm font-medium">View</Link>
            <Link to={`/customers/edit/${row.id}`} className="text-blue-600 hover:text-blue-800 text-sm font-medium">Edit</Link>
          </>
        )}
      />
    </div>
  );
}
