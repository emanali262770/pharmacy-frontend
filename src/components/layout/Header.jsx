import { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { HiOutlineMenu, HiOutlineUser, HiOutlineLogout, HiOutlineLockClosed } from 'react-icons/hi';
import { useAuth } from '../../context/AuthContext';

export default function Header({ onMenuToggle }) {
  const { user, logout } = useAuth();
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const ref = useRef();

  useEffect(() => {
    const handler = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setDropdownOpen(false);
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  return (
    <header className="sticky top-0 z-10 bg-white border-b border-gray-200 h-16 flex items-center justify-between px-4 lg:px-6">
      <button onClick={onMenuToggle} className="lg:hidden text-gray-600 hover:text-gray-800 p-2 rounded-lg hover:bg-gray-100 transition">
        <HiOutlineMenu className="w-6 h-6" />
      </button>
      <div className="hidden lg:block" />
      <div className="relative" ref={ref}>
        <button onClick={() => setDropdownOpen(!dropdownOpen)} className="flex items-center gap-2 text-sm text-gray-700 hover:text-gray-900 transition">
          <div className="w-8 h-8 bg-indigo-100 text-indigo-700 rounded-full flex items-center justify-center font-semibold text-xs">
            {user?.full_name?.charAt(0) || 'U'}
          </div>
          <span className="hidden sm:block font-medium">{user?.full_name || 'User'}</span>
        </button>
        {dropdownOpen && (
          <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border border-gray-200 py-1 z-50">
            <Link to="/profile" onClick={() => setDropdownOpen(false)} className="flex items-center gap-2 px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 transition">
              <HiOutlineUser className="w-4 h-4" /> My Profile
            </Link>
            <Link to="/change-password" onClick={() => setDropdownOpen(false)} className="flex items-center gap-2 px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 transition">
              <HiOutlineLockClosed className="w-4 h-4" /> Change Password
            </Link>
            <hr className="my-1 border-gray-200" />
            <button onClick={logout} className="w-full flex items-center gap-2 px-4 py-2 text-sm text-red-600 hover:bg-red-50 transition">
              <HiOutlineLogout className="w-4 h-4" /> Logout
            </button>
          </div>
        )}
      </div>
    </header>
  );
}
