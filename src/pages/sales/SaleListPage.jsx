import { useState } from 'react';
import { Link } from 'react-router-dom';
import PageHeader from '../../components/common/PageHeader';
import Button from '../../components/common/Button';
import DataTable from '../../components/tables/DataTable';
import StatusBadge from '../../components/common/StatusBadge';
import { formatCurrency, formatDate } from '../../utils/helpers';

const dummySales = [
  { id: 1, sale_invoice_no: 'SL-00012345', customer: 'John Doe', sale_date: '2026-03-28', total_amount: 145.50, payment_method: 'Cash', payment_status: 'paid' },
  { id: 2, sale_invoice_no: 'SL-00012344', customer: 'Walk-in Customer', sale_date: '2026-03-28', total_amount: 32.00, payment_method: 'Cash', payment_status: 'paid' },
  { id: 3, sale_invoice_no: 'SL-00012343', customer: 'Jane Smith', sale_date: '2026-03-27', total_amount: 210.75, payment_method: 'Card', payment_status: 'partial' },
  { id: 4, sale_invoice_no: 'SL-00012342', customer: 'Robert Brown', sale_date: '2026-03-27', total_amount: 89.25, payment_method: 'Cash', payment_status: 'paid' },
  { id: 5, sale_invoice_no: 'SL-00012341', customer: 'Emily Wilson', sale_date: '2026-03-27', total_amount: 175.00, payment_method: 'Bank Transfer', payment_status: 'unpaid' },
];

const columns = [
  { key: 'sale_invoice_no', label: 'Invoice No' },
  { key: 'customer', label: 'Customer' },
  { key: 'sale_date', label: 'Date', render: (val) => formatDate(val) },
  { key: 'total_amount', label: 'Total', render: (val) => formatCurrency(val) },
  { key: 'payment_method', label: 'Payment Method' },
  { key: 'payment_status', label: 'Payment', render: (val) => <StatusBadge status={val} /> },
];

export default function SaleListPage() {
  const [sales] = useState(dummySales);

  return (
    <div>
      <PageHeader
        title="Sales"
        breadcrumbs={[{ label: 'Dashboard', path: '/dashboard' }, { label: 'Sales' }]}
        actions={<Button to="/sales/create">+ New Sale</Button>}
      />
      <DataTable
        columns={columns}
        data={sales}
        emptyTitle="No sales found"
        actions={(row) => (
          <Link to={`/sales/${row.id}`} className="text-indigo-600 hover:text-indigo-800 text-sm font-medium">View</Link>
        )}
      />
    </div>
  );
}
