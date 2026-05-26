import { useState } from 'react';
import {
  ChevronDown, ChevronRight, Menu, Bell, Search, User,
  Users, Heart, DollarSign,
  ShoppingCart, Package, Truck, Factory, FolderKanban,
  Headphones, Globe, Settings, Wrench, Puzzle, CreditCard,
  BarChart3, LayoutDashboard, ChevronLeft, LogOut, Trash2
} from 'lucide-react';
import { useApp } from './ui';

interface LayoutProps {
  children: React.ReactNode;
  currentPage: string;
  onNavigate: (page: string) => void;
}

interface MenuItem {
  id: string;
  label: string;
  icon: React.ReactNode;
  children?: { id: string; label: string }[];
}

const menuItems: MenuItem[] = [
  { id: 'dashboard', label: 'Dashboard', icon: <LayoutDashboard size={18} /> },
  {
    id: 'hr', label: 'HR', icon: <Users size={18} />,
    children: [
      { id: 'hr-employees', label: 'Employee Lifecycle' },
      { id: 'hr-recruitment', label: 'Recruitment' },
      { id: 'hr-performance', label: 'Performance' },
      { id: 'hr-attendance', label: 'Shift & Attendance' },
      { id: 'hr-expenses', label: 'Expense Claims' },
      { id: 'hr-leaves', label: 'Leaves' },
    ]
  },
  { id: 'crm', label: 'CRM', icon: <Heart size={18} /> },
  {
    id: 'selling', label: 'Selling', icon: <ShoppingCart size={18} />,
    children: [
      { id: 'selling-customers', label: 'Customers' },
      { id: 'selling-orders', label: 'Sales Orders' },
      { id: 'selling-invoices', label: 'Invoices' },
    ]
  },
  {
    id: 'buying', label: 'Buying', icon: <Truck size={18} />,
    children: [
      { id: 'buying-suppliers', label: 'Suppliers' },
      { id: 'buying-orders', label: 'Purchase Orders' },
    ]
  },
  { id: 'stock', label: 'Stock', icon: <Package size={18} /> },
  { id: 'accounting', label: 'Accounting', icon: <DollarSign size={18} /> },
  { id: 'projects', label: 'Projects', icon: <FolderKanban size={18} /> },
  { id: 'support', label: 'Support', icon: <Headphones size={18} /> },
  {
    id: 'payroll', label: 'Payroll', icon: <CreditCard size={18} />,
    children: [
      { id: 'payroll-process', label: 'Payroll Processing' },
      { id: 'payroll-payout', label: 'Salary Payout' },
      { id: 'payroll-tax', label: 'Tax & Benefits' },
    ]
  },
  {
    id: 'manufacturing', label: 'Manufacturing', icon: <Factory size={18} />,
    children: [
      { id: 'mfg-workorders', label: 'Work Orders' },
      { id: 'mfg-quality', label: 'Quality' },
    ]
  },
  { id: 'assets', label: 'Assets', icon: <BarChart3 size={18} /> },
  { id: 'website', label: 'Website', icon: <Globe size={18} /> },
  { id: 'users', label: 'Users & Access', icon: <User size={18} /> },
  { id: 'tools', label: 'Tools', icon: <Wrench size={18} /> },
  { id: 'settings', label: 'Settings', icon: <Settings size={18} /> },
  { id: 'integrations', label: 'Integrations', icon: <Puzzle size={18} /> },
];

