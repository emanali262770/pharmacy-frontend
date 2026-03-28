import { useState } from 'react';
import PageHeader from '../../components/common/PageHeader';
import InputField from '../../components/forms/InputField';
import Button from '../../components/common/Button';
import DataTable from '../../components/tables/DataTable';
import { formatCurrency, formatDate } from '../../utils/helpers';

const dummySalesReport = [
  { id: 1, invoice_no: 'INV-20250101', customer_name: 'Ali Hassan', date: '2025-06-01', items: 4, total: 1500, payment_method: 'Cash' },
  { id: 2, invoice_no: 'INV-20250102', customer_name: 'Sara Ahmed', date: '2025-06-02', items: 2, total: 800, payment_method: 'Card' },
  { id: 3, invoice_no: 'INV-20250103', customer_name: 'Walk-in Customer', date: '2025-06-03', items: 1, total: 250, payment_method: 'Cash' },
  { id: 4, invoice_no: 'INV-20250104', customer_name: 'Fatima Khan', date: '2025-06-04', items: 6, total: 3200, payment_method: 'Cash' },
  { id: 5, invoice_no: 'INV-20250105', customer_name: 'Omar Farooq', date: '2025-06-05', items: 3, total: 1100, payment_method: 'Card' },
];

const columns = [
  { key: 'invoice_no', label: 'Invoice No' },
  { key: 'customer_name', label: 'Customer' },
  { key: 'date', label: 'Date', render: (val) => formatDate(val) },
  { key: 'items', label: 'Items' },
  { key: 'total', label: 'Total', render: (val) => formatCurrency(val) },
  { key: 'payment_method', label: 'Payment Method' },
];

export default function SalesReportPage() {
  const [fromDate, setFromDate] = useState('');
  const [toDate, setToDate] = useState('');

  const totalSalesAmount = dummySalesReport.reduce((sum, s) => sum + s.total, 0);

  return (
    <div>
      <PageHeader
        title="Sales Report"
        breadcrumbs={[{ label: 'Dashboard', path: '/dashboard' }, { label: 'Reports' }, { label: 'Sales Report' }]}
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
          <p className="text-sm text-gray-500">Total Sales</p>
          <p className="text-2xl font-bold text-green-600">{dummySalesReport.length}</p>
        </div>
        <div className="bg-white rounded-lg shadow p-4 text-center">
          <p className="text-sm text-gray-500">Total Revenue</p>
          <p className="text-2xl font-bold text-blue-600">{formatCurrency(totalSalesAmount)}</p>
        </div>
        <div className="bg-white rounded-lg shadow p-4 text-center">
          <p className="text-sm text-gray-500">Average Sale</p>
          <p className="text-2xl font-bold text-purple-600">{formatCurrency(totalSalesAmount / dummySalesReport.length)}</p>
        </div>
      </div>

      <DataTable columns={columns} data={dummySalesReport} emptyTitle="No sales found" emptyMessage="No sales match the selected filters." />
    </div>
  );
}
