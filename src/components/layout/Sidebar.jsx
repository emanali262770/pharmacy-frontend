import { NavLink } from 'react-router-dom';
import {
  HiOutlineHome,
  HiOutlineUsers,
  HiOutlineShieldCheck,
  HiOutlineKey,
  HiOutlineCube,
  HiOutlineTag,
  HiOutlineTruck,
  HiOutlineUserGroup,
  HiOutlineShoppingCart,
  HiOutlineCurrencyDollar,
  HiOutlineClipboardList,
  HiOutlineChartBar,
  HiOutlineCog,
} from 'react-icons/hi';

const navItems = [
  { label: 'Dashboard', path: '/dashboard', icon: HiOutlineHome },
  { label: 'Users', path: '/users', icon: HiOutlineUsers },
  { label: 'Roles', path: '/roles', icon: HiOutlineShieldCheck },
  { label: 'Permissions', path: '/permissions', icon: HiOutlineKey },
  { label: 'Medicines', path: '/medicines', icon: HiOutlineCube },
  { label: 'Categories', path: '/categories', icon: HiOutlineTag },
  { label: 'Suppliers', path: '/suppliers', icon: HiOutlineTruck },
  { label: 'Customers', path: '/customers', icon: HiOutlineUserGroup },
  { label: 'Purchases', path: '/purchases', icon: HiOutlineShoppingCart },
  { label: 'Sales', path: '/sales', icon: HiOutlineCurrencyDollar },
  { label: 'Inventory', path: '/inventory', icon: HiOutlineClipboardList },
  { label: 'Reports', path: '/reports/sales', icon: HiOutlineChartBar },
  { label: 'Settings', path: '/settings/general', icon: HiOutlineCog },
];

export default function Sidebar({ open, onClose }) {
  return (
    <>
      {open && <div className="fixed inset-0 bg-black/40 z-20 lg:hidden" onClick={onClose} />}
      <aside className={`fixed top-0 left-0 z-30 h-full w-64 bg-white border-r border-gray-200 transform transition-transform duration-200 lg:translate-x-0 ${open ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="flex items-center gap-3 px-6 h-16 border-b border-gray-200">
          <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center text-white font-bold text-sm">P</div>
          <span className="text-lg font-bold text-gray-800">PharmaSys</span>
        </div>
        <nav className="mt-4 px-3 space-y-1 overflow-y-auto h-[calc(100%-4rem)]">
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              onClick={onClose}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition ${
                  isActive ? 'bg-indigo-50 text-indigo-700' : 'text-gray-600 hover:bg-gray-100 hover:text-gray-800'
                }`
              }
            >
              <item.icon className="w-5 h-5 flex-shrink-0" />
              {item.label}
            </NavLink>
          ))}
        </nav>
      </aside>
    </>
  );
}
