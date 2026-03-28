import { useState } from 'react';
import { Link } from 'react-router-dom';
import PageHeader from '../../components/common/PageHeader';
import Button from '../../components/common/Button';
import DataTable from '../../components/tables/DataTable';
import StatusBadge from '../../components/common/StatusBadge';
import InputField from '../../components/forms/InputField';
import SelectField from '../../components/forms/SelectField';
import { STOCK_STATUS_OPTIONS } from '../../constants';
import { formatCurrency, formatDate } from '../../utils/helpers';

const categoryOptions = [
  { value: 'Analgesics', label: 'Analgesics' },
  { value: 'Antibiotics', label: 'Antibiotics' },
  { value: 'Antacids', label: 'Antacids' },
  { value: 'Vitamins', label: 'Vitamins' },
  { value: 'Cardiovascular', label: 'Cardiovascular' },
];

const dummyMedicines = [
  { id: 1, medicine_name: 'Paracetamol 500mg', generic_name: 'Acetaminophen', brand_name: 'Tylenol', category: 'Analgesics', supplier: 'MedSupply Co.', batch_no: 'BT-20260301', expiry_date: '2027-06-15', purchase_price: 2.50, sale_price: 5.00, stock_quantity: 500, status: 'active', stock_status: 'in_stock' },
  { id: 2, medicine_name: 'Amoxicillin 250mg', generic_name: 'Amoxicillin', brand_name: 'Amoxil', category: 'Antibiotics', supplier: 'PharmaDist Inc.', batch_no: 'BT-20260215', expiry_date: '2027-03-10', purchase_price: 3.00, sale_price: 7.50, stock_quantity: 8, status: 'active', stock_status: 'low_stock' },
  { id: 3, medicine_name: 'Omeprazole 20mg', generic_name: 'Omeprazole', brand_name: 'Prilosec', category: 'Antacids', supplier: 'HealthCare Ltd.', batch_no: 'BT-20260110', expiry_date: '2026-12-20', purchase_price: 4.00, sale_price: 9.00, stock_quantity: 200, status: 'active', stock_status: 'in_stock' },
  { id: 4, medicine_name: 'Vitamin D3 1000IU', generic_name: 'Cholecalciferol', brand_name: 'D-Vit', category: 'Vitamins', supplier: 'Global Pharma', batch_no: 'BT-20260220', expiry_date: '2028-01-25', purchase_price: 5.00, sale_price: 12.00, stock_quantity: 0, status: 'active', stock_status: 'out_of_stock' },
  { id: 5, medicine_name: 'Amlodipine 5mg', generic_name: 'Amlodipine', brand_name: 'Norvasc', category: 'Cardiovascular', supplier: 'MedSupply Co.', batch_no: 'BT-20260305', expiry_date: '2027-09-30', purchase_price: 6.00, sale_price: 14.00, stock_quantity: 150, status: 'active', stock_status: 'in_stock' },
];

const columns = [
  { key: 'medicine_name', label: 'Medicine' },
  { key: 'generic_name', label: 'Generic Name' },
  { key: 'category', label: 'Category' },
  { key: 'batch_no', label: 'Batch No' },
  { key: 'expiry_date', label: 'Expiry', render: (val) => formatDate(val) },
  { key: 'purchase_price', label: 'Cost', render: (val) => formatCurrency(val) },
  { key: 'sale_price', label: 'Price', render: (val) => formatCurrency(val) },
  { key: 'stock_quantity', label: 'Stock' },
  { key: 'stock_status', label: 'Stock Status', render: (val) => <StatusBadge status={val} /> },
];

export default function MedicineListPage() {
  const [search, setSearch] = useState('');
  const [filterCategory, setFilterCategory] = useState('');
  const [filterStock, setFilterStock] = useState('');

  const filtered = dummyMedicines.filter((m) => {
    const matchSearch = !search || m.medicine_name.toLowerCase().includes(search.toLowerCase()) || m.generic_name.toLowerCase().includes(search.toLowerCase());
    const matchCat = !filterCategory || m.category === filterCategory;
    const matchStock = !filterStock || m.stock_status === filterStock;
    return matchSearch && matchCat && matchStock;
  });

  return (
    <div>
      <PageHeader
        title="Medicines"
        breadcrumbs={[{ label: 'Dashboard', path: '/dashboard' }, { label: 'Medicines' }]}
        actions={<Button to="/medicines/create">+ Add Medicine</Button>}
      />
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4 mb-4">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <InputField name="search" placeholder="Search medicines..." value={search} onChange={(e) => setSearch(e.target.value)} />
          <SelectField name="filterCategory" placeholder="All Categories" options={categoryOptions} value={filterCategory} onChange={(e) => setFilterCategory(e.target.value)} />
          <SelectField name="filterStock" placeholder="All Stock Status" options={STOCK_STATUS_OPTIONS} value={filterStock} onChange={(e) => setFilterStock(e.target.value)} />
        </div>
      </div>
      <DataTable
        columns={columns}
        data={filtered}
        emptyTitle="No medicines found"
        actions={(row) => (
          <>
            <Link to={`/medicines/${row.id}`} className="text-indigo-600 hover:text-indigo-800 text-sm font-medium">View</Link>
            <Link to={`/medicines/edit/${row.id}`} className="text-blue-600 hover:text-blue-800 text-sm font-medium">Edit</Link>
          </>
        )}
      />
    </div>
  );
}
