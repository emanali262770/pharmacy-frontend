import { useState } from 'react';
import { Link } from 'react-router-dom';
import PageHeader from '../../components/common/PageHeader';
import Button from '../../components/common/Button';
import DataTable from '../../components/tables/DataTable';
import StatusBadge from '../../components/common/StatusBadge';
import { formatCurrency, formatDate } from '../../utils/helpers';

const dummyPurchases = [
  { id: 1, purchase_invoice_no: 'PO-00005678', supplier: 'MedSupply Co.', purchase_date: '2026-03-28', total_amount: 2500.00, payment_status: 'paid', status: 'active' },
  { id: 2, purchase_invoice_no: 'PO-00005677', supplier: 'PharmaDist Inc.', purchase_date: '2026-03-27', total_amount: 1800.00, payment_status: 'partial', status: 'active' },
  { id: 3, purchase_invoice_no: 'PO-00005676', supplier: 'HealthCare Ltd.', purchase_date: '2026-03-26', total_amount: 3200.00, payment_status: 'unpaid', status: 'active' },
  { id: 4, purchase_invoice_no: 'PO-00005675', supplier: 'Global Pharma', purchase_date: '2026-03-26', total_amount: 950.00, payment_status: 'paid', status: 'active' },
  { id: 5, purchase_invoice_no: 'PO-00005674', supplier: 'MedSupply Co.', purchase_date: '2026-03-25', total_amount: 4100.00, payment_status: 'paid', status: 'active' },
];

const columns = [
  { key: 'purchase_invoice_no', label: 'Invoice No' },
  { key: 'supplier', label: 'Supplier' },
  { key: 'purchase_date', label: 'Date', render: (val) => formatDate(val) },
  { key: 'total_amount', label: 'Total', render: (val) => formatCurrency(val) },
  { key: 'payment_status', label: 'Payment', render: (val) => <StatusBadge status={val} /> },
  { key: 'status', label: 'Status', render: (val) => <StatusBadge status={val} /> },
];

export default function PurchaseListPage() {
  const [purchases] = useState(dummyPurchases);

  return (
    <div>
      <PageHeader
        title="Purchases"
        breadcrumbs={[{ label: 'Dashboard', path: '/dashboard' }, { label: 'Purchases' }]}
        actions={<Button to="/purchases/create">+ New Purchase</Button>}
      />
      <DataTable
        columns={columns}
        data={purchases}
        emptyTitle="No purchases found"
        actions={(row) => (
          <Link to={`/purchases/${row.id}`} className="text-indigo-600 hover:text-indigo-800 text-sm font-medium">View</Link>
        )}
      />
    </div>
  );
}
