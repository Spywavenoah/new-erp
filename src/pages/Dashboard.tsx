import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, AreaChart, Area
} from 'recharts';
import {
  Users, DollarSign, ShoppingCart, Package, TrendingUp,
  ArrowUpRight, ArrowDownRight, Clock, AlertTriangle, FileText, Headphones,
  Calendar, CheckCircle, IndianRupee, Bell
} from 'lucide-react';
import { revenueData, departmentData, salesPipelineData, employees, supportTickets, stockItems, salesOrders } from '../data/mockData';
import { useApp } from '../components/ui';

interface DashboardProps {
  onNavigate: (page: string) => void;
}

const COLORS = ['#3b82f6', '#8b5cf6', '#06b6d4', '#10b981', '#f59e0b', '#ef4444'];

export default function Dashboard({ onNavigate }: DashboardProps) {
  const { showToast, openModal } = useApp();
  const activeEmployees = employees.filter(e => e.status === 'Active').length;
  const totalRevenue = revenueData.reduce((s, d) => s + d.revenue, 0);
  const totalExpenses = revenueData.reduce((s, d) => s + d.expenses, 0);
  const openTickets = supportTickets.filter(t => t.status === 'Open' || t.status === 'Assigned').length;
  const lowStockItems = stockItems.filter(i => i.qty <= i.reorderLevel).length;
  const pendingOrders = salesOrders.filter(o => o.status !== 'Completed').length;

  const kpiCards = [
    { label: 'Total Revenue', value: `₹${(totalRevenue / 100000).toFixed(1)}L`, change: '+18.5%', up: true, icon: <DollarSign size={22} />, color: 'blue', page: 'accounting' },
    { label: 'Active Employees', value: activeEmployees.toString(), change: '+2 this month', up: true, icon: <Users size={22} />, color: 'green', page: 'hr-employees' },
    { label: 'Sales Orders', value: pendingOrders.toString(), change: '3 pending approval', up: false, icon: <ShoppingCart size={22} />, color: 'purple', page: 'selling-orders' },
    { label: 'Low Stock Items', value: lowStockItems.toString(), change: 'Needs reorder', up: false, icon: <Package size={22} />, color: 'amber', page: 'stock' },
    { label: 'Open Tickets', value: openTickets.toString(), change: '2 urgent', up: false, icon: <Headphones size={22} />, color: 'red', page: 'support' },
    { label: 'Net Profit', value: `₹${((totalRevenue - totalExpenses) / 100000).toFixed(1)}L`, change: '+24.3%', up: true, icon: <TrendingUp size={22} />, color: 'cyan', page: 'accounting' },
  ];

  const iconBgMap: Record<string, string> = {
    blue: 'bg-blue-100 text-blue-600',
    green: 'bg-emerald-100 text-emerald-600',
    purple: 'bg-purple-100 text-purple-600',
    amber: 'bg-amber-100 text-amber-600',
    red: 'bg-red-100 text-red-600',
    cyan: 'bg-cyan-100 text-cyan-600',
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
          <p className="text-sm text-gray-500 mt-1">Welcome back, Vikram! Here's your ERP overview.</p>
        </div>
        <div className="flex items-center gap-2">
          <button onClick={() => showToast('info', 'Report Generated', 'Dashboard report generated for Jan 1-26, 2024')} className="text-sm text-gray-600 bg-white px-3 py-2 rounded-lg border border-gray-200 hover:border-blue-500 flex items-center gap-2">
            <FileText size={14} /> Generate Report
          </button>
          <div className="flex items-center gap-2 text-sm text-gray-500 bg-white px-3 py-2 rounded-lg border border-gray-200">
            <Calendar size={14} />
            <span>Jan 1 - Jan 26, 2024</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
        {kpiCards.map((card, i) => (
          <button key={i} onClick={() => onNavigate(card.page)} className="bg-white rounded-xl p-4 border border-gray-200 hover:shadow-lg hover:border-gray-300 transition-all text-left group">
            <div className="flex items-center justify-between mb-3">
              <div className={`p-2 rounded-lg ${iconBgMap[card.color]}`}>{card.icon}</div>
              <span className={`flex items-center gap-0.5 text-xs font-medium ${card.up ? 'text-emerald-600' : 'text-red-600'}`}>
                {card.up ? <ArrowUpRight size={12} /> : <ArrowDownRight size={12} />}{card.change}
              </span>
            </div>
            <p className="text-2xl font-bold text-gray-900">{card.value}</p>
            <p className="text-xs text-gray-500 mt-1">{card.label}</p>
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white rounded-xl border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-6">
            <div><h3 className="font-semibold text-gray-900">Revenue vs Expenses</h3><p className="text-sm text-gray-500">Last 6 months comparison</p></div>
            <div className="flex items-center gap-4 text-xs">
              <span className="flex items-center gap-1.5"><span className="w-3 h-3 bg-blue-500 rounded-full"></span>Revenue</span>
              <span className="flex items-center gap-1.5"><span className="w-3 h-3 bg-red-400 rounded-full"></span>Expenses</span>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={280}>
            <AreaChart data={revenueData}>
              <defs>
                <linearGradient id="revenueGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.15} /><stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="expenseGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#f87171" stopOpacity={0.1} /><stop offset="95%" stopColor="#f87171" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis dataKey="month" tick={{ fontSize: 12 }} stroke="#cbd5e1" />
              <YAxis tick={{ fontSize: 12 }} stroke="#cbd5e1" tickFormatter={(v) => `₹${v / 100000}L`} />
              <Tooltip formatter={(value) => `₹${(Number(value) / 100000).toFixed(1)}L`} />
              <Area type="monotone" dataKey="revenue" stroke="#3b82f6" fill="url(#revenueGrad)" strokeWidth={2} />
              <Area type="monotone" dataKey="expenses" stroke="#f87171" fill="url(#expenseGrad)" strokeWidth={2} />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <div className="mb-4"><h3 className="font-semibold text-gray-900">Department Budget</h3><p className="text-sm text-gray-500">Budget allocation by department</p></div>
          <ResponsiveContainer width="100%" height={200}>
            <PieChart>
              <Pie data={departmentData} dataKey="budget" nameKey="name" cx="50%" cy="50%" innerRadius={55} outerRadius={85} paddingAngle={3}>
                {departmentData.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
              </Pie>
              <Tooltip formatter={(value) => `₹${(Number(value) / 100000).toFixed(1)}L`} />
            </PieChart>
          </ResponsiveContainer>
          <div className="grid grid-cols-2 gap-2 mt-2">
            {departmentData.map((d, i) => (
              <button key={i} onClick={() => showToast('info', d.name, `${d.employees} employees · Budget ₹${(d.budget / 100000).toFixed(1)}L`)} className="flex items-center gap-2 text-xs hover:bg-gray-50 rounded p-1">
                <span className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ backgroundColor: COLORS[i % COLORS.length] }}></span>
                <span className="text-gray-600 truncate">{d.name}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <div className="mb-4"><h3 className="font-semibold text-gray-900">Sales Pipeline</h3><p className="text-sm text-gray-500">Opportunities by stage</p></div>
          <ResponsiveContainer width="100%" height={240}>
            <BarChart data={salesPipelineData} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis type="number" tick={{ fontSize: 11 }} tickFormatter={(v) => `₹${v / 100000}L`} stroke="#cbd5e1" />
              <YAxis type="category" dataKey="stage" tick={{ fontSize: 11 }} width={90} stroke="#cbd5e1" />
              <Tooltip formatter={(value) => `₹${(Number(value) / 100000).toFixed(1)}L`} />
              <Bar dataKey="value" radius={[0, 4, 4, 0]}>
                {salesPipelineData.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <h3 className="font-semibold text-gray-900 mb-4">Recent Activities</h3>
          <div className="space-y-4">
            {[
              { icon: <CheckCircle size={16} className="text-emerald-500" />, text: 'SO-001 completed and delivered', time: '2 hours ago', action: () => onNavigate('selling-orders') },
              { icon: <FileText size={16} className="text-blue-500" />, text: 'Payroll Jan 2024 processing started', time: '3 hours ago', action: () => onNavigate('payroll-process') },
              { icon: <AlertTriangle size={16} className="text-amber-500" />, text: 'USB-C Hub below reorder level', time: '5 hours ago', action: () => onNavigate('stock') },
              { icon: <ShoppingCart size={16} className="text-purple-500" />, text: 'PO-002 authorized by Rahul', time: 'Yesterday', action: () => onNavigate('buying-orders') },
              { icon: <Users size={16} className="text-cyan-500" />, text: 'New candidate applied: Arjun Reddy', time: 'Yesterday', action: () => onNavigate('hr-recruitment') },
              { icon: <Headphones size={16} className="text-red-500" />, text: 'Urgent ticket from CloudNine', time: 'Yesterday', action: () => onNavigate('support') },
              { icon: <Clock size={16} className="text-gray-500" />, text: 'Meera Joshi on annual leave', time: '2 days ago', action: () => onNavigate('hr-leaves') },
            ].map((activity, i) => (
              <button key={i} onClick={activity.action} className="flex items-start gap-3 w-full text-left hover:bg-gray-50 rounded-lg p-2 -mx-2 transition-colors">
                <div className="mt-0.5">{activity.icon}</div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-gray-800">{activity.text}</p>
                  <p className="text-xs text-gray-400 mt-0.5">{activity.time}</p>
                </div>
              </button>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <h3 className="font-semibold text-gray-900 mb-4">Quick Actions</h3>
          <div className="grid grid-cols-2 gap-3">
            {[
              { label: 'New Sales Order', icon: <ShoppingCart size={18} />, color: 'bg-blue-50 text-blue-600 hover:bg-blue-100', page: 'selling-orders' },
              { label: 'Add Employee', icon: <Users size={18} />, color: 'bg-emerald-50 text-emerald-600 hover:bg-emerald-100', page: 'hr-employees' },
              { label: 'Create Invoice', icon: <FileText size={18} />, color: 'bg-purple-50 text-purple-600 hover:bg-purple-100', page: 'selling-invoices' },
              { label: 'Stock Entry', icon: <Package size={18} />, color: 'bg-amber-50 text-amber-600 hover:bg-amber-100', page: 'stock' },
              { label: 'New Ticket', icon: <Headphones size={18} />, color: 'bg-red-50 text-red-600 hover:bg-red-100', page: 'support' },
              { label: 'Journal Entry', icon: <IndianRupee size={18} />, color: 'bg-cyan-50 text-cyan-600 hover:bg-cyan-100', page: 'accounting' },
            ].map((action, i) => (
              <button key={i} onClick={() => { onNavigate(action.page); showToast('info', action.label, `Opening ${action.label.toLowerCase()} form...`); }} className={`flex flex-col items-center gap-2 p-4 rounded-xl ${action.color} transition-colors`}>
                {action.icon}
                <span className="text-xs font-medium">{action.label}</span>
              </button>
            ))}
          </div>

          <div className="mt-6 p-4 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl">
            <div className="flex items-center gap-2 mb-2"><TrendingUp size={16} className="text-blue-600" /><span className="text-sm font-semibold text-blue-900">Monthly Target</span></div>
            <div className="flex items-end justify-between mb-2">
              <span className="text-2xl font-bold text-blue-900">72%</span>
              <span className="text-xs text-blue-600">₹14.4L / ₹20L</span>
            </div>
            <div className="w-full bg-blue-200 rounded-full h-2"><div className="bg-blue-600 h-2 rounded-full transition-all" style={{ width: '72%' }}></div></div>
          </div>

          <button onClick={() => openModal({ title: 'All Notifications', size: 'md', content: <div className="space-y-2">{['PO-003 needs your authorization', 'Stock alert: USB-C Hub below reorder level', 'New urgent ticket from CloudNine', 'Rajesh applied for Sick Leave', 'Payroll processing started for Jan'].map((n, i) => <div key={i} className="p-3 bg-gray-50 rounded-lg flex items-start gap-2"><Bell size={14} className="text-blue-500 mt-0.5 flex-shrink-0" /><p className="text-sm text-gray-800">{n}</p></div>)}</div> })} className="w-full mt-4 py-2 text-sm text-blue-600 bg-blue-50 rounded-lg hover:bg-blue-100 font-medium">View All Notifications</button>
        </div>
      </div>
    </div>
  );
}
