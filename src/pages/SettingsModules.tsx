import { useState, useMemo } from 'react';
import { Search, Plus, Filter, Eye, Edit, ChevronLeft, ChevronRight, Key, Globe, Database, Mail, Bell, Printer, Palette, Lock, FileText, Wrench, Zap, HardDrive, Activity, ExternalLink, Trash2, Download, CreditCard, Phone, Cloud, BarChart3, MessageSquare, Calendar, CheckCircle2 } from 'lucide-react';
import { users, payrollPeriods, assets, workOrders, qualityInspections, webPages, systemHealth, auditLogs } from '../data/mockData';
import { useApp, exportToCSV, CustomFieldBuilder, ScheduledJobsManager, PrintTemplateEditor } from '../components/ui';

function StatusBadge({ status }: { status: string }) {
  const colors: Record<string, string> = {
    'Active': 'bg-emerald-100 text-emerald-700', 'Inactive': 'bg-gray-200 text-gray-500',
    'Processing': 'bg-amber-100 text-amber-700', 'Completed': 'bg-emerald-100 text-emerald-700',
    'Capitalized': 'bg-blue-100 text-blue-700', 'Partially Depreciated': 'bg-amber-100 text-amber-700',
    'Fully Depreciated': 'bg-gray-200 text-gray-500', 'In Progress': 'bg-blue-100 text-blue-700',
    'Approved': 'bg-emerald-100 text-emerald-700', 'Draft': 'bg-gray-100 text-gray-600',
    'Published': 'bg-emerald-100 text-emerald-700', 'Submitted': 'bg-blue-100 text-blue-700',
    'Installed': 'bg-emerald-100 text-emerald-700', 'Available': 'bg-blue-100 text-blue-700',
    'Connected': 'bg-emerald-100 text-emerald-700',
  };
  return <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${colors[status] || 'bg-gray-100 text-gray-600'}`}>{status}</span>;
}

function PageHeader({ title, subtitle, action, actionLabel = 'Add New' }: { title: string; subtitle: string; action?: () => void; actionLabel?: string }) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
      <div><h1 className="text-2xl font-bold text-gray-900">{title}</h1><p className="text-sm text-gray-500 mt-1">{subtitle}</p></div>
      <div className="flex items-center gap-2">
        {action && <button onClick={action} className="flex items-center gap-2 px-4 py-2 text-sm bg-blue-600 text-white rounded-lg hover:bg-blue-700"><Plus size={16} /> {actionLabel}</button>}
      </div>
    </div>
  );
}

function SearchBar({ placeholder = 'Search...', value, onChange, onExport }: { placeholder?: string; value: string; onChange: (v: string) => void; onExport?: () => void }) {
  return (
    <div className="flex items-center gap-3 mb-4">
      <div className="relative flex-1">
        <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
        <input type="text" value={value} onChange={e => onChange(e.target.value)} placeholder={placeholder} className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
      </div>
      <button className="flex items-center gap-2 px-3 py-2 text-sm border border-gray-300 rounded-lg hover:bg-gray-50"><Filter size={16} /> Filters</button>
      {onExport && <button onClick={onExport} className="flex items-center gap-2 px-3 py-2 text-sm border border-gray-300 rounded-lg hover:bg-gray-50"><Download size={16} /> Export</button>}
    </div>
  );
}

function Pagination({ total }: { total: number }) {
  const [page, setPage] = useState(1);
  const perPage = 10;
  const totalPages = Math.max(1, Math.ceil(total / perPage));
  return (
    <div className="flex items-center justify-between mt-4 pt-4 border-t border-gray-200">
      <p className="text-sm text-gray-500">Showing {Math.min((page - 1) * perPage + 1, total)}-{Math.min(page * perPage, total)} of {total} records</p>
      <div className="flex items-center gap-1">
        <button onClick={() => setPage(p => Math.max(1, p - 1))} className="p-2 rounded-lg border border-gray-300 hover:bg-gray-50 disabled:opacity-50" disabled={page === 1}><ChevronLeft size={16} /></button>
        {Array.from({ length: Math.min(totalPages, 5) }, (_, i) => i + 1).map(p => (
          <button key={p} onClick={() => setPage(p)} className={`px-3 py-2 rounded-lg text-sm ${p === page ? 'bg-blue-600 text-white' : 'border border-gray-300 hover:bg-gray-50'}`}>{p}</button>
        ))}
        <button onClick={() => setPage(p => Math.min(totalPages, p + 1))} className="p-2 rounded-lg border border-gray-300 hover:bg-gray-50 disabled:opacity-50" disabled={page === totalPages}><ChevronRight size={16} /></button>
      </div>
    </div>
  );
}

// =================== USERS & ACCESS ===================
function UsersModule() {
  const { showToast, openModal, confirm } = useApp();
  const [search, setSearch] = useState('');
  const permissions = ['View', 'Create', 'Edit', 'Delete', 'Authorize', 'Approve', 'Export', 'Import', 'Report'];
  const modules = ['HR', 'CRM', 'Selling', 'Buying', 'Stock', 'Accounting', 'Projects', 'Support', 'Payroll'];

  const filtered = search ? users.filter(u => u.name.toLowerCase().includes(search.toLowerCase()) || u.email.toLowerCase().includes(search.toLowerCase())) : users;

  const handleAddUser = () => {
    openModal({
      title: 'Add New User',
      size: 'lg',
      content: (
        <form onSubmit={e => { e.preventDefault(); showToast('success', 'User Created', 'New user has been added'); }} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div><label className="block text-sm font-medium text-gray-700 mb-1">First Name *</label><input required className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm" /></div>
            <div><label className="block text-sm font-medium text-gray-700 mb-1">Last Name *</label><input required className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm" /></div>
            <div><label className="block text-sm font-medium text-gray-700 mb-1">Email *</label><input type="email" required className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm" /></div>
            <div><label className="block text-sm font-medium text-gray-700 mb-1">Role *</label><select required className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"><option>Super Admin</option><option>Finance Manager</option><option>HR Manager</option><option>Sales Manager</option><option>Support Lead</option><option>Tech Lead</option></select></div>
            <div><label className="block text-sm font-medium text-gray-700 mb-1">Password *</label><input type="password" required className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm" /></div>
            <div className="flex items-end"><label className="flex items-center gap-2 text-sm"><input type="checkbox" className="rounded text-blue-600" /> Require password change on first login</label></div>
          </div>
          <button type="submit" className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 text-sm">Create User</button>
        </form>
      )
    });
  };

  return (
    <div>
      <PageHeader title="Users & Access Control" subtitle="Manage users, roles, and permissions" action={handleAddUser} actionLabel="Add User" />

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        <div className="bg-white rounded-xl border border-gray-200 p-4"><p className="text-sm text-gray-500">Total Users</p><p className="text-2xl font-bold text-gray-900 mt-1">{users.length}</p></div>
        <div className="bg-white rounded-xl border border-gray-200 p-4"><p className="text-sm text-gray-500">Active Users</p><p className="text-2xl font-bold text-emerald-600 mt-1">{users.filter(u => u.status === 'Active').length}</p></div>
        <div className="bg-white rounded-xl border border-gray-200 p-4"><p className="text-sm text-gray-500">Roles</p><p className="text-2xl font-bold text-blue-600 mt-1">6</p></div>
        <div className="bg-white rounded-xl border border-gray-200 p-4"><p className="text-sm text-gray-500">2FA Enabled</p><p className="text-2xl font-bold text-purple-600 mt-1">4</p></div>
      </div>

      <div className="bg-white rounded-xl border border-gray-200 overflow-hidden mb-6">
        <SearchBar placeholder="Search users..." value={search} onChange={setSearch} onExport={() => { exportToCSV('users.csv', ['Name', 'Email', 'Role', 'Status', 'Last Login'], filtered.map(u => [u.name, u.email, u.role, u.status, u.lastLogin])); showToast('success', 'Exported', 'Users exported'); }} />
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase">User</th>
                <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase">Role</th>
                <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase">Status</th>
                <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase">Last Login</th>
                <th className="text-right px-4 py-3 text-xs font-semibold text-gray-500 uppercase">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {filtered.map(u => (
                <tr key={u.id} className="hover:bg-gray-50">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 bg-gradient-to-br from-blue-400 to-indigo-500 rounded-full flex items-center justify-center text-white text-xs font-bold">{u.name.split(' ').map(n => n[0]).join('')}</div>
                      <div><p className="text-sm font-medium text-gray-900">{u.name}</p><p className="text-xs text-gray-500">{u.email}</p></div>
                    </div>
                  </td>
                  <td className="px-4 py-3"><span className="px-2.5 py-1 bg-indigo-100 text-indigo-700 rounded-full text-xs font-medium">{u.role}</span></td>
                  <td className="px-4 py-3"><StatusBadge status={u.status} /></td>
                  <td className="px-4 py-3 text-sm text-gray-500">{u.lastLogin}</td>
                  <td className="px-4 py-3 text-right">
                    <div className="flex items-center justify-end gap-1">
                      <button onClick={() => openModal({ title: u.name, size: 'md', content: <div className="space-y-2"><p className="text-sm"><strong>Email:</strong> {u.email}</p><p className="text-sm"><strong>Role:</strong> {u.role}</p><p className="text-sm"><strong>Status:</strong> {u.status}</p><p className="text-sm"><strong>Last Login:</strong> {u.lastLogin}</p></div> })} className="p-1.5 rounded-lg hover:bg-gray-100 text-gray-500"><Eye size={15} /></button>
                      <button onClick={() => showToast('info', 'Edit User', `Editing ${u.name}...`)} className="p-1.5 rounded-lg hover:bg-gray-100 text-gray-500"><Edit size={15} /></button>
                      <button onClick={() => showToast('info', 'Reset Password', `Password reset link sent to ${u.email}`)} className="p-1.5 rounded-lg hover:bg-gray-100 text-gray-500"><Key size={15} /></button>
                      <button onClick={() => confirm({ title: 'Deactivate User?', message: `Are you sure you want to deactivate ${u.name}?`, variant: 'danger', onConfirm: () => showToast('success', 'User Deactivated', `${u.name} has been deactivated`) })} className="p-1.5 rounded-lg hover:bg-red-50 text-red-500"><Trash2 size={15} /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <Pagination total={filtered.length} />
      </div>

      <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
        <div className="px-4 py-3 border-b border-gray-200 font-semibold text-gray-900">Permission Matrix — Super Admin Role</div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase w-32">Module</th>
                {permissions.map(p => <th key={p} className="text-center px-2 py-3 text-xs font-semibold text-gray-500 uppercase">{p}</th>)}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {modules.map(m => (
                <tr key={m} className="hover:bg-gray-50">
                  <td className="px-4 py-2.5 text-sm font-medium text-gray-900">{m}</td>
                  {permissions.map(p => (
                    <td key={p} className="text-center px-2 py-2.5">
                      <input type="checkbox" defaultChecked className="w-4 h-4 text-blue-600 rounded border-gray-300 focus:ring-blue-500" />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

// =================== PAYROLL ===================
function PayrollModule() {
  const { showToast, confirm, openModal } = useApp();
  return (
    <div>
      <PageHeader title="Payroll Processing" subtitle="Manage salary structures, payroll periods, and payslips" action={() => openModal({ title: 'Process Payroll', size: 'md', content: <form onSubmit={e => { e.preventDefault(); showToast('success', 'Payroll Processed', 'Payroll processing started for selected period'); }} className="space-y-4"><div><label className="block text-sm font-medium text-gray-700 mb-1">Select Period</label><select className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"><option>January 2024</option><option>February 2024</option></select></div><button type="submit" className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 text-sm">Start Processing</button></form> })} actionLabel="Process Payroll" />

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        <div className="bg-white rounded-xl border border-gray-200 p-4"><p className="text-sm text-gray-500">Current Period</p><p className="text-2xl font-bold text-blue-600 mt-1">Jan 2024</p></div>
        <div className="bg-white rounded-xl border border-gray-200 p-4"><p className="text-sm text-gray-500">Total Payroll</p><p className="text-2xl font-bold text-gray-900 mt-1">₹18.5L</p></div>
        <div className="bg-white rounded-xl border border-gray-200 p-4"><p className="text-sm text-gray-500">Employees</p><p className="text-2xl font-bold text-emerald-600 mt-1">12</p></div>
        <div className="bg-white rounded-xl border border-gray-200 p-4"><p className="text-sm text-gray-500">Avg Salary</p><p className="text-2xl font-bold text-purple-600 mt-1">₹1.54L</p></div>
      </div>

      <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
        <div className="px-4 py-3 border-b border-gray-200 font-semibold text-gray-900 flex items-center justify-between">
          <span>Payroll Periods</span>
          <button onClick={() => { exportToCSV('payroll.csv', ['Period', 'Duration', 'Employees', 'Total Amount', 'Status'], payrollPeriods.map(p => [p.name, p.period, p.employees, p.totalAmount, p.status])); showToast('success', 'Exported', 'Payroll data exported'); }} className="text-xs text-blue-600 hover:underline flex items-center gap-1"><Download size={12} /> Export</button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase">Period</th>
                <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase">Duration</th>
                <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase">Pay Date</th>
                <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase">Employees</th>
                <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase">Total Amount</th>
                <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase">Status</th>
                <th className="text-right px-4 py-3 text-xs font-semibold text-gray-500 uppercase">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {payrollPeriods.map(p => (
                <tr key={p.id} className="hover:bg-gray-50">
                  <td className="px-4 py-3 text-sm font-medium text-gray-900">{p.name}</td>
                  <td className="px-4 py-3 text-sm text-gray-600">{p.period}</td>
                  <td className="px-4 py-3 text-sm text-gray-500">{p.payDate}</td>
                  <td className="px-4 py-3 text-sm text-gray-900 font-medium">{p.employees}</td>
                  <td className="px-4 py-3 text-sm font-semibold text-gray-900">₹{(p.totalAmount / 100000).toFixed(1)}L</td>
                  <td className="px-4 py-3"><StatusBadge status={p.status} /></td>
                  <td className="px-4 py-3 text-right">
                    <div className="flex items-center justify-end gap-1">
                      <button onClick={() => openModal({ title: p.name, size: 'md', content: <div className="space-y-2"><p className="text-sm"><strong>Duration:</strong> {p.period}</p><p className="text-sm"><strong>Pay Date:</strong> {p.payDate}</p><p className="text-sm"><strong>Employees:</strong> {p.employees}</p><p className="text-sm"><strong>Total:</strong> ₹{p.totalAmount.toLocaleString()}</p></div> })} className="p-1.5 rounded-lg hover:bg-gray-100 text-gray-500"><Eye size={15} /></button>
                      {p.status === 'Processing' && <button onClick={() => confirm({ title: 'Approve Payroll', message: `Approve payroll for ${p.name} (₹${(p.totalAmount / 100000).toFixed(1)}L)?`, onConfirm: () => showToast('success', 'Payroll Approved', `${p.name} payroll has been approved`) })} className="px-3 py-1 text-xs bg-emerald-600 text-white rounded-lg hover:bg-emerald-700">Approve</button>}
                      {p.status === 'Completed' && <button onClick={() => showToast('info', 'Payslips', `Sending payslips for ${p.name}...`)} className="px-3 py-1 text-xs bg-blue-600 text-white rounded-lg hover:bg-blue-700">Send Payslips</button>}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

// =================== ASSETS ===================
function AssetsModule() {
  const { showToast, openModal } = useApp();
  const totalValue = assets.reduce((s, a) => s + a.currentValue, 0);

  return (
    <div>
      <PageHeader title="Fixed Assets" subtitle="Manage asset lifecycle, depreciation, and maintenance" action={() => openModal({ title: 'Add New Asset', size: 'lg', content: <form onSubmit={e => { e.preventDefault(); showToast('success', 'Asset Added', 'New asset has been registered'); }} className="space-y-4"><div className="grid grid-cols-2 gap-4"><div><label className="block text-sm font-medium text-gray-700 mb-1">Asset Name *</label><input required className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm" /></div><div><label className="block text-sm font-medium text-gray-700 mb-1">Category *</label><select className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"><option>IT Equipment</option><option>Furniture</option><option>Vehicle</option><option>Equipment</option></select></div><div><label className="block text-sm font-medium text-gray-700 mb-1">Purchase Date</label><input type="date" className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm" /></div><div><label className="block text-sm font-medium text-gray-700 mb-1">Gross Value (₹)</label><input type="number" className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm" /></div></div><button type="submit" className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 text-sm">Register Asset</button></form> })} actionLabel="Add Asset" />

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        <div className="bg-white rounded-xl border border-gray-200 p-4"><p className="text-sm text-gray-500">Total Assets</p><p className="text-2xl font-bold text-gray-900 mt-1">{assets.length}</p></div>
        <div className="bg-white rounded-xl border border-gray-200 p-4"><p className="text-sm text-gray-500">Current Value</p><p className="text-2xl font-bold text-blue-600 mt-1">₹{(totalValue / 100000).toFixed(1)}L</p></div>
        <div className="bg-white rounded-xl border border-gray-200 p-4"><p className="text-sm text-gray-500">Depreciation (YTD)</p><p className="text-2xl font-bold text-amber-600 mt-1">₹6.7L</p></div>
        <div className="bg-white rounded-xl border border-gray-200 p-4"><p className="text-sm text-gray-500">Maintenance Due</p><p className="text-2xl font-bold text-red-600 mt-1">2</p></div>
      </div>

      <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase">Asset</th>
                <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase">Category</th>
                <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase">Purchase</th>
                <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase">Gross Value</th>
                <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase">Current Value</th>
                <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase">Location</th>
                <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase">Status</th>
                <th className="text-right px-4 py-3 text-xs font-semibold text-gray-500 uppercase">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {assets.map(a => (
                <tr key={a.id} className="hover:bg-gray-50">
                  <td className="px-4 py-3"><p className="text-sm font-medium text-gray-900">{a.name}</p><p className="text-xs text-gray-500">{a.code}</p></td>
                  <td className="px-4 py-3 text-sm text-gray-600">{a.category}</td>
                  <td className="px-4 py-3 text-sm text-gray-500">{a.purchaseDate}</td>
                  <td className="px-4 py-3 text-sm text-gray-600">₹{(a.value / 100000).toFixed(1)}L</td>
                  <td className="px-4 py-3 text-sm font-semibold text-gray-900">₹{(a.currentValue / 100000).toFixed(1)}L</td>
                  <td className="px-4 py-3 text-sm text-gray-600">{a.location}</td>
                  <td className="px-4 py-3"><StatusBadge status={a.status} /></td>
                  <td className="px-4 py-3 text-right">
                    <div className="flex items-center justify-end gap-1">
                      <button onClick={() => openModal({ title: a.name, size: 'md', content: <div className="space-y-2"><p className="text-sm"><strong>Code:</strong> {a.code}</p><p className="text-sm"><strong>Category:</strong> {a.category}</p><p className="text-sm"><strong>Purchase:</strong> {a.purchaseDate}</p><p className="text-sm"><strong>Gross Value:</strong> ₹{a.value.toLocaleString()}</p><p className="text-sm"><strong>Current Value:</strong> ₹{a.currentValue.toLocaleString()}</p><p className="text-sm"><strong>Location:</strong> {a.location}</p></div> })} className="p-1.5 rounded-lg hover:bg-gray-100 text-gray-500"><Eye size={15} /></button>
                      <button onClick={() => showToast('info', 'Depreciation', `Calculating depreciation for ${a.name}...`)} className="px-2 py-1 text-xs bg-amber-50 text-amber-700 rounded hover:bg-amber-100">Depreciate</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <Pagination total={assets.length} />
      </div>
    </div>
  );
}

// =================== MANUFACTURING ===================
function ManufacturingModule() {
  const { showToast, openModal, confirm } = useApp();
  const [view, setView] = useState<'workorders' | 'quality'>('workorders');
  const [orders, setOrders] = useState(workOrders);
  const [inspections, setInspections] = useState(qualityInspections);

  const handleComplete = (wo: typeof workOrders[0]) => {
    confirm({ title: 'Complete Work Order', message: `Mark ${wo.id} as completed?`, onConfirm: () => { setOrders(prev => prev.map(x => x.id === wo.id ? { ...x, status: 'Completed', produced: x.qty } : x)); showToast('success', 'Work Order Completed', `${wo.id} marked as completed`); } });
  };

  return (
    <div>
      <PageHeader title="Manufacturing" subtitle="Work orders, BOM, routing, and quality control" action={() => openModal({ title: 'New Work Order', size: 'lg', content: <form onSubmit={e => { e.preventDefault(); showToast('success', 'WO Created', 'New work order created'); }} className="space-y-4"><div className="grid grid-cols-2 gap-4"><div><label className="block text-sm font-medium text-gray-700 mb-1">Item *</label><input required className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm" /></div><div><label className="block text-sm font-medium text-gray-700 mb-1">Quantity *</label><input type="number" required className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm" /></div><div><label className="block text-sm font-medium text-gray-700 mb-1">Start Date</label><input type="date" className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm" /></div><div><label className="block text-sm font-medium text-gray-700 mb-1">End Date</label><input type="date" className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm" /></div></div><button type="submit" className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 text-sm">Create Work Order</button></form> })} actionLabel="New Work Order" />

      <div className="flex items-center gap-1 bg-gray-100 rounded-lg p-1 mb-6 w-fit">
        {(['workorders', 'quality'] as const).map(v => (
          <button key={v} onClick={() => setView(v)} className={`px-4 py-2 text-sm rounded-md transition-colors ${view === v ? 'bg-white shadow text-gray-900 font-medium' : 'text-gray-600'}`}>
            {v === 'workorders' ? 'Work Orders' : 'Quality Inspections'}
          </button>
        ))}
      </div>

      {view === 'workorders' && (
        <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase">WO #</th>
                  <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase">Item</th>
                  <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase">Qty</th>
                  <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase">Produced</th>
                  <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase">Progress</th>
                  <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase">Period</th>
                  <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase">Status</th>
                  <th className="text-right px-4 py-3 text-xs font-semibold text-gray-500 uppercase">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {orders.map(wo => (
                  <tr key={wo.id} className="hover:bg-gray-50">
                    <td className="px-4 py-3 text-sm font-mono font-medium text-blue-600">{wo.id}</td>
                    <td className="px-4 py-3 text-sm font-medium text-gray-900">{wo.item}</td>
                    <td className="px-4 py-3 text-sm text-gray-600">{wo.qty}</td>
                    <td className="px-4 py-3 text-sm font-semibold text-gray-900">{wo.produced}</td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <div className="w-20 bg-gray-200 rounded-full h-2"><div className="bg-blue-500 h-2 rounded-full" style={{ width: `${(wo.produced / wo.qty) * 100}%` }}></div></div>
                        <span className="text-xs text-gray-600">{Math.round((wo.produced / wo.qty) * 100)}%</span>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-sm text-gray-500">{wo.startDate} → {wo.endDate}</td>
                    <td className="px-4 py-3"><StatusBadge status={wo.status} /></td>
                    <td className="px-4 py-3 text-right">
                      <div className="flex items-center justify-end gap-1">
                        {wo.status === 'In Progress' && <button onClick={() => handleComplete(wo)} className="px-2 py-1 text-xs bg-emerald-600 text-white rounded hover:bg-emerald-700">Complete</button>}
                        <button onClick={() => openModal({ title: wo.id, size: 'md', content: <div className="space-y-2"><p className="text-sm"><strong>Item:</strong> {wo.item}</p><p className="text-sm"><strong>Quantity:</strong> {wo.qty}</p><p className="text-sm"><strong>Produced:</strong> {wo.produced}</p><p className="text-sm"><strong>Period:</strong> {wo.startDate} → {wo.endDate}</p></div> })} className="p-1.5 rounded-lg hover:bg-gray-100 text-gray-500"><Eye size={15} /></button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {view === 'quality' && (
        <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase">Inspection #</th>
                  <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase">Reference</th>
                  <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase">Type</th>
                  <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase">Item</th>
                  <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase">Date</th>
                  <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase">Accepted</th>
                  <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase">Rejected</th>
                  <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase">Status</th>
                  <th className="text-right px-4 py-3 text-xs font-semibold text-gray-500 uppercase">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {inspections.map(qi => (
                  <tr key={qi.id} className="hover:bg-gray-50">
                    <td className="px-4 py-3 text-sm font-mono font-medium text-blue-600">{qi.id}</td>
                    <td className="px-4 py-3 text-sm text-gray-600">{qi.reference}</td>
                    <td className="px-4 py-3 text-sm text-gray-600">{qi.type}</td>
                    <td className="px-4 py-3 text-sm font-medium text-gray-900">{qi.item}</td>
                    <td className="px-4 py-3 text-sm text-gray-500">{qi.date}</td>
                    <td className="px-4 py-3 text-sm text-emerald-600 font-medium">{qi.accepted}</td>
                    <td className="px-4 py-3 text-sm text-red-600 font-medium">{qi.rejected}</td>
                    <td className="px-4 py-3"><StatusBadge status={qi.status} /></td>
                    <td className="px-4 py-3 text-right">
                      <div className="flex items-center justify-end gap-1">
                        {qi.status === 'Submitted' && <button onClick={() => { setInspections(prev => prev.map(x => x.id === qi.id ? { ...x, status: 'Completed' } : x)); showToast('success', 'Inspection Completed', `${qi.id} has been completed`); }} className="px-2 py-1 text-xs bg-emerald-600 text-white rounded hover:bg-emerald-700">Complete</button>}
                        <button onClick={() => openModal({ title: qi.id, size: 'md', content: <div className="space-y-2"><p className="text-sm"><strong>Reference:</strong> {qi.reference}</p><p className="text-sm"><strong>Type:</strong> {qi.type}</p><p className="text-sm"><strong>Item:</strong> {qi.item}</p><p className="text-sm"><strong>Accepted:</strong> {qi.accepted}</p><p className="text-sm"><strong>Rejected:</strong> {qi.rejected}</p></div> })} className="p-1.5 rounded-lg hover:bg-gray-100 text-gray-500"><Eye size={15} /></button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}

// =================== WEBSITE ===================
function WebsiteModule() {
  const { showToast, openModal, confirm } = useApp();
  return (
    <div>
      <PageHeader title="Website (CMS)" subtitle="Manage web pages, blogs, menus, and forms" action={() => openModal({ title: 'New Web Page', size: 'lg', content: <form onSubmit={e => { e.preventDefault(); showToast('success', 'Page Created', 'New page created as draft'); }} className="space-y-4"><div><label className="block text-sm font-medium text-gray-700 mb-1">Title *</label><input required className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm" /></div><div><label className="block text-sm font-medium text-gray-700 mb-1">Slug</label><input className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm" /></div><div><label className="block text-sm font-medium text-gray-700 mb-1">Content</label><textarea rows={6} className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm font-mono"></textarea></div><button type="submit" className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 text-sm">Create Page</button></form> })} actionLabel="New Page" />

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        <div className="bg-white rounded-xl border border-gray-200 p-4"><p className="text-sm text-gray-500">Total Pages</p><p className="text-2xl font-bold text-gray-900 mt-1">{webPages.length}</p></div>
        <div className="bg-white rounded-xl border border-gray-200 p-4"><p className="text-sm text-gray-500">Published</p><p className="text-2xl font-bold text-emerald-600 mt-1">{webPages.filter(p => p.status === 'Published').length}</p></div>
        <div className="bg-white rounded-xl border border-gray-200 p-4"><p className="text-sm text-gray-500">Blog Posts</p><p className="text-2xl font-bold text-blue-600 mt-1">12</p></div>
        <div className="bg-white rounded-xl border border-gray-200 p-4"><p className="text-sm text-gray-500">Form Submissions</p><p className="text-2xl font-bold text-purple-600 mt-1">48</p></div>
      </div>

      <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase">Title</th>
                <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase">Slug</th>
                <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase">Template</th>
                <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase">Status</th>
                <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase">Modified</th>
                <th className="text-right px-4 py-3 text-xs font-semibold text-gray-500 uppercase">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {webPages.map(p => (
                <tr key={p.id} className="hover:bg-gray-50">
                  <td className="px-4 py-3 text-sm font-medium text-gray-900">{p.title}</td>
                  <td className="px-4 py-3 text-sm font-mono text-gray-500">{p.slug}</td>
                  <td className="px-4 py-3 text-sm text-gray-600">{p.template}</td>
                  <td className="px-4 py-3"><StatusBadge status={p.status} /></td>
                  <td className="px-4 py-3 text-sm text-gray-500">{p.lastModified}</td>
                  <td className="px-4 py-3 text-right">
                    <div className="flex items-center justify-end gap-1">
                      {p.status === 'Published' && <button onClick={() => { window.open('#', '_blank'); showToast('info', 'Preview', `Opening preview for ${p.title}`); }} className="p-1.5 rounded-lg hover:bg-gray-100 text-gray-500"><Globe size={15} /></button>}
                      <button onClick={() => showToast('info', 'Edit Page', `Editing ${p.title}...`)} className="p-1.5 rounded-lg hover:bg-gray-100 text-gray-500"><Edit size={15} /></button>
                      {p.status === 'Draft' && <button onClick={() => confirm({ title: 'Publish Page?', message: `Publish "${p.title}" to the website?`, onConfirm: () => showToast('success', 'Published', `${p.title} is now live`) })} className="px-2 py-1 text-xs bg-emerald-600 text-white rounded hover:bg-emerald-700">Publish</button>}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

// =================== TOOLS ===================
function ToolsModule() {
  const { showToast, openModal, confirm } = useApp();
  const [showCustomFields, setShowCustomFields] = useState(false);
  const [showScheduledJobs, setShowScheduledJobs] = useState(false);
  return (
    <div>
      <PageHeader title="Tools" subtitle="Data import/export, backups, system logs, and utilities" />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
        {[
          { icon: <Database size={24} />, title: 'Data Import', desc: 'Import data from CSV/Excel', color: 'text-blue-600 bg-blue-50 border-blue-200', action: () => openModal({ title: 'Import Data', size: 'lg', content: <form onSubmit={e => { e.preventDefault(); showToast('success', 'Import Started', 'Data import processing...'); }} className="space-y-4"><div><label className="block text-sm font-medium text-gray-700 mb-1">Module *</label><select className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"><option>Employees</option><option>Customers</option><option>Items</option></select></div><div><label className="block text-sm font-medium text-gray-700 mb-1">File *</label><input type="file" accept=".csv,.xlsx" className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm" /></div><button type="submit" className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 text-sm">Start Import</button></form> }) },
          { icon: <Download size={24} />, title: 'Data Export', desc: 'Export records to Excel/PDF', color: 'text-emerald-600 bg-emerald-50 border-emerald-200', action: () => openModal({ title: 'Export Data', size: 'md', content: <form onSubmit={e => { e.preventDefault(); showToast('success', 'Export Started', 'Your export will be ready shortly'); }} className="space-y-4"><div><label className="block text-sm font-medium text-gray-700 mb-1">Module *</label><select className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"><option>Employees</option><option>Customers</option><option>Items</option><option>Sales Orders</option></select></div><div><label className="block text-sm font-medium text-gray-700 mb-1">Format</label><select className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"><option>CSV</option><option>Excel</option><option>PDF</option></select></div><button type="submit" className="px-4 py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 text-sm">Export</button></form> }) },
          { icon: <Edit size={24} />, title: 'Bulk Update', desc: 'Mass update records', color: 'text-purple-600 bg-purple-50 border-purple-200', action: () => showToast('info', 'Bulk Update', 'Opening bulk update wizard...') },
          { icon: <HardDrive size={24} />, title: 'Backup & Restore', desc: 'System backup management', color: 'text-amber-600 bg-amber-50 border-amber-200', action: () => confirm({ title: 'Create Backup', message: 'Create a full system backup now?', onConfirm: () => showToast('success', 'Backup Created', 'System backup created successfully') }) },
          { icon: <Zap size={24} />, title: 'Scheduled Jobs', desc: 'Cron job scheduler', color: 'text-cyan-600 bg-cyan-50 border-cyan-200', action: () => setShowScheduledJobs(true) },
          { icon: <Mail size={24} />, title: 'Email Queue', desc: 'Monitor email queue', color: 'text-red-600 bg-red-50 border-red-200', action: () => showToast('info', 'Email Queue', `${systemHealth.emailQueue} emails in queue`) },
          { icon: <FileText size={24} />, title: 'System Logs', desc: 'View system logs', color: 'text-indigo-600 bg-indigo-50 border-indigo-200', action: () => openModal({ title: 'System Logs', size: 'xl', content: <div className="space-y-2 max-h-96 overflow-y-auto">{auditLogs.map(log => <div key={log.id} className="p-3 bg-gray-50 rounded-lg text-xs"><div className="flex items-center gap-2 mb-1"><span className="px-2 py-0.5 bg-blue-100 text-blue-700 rounded">{log.action}</span><span className="font-mono text-gray-500">{log.time}</span></div><p><strong>{log.user}</strong> {log.action} in <strong>{log.module}</strong> ({log.record}) from {log.ip}</p></div>)}</div> }) },
          { icon: <Wrench size={24} />, title: 'Custom Fields', desc: 'Add custom fields', color: 'text-gray-600 bg-gray-50 border-gray-200', action: () => setShowCustomFields(true) },
          { icon: <Trash2 size={24} />, title: 'Recycle Bin', desc: 'Restore deleted records', color: 'text-orange-600 bg-orange-50 border-orange-200', action: () => showToast('info', 'Recycle Bin', '3 items available for restoration') },
        ].map((tool, i) => (
          <button key={i} onClick={tool.action} className={`rounded-xl border p-5 ${tool.color} hover:shadow-lg transition-all text-left`}>
            <div className="mb-3">{tool.icon}</div>
            <h3 className="text-sm font-semibold text-gray-900">{tool.title}</h3>
            <p className="text-xs text-gray-600 mt-1">{tool.desc}</p>
          </button>
        ))}
      </div>

      <div className="bg-white rounded-xl border border-gray-200 p-6 mb-6">
        <h3 className="font-semibold text-gray-900 mb-4 flex items-center gap-2"><Activity size={18} /> System Health</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { label: 'CPU Usage', value: systemHealth.cpu, color: 'bg-blue-500' },
            { label: 'Memory', value: systemHealth.memory, color: 'bg-purple-500' },
            { label: 'Disk Space', value: systemHealth.disk, color: 'bg-amber-500' },
            { label: 'DB Uptime', value: systemHealth.database, color: 'bg-emerald-500' },
          ].map(m => (
            <div key={m.label}>
              <div className="flex items-center justify-between mb-1"><span className="text-xs text-gray-500">{m.label}</span><span className="text-xs font-semibold text-gray-900">{m.value}%</span></div>
              <div className="w-full bg-gray-200 rounded-full h-2"><div className={`h-2 rounded-full ${m.color}`} style={{ width: `${m.value}%` }}></div></div>
            </div>
          ))}
        </div>
        <div className="grid grid-cols-3 gap-4 mt-4 pt-4 border-t border-gray-100">
          <div className="text-center"><p className="text-xs text-gray-500">Uptime</p><p className="text-sm font-semibold text-gray-900">{systemHealth.uptime}</p></div>
          <div className="text-center"><p className="text-xs text-gray-500">Active Users</p><p className="text-sm font-semibold text-gray-900">{systemHealth.activeUsers}</p></div>
          <div className="text-center"><p className="text-xs text-gray-500">Queue Size</p><p className="text-sm font-semibold text-gray-900">{systemHealth.queueSize}</p></div>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
        <div className="px-4 py-3 border-b border-gray-200 font-semibold text-gray-900">Recent Audit Logs</div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase">User</th>
                <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase">Action</th>
                <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase">Module</th>
                <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase">Record</th>
                <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase">Time</th>
                <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase">IP Address</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {auditLogs.map(log => (
                <tr key={log.id} className="hover:bg-gray-50">
                  <td className="px-4 py-3 text-sm text-gray-900 font-medium">{log.user}</td>
                  <td className="px-4 py-3"><span className="px-2 py-0.5 bg-blue-100 text-blue-700 rounded text-xs font-medium">{log.action}</span></td>
                  <td className="px-4 py-3 text-sm text-gray-600">{log.module}</td>
                  <td className="px-4 py-3 text-sm font-mono text-gray-700">{log.record}</td>
                  <td className="px-4 py-3 text-sm text-gray-500">{log.time}</td>
                  <td className="px-4 py-3 text-sm font-mono text-gray-500">{log.ip}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      {showCustomFields && <CustomFieldBuilder onClose={() => setShowCustomFields(false)} />}
      {showScheduledJobs && <ScheduledJobsManager onClose={() => setShowScheduledJobs(false)} />}
    </div>
  );
}

// =================== SETTINGS ===================
function SettingsModule() {
  const { showToast } = useApp();
  const [tab, setTab] = useState('general');
  const tabs = [
    { id: 'general', label: 'General', icon: <Globe size={16} /> },
    { id: 'email', label: 'Email', icon: <Mail size={16} /> },
    { id: 'security', label: 'Security', icon: <Lock size={16} /> },
    { id: 'print', label: 'Print', icon: <Printer size={16} /> },
    { id: 'appearance', label: 'Appearance', icon: <Palette size={16} /> },
    { id: 'notifications', label: 'Notifications', icon: <Bell size={16} /> },
  ];

  return (
    <div>
      <PageHeader title="Settings" subtitle="System configuration, numbering series, and localization" />

      <div className="flex items-center gap-1 bg-gray-100 rounded-lg p-1 mb-6 overflow-x-auto">
        {tabs.map(t => (
          <button key={t.id} onClick={() => setTab(t.id)} className={`flex items-center gap-2 px-4 py-2 text-sm rounded-md transition-colors whitespace-nowrap ${tab === t.id ? 'bg-white shadow text-gray-900 font-medium' : 'text-gray-600'}`}>
            {t.icon} {t.label}
          </button>
        ))}
      </div>

      <div className="bg-white rounded-xl border border-gray-200 p-6">
        {tab === 'general' && (
          <form onSubmit={e => { e.preventDefault(); showToast('success', 'Settings Saved', 'General settings updated successfully'); }} className="space-y-6 max-w-2xl">
            <h3 className="font-semibold text-gray-900">General Settings</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div><label className="block text-sm font-medium text-gray-700 mb-1">Company Name</label><input type="text" defaultValue="ASuit Technologies Pvt Ltd" className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none" /></div>
              <div><label className="block text-sm font-medium text-gray-700 mb-1">System Name</label><input type="text" defaultValue="ASuit ERP" className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none" /></div>
              <div><label className="block text-sm font-medium text-gray-700 mb-1">Country</label><select defaultValue="IN" className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"><option value="IN">India</option><option value="US">United States</option><option value="UK">United Kingdom</option></select></div>
              <div><label className="block text-sm font-medium text-gray-700 mb-1">Timezone</label><select defaultValue="IST" className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"><option value="IST">IST (UTC+5:30)</option><option value="EST">EST (UTC-5:00)</option></select></div>
              <div><label className="block text-sm font-medium text-gray-700 mb-1">Date Format</label><select className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"><option>DD-MM-YYYY</option><option>MM-DD-YYYY</option><option>YYYY-MM-DD</option></select></div>
              <div><label className="block text-sm font-medium text-gray-700 mb-1">Currency</label><select defaultValue="INR" className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"><option value="INR">₹ INR</option><option value="USD">$ USD</option><option value="EUR">€ EUR</option></select></div>
            </div>
            <div className="pt-4 border-t border-gray-200"><button type="submit" className="px-6 py-2 bg-blue-600 text-white rounded-lg text-sm hover:bg-blue-700">Save Settings</button></div>
          </form>
        )}

        {tab === 'email' && (
          <form onSubmit={e => { e.preventDefault(); showToast('success', 'Email Settings Saved', 'Email configuration updated'); }} className="space-y-6 max-w-2xl">
            <h3 className="font-semibold text-gray-900">Email Configuration</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div><label className="block text-sm font-medium text-gray-700 mb-1">SMTP Host</label><input type="text" defaultValue="smtp.gmail.com" className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm" /></div>
              <div><label className="block text-sm font-medium text-gray-700 mb-1">SMTP Port</label><input type="text" defaultValue="587" className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm" /></div>
              <div><label className="block text-sm font-medium text-gray-700 mb-1">Email Address</label><input type="text" defaultValue="noreply@asuit.com" className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm" /></div>
              <div><label className="block text-sm font-medium text-gray-700 mb-1">Display Name</label><input type="text" defaultValue="ASuit ERP" className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm" /></div>
            </div>
            <div className="flex items-center gap-3 pt-4 border-t border-gray-200">
              <button type="submit" className="px-6 py-2 bg-blue-600 text-white rounded-lg text-sm hover:bg-blue-700">Save</button>
              <button type="button" onClick={() => showToast('info', 'Testing Connection', 'Sending test email...')} className="px-6 py-2 border border-gray-300 rounded-lg text-sm hover:bg-gray-50">Test Connection</button>
            </div>
          </form>
        )}

        {tab === 'security' && (
          <div className="space-y-6 max-w-2xl">
            <h3 className="font-semibold text-gray-900">Security Settings</h3>
            <div className="space-y-4">
              {[
                { title: 'Two-Factor Authentication', desc: 'Require 2FA for all users', default: true },
                { title: 'Password Expiry', desc: 'Force password change every 90 days', default: true },
                { title: 'Session Timeout', desc: 'Auto logout after 30 minutes of inactivity', default: false },
                { title: 'IP Whitelisting', desc: 'Restrict access to specific IP addresses', default: false },
              ].map((setting, i) => (
                <div key={i} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                  <div><p className="text-sm font-medium text-gray-900">{setting.title}</p><p className="text-xs text-gray-500">{setting.desc}</p></div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input type="checkbox" className="sr-only peer" defaultChecked={setting.default} onChange={e => showToast('success', 'Setting Updated', `${setting.title} ${e.target.checked ? 'enabled' : 'disabled'}`)} />
                    <div className="w-11 h-6 bg-gray-200 peer-focus:ring-4 peer-focus:ring-blue-100 rounded-full peer peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                  </label>
                </div>
              ))}
            </div>
          </div>
        )}

        {tab === 'appearance' && (
          <form onSubmit={e => { e.preventDefault(); showToast('success', 'Appearance Saved', 'Appearance settings updated'); }} className="space-y-6 max-w-2xl">
            <h3 className="font-semibold text-gray-900">Appearance Settings</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div><label className="block text-sm font-medium text-gray-700 mb-1">Primary Color</label><input type="color" defaultValue="#3b82f6" className="w-full h-10 border border-gray-300 rounded-lg cursor-pointer" /></div>
              <div><label className="block text-sm font-medium text-gray-700 mb-1">Sidebar Theme</label><select defaultValue="dark" className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"><option value="dark">Dark</option><option value="light">Light</option></select></div>
            </div>
            <button type="submit" className="px-6 py-2 bg-blue-600 text-white rounded-lg text-sm hover:bg-blue-700">Save Appearance</button>
          </form>
        )}

        {tab === 'print' && (
          <div className="space-y-6 max-w-2xl">
            <h3 className="font-semibold text-gray-900">Print Format Settings</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {['Invoice', 'Sales Order', 'Purchase Order', 'Payslip', 'Quotation'].map(fmt => (
                <button key={fmt} onClick={() => showToast('info', 'Print Format', `Opening ${fmt} format editor...`)} className="p-4 border border-gray-200 rounded-lg hover:border-blue-500 hover:shadow-lg text-left transition-all">
                  <p className="text-sm font-medium text-gray-900">{fmt}</p>
                  <p className="text-xs text-gray-500 mt-0.5">Edit template and design</p>
                </button>
              ))}
            </div>
          </div>
        )}

        {tab === 'notifications' && (
          <div className="space-y-6 max-w-2xl">
            <h3 className="font-semibold text-gray-900">Notification Settings</h3>
            <div className="space-y-3">
              {['New Lead Created', 'Sales Order Approval Needed', 'Low Stock Alert', 'Leave Application', 'New Support Ticket', 'Payroll Processing'].map(n => (
                <div key={n} className="flex items-center justify-between p-3 border border-gray-200 rounded-lg">
                  <p className="text-sm font-medium text-gray-900">{n}</p>
                  <div className="flex items-center gap-3">
                    <label className="flex items-center gap-1 text-xs"><input type="checkbox" defaultChecked className="rounded" /> Email</label>
                    <label className="flex items-center gap-1 text-xs"><input type="checkbox" defaultChecked className="rounded" /> In-App</label>
                  </div>
                </div>
              ))}
            </div>
            <button onClick={() => showToast('success', 'Saved', 'Notification preferences updated')} className="px-6 py-2 bg-blue-600 text-white rounded-lg text-sm hover:bg-blue-700">Save Preferences</button>
          </div>
        )}
      </div>
    </div>
  );
}

// =================== INTEGRATIONS ===================
interface IntegrationDef {
  id: string;
  name: string;
  provider: string;
  type: string;
  icon: React.ReactNode;
  description: string;
  features: string[];
  docsUrl: string;
  status: 'Active' | 'Inactive' | 'Available';
  color: string;
}

const INTEGRATION_CATALOG: IntegrationDef[] = [
  { id: 'stripe', name: 'Stripe', provider: 'Stripe Inc', type: 'Payment Gateway', icon: <CreditCard size={20} />, description: 'Accept payments online with Stripe. Supports cards, wallets, and local payment methods.', features: ['Credit Card Processing', 'Subscription Billing', 'Refund Handling', 'Webhook Events'], docsUrl: 'https://stripe.com/docs', status: 'Active', color: 'from-indigo-500 to-purple-600' },
  { id: 'razorpay', name: 'Razorpay', provider: 'Razorpay', type: 'Payment Gateway', icon: <CreditCard size={20} />, description: 'India-focused payment gateway supporting UPI, cards, wallets, and net banking.', features: ['UPI Payments', 'Net Banking', 'Wallets', 'EMI Options'], docsUrl: 'https://razorpay.com/docs', status: 'Active', color: 'from-blue-500 to-indigo-600' },
  { id: 'paypal', name: 'PayPal', provider: 'PayPal Holdings', type: 'Payment Gateway', icon: <CreditCard size={20} />, description: 'Global online payment system supporting international transactions.', features: ['Global Payments', 'Buyer Protection', 'Multi-Currency', 'Invoicing'], docsUrl: 'https://developer.paypal.com/docs', status: 'Available', color: 'from-blue-400 to-blue-600' },
  { id: 'paystack', name: 'Paystack', provider: 'Paystack (Stripe)', type: 'Payment Gateway', icon: <CreditCard size={20} />, description: 'Modern payment gateway for Africa. Accept cards, bank accounts, mobile money and USSD.', features: ['Card Payments', 'Bank Transfers', 'Mobile Money', 'USSD Payments', 'Invoices', 'Subscriptions'], docsUrl: 'https://paystack.com/docs', status: 'Available', color: 'from-green-500 to-emerald-600' },
  { id: 'flutterwave', name: 'Flutterwave', provider: 'Flutterwave Inc', type: 'Payment Gateway', icon: <CreditCard size={20} />, description: 'Pan-African payment infrastructure. Accept payments in 30+ African currencies.', features: ['Card Payments', 'Bank Transfers', 'Mobile Money', 'Barter Wallet', 'Multi-Currency', 'Payouts'], docsUrl: 'https://developer.flutterwave.com/docs', status: 'Available', color: 'from-orange-500 to-yellow-500' },
  { id: 'monnify', name: 'Monnify', provider: 'Moniepoint', type: 'Payment Gateway', icon: <CreditCard size={20} />, description: 'Nigerian payment gateway with virtual account generation and direct debit.', features: ['Virtual Accounts', 'Bank Transfers', 'Card Payments', 'Direct Debit', 'Wallets', 'Settlement'], docsUrl: 'https://docs.teamapt.com', status: 'Available', color: 'from-purple-500 to-indigo-600' },
  { id: 'sendgrid', name: 'SendGrid', provider: 'Twilio', type: 'Email Service', icon: <Mail size={20} />, description: 'Cloud-based email delivery service with transactional and marketing emails.', features: ['Transactional Email', 'Email Templates', 'Analytics', 'Suppression Lists'], docsUrl: 'https://sendgrid.com/docs', status: 'Active', color: 'from-blue-500 to-cyan-500' },
  { id: 'aws-s3', name: 'AWS S3', provider: 'Amazon', type: 'Cloud Storage', icon: <Cloud size={20} />, description: 'Object storage service with industry-leading scalability and availability.', features: ['Unlimited Storage', 'Versioning', 'Lifecycle Policies', 'Encryption'], docsUrl: 'https://docs.aws.amazon.com/s3', status: 'Active', color: 'from-orange-500 to-red-500' },
  { id: 'twilio', name: 'Twilio', provider: 'Twilio', type: 'SMS Provider', icon: <MessageSquare size={20} />, description: 'Cloud communications platform for SMS, voice, and video.', features: ['SMS Notifications', 'Voice Calls', 'Two-Factor Auth', 'WhatsApp Business'], docsUrl: 'https://twilio.com/docs', status: 'Inactive', color: 'from-red-500 to-pink-500' },
  { id: 'google-calendar', name: 'Google Calendar', provider: 'Google', type: 'Productivity', icon: <Calendar size={20} />, description: 'Sync ERP calendar events with Google Calendar.', features: ['Event Sync', 'Interview Scheduling', 'Meeting Invites', 'Reminders'], docsUrl: 'https://developers.google.com/calendar', status: 'Active', color: 'from-green-500 to-emerald-500' },
  { id: 'slack', name: 'Slack', provider: 'Slack Technologies', type: 'Communication', icon: <MessageSquare size={20} />, description: 'Send notifications to Slack channels and workspaces.', features: ['Channel Notifications', 'Direct Messages', 'Slash Commands', 'Interactive Buttons'], docsUrl: 'https://api.slack.com', status: 'Available', color: 'from-purple-500 to-pink-500' },
  { id: 'zoho', name: 'Zoho Books', provider: 'Zoho', type: 'Accounting', icon: <BarChart3 size={20} />, description: 'Sync accounting data with Zoho Books for comprehensive financial management.', features: ['Invoice Sync', 'Payment Recording', 'Customer Sync', 'Tax Reports'], docsUrl: 'https://zoho.com/books/api', status: 'Available', color: 'from-red-500 to-orange-500' },
  { id: 'whatsapp', name: 'WhatsApp Business', provider: 'Meta', type: 'Communication', icon: <Phone size={20} />, description: 'Communicate with customers via WhatsApp Business API.', features: ['Business Messaging', 'Template Messages', 'Catalog', 'Chatbots'], docsUrl: 'https://business.whatsapp.com/products/business-platform', status: 'Available', color: 'from-green-500 to-teal-500' },
  { id: 'zoom', name: 'Zoom', provider: 'Zoom Video Communications', type: 'Communication', icon: <ExternalLink size={20} />, description: 'Schedule and manage Zoom meetings directly from ERP.', features: ['Meeting Scheduling', 'Recording', 'Breakout Rooms', 'Webinars'], docsUrl: 'https://developers.zoom.us', status: 'Available', color: 'from-blue-500 to-indigo-500' },
  { id: 'shopify', name: 'Shopify', provider: 'Shopify Inc', type: 'eCommerce', icon: <ExternalLink size={20} />, description: 'Sync products, orders, and inventory with Shopify store.', features: ['Product Sync', 'Order Import', 'Inventory Sync', 'Customer Sync'], docsUrl: 'https://shopify.dev/docs', status: 'Available', color: 'from-green-500 to-lime-500' },
];

function IntegrationsModule() {
  const { showToast, openModal, confirm } = useApp();
  const [installed, setInstalled] = useState<Record<string, boolean>>({ stripe: true, razorpay: true, sendgrid: true, 'aws-s3': true, 'google-calendar': true });
  const [search, setSearch] = useState('');
  const [filterType, setFilterType] = useState('all');

  const filteredIntegrations = useMemo(() => {
    return INTEGRATION_CATALOG.filter(i => {
      const matchesSearch = !search || i.name.toLowerCase().includes(search.toLowerCase()) || i.type.toLowerCase().includes(search.toLowerCase());
      const matchesFilter = filterType === 'all' || i.type === filterType;
      return matchesSearch && matchesFilter;
    });
  }, [search, filterType]);

  const types = Array.from(new Set(INTEGRATION_CATALOG.map(i => i.type)));
  const installedCount = Object.values(installed).filter(Boolean).length;

  const handleConfigure = (integration: IntegrationDef) => {
    openModal({
      title: `Configure ${integration.name}`,
      size: 'lg',
      content: (
        <form onSubmit={e => { e.preventDefault(); showToast('success', 'Configuration Saved', `${integration.name} has been configured successfully`); }} className="space-y-4">
          <div className="flex items-center gap-3 p-4 bg-gradient-to-br ${integration.color} rounded-lg text-white">
            <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center">{integration.icon}</div>
            <div><p className="font-semibold">{integration.name}</p><p className="text-xs opacity-90">{integration.provider} · {integration.type}</p></div>
          </div>
          <div><p className="text-sm text-gray-600">{integration.description}</p></div>
          <div className="border-t border-gray-200 pt-4">
            <h4 className="text-sm font-semibold text-gray-900 mb-3">Credentials</h4>
            <div className="grid grid-cols-1 gap-3">
              <div><label className="block text-sm font-medium text-gray-700 mb-1">API Key *</label><input type="password" required defaultValue="sk_test_••••••••••••••" className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm font-mono" /></div>
              <div><label className="block text-sm font-medium text-gray-700 mb-1">API Secret *</label><input type="password" required defaultValue="••••••••••••••••••••" className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm font-mono" /></div>
              {integration.type === 'Payment Gateway' && <div><label className="block text-sm font-medium text-gray-700 mb-1">Webhook Secret</label><input type="password" defaultValue="whsec_••••••••" className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm font-mono" /></div>}
              <div><label className="block text-sm font-medium text-gray-700 mb-1">Mode</label>
                <select className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm">
                  <option>Test / Sandbox</option>
                  <option>Production / Live</option>
                </select>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-2 pt-4 border-t border-gray-200">
            <button type="button" onClick={() => showToast('info', 'Testing Connection', `Testing ${integration.name} connection...`)} className="px-4 py-2 text-sm border border-gray-300 rounded-lg hover:bg-gray-50">Test Connection</button>
            <button type="submit" className="px-4 py-2 text-sm bg-blue-600 text-white rounded-lg hover:bg-blue-700 flex-1">Save Configuration</button>
          </div>
        </form>
      )
    });
  };

  const handleInstall = (integration: IntegrationDef) => {
    openModal({
      title: `Install ${integration.name}`,
      size: 'md',
      content: (
        <div className="space-y-4">
          <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
            <p className="text-sm font-semibold text-blue-900">About to install</p>
            <p className="text-xs text-blue-700 mt-1">{integration.name} by {integration.provider}</p>
          </div>
          <div>
            <h4 className="text-sm font-semibold text-gray-900 mb-2">Features included:</h4>
            <ul className="space-y-1.5">
              {integration.features.map((f, i) => (
                <li key={i} className="flex items-center gap-2 text-sm text-gray-600"><CheckCircle2 size={14} className="text-emerald-500 flex-shrink-0" /> {f}</li>
              ))}
            </ul>
          </div>
          <div className="flex items-center gap-2 pt-4 border-t border-gray-200">
            <button onClick={() => { setInstalled(prev => ({ ...prev, [integration.id]: true })); showToast('success', 'Installed', `${integration.name} has been installed successfully`); }} className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 text-sm">Install Now</button>
          </div>
        </div>
      )
    });
  };

  const handleUninstall = (integration: IntegrationDef) => {
    confirm({
      title: `Uninstall ${integration.name}?`,
      message: `This will remove the ${integration.name} integration and all its configuration. This action cannot be undone.`,
      variant: 'danger',
      confirmLabel: 'Uninstall',
      onConfirm: () => {
        setInstalled(prev => ({ ...prev, [integration.id]: false }));
        showToast('success', 'Uninstalled', `${integration.name} has been uninstalled`);
      }
    });
  };

  const handleGenerateToken = () => {
    openModal({
      title: 'Generate API Access Token',
      size: 'md',
      content: (
        <form onSubmit={e => { e.preventDefault(); const form = e.target as HTMLFormElement; const name = (form.querySelector('input') as HTMLInputElement).value; showToast('success', 'Token Generated', `API token "${name}" created successfully`); }} className="space-y-4">
          <div><label className="block text-sm font-medium text-gray-700 mb-1">Token Name *</label><input required placeholder="e.g., Mobile App" className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm" /></div>
          <div><label className="block text-sm font-medium text-gray-700 mb-1">Expires In</label><select className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"><option>30 days</option><option>90 days</option><option>1 year</option><option>Never</option></select></div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Permissions</label>
            <div className="grid grid-cols-2 gap-2">
              {['Read', 'Write', 'Delete', 'Admin'].map(p => (
                <label key={p} className="flex items-center gap-2 text-sm"><input type="checkbox" defaultChecked={p === 'Read'} className="rounded" /> {p}</label>
              ))}
            </div>
          </div>
          <button type="submit" className="w-full px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 text-sm">Generate Token</button>
        </form>
      )
    });
  };

  return (
    <div>
      <PageHeader title="Integrations" subtitle="Manage third-party integrations, webhooks, and API tokens" action={handleGenerateToken} actionLabel="New API Token" />

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        <div className="bg-white rounded-xl border border-gray-200 p-4"><p className="text-sm text-gray-500">Installed</p><p className="text-2xl font-bold text-emerald-600 mt-1">{installedCount}</p></div>
        <div className="bg-white rounded-xl border border-gray-200 p-4"><p className="text-sm text-gray-500">Available</p><p className="text-2xl font-bold text-blue-600 mt-1">{INTEGRATION_CATALOG.length - installedCount}</p></div>
        <div className="bg-white rounded-xl border border-gray-200 p-4"><p className="text-sm text-gray-500">API Tokens</p><p className="text-2xl font-bold text-purple-600 mt-1">3</p></div>
        <div className="bg-white rounded-xl border border-gray-200 p-4"><p className="text-sm text-gray-500">Webhooks</p><p className="text-2xl font-bold text-amber-600 mt-1">5</p></div>
      </div>

      {/* Quick action buttons */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-6">
        <button onClick={handleGenerateToken} className="p-4 bg-white border border-gray-200 rounded-xl hover:border-blue-500 hover:shadow-lg text-left transition-all">
          <div className="flex items-center gap-3"><Key size={18} className="text-blue-600" /><div><p className="text-sm font-semibold text-gray-900">API Tokens</p><p className="text-xs text-gray-500">Manage access tokens for third-party apps</p></div></div>
        </button>
        <button onClick={() => openModal({ title: 'Webhooks', size: 'lg', content: <div className="space-y-4"><div className="flex items-center justify-between"><p className="text-sm font-semibold text-gray-900">Active Webhooks</p><button onClick={handleGenerateToken} className="px-3 py-1 text-xs bg-blue-600 text-white rounded-lg hover:bg-blue-700">+ New Webhook</button></div>{['sales.order.created', 'customer.updated', 'inventory.low', 'payment.received'].map((w, i) => <div key={i} className="p-3 bg-gray-50 rounded-lg flex items-center justify-between"><div><p className="text-sm font-mono text-gray-900">{w}</p><p className="text-xs text-gray-500 mt-0.5">https://api.example.com/webhooks/{w}</p></div><StatusBadge status="Active" /></div>)}</div> })} className="p-4 bg-white border border-gray-200 rounded-xl hover:border-blue-500 hover:shadow-lg text-left transition-all">
          <div className="flex items-center gap-3"><ExternalLink size={18} className="text-purple-600" /><div><p className="text-sm font-semibold text-gray-900">Webhooks</p><p className="text-xs text-gray-500">Manage outbound event notifications</p></div></div>
        </button>
        <button onClick={() => openModal({ title: 'Integration Logs', size: 'xl', content: <div className="space-y-2 max-h-96 overflow-y-auto">{['Stripe: payment_intent.created', 'SendGrid: email.delivered', 'AWS S3: file.uploaded', 'Twilio: sms.sent (failed)', 'Razorpay: order.paid'].map((log, i) => <div key={i} className="p-3 bg-gray-50 rounded-lg text-xs flex items-center justify-between"><span className="font-mono">{log}</span><span className="text-gray-500">{i + 1} min ago</span></div>)}</div> })} className="p-4 bg-white border border-gray-200 rounded-xl hover:border-blue-500 hover:shadow-lg text-left transition-all">
          <div className="flex items-center gap-3"><Activity size={18} className="text-amber-600" /><div><p className="text-sm font-semibold text-gray-900">Integration Logs</p><p className="text-xs text-gray-500">View API calls and webhook events</p></div></div>
        </button>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3 mb-4">
        <div className="relative flex-1">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input type="text" value={search} onChange={e => setSearch(e.target.value)} placeholder="Search integrations..." className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
        </div>
        <select value={filterType} onChange={e => setFilterType(e.target.value)} className="px-4 py-2 border border-gray-300 rounded-lg text-sm">
          <option value="all">All Types</option>
          {types.map(t => <option key={t} value={t}>{t}</option>)}
        </select>
      </div>

      {/* Integration Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredIntegrations.map(int => {
          const isInstalled = installed[int.id];
          return (
            <div key={int.id} className="bg-white rounded-xl border border-gray-200 p-5 hover:shadow-lg transition-shadow flex flex-col">
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 bg-gradient-to-br ${int.color} rounded-lg flex items-center justify-center text-white flex-shrink-0`}>{int.icon}</div>
                  <div>
                    <p className="text-sm font-semibold text-gray-900">{int.name}</p>
                    <p className="text-xs text-gray-500">{int.type}</p>
                  </div>
                </div>
                <StatusBadge status={isInstalled ? 'Installed' : 'Available'} />
              </div>
              <p className="text-xs text-gray-600 mb-3 flex-1">{int.description}</p>
              <div className="flex flex-wrap gap-1 mb-4">
                {int.features.slice(0, 2).map((f, i) => (
                  <span key={i} className="px-2 py-0.5 bg-gray-100 text-gray-600 rounded text-[10px]">{f}</span>
                ))}
                {int.features.length > 2 && <span className="px-2 py-0.5 bg-gray-100 text-gray-500 rounded text-[10px]">+{int.features.length - 2} more</span>}
              </div>
              <div className="flex items-center gap-2 pt-3 border-t border-gray-100">
                <button onClick={() => window.open(int.docsUrl, '_blank')} className="flex-1 px-3 py-1.5 text-xs border border-gray-300 rounded-lg hover:bg-gray-50 flex items-center justify-center gap-1"><ExternalLink size={12} /> Docs</button>
                {isInstalled ? (
                  <>
                    <button onClick={() => handleConfigure(int)} className="flex-1 px-3 py-1.5 text-xs bg-blue-600 text-white rounded-lg hover:bg-blue-700">Configure</button>
                    <button onClick={() => handleUninstall(int)} className="px-2 py-1.5 text-xs text-red-600 border border-red-200 rounded-lg hover:bg-red-50"><Trash2 size={12} /></button>
                  </>
                ) : (
                  <button onClick={() => handleInstall(int)} className="flex-1 px-3 py-1.5 text-xs bg-emerald-600 text-white rounded-lg hover:bg-emerald-700">Install</button>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {filteredIntegrations.length === 0 && (
        <div className="text-center py-12 bg-white rounded-xl border border-gray-200">
          <p className="text-sm text-gray-500">No integrations match your search</p>
        </div>
      )}
    </div>
  );
}

export { UsersModule, PayrollModule, AssetsModule, ManufacturingModule, WebsiteModule, ToolsModule, SettingsModule, IntegrationsModule };
