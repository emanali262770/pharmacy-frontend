import PageHeader from '../../components/common/PageHeader';
import DataTable from '../../components/tables/DataTable';
import StatusBadge from '../../components/common/StatusBadge';
import { formatDate } from '../../utils/helpers';

const dummyExpiry = [
  { id: 1, medicine_name: 'Omeprazole 20mg', batch_no: 'BT-20250110', expiry_date: '2026-04-20', quantity: 50, status: 'expiring_soon' },
  { id: 2, medicine_name: 'Cetirizine 10mg', batch_no: 'BT-20250215', expiry_date: '2026-04-15', quantity: 30, status: 'expiring_soon' },
  { id: 3, medicine_name: 'Ibuprofen 400mg', batch_no: 'BT-20241201', expiry_date: '2026-03-30', quantity: 20, status: 'expiring_soon' },
  { id: 4, medicine_name: 'Aspirin 100mg', batch_no: 'BT-20240901', expiry_date: '2026-03-15', quantity: 15, status: 'expired' },
  { id: 5, medicine_name: 'Diclofenac 50mg', batch_no: 'BT-20241001', expiry_date: '2026-05-10', quantity: 40, status: 'expiring_soon' },
];

const columns = [
  { key: 'medicine_name', label: 'Medicine' },
  { key: 'batch_no', label: 'Batch No' },
  { key: 'expiry_date', label: 'Expiry Date', render: (val) => formatDate(val) },
  { key: 'quantity', label: 'Quantity' },
  { key: 'status', label: 'Status', render: (val) => <StatusBadge status={val} /> },
];

export default function ExpiryTrackingPage() {
  return (
    <div>
      <PageHeader
        title="Expiry Tracking"
        breadcrumbs={[{ label: 'Dashboard', path: '/dashboard' }, { label: 'Inventory', path: '/inventory' }, { label: 'Expiry Tracking' }]}
      />
      <DataTable
        columns={columns}
        data={dummyExpiry}
        emptyTitle="No medicines nearing expiry"
        emptyMessage="All medicines have valid expiry dates."
      />
    </div>
  );
}
