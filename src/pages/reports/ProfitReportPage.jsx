import { useState } from 'react';
import PageHeader from '../../components/common/PageHeader';
import InputField from '../../components/forms/InputField';
import Button from '../../components/common/Button';
import DataTable from '../../components/tables/DataTable';
import { formatCurrency, formatDate } from '../../utils/helpers';

const dummyProfitReport = [
  { id: 1, date: '2025-06-01', total_sales: 5200, total_cost: 3100, gross_profit: 2100, margin: 40.38 },
  { id: 2, date: '2025-06-02', total_sales: 3800, total_cost: 2400, gross_profit: 1400, margin: 36.84 },
  { id: 3, date: '2025-06-03', total_sales: 7100, total_cost: 4200, gross_profit: 2900, margin: 40.85 },
  { id: 4, date: '2025-06-04', total_sales: 4500, total_cost: 2800, gross_profit: 1700, margin: 37.78 },
  { id: 5, date: '2025-06-05', total_sales: 6300, total_cost: 3600, gross_profit: 2700, margin: 42.86 },
];

const columns = [
  { key: 'date', label: 'Date', render: (val) => formatDate(val) },
  { key: 'total_sales', label: 'Total Sales', render: (val) => formatCurrency(val) },
  { key: 'total_cost', label: 'Total Cost', render: (val) => formatCurrency(val) },
  { key: 'gross_profit', label: 'Gross Profit', render: (val) => <span className="text-green-600 font-semibold">{formatCurrency(val)}</span> },
  { key: 'margin', label: 'Margin (%)', render: (val) => <span className="font-medium">{val.toFixed(2)}%</span> },
];

export default function ProfitReportPage() {
  const [fromDate, setFromDate] = useState('');
  const [toDate, setToDate] = useState('');

  const totalSales = dummyProfitReport.reduce((sum, r) => sum + r.total_sales, 0);
  const totalCost = dummyProfitReport.reduce((sum, r) => sum + r.total_cost, 0);
  const totalProfit = dummyProfitReport.reduce((sum, r) => sum + r.gross_profit, 0);
  const avgMargin = dummyProfitReport.reduce((sum, r) => sum + r.margin, 0) / dummyProfitReport.length;

  return (
    <div>
      <PageHeader
        title="Profit / Loss Report"
        breadcrumbs={[{ label: 'Dashboard', path: '/dashboard' }, { label: 'Reports' }, { label: 'Profit / Loss Report' }]}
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

      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 mb-6">
        <div className="bg-white rounded-lg shadow p-4 text-center">
          <p className="text-sm text-gray-500">Total Sales</p>
          <p className="text-2xl font-bold text-blue-600">{formatCurrency(totalSales)}</p>
        </div>
        <div className="bg-white rounded-lg shadow p-4 text-center">
          <p className="text-sm text-gray-500">Total Cost</p>
          <p className="text-2xl font-bold text-red-600">{formatCurrency(totalCost)}</p>
        </div>
        <div className="bg-white rounded-lg shadow p-4 text-center">
          <p className="text-sm text-gray-500">Gross Profit</p>
          <p className="text-2xl font-bold text-green-600">{formatCurrency(totalProfit)}</p>
        </div>
        <div className="bg-white rounded-lg shadow p-4 text-center">
          <p className="text-sm text-gray-500">Avg Margin</p>
          <p className="text-2xl font-bold text-purple-600">{avgMargin.toFixed(2)}%</p>
        </div>
      </div>

      <DataTable columns={columns} data={dummyProfitReport} emptyTitle="No profit data" emptyMessage="No profit records match the selected filters." />
    </div>
  );
}
