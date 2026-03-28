import { useState } from 'react';
import { Link } from 'react-router-dom';
import PageHeader from '../../components/common/PageHeader';
import Button from '../../components/common/Button';
import DataTable from '../../components/tables/DataTable';
import StatusBadge from '../../components/common/StatusBadge';
import InputField from '../../components/forms/InputField';

const dummySuppliers = [
  { id: 1, supplier_name: 'MedSupply Co.', contact_person: 'Ahmed Khan', email: 'ahmed@medsupply.com', phone_number: '+1 555 100 2001', address: '123 Medical Ave, New York', status: 'active' },
  { id: 2, supplier_name: 'PharmaDist Inc.', contact_person: 'Lisa Brown', email: 'lisa@pharmadist.com', phone_number: '+1 555 100 2002', address: '456 Health St, Chicago', status: 'active' },
  { id: 3, supplier_name: 'HealthCare Ltd.', contact_person: 'Robert Chen', email: 'robert@healthcare.com', phone_number: '+1 555 100 2003', address: '789 Pharma Blvd, Los Angeles', status: 'active' },
  { id: 4, supplier_name: 'Global Pharma', contact_person: 'Sarah Miller', email: 'sarah@globalpharma.com', phone_number: '+1 555 100 2004', address: '321 Drug Lane, Houston', status: 'inactive' },
];

const columns = [
  { key: 'supplier_name', label: 'Supplier Name' },
  { key: 'contact_person', label: 'Contact Person' },
  { key: 'email', label: 'Email' },
  { key: 'phone_number', label: 'Phone' },
  { key: 'address', label: 'Address' },
  { key: 'status', label: 'Status', render: (val) => <StatusBadge status={val} /> },
];

export default function SupplierListPage() {
  const [search, setSearch] = useState('');
  const filtered = dummySuppliers.filter((s) =>
    !search || s.supplier_name.toLowerCase().includes(search.toLowerCase()) || s.contact_person.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <PageHeader
        title="Suppliers"
        breadcrumbs={[{ label: 'Dashboard', path: '/dashboard' }, { label: 'Suppliers' }]}
        actions={<Button to="/suppliers/create">+ Add Supplier</Button>}
      />
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4 mb-4">
        <InputField name="search" placeholder="Search suppliers..." value={search} onChange={(e) => setSearch(e.target.value)} />
      </div>
      <DataTable
        columns={columns}
        data={filtered}
        emptyTitle="No suppliers found"
        actions={(row) => (
          <>
            <Link to={`/suppliers/${row.id}`} className="text-indigo-600 hover:text-indigo-800 text-sm font-medium">View</Link>
            <Link to={`/suppliers/edit/${row.id}`} className="text-blue-600 hover:text-blue-800 text-sm font-medium">Edit</Link>
          </>
        )}
      />
    </div>
  );
}
