import PageHeader from '../../components/common/PageHeader';
import Button from '../../components/common/Button';
import DataTable from '../../components/tables/DataTable';
import StatusBadge from '../../components/common/StatusBadge';
import { formatDate } from '../../utils/helpers';

const dummyExpiryReport = [
  { id: 1, medicine_name: 'Aspirin 100mg', batch_no: 'BT-20240901', expiry_date: '2025-03-15', quantity: 15, days_remaining: -90, status: 'expired' },
  { id: 2, medicine_name: 'Omeprazole 20mg', batch_no: 'BT-20250110', expiry_date: '2025-08-20', quantity: 50, days_remaining: 45, status: 'expiring_soon' },
  { id: 3, medicine_name: 'Cetirizine 10mg', batch_no: 'BT-20250215', expiry_date: '2025-09-15', quantity: 30, days_remaining: 71, status: 'expiring_soon' },
  { id: 4, medicine_name: 'Ibuprofen 400mg', batch_no: 'BT-20241201', expiry_date: '2025-07-30', quantity: 20, days_remaining: 24, status: 'expiring_soon' },
  { id: 5, medicine_name: 'Diclofenac 50mg', batch_no: 'BT-20241001', expiry_date: '2025-10-10', quantity: 40, days_remaining: 96, status: 'expiring_soon' },
  { id: 6, medicine_name: 'Metformin 500mg', batch_no: 'BT-20230601', expiry_date: '2025-01-10', quantity: 5, days_remaining: -155, status: 'expired' },
];

const columns = [
  { key: 'medicine_name', label: 'Medicine' },
  { key: 'batch_no', label: 'Batch No' },
  { key: 'expiry_date', label: 'Expiry Date', render: (val) => formatDate(val) },
  { key: 'quantity', label: 'Quantity' },
  {
    key: 'days_remaining',
    label: 'Days Remaining',
    render: (val) => (
      <span className={val < 0 ? 'text-red-600 font-semibold' : val < 30 ? 'text-yellow-600 font-semibold' : 'text-gray-700'}>
        {val < 0 ? `${Math.abs(val)} days ago` : `${val} days`}
      </span>
    ),
  },
  { key: 'status', label: 'Status', render: (val) => <StatusBadge status={val} /> },
];

export default function ExpiryReportPage() {
  const expiredCount = dummyExpiryReport.filter((m) => m.status === 'expired').length;
  const expiringSoonCount = dummyExpiryReport.filter((m) => m.status === 'expiring_soon').length;

  return (
    <div>
      <PageHeader
        title="Expiry Report"
        breadcrumbs={[{ label: 'Dashboard', path: '/dashboard' }, { label: 'Reports' }, { label: 'Expiry Report' }]}
      />

      <div className="bg-white rounded-lg shadow p-4 mb-6">
        <div className="flex flex-wrap items-end gap-4">
          <Button variant="secondary">Export PDF</Button>
          <Button variant="secondary">Export Excel</Button>
          <Button variant="secondary">Print</Button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
        <div className="bg-white rounded-lg shadow p-4 text-center">
          <p className="text-sm text-gray-500">Total Tracked</p>
          <p className="text-2xl font-bold text-blue-600">{dummyExpiryReport.length}</p>
        </div>
        <div className="bg-white rounded-lg shadow p-4 text-center">
          <p className="text-sm text-gray-500">Expired</p>
          <p className="text-2xl font-bold text-red-600">{expiredCount}</p>
        </div>
        <div className="bg-white rounded-lg shadow p-4 text-center">
          <p className="text-sm text-gray-500">Expiring Soon</p>
          <p className="text-2xl font-bold text-yellow-600">{expiringSoonCount}</p>
        </div>
      </div>

      <DataTable columns={columns} data={dummyExpiryReport} emptyTitle="No expiry records" emptyMessage="No medicines are nearing expiry or expired." />
    </div>
  );
}
