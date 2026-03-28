import { useState } from 'react';
import PageHeader from '../../components/common/PageHeader';
import InputField from '../../components/forms/InputField';
import Button from '../../components/common/Button';
import DataTable from '../../components/tables/DataTable';
import StatusBadge from '../../components/common/StatusBadge';
import { formatCurrency, formatDate } from '../../utils/helpers';

const dummyPurchaseReport = [
  { id: 1, reference_no: 'PO-20250401', supplier_name: 'MedPharma Distributors', date: '2025-06-01', items: 8, total: 25000, payment_status: 'paid' },
  { id: 2, reference_no: 'PO-20250402', supplier_name: 'City Medical Supplies', date: '2025-06-02', items: 5, total: 12000, payment_status: 'paid' },
  { id: 3, reference_no: 'PO-20250403', supplier_name: 'HealthLine Trading', date: '2025-06-03', items: 3, total: 8500, payment_status: 'pending' },
  { id: 4, reference_no: 'PO-20250404', supplier_name: 'PharmaCare Ltd.', date: '2025-06-04', items: 10, total: 42000, payment_status: 'partial' },
  { id: 5, reference_no: 'PO-20250405', supplier_name: 'Global Health Corp.', date: '2025-06-05', items: 6, total: 18000, payment_status: 'paid' },
];

const columns = [
  { key: 'reference_no', label: 'Reference No' },
  { key: 'supplier_name', label: 'Supplier' },
  { key: 'date', label: 'Date', render: (val) => formatDate(val) },
  { key: 'items', label: 'Items' },
  { key: 'total', label: 'Total', render: (val) => formatCurrency(val) },
  { key: 'payment_status', label: 'Payment Status', render: (val) => <StatusBadge status={val} /> },
];

export default function PurchaseReportPage() {
  const [fromDate, setFromDate] = useState('');
  const [toDate, setToDate] = useState('');

  const totalPurchaseAmount = dummyPurchaseReport.reduce((sum, p) => sum + p.total, 0);

  return (
    <div>
      <PageHeader
        title="Purchase Report"
        breadcrumbs={[{ label: 'Dashboard', path: '/dashboard' }, { label: 'Reports' }, { label: 'Purchase Report' }]}
      />

      <div className="bg-white rounded-lg shadow p-4 mb-6">
        <div className="flex flex-wrap items-end gap-4">
          <InputField label="From Date" type="date" name="from_date" value={fromDate} onChange={(e) => setFromDate(e.target.value)} />
          <InputField label="To Date" type="date" name="to_date" value={toDate} onChange={(e) => setToDate(e.target.value)} />
          <Button variant="primary">Filter</Button>
          <Button variant="secondary">Export PDF</Button>
          <Button variant="secondary">Export Excel</Button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
        <div className="bg-white rounded-lg shadow p-4 text-center">
          <p className="text-sm text-gray-500">Total Purchases</p>
          <p className="text-2xl font-bold text-blue-600">{dummyPurchaseReport.length}</p>
        </div>
        <div className="bg-white rounded-lg shadow p-4 text-center">
          <p className="text-sm text-gray-500">Total Spent</p>
          <p className="text-2xl font-bold text-red-600">{formatCurrency(totalPurchaseAmount)}</p>
        </div>
        <div className="bg-white rounded-lg shadow p-4 text-center">
          <p className="text-sm text-gray-500">Average Purchase</p>
          <p className="text-2xl font-bold text-purple-600">{formatCurrency(totalPurchaseAmount / dummyPurchaseReport.length)}</p>
        </div>
      </div>

      <DataTable columns={columns} data={dummyPurchaseReport} emptyTitle="No purchases found" emptyMessage="No purchases match the selected filters." />
    </div>
  );
}