export default function Layout({ children, currentPage, onNavigate }: LayoutProps) {
  const { showToast, confirm } = useApp();
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [expandedMenus, setExpandedMenus] = useState<Record<string, boolean>>({ hr: true });
  const [showNotifications, setShowNotifications] = useState(false);
  const [notifications, setNotifications] = useState([
    { id: 1, msg: 'PO-003 needs your authorization', time: '5 min ago', unread: true, page: 'buying-orders' },
    { id: 2, msg: 'Stock alert: USB-C Hub below reorder level', time: '15 min ago', unread: true, page: 'stock' },
    { id: 3, msg: 'New urgent ticket from CloudNine', time: '30 min ago', unread: true, page: 'support' },
    { id: 4, msg: 'Rajesh applied for Sick Leave', time: '1 hour ago', unread: false, page: 'hr-leaves' },
    { id: 5, msg: 'Payroll processing started for Jan', time: '3 hours ago', unread: false, page: 'payroll-process' },
  ]);
  const unreadCount = notifications.filter(n => n.unread).length;

  const handleLogout = () => {
    confirm({ title: 'Logout?', message: 'Are you sure you want to logout?', variant: 'danger', confirmLabel: 'Logout', onConfirm: () => showToast('info', 'Logged Out', 'You have been logged out successfully') });
  };

  const handleNotifClick = (n: typeof notifications[0]) => {
    setNotifications(prev => prev.map(x => x.id === n.id ? { ...x, unread: false } : x));
    setShowNotifications(false);
    onNavigate(n.page);
  };

  const handleClearAll = () => {
    setNotifications([]);
    showToast('success', 'Notifications Cleared', 'All notifications have been marked as read');
  };

  const toggleMenu = (id: string) => {
    setExpandedMenus(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const handleNavigate = (id: string) => {
    onNavigate(id);
    if (window.innerWidth < 768) setSidebarOpen(false);
  };

  const isActive = (id: string) => currentPage === id;
  const isParentActive = (item: MenuItem) =>
    item.children?.some(c => isActive(c.id)) || isActive(item.id);

  return (
    <div className="flex h-screen bg-gray-50 overflow-hidden">
      {/* Sidebar */}
      <aside
        className={`${sidebarOpen ? 'w-64' : 'w-16'} flex-shrink-0 bg-slate-900 text-white transition-all duration-300 flex flex-col overflow-hidden`}
      >
        {/* Logo */}
        <div className="flex items-center justify-between p-4 border-b border-slate-700">
          {sidebarOpen && (
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-lg flex items-center justify-center font-bold text-sm">A</div>
              <span className="font-bold text-lg tracking-tight">ASuit ERP</span>
            </div>
          )}
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="p-1.5 rounded-lg hover:bg-slate-700 transition-colors"
          >
            {sidebarOpen ? <ChevronLeft size={18} /> : <Menu size={18} />}
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 overflow-y-auto py-2 scrollbar-thin">
          {menuItems.map(item => (
            <div key={item.id}>
              <button
                onClick={() => item.children ? toggleMenu(item.id) : handleNavigate(item.id)}
                className={`w-full flex items-center gap-3 px-4 py-2.5 text-sm transition-colors ${
                  isParentActive(item)
                    ? 'bg-blue-600/20 text-blue-400 border-r-2 border-blue-400'
                    : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                }`}
              >
                <span className="flex-shrink-0">{item.icon}</span>
                {sidebarOpen && (
                  <>
                    <span className="flex-1 text-left">{item.label}</span>
                    {item.children && (
                      expandedMenus[item.id] ? <ChevronDown size={14} /> : <ChevronRight size={14} />
                    )}
                  </>
                )}
              </button>
              {item.children && expandedMenus[item.id] && sidebarOpen && (
                <div className="bg-slate-800/50">
                  {item.children.map(child => (
                    <button
                      key={child.id}
                      onClick={() => handleNavigate(child.id)}
                      className={`w-full text-left pl-12 pr-4 py-2 text-sm transition-colors ${
                        isActive(child.id)
                          ? 'text-blue-400 bg-blue-600/10'
                          : 'text-slate-400 hover:text-white hover:bg-slate-700'
                      }`}
                    >
                      {child.label}
                    </button>
                  ))}
                </div>
              )}
            </div>
          ))}
        </nav>

        {/* Bottom */}
          {sidebarOpen && (
          <div className="p-4 border-t border-slate-700">
            <button onClick={handleLogout} className="flex items-center gap-2 text-sm text-slate-400 hover:text-red-400 transition-colors w-full">
              <LogOut size={16} />
              <span>Logout</span>
            </button>
          </div>
        )}
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <header className="bg-white border-b border-gray-200 px-6 py-3 flex items-center justify-between flex-shrink-0">
        <div className="flex items-center gap-4">
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="md:hidden p-2 rounded-lg hover:bg-gray-100"
          >
            <Menu size={20} />
          </button>
          <div className="relative">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Search modules, records..."
              onKeyDown={e => {
                if (e.key === 'Enter') {
                  const v = (e.target as HTMLInputElement).value.toLowerCase();
                  const matchMap: Record<string, string> = {
                    employee: 'hr-employees', hr: 'hr-employees', recruitment: 'hr-recruitment', hiring: 'hr-recruitment',
                    leave: 'hr-leaves', attendance: 'hr-attendance', expense: 'hr-expenses', performance: 'hr-performance',
                    crm: 'crm', lead: 'crm', customer: 'selling-customers',
                    sales: 'selling-orders', order: 'selling-orders', invoice: 'selling-invoices',
                    purchase: 'buying-orders', supplier: 'buying-suppliers', buying: 'buying-orders',
                    stock: 'stock', inventory: 'stock', warehouse: 'stock',
                    accounting: 'accounting', finance: 'accounting', journal: 'accounting',
                    project: 'projects', support: 'support', ticket: 'support',
                    payroll: 'payroll-process', salary: 'payroll-process',
                    manufacturing: 'mfg-workorders', quality: 'mfg-quality',
                    asset: 'assets', website: 'website', user: 'users', role: 'users',
                    tools: 'tools', setting: 'settings', integration: 'integrations'
                  };
                  for (const key in matchMap) {
                    if (v.includes(key)) { onNavigate(matchMap[key]); (e.target as HTMLInputElement).value = ''; showToast('info', 'Navigating', `Opening ${key} module`); return; }
                  }
                  if (v.trim()) showToast('info', 'Search', `No module found for "${v}"`);
                }
              }}
              className="pl-10 pr-4 py-2 bg-gray-100 rounded-lg text-sm w-72 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all"
            />
          </div>
        </div>
          <div className="flex items-center gap-3">
            <div className="relative">
              <button
                onClick={() => setShowNotifications(!showNotifications)}
                className="p-2 rounded-lg hover:bg-gray-100 relative"
              >
                <Bell size={20} className="text-gray-600" />
                {unreadCount > 0 && <span className="absolute top-1 right-1 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-white"></span>}
              </button>
              {showNotifications && (
                <div className="absolute right-0 top-12 w-96 bg-white rounded-xl shadow-xl border border-gray-200 z-50">
                  <div className="p-4 border-b border-gray-100 flex items-center justify-between">
                    <div><p className="font-semibold text-sm">Notifications</p><p className="text-xs text-gray-500">{unreadCount} unread</p></div>
                    <div className="flex items-center gap-2">
                      {unreadCount > 0 && <button onClick={() => setNotifications(prev => prev.map(n => ({ ...n, unread: false })))} className="text-xs text-blue-600 hover:underline">Mark all read</button>}
                      <button onClick={handleClearAll} className="p-1 rounded hover:bg-gray-100 text-gray-400 hover:text-red-500"><Trash2 size={14} /></button>
                    </div>
                  </div>
                  <div className="max-h-96 overflow-y-auto">
                    {notifications.length === 0 ? (
                      <div className="p-8 text-center text-sm text-gray-400">No notifications</div>
                    ) : (
                      notifications.map(n => (
                        <button key={n.id} onClick={() => handleNotifClick(n)} className={`w-full px-4 py-3 border-b border-gray-50 text-sm hover:bg-gray-50 text-left ${n.unread ? 'bg-blue-50/50' : ''}`}>
                          <div className="flex items-start gap-2">
                            {n.unread && <span className="w-2 h-2 bg-blue-500 rounded-full mt-1.5 flex-shrink-0"></span>}
                            <div className="flex-1">
                              <p className="text-gray-800">{n.msg}</p>
                              <p className="text-xs text-gray-400 mt-0.5">{n.time}</p>
                            </div>
                          </div>
                        </button>
                      ))
                    )}
                  </div>
                  {notifications.length > 0 && (
                    <button onClick={() => setShowNotifications(false)} className="w-full p-2 text-xs text-blue-600 hover:bg-gray-50 font-medium border-t border-gray-100">Close</button>
                  )}
                </div>
              )}
            </div>
            <div className="flex items-center gap-2 pl-3 border-l border-gray-200">
              <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-full flex items-center justify-center text-white text-xs font-bold">VP</div>
              <div className="hidden sm:block">
                <p className="text-sm font-medium text-gray-800">Vikram Patel</p>
                <p className="text-xs text-gray-500">Super Admin</p>
              </div>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 overflow-y-auto p-6">
          {children}
        </main>
      </div>
    </div>
  );
}
