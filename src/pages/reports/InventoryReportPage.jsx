import PageHeader from '../../components/common/PageHeader';
import Button from '../../components/common/Button';
import DataTable from '../../components/tables/DataTable';
import StatusBadge from '../../components/common/StatusBadge';
import { formatCurrency } from '../../utils/helpers';

const dummyInventoryReport = [
  { id: 1, medicine_name: 'Paracetamol 500mg', category: 'Analgesics', stock_in_hand: 320, unit_price: 15, stock_value: 4800, stock_status: 'in_stock' },
  { id: 2, medicine_name: 'Amoxicillin 250mg', category: 'Antibiotics', stock_in_hand: 8, unit_price: 45, stock_value: 360, stock_status: 'low_stock' },
  { id: 3, medicine_name: 'Omeprazole 20mg', category: 'Gastrointestinal', stock_in_hand: 150, unit_price: 30, stock_value: 4500, stock_status: 'in_stock' },
  { id: 4, medicine_name: 'Cetirizine 10mg', category: 'Antihistamines', stock_in_hand: 0, unit_price: 12, stock_value: 0, stock_status: 'out_of_stock' },
  { id: 5, medicine_name: 'Metformin 500mg', category: 'Antidiabetics', stock_in_hand: 5, unit_price: 25, stock_value: 125, stock_status: 'low_stock' },
  { id: 6, medicine_name: 'Losartan 50mg', category: 'Cardiovascular', stock_in_hand: 200, unit_price: 35, stock_value: 7000, stock_status: 'in_stock' },
  { id: 7, medicine_name: 'Ibuprofen 400mg', category: 'Analgesics', stock_in_hand: 10, unit_price: 20, stock_value: 200, stock_status: 'low_stock' },
];

const columns = [
  { key: 'medicine_name', label: 'Medicine' },
  { key: 'category', label: 'Category' },
  { key: 'stock_in_hand', label: 'Stock in Hand' },
  { key: 'unit_price', label: 'Unit Price', render: (val) => formatCurrency(val) },
  { key: 'stock_value', label: 'Stock Value', render: (val) => formatCurrency(val) },
  { key: 'stock_status', label: 'Status', render: (val) => <StatusBadge status={val} /> },
];

export default function InventoryReportPage() {
  const totalStockValue = dummyInventoryReport.reduce((sum, m) => sum + m.stock_value, 0);
  const totalItems = dummyInventoryReport.reduce((sum, m) => sum + m.stock_in_hand, 0);
  const lowStockCount = dummyInventoryReport.filter((m) => m.stock_status === 'low_stock').length;
  const outOfStockCount = dummyInventoryReport.filter((m) => m.stock_status === 'out_of_stock').length;

  return (
    <div>
      <PageHeader
        title="Inventory Report"
        breadcrumbs={[{ label: 'Dashboard', path: '/dashboard' }, { label: 'Reports' }, { label: 'Inventory Report' }]}
      />

      <div className="bg-white rounded-lg shadow p-4 mb-6">
        <div className="flex flex-wrap items-end gap-4">
          <Button variant="secondary">Export PDF</Button>
          <Button variant="secondary">Export Excel</Button>
          <Button variant="secondary">Print</Button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 mb-6">
        <div className="bg-white rounded-lg shadow p-4 text-center">
          <p className="text-sm text-gray-500">Total Items</p>
          <p className="text-2xl font-bold text-blue-600">{totalItems}</p>
        </div>
        <div className="bg-white rounded-lg shadow p-4 text-center">
          <p className="text-sm text-gray-500">Total Stock Value</p>
          <p className="text-2xl font-bold text-green-600">{formatCurrency(totalStockValue)}</p>
        </div>
        <div className="bg-white rounded-lg shadow p-4 text-center">
          <p className="text-sm text-gray-500">Low Stock</p>
          <p className="text-2xl font-bold text-yellow-600">{lowStockCount}</p>
        </div>
        <div className="bg-white rounded-lg shadow p-4 text-center">
          <p className="text-sm text-gray-500">Out of Stock</p>
          <p className="text-2xl font-bold text-red-600">{outOfStockCount}</p>
        </div>
      </div>

      <DataTable columns={columns} data={dummyInventoryReport} emptyTitle="No inventory data" emptyMessage="No inventory records found." />
    </div>
  );
}
