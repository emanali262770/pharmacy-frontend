import PageHeader from '../../components/common/PageHeader';
import DataTable from '../../components/tables/DataTable';
import Button from '../../components/common/Button';

const dummyLowStock = [
  { id: 1, medicine_name: 'Amoxicillin 250mg', current_stock: 8, minimum_stock: 50, supplier: 'PharmaDist Inc.' },
  { id: 2, medicine_name: 'Ibuprofen 400mg', current_stock: 12, minimum_stock: 100, supplier: 'MedSupply Co.' },
  { id: 3, medicine_name: 'Cetirizine 10mg', current_stock: 5, minimum_stock: 30, supplier: 'HealthCare Ltd.' },
  { id: 4, medicine_name: 'Metformin 500mg', current_stock: 15, minimum_stock: 75, supplier: 'Global Pharma' },
  { id: 5, medicine_name: 'Losartan 50mg', current_stock: 3, minimum_stock: 40, supplier: 'MedSupply Co.' },
];

const columns = [
  { key: 'medicine_name', label: 'Medicine' },
  { key: 'current_stock', label: 'Current Stock', render: (val) => <span className={`font-semibold ${val <= 5 ? 'text-red-600' : 'text-yellow-600'}`}>{val}</span> },
  { key: 'minimum_stock', label: 'Min Stock' },
  { key: 'supplier', label: 'Supplier' },
];

export default function LowStockPage() {
  return (
    <div>
      <PageHeader
        title="Low Stock Medicines"
        breadcrumbs={[{ label: 'Dashboard', path: '/dashboard' }, { label: 'Inventory', path: '/inventory' }, { label: 'Low Stock' }]}
      />
      <DataTable
        columns={columns}
        data={dummyLowStock}
        emptyTitle="No low stock items"
        emptyMessage="All medicines are well stocked."
        actions={(row) => (
          <Button to="/purchases/create" size="sm" variant="warning">Reorder</Button>
        )}
      />
    </div>
  );
}
