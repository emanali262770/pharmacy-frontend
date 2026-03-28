import { Link } from 'react-router-dom';
import PageHeader from '../../components/common/PageHeader';
import SummaryCard from '../../components/common/SummaryCard';
import { HiOutlineUsers, HiOutlineCube, HiOutlineExclamation, HiOutlineTruck, HiOutlineUserGroup, HiOutlineCurrencyDollar, HiOutlineShoppingCart, HiOutlineClipboardList } from 'react-icons/hi';
import { formatCurrency, formatDate } from '../../utils/helpers';

const summaryData = [
  { title: 'Total Users', value: 24, icon: <HiOutlineUsers className="w-6 h-6" />, color: 'indigo' },
  { title: 'Total Medicines', value: 1250, icon: <HiOutlineCube className="w-6 h-6" />, color: 'blue' },
  { title: 'Low Stock Items', value: 18, icon: <HiOutlineExclamation className="w-6 h-6" />, color: 'red' },
  { title: 'Total Suppliers', value: 42, icon: <HiOutlineTruck className="w-6 h-6" />, color: 'green' },
  { title: 'Total Customers', value: 580, icon: <HiOutlineUserGroup className="w-6 h-6" />, color: 'purple' },
  { title: 'Today\'s Sales', value: formatCurrency(3450), icon: <HiOutlineCurrencyDollar className="w-6 h-6" />, color: 'teal' },
  { title: 'Today\'s Purchases', value: formatCurrency(1200), icon: <HiOutlineShoppingCart className="w-6 h-6" />, color: 'orange' },
  { title: 'Out of Stock', value: 5, icon: <HiOutlineClipboardList className="w-6 h-6" />, color: 'yellow' },
];

const recentSales = [
  { id: 1, invoice: 'SL-00012345', customer: 'John Doe', date: '2026-03-28', amount: 145.50, status: 'paid' },
  { id: 2, invoice: 'SL-00012344', customer: 'Walk-in Customer', date: '2026-03-28', amount: 32.00, status: 'paid' },
  { id: 3, invoice: 'SL-00012343', customer: 'Jane Smith', date: '2026-03-27', amount: 210.75, status: 'partial' },
  { id: 4, invoice: 'SL-00012342', customer: 'Robert Brown', date: '2026-03-27', amount: 89.25, status: 'paid' },
  { id: 5, invoice: 'SL-00012341', customer: 'Emily Wilson', date: '2026-03-27', amount: 175.00, status: 'unpaid' },
];

const recentPurchases = [
  { id: 1, invoice: 'PO-00005678', supplier: 'MedSupply Co.', date: '2026-03-28', amount: 2500.00, status: 'paid' },
  { id: 2, invoice: 'PO-00005677', supplier: 'PharmaDist Inc.', date: '2026-03-27', amount: 1800.00, status: 'partial' },
  { id: 3, invoice: 'PO-00005676', supplier: 'HealthCare Ltd.', date: '2026-03-26', amount: 3200.00, status: 'unpaid' },
  { id: 4, invoice: 'PO-00005675', supplier: 'Global Pharma', date: '2026-03-26', amount: 950.00, status: 'paid' },
];

const statusColor = { paid: 'text-green-600 bg-green-50', partial: 'text-yellow-600 bg-yellow-50', unpaid: 'text-red-600 bg-red-50' };

export default function DashboardPage() {
  return (
    <div>
      <PageHeader title="Dashboard" breadcrumbs={[{ label: 'Dashboard' }]} />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {summaryData.map((card) => (
          <SummaryCard key={card.title} {...card} />
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-8">
        <Link to="/sales/create" className="flex items-center gap-3 bg-indigo-600 text-white rounded-xl p-4 hover:bg-indigo-700 transition shadow-sm">
          <HiOutlineCurrencyDollar className="w-8 h-8" />
          <div><p className="font-semibold">New Sale</p><p className="text-xs text-indigo-200">Create a new sale invoice</p></div>
        </Link>
        <Link to="/purchases/create" className="flex items-center gap-3 bg-green-600 text-white rounded-xl p-4 hover:bg-green-700 transition shadow-sm">
          <HiOutlineShoppingCart className="w-8 h-8" />
          <div><p className="font-semibold">New Purchase</p><p className="text-xs text-green-200">Record a new purchase</p></div>
        </Link>
        <Link to="/medicines/create" className="flex items-center gap-3 bg-purple-600 text-white rounded-xl p-4 hover:bg-purple-700 transition shadow-sm">
          <HiOutlineCube className="w-8 h-8" />
          <div><p className="font-semibold">Add Medicine</p><p className="text-xs text-purple-200">Add a new medicine entry</p></div>
        </Link>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 mb-8">
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-gray-800">Recent Sales</h2>
            <Link to="/sales" className="text-sm text-indigo-600 hover:underline">View All</Link>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead><tr className="text-gray-500 text-xs uppercase border-b border-gray-100">
                <th className="py-2 text-left">Invoice</th><th className="py-2 text-left">Customer</th><th className="py-2 text-left">Date</th><th className="py-2 text-right">Amount</th><th className="py-2 text-center">Status</th>
              </tr></thead>
              <tbody>
                {recentSales.map((s) => (
                  <tr key={s.id} className="border-b border-gray-50">
                    <td className="py-2 font-medium text-gray-800">{s.invoice}</td>
                    <td className="py-2 text-gray-600">{s.customer}</td>
                    <td className="py-2 text-gray-500">{formatDate(s.date)}</td>
                    <td className="py-2 text-right text-gray-800">{formatCurrency(s.amount)}</td>
                    <td className="py-2 text-center"><span className={`px-2 py-0.5 rounded-full text-xs font-medium capitalize ${statusColor[s.status]}`}>{s.status}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-gray-800">Recent Purchases</h2>
            <Link to="/purchases" className="text-sm text-indigo-600 hover:underline">View All</Link>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead><tr className="text-gray-500 text-xs uppercase border-b border-gray-100">
                <th className="py-2 text-left">Invoice</th><th className="py-2 text-left">Supplier</th><th className="py-2 text-left">Date</th><th className="py-2 text-right">Amount</th><th className="py-2 text-center">Status</th>
              </tr></thead>
              <tbody>
                {recentPurchases.map((p) => (
                  <tr key={p.id} className="border-b border-gray-50">
                    <td className="py-2 font-medium text-gray-800">{p.invoice}</td>
                    <td className="py-2 text-gray-600">{p.supplier}</td>
                    <td className="py-2 text-gray-500">{formatDate(p.date)}</td>
                    <td className="py-2 text-right text-gray-800">{formatCurrency(p.amount)}</td>
                    <td className="py-2 text-center"><span className={`px-2 py-0.5 rounded-full text-xs font-medium capitalize ${statusColor[p.status]}`}>{p.status}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5">
        <h2 className="text-lg font-semibold text-gray-800 mb-4">Sales Overview</h2>
        <div className="h-64 flex items-center justify-center text-gray-400 text-sm border border-dashed border-gray-200 rounded-lg">
          Chart placeholder — integrate with a charting library (e.g., Chart.js, Recharts)
        </div>
      </div>
    </div>
  );
}
