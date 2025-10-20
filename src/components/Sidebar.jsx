import { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';

function Sidebar() {
  const navigate = useNavigate();
  const [collapsed, setCollapsed] = useState(false);

  const navItems = [
    { to: '/admin', label: 'Dashboard', icon: 'bars' },
    { to: '/admin/users', label: 'Quản lý người dùng', icon: 'users' },
    { to: '/admin/categories', label: 'Quản lý thể loại', icon: 'grid' },
    { to: '/admin/products', label: 'Quản lý sản phẩm', icon: 'box' },
    { to: '/admin/orders', label: 'Quản lý đơn hàng', icon: 'receipt' },
    { to: '/admin/discounts', label: 'Quản lý mã giảm giá', icon: 'percent' },
    { to: '/admin/support', label: 'Hỗ trợ khách hàng (Admin)', icon: 'settings' },
    { to: '/admin/productsizes', label: 'Quản lý kích thước sản phẩm', icon: 'box' },
  ];

  const handleLogout = () => {
    localStorage.removeItem('jwt');
    localStorage.removeItem('userInfo');
    sessionStorage.removeItem('jwt');
    sessionStorage.removeItem('userInfo');
    navigate('/login');
  };

  const Icon = ({ name, className = 'w-5 h-5' }) => {
    switch (name) {
      case 'bars':
        return (
          <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.8">
            <rect x="3" y="10" width="4" height="10" rx="1" />
            <rect x="10" y="6" width="4" height="14" rx="1" />
            <rect x="17" y="3" width="4" height="17" rx="1" />
          </svg>
        );
      case 'users':
        return (
          <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.8">
            <circle cx="8" cy="8" r="3" />
            <path d="M2.5 19c.8-2.8 3.2-4 5.5-4s4.7 1.2 5.5 4" />
            <circle cx="16.5" cy="7.5" r="2.5" />
            <path d="M14.5 19c.4-1.4 1.3-2.4 3-3" />
          </svg>
        );
      case 'grid':
        return (
          <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.8">
            <rect x="3" y="3" width="8" height="8" rx="2" />
            <rect x="13" y="3" width="8" height="8" rx="2" />
            <rect x="3" y="13" width="8" height="8" rx="2" />
            <rect x="13" y="13" width="8" height="8" rx="2" />
          </svg>
        );
      case 'box':
        return (
          <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.8">
            <path d="M3 7l9 4 9-4" />
            <path d="M3 7v10l9 4 9-4V7" />
            <path d="M12 11v10" />
          </svg>
        );
      case 'receipt':
        return (
          <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.8">
            <path d="M6 3h12v18l-2-1-2 1-2-1-2 1-2-1-2 1V3z" />
            <path d="M9 8h6M9 12h6M9 16h4" />
          </svg>
        );
      case 'percent':
        return (
          <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.8">
            <path d="M6 18L18 6" />
            <circle cx="7.5" cy="7.5" r="2.5" />
            <circle cx="16.5" cy="16.5" r="2.5" />
          </svg>
        );
      case 'settings':
        return (
          <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.8">
            <path d="M12 15.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7z" />
            <path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8..." />
          </svg>
        );
      case 'chevron':
        return (
          <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M15 18l-6-6 6-6" />
          </svg>
        );
      case 'logout':
        return (
          <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.8">
            <path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4" />
            <path d="M10 17l5-5-5-5" />
            <path d="M15 12H3" />
          </svg>
        );
      case 'cake':
      default:
        return (
          <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.8">
            <path d="M12 3v4" />
            <path d="M8 7c0-1.7 2-1.7 4-1.7S16 5.3 16 7" />
            <path d="M4 12c2 0 2-2 4-2s2 2 4 2 2-2 4-2 2 2 4 2" />
            <rect x="3" y="12" width="18" height="7" rx="2" />
          </svg>
        );
    }
  };

  return (
    <aside
      className={`fixed left-0 top-0 h-screen ${collapsed ? 'w-20' : 'w-64'
        } bg-gradient-to-b from-amber-800 via-orange-900 to-amber-950 text-amber-50 shadow-2xl transition-all duration-300 z-50`}
    >
      {/* Branding */}
      <div className="relative p-4 border-b border-amber-100/20 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-amber-900/40 ring-1 ring-amber-300/20">
            <Icon name="cake" className="w-6 h-6" />
          </div>
          <div className={`transition-all duration-300 ${collapsed ? 'opacity-0 -translate-x-2 pointer-events-none' : 'opacity-100 translate-x-0'}`}>
            <h2 className="text-xl font-bold">Bánh Admin</h2>
            <p className="text-xs text-amber-100/80">Sweet dashboard</p>
          </div>
        </div>
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="p-1.5 rounded-lg bg-amber-900/50 hover:bg-amber-800/60 transition"
        >
          <Icon name="chevron" className={`w-4 h-4 transition-transform ${collapsed ? 'rotate-180' : ''}`} />
        </button>
      </div>

      {/* Navigation */}
      <nav className="p-3 space-y-1 overflow-y-auto h-[calc(100vh-160px)]">
        {navItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            className={({ isActive }) =>
              `group flex items-center gap-3 px-3 py-2 rounded-xl transition-colors hover:bg-amber-800/40 ${isActive ? 'bg-amber-900/60 ring-1 ring-amber-400/30' : ''}`
            }
          >
            <div className="flex items-center justify-center w-9 h-9 rounded-lg bg-amber-900/40">
              <Icon name={item.icon} />
            </div>
            <span className={`transition-all duration-300 ${collapsed ? 'opacity-0 -translate-x-2 pointer-events-none' : 'opacity-100 translate-x-0'}`}>
              {item.label}
            </span>
          </NavLink>
        ))}
      </nav>

      {/* User / Logout */}
      <div className="mb-4 absolute bottom-0 left-0 right-0 p-3 border-t border-amber-100/20 bg-amber-900/40 backdrop-blur flex items-center gap-3">
        <div className="flex items-center justify-center w-10 h-10 rounded-full bg-gradient-to-br from-amber-300 to-orange-200 text-amber-900 font-bold shadow-inner">
          B
        </div>
        <div className={`transition-all duration-300 ${collapsed ? 'opacity-0 -translate-x-2 pointer-events-none' : 'opacity-100 translate-x-0'}`}>
          <p className="text-sm font-semibold">Bánh Admin</p>
          <p className="text-xs text-amber-100/80 truncate">Quản trị viên</p>
        </div>
        <div className="ml-auto flex items-center gap-2">
          <button
            title="Trang chủ"
            onClick={() => navigate('/')}
            className="group flex items-center justify-center w-9 h-9 rounded-lg bg-amber-900/50 hover:bg-amber-800/60 transition"
          >
            <Icon name="bars" />
            {collapsed && <span className="absolute left-full ml-3 px-2 py-1 rounded bg-amber-950 text-amber-50 text-xs shadow-lg">Trang chủ</span>}
          </button>
          <button
            title="Đăng xuất"
            onClick={handleLogout}
            className="group flex items-center justify-center w-9 h-9 rounded-lg bg-amber-900/50 hover:bg-amber-800/60 transition"
          >
            <Icon name="logout" />
            {collapsed && <span className="absolute left-full ml-3 px-2 py-1 rounded bg-amber-950 text-amber-50 text-xs shadow-lg">Đăng xuất</span>}
          </button>
        </div>
      </div>
    </aside>
  );
}

export default Sidebar;
