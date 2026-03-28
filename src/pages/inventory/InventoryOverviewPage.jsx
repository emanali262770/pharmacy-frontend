import { Link } from 'react-router-dom';
import PageHeader from '../../components/common/PageHeader';
import SummaryCard from '../../components/common/SummaryCard';
import { HiOutlineCube, HiOutlineExclamation, HiOutlineXCircle, HiOutlineClock } from 'react-icons/hi';

export default function InventoryOverviewPage() {
  return (
    <div>
      <PageHeader
        title="Inventory Overview"
        breadcrumbs={[{ label: 'Dashboard', path: '/dashboard' }, { label: 'Inventory' }]}
      />
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <SummaryCard title="Total Stock Items" value={1250} icon={<HiOutlineCube className="w-6 h-6" />} color="blue" />
        <SummaryCard title="Low Stock Medicines" value={18} icon={<HiOutlineExclamation className="w-6 h-6" />} color="yellow" />
        <SummaryCard title="Out of Stock" value={5} icon={<HiOutlineXCircle className="w-6 h-6" />} color="red" />
        <SummaryCard title="Expiring Soon" value={12} icon={<HiOutlineClock className="w-6 h-6" />} color="orange" />
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        <Link to="/inventory/low-stock" className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 hover:shadow-md transition group">
          <div className="flex items-center gap-3 mb-2">
            <HiOutlineExclamation className="w-6 h-6 text-yellow-500" />
            <h3 className="font-semibold text-gray-800 group-hover:text-indigo-600 transition">Low Stock Items</h3>
          </div>
          <p className="text-sm text-gray-500">View medicines running below minimum stock level</p>
        </Link>
        <Link to="/inventory/expiry" className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 hover:shadow-md transition group">
          <div className="flex items-center gap-3 mb-2">
            <HiOutlineClock className="w-6 h-6 text-orange-500" />
            <h3 className="font-semibold text-gray-800 group-hover:text-indigo-600 transition">Expiry Tracking</h3>
          </div>
          <p className="text-sm text-gray-500">Track medicines nearing their expiry date</p>
        </Link>
        <Link to="/inventory/adjustment" className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 hover:shadow-md transition group">
          <div className="flex items-center gap-3 mb-2">
            <HiOutlineCube className="w-6 h-6 text-indigo-500" />
            <h3 className="font-semibold text-gray-800 group-hover:text-indigo-600 transition">Stock Adjustment</h3>
          </div>
          <p className="text-sm text-gray-500">Adjust stock quantities manually</p>
        </Link>
      </div>
    </div>
  );
}
