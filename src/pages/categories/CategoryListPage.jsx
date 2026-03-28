import { useState } from 'react';
import { Link } from 'react-router-dom';
import PageHeader from '../../components/common/PageHeader';
import Button from '../../components/common/Button';
import DataTable from '../../components/tables/DataTable';
import StatusBadge from '../../components/common/StatusBadge';

const dummyCategories = [
  { id: 1, category_name: 'Analgesics', description: 'Pain relievers including NSAIDs and acetaminophen', status: 'active' },
  { id: 2, category_name: 'Antibiotics', description: 'Medications used to treat bacterial infections', status: 'active' },
  { id: 3, category_name: 'Antacids', description: 'Used to neutralize stomach acid', status: 'active' },
  { id: 4, category_name: 'Vitamins', description: 'Dietary supplements and multivitamins', status: 'active' },
  { id: 5, category_name: 'Cardiovascular', description: 'Heart and blood vessel medications', status: 'active' },
  { id: 6, category_name: 'Dermatological', description: 'Skin treatment medications', status: 'inactive' },
  { id: 7, category_name: 'Respiratory', description: 'Medications for respiratory conditions', status: 'active' },
  { id: 8, category_name: 'Gastrointestinal', description: 'Digestive system treatments', status: 'active' },
];

const columns = [
  { key: 'category_name', label: 'Category Name' },
  { key: 'description', label: 'Description' },
  { key: 'status', label: 'Status', render: (val) => <StatusBadge status={val} /> },
];

export default function CategoryListPage() {
  const [categories] = useState(dummyCategories);

  return (
    <div>
      <PageHeader
        title="Categories"
        breadcrumbs={[{ label: 'Dashboard', path: '/dashboard' }, { label: 'Categories' }]}
        actions={<Button to="/categories/create">+ Add Category</Button>}
      />
      <DataTable
        columns={columns}
        data={categories}
        emptyTitle="No categories found"
        actions={(row) => (
          <Link to={`/categories/edit/${row.id}`} className="text-blue-600 hover:text-blue-800 text-sm font-medium">Edit</Link>
        )}
      />
    </div>
  );
}
