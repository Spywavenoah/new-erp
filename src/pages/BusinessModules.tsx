import { useState } from 'react';
import { Search, Plus, Filter, Download, Eye, Edit, ChevronLeft, ChevronRight, AlertCircle, Mail, Building2, Phone, Calendar, MessageSquare, Target, BarChart3, FileText, MapPin, Clock, TrendingUp, Check, Briefcase, DollarSign, Printer, CreditCard, Hash } from 'lucide-react';
import { leads as rawLeads, customers as rawCustomers, salesOrders as rawSalesOrders, purchaseOrders as rawPurchaseOrders, suppliers, stockItems as rawStockItems, chartOfAccounts, projects, supportTickets as rawSupportTickets } from '../data/mockData';
import { useApp, exportToCSV, ApprovalAssignerModal, PrintTemplateEditor, InvoicePreview, DetailedPOForm } from '../components/ui';

function StatusBadge({ status }: { status: string }) {
  const colors: Record<string, string> = {
    'Active': 'bg-emerald-100 text-emerald-700', 'New': 'bg-blue-100 text-blue-700',
    'Qualified': 'bg-purple-100 text-purple-700', 'Proposal': 'bg-amber-100 text-amber-700',
    'Negotiation': 'bg-orange-100 text-orange-700', 'Won': 'bg-emerald-100 text-emerald-700',
    'Lost': 'bg-red-100 text-red-700', 'Contacted': 'bg-cyan-100 text-cyan-700',
    'Completed': 'bg-emerald-100 text-emerald-700', 'Approved': 'bg-blue-100 text-blue-700',
    'Pending Approval': 'bg-amber-100 text-amber-700', 'Draft': 'bg-gray-100 text-gray-600',
    'Partially Delivered': 'bg-yellow-100 text-yellow-700', 'On Hold': 'bg-gray-200 text-gray-500',
    'In Progress': 'bg-blue-100 text-blue-700', 'Initiated': 'bg-indigo-100 text-indigo-700',
    'Open': 'bg-red-100 text-red-700', 'Assigned': 'bg-purple-100 text-purple-700',
    'Waiting on Customer': 'bg-amber-100 text-amber-700', 'Resolved': 'bg-emerald-100 text-emerald-700',
    'Urgent': 'bg-red-100 text-red-700', 'High': 'bg-orange-100 text-orange-700',
    'Medium': 'bg-amber-100 text-amber-700', 'Low': 'bg-gray-100 text-gray-600',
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

// =================== CRM ===================
// Sample CRM data
const crmOpportunities = [
  { id: 1, name: 'CloudNine ERP Implementation', customer: 'CloudNine Solutions', contact: 'David Wilson', amount: 450000, stage: 'Proposal', probability: 60, expectedClose: '2024-02-15', owner: 'Sneha Patil', competitor: 'SAP Business One', products: 3 },
  { id: 2, name: 'MegaCorp Full Suite', customer: 'MegaCorp Industries', contact: 'Robert Taylor', amount: 1200000, stage: 'Negotiation', probability: 80, expectedClose: '2024-01-30', owner: 'Rahul Desai', competitor: 'Oracle NetSuite', products: 8 },
  { id: 3, name: 'SmallBiz Starter Package', customer: 'SmallBiz LLC', contact: 'Jennifer Adams', amount: 85000, stage: 'Won', probability: 100, expectedClose: '2024-01-20', owner: 'Sneha Patil', competitor: 'QuickBooks', products: 2 },
  { id: 4, name: 'Enterprise Global Migration', customer: 'Enterprise Global', contact: 'Thomas Lee', amount: 2500000, stage: 'Qualification', probability: 30, expectedClose: '2024-06-30', owner: 'Rahul Desai', competitor: 'Microsoft Dynamics', products: 12 },
  { id: 5, name: 'NexGen Mobile Add-on', customer: 'NexGen Tech', contact: 'Lisa Park', amount: 150000, stage: 'Prospecting', probability: 15, expectedClose: '2024-04-15', owner: 'Sneha Patil', competitor: '-', products: 1 },
];

const crmActivities = [
  { id: 1, type: 'Call', subject: 'Discovery call with CloudNine', related: 'CloudNine Solutions', owner: 'Sneha Patil', date: '2024-01-25 10:00', status: 'Completed', outcome: 'Interested in ERP demo next week' },
  { id: 2, type: 'Email', subject: 'Proposal sent to MegaCorp', related: 'MegaCorp Industries', owner: 'Rahul Desai', date: '2024-01-24 14:30', status: 'Completed', outcome: 'Awaiting response, follow up in 3 days' },
  { id: 3, type: 'Meeting', subject: 'Product demo for Enterprise Global', related: 'Enterprise Global', owner: 'Rahul Desai', date: '2024-01-27 15:00', status: 'Scheduled', outcome: '-' },
  { id: 4, type: 'Note', subject: 'Decision maker is Thomas Lee', related: 'Enterprise Global', owner: 'Rahul Desai', date: '2024-01-23 11:00', status: 'Completed', outcome: 'Thomas has final budget approval' },
  { id: 5, type: 'Task', subject: 'Prepare custom proposal', related: 'CloudNine Solutions', owner: 'Sneha Patil', date: '2024-01-26 09:00', status: 'Pending', outcome: '-' },
];

const crmMeetings = [
  { id: 1, subject: 'Product Demo - CloudNine', with: 'David Wilson (CloudNine)', date: '2024-01-27', time: '15:00 - 16:00', location: 'Google Meet', type: 'Video Call', attendees: 4, status: 'Upcoming' },
  { id: 2, subject: 'Quarterly Review - MegaCorp', with: 'Robert Taylor (MegaCorp)', date: '2024-01-28', time: '10:00 - 11:30', location: 'MegaCorp HQ', type: 'In Person', attendees: 6, status: 'Upcoming' },
  { id: 3, subject: 'Onboarding - SmallBiz', with: 'Jennifer Adams (SmallBiz)', date: '2024-01-25', time: '14:00 - 15:00', location: 'Zoom', type: 'Video Call', attendees: 3, status: 'Completed' },
];

const crmEmailCampaigns = [
  { id: 1, name: 'Q1 Product Launch Announcement', subject: 'Introducing ASuit ERP 2.0', sentTo: 450, opens: 285, clicks: 92, sent: '2024-01-20', status: 'Completed' },
  { id: 2, name: 'ERP Migration Webinar Invite', subject: 'Join our exclusive webinar', sentTo: 280, opens: 165, clicks: 58, sent: '2024-01-22', status: 'Completed' },
  { id: 3, name: 'New Year Discount Campaign', subject: 'Special 20% off for Q1', sentTo: 820, opens: 0, clicks: 0, sent: '2024-01-27', status: 'Scheduled' },
];

function CRMModule() {
  const { showToast, openModal, confirm } = useApp();
  const [view, setView] = useState<'leads' | 'customers' | 'pipeline' | 'opportunities' | 'activities' | 'meetings' | 'campaigns' | 'forecast'>('leads');
  const [leads, setLeads] = useState(rawLeads);
  const [customers] = useState(rawCustomers);
  const [search, setSearch] = useState('');

  const pipelineStages = ['New', 'Contacted', 'Qualified', 'Proposal', 'Negotiation', 'Won'];
  const stageColors: Record<string, string> = { New: 'bg-blue-500', Contacted: 'bg-cyan-500', Qualified: 'bg-purple-500', Proposal: 'bg-amber-500', Negotiation: 'bg-orange-500', Won: 'bg-emerald-500' };

  const totalPipelineValue = leads.reduce((s, l) => s + l.expectedValue, 0);

  const filteredLeads = search ? leads.filter(l => l.name.toLowerCase().includes(search.toLowerCase()) || l.contact.toLowerCase().includes(search.toLowerCase())) : leads;
  const filteredCustomers = search ? customers.filter(c => c.name.toLowerCase().includes(search.toLowerCase())) : customers;

  const handleAdvanceLead = (lead: typeof leads[0]) => {
    const idx = pipelineStages.indexOf(lead.status);
    if (idx < pipelineStages.length - 1) {
      confirm({ title: 'Advance Lead', message: `Move ${lead.name} to ${pipelineStages[idx + 1]}?`, onConfirm: () => { setLeads(prev => prev.map(l => l.id === lead.id ? { ...l, status: pipelineStages[idx + 1] } : l)); showToast('success', 'Lead Advanced', `${lead.name} moved to ${pipelineStages[idx + 1]}`); } });
    }
  };

  const handleNewLead = () => {
    openModal({
      title: 'Add New Lead',
      size: 'lg',
      content: (
        <form onSubmit={e => { e.preventDefault(); showToast('success', 'Lead Created', 'New lead added to pipeline'); }} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div><label className="block text-sm font-medium text-gray-700 mb-1">Company Name *</label><input required className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm" /></div>
            <div><label className="block text-sm font-medium text-gray-700 mb-1">Contact Person *</label><input required className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm" /></div>
            <div><label className="block text-sm font-medium text-gray-700 mb-1">Email *</label><input type="email" required className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm" /></div>
            <div><label className="block text-sm font-medium text-gray-700 mb-1">Phone</label><input type="tel" className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm" /></div>
            <div><label className="block text-sm font-medium text-gray-700 mb-1">Source</label><select className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"><option>Website</option><option>Referral</option><option>LinkedIn</option><option>Cold Call</option><option>Event</option></select></div>
            <div><label className="block text-sm font-medium text-gray-700 mb-1">Expected Value (₹)</label><input type="number" className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm" /></div>
          </div>
          <div><label className="block text-sm font-medium text-gray-700 mb-1">Notes</label><textarea rows={3} className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"></textarea></div>
          <div className="flex justify-end gap-2 pt-4 border-t border-gray-200">
            <button type="submit" className="px-4 py-2 text-sm bg-blue-600 text-white rounded-lg hover:bg-blue-700">Create Lead</button>
          </div>
        </form>
      )
    });
  };

  return (
    <div>
      <PageHeader title="CRM" subtitle="Manage leads, customers, and sales pipeline" action={handleNewLead} actionLabel="New Lead" />

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        <div className="bg-white rounded-xl border border-gray-200 p-4"><p className="text-sm text-gray-500">Total Leads</p><p className="text-2xl font-bold text-gray-900 mt-1">{leads.length}</p></div>
        <div className="bg-white rounded-xl border border-gray-200 p-4"><p className="text-sm text-gray-500">Pipeline Value</p><p className="text-2xl font-bold text-blue-600 mt-1">₹{(totalPipelineValue / 100000).toFixed(1)}L</p></div>
        <div className="bg-white rounded-xl border border-gray-200 p-4"><p className="text-sm text-gray-500">Won Deals</p><p className="text-2xl font-bold text-emerald-600 mt-1">{leads.filter(l => l.status === 'Won').length}</p></div>
        <div className="bg-white rounded-xl border border-gray-200 p-4"><p className="text-sm text-gray-500">Conversion Rate</p><p className="text-2xl font-bold text-purple-600 mt-1">{((leads.filter(l => l.status === 'Won').length / leads.length) * 100).toFixed(1)}%</p></div>
      </div>

      <div className="flex items-center gap-1 bg-gray-100 rounded-lg p-1 mb-6 overflow-x-auto flex-nowrap">
        {([
          { id: 'leads', label: 'Leads' },
          { id: 'customers', label: 'Customers' },
          { id: 'opportunities', label: 'Opportunities' },
          { id: 'pipeline', label: 'Pipeline' },
          { id: 'activities', label: 'Activities' },
          { id: 'meetings', label: 'Meetings' },
          { id: 'campaigns', label: 'Campaigns' },
          { id: 'forecast', label: 'Forecast' },
        ] as const).map(t => (
          <button key={t.id} onClick={() => setView(t.id)} className={`px-4 py-2 text-sm rounded-md transition-colors whitespace-nowrap ${view === t.id ? 'bg-white shadow text-gray-900 font-medium' : 'text-gray-600'}`}>{t.label}</button>
        ))}
      </div>

      {view === 'leads' && (
        <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
          <SearchBar placeholder="Search leads..." value={search} onChange={setSearch} onExport={() => { exportToCSV('leads.csv', ['Company', 'Contact', 'Email', 'Source', 'Status', 'Value', 'Probability'], filteredLeads.map(l => [l.name, l.contact, l.email, l.source, l.status, l.expectedValue, l.probability])); showToast('success', 'Exported', 'Leads exported'); }} />
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase">Company</th>
                  <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase">Contact</th>
                  <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase">Source</th>
                  <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase">Status</th>
                  <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase">Value</th>
                  <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase">Probability</th>
                  <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase">Owner</th>
                  <th className="text-right px-4 py-3 text-xs font-semibold text-gray-500 uppercase">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {filteredLeads.map(l => (
                  <tr key={l.id} className="hover:bg-gray-50">
                    <td className="px-4 py-3 text-sm font-medium text-gray-900">{l.name}</td>
                    <td className="px-4 py-3"><p className="text-sm text-gray-700">{l.contact}</p><p className="text-xs text-gray-400">{l.email}</p></td>
                    <td className="px-4 py-3 text-sm text-gray-600">{l.source}</td>
                    <td className="px-4 py-3"><StatusBadge status={l.status} /></td>
                    <td className="px-4 py-3 text-sm font-medium text-gray-900">₹{(l.expectedValue / 1000).toFixed(0)}K</td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <div className="w-16 bg-gray-200 rounded-full h-1.5"><div className="bg-blue-500 h-1.5 rounded-full" style={{ width: `${l.probability}%` }}></div></div>
                        <span className="text-xs text-gray-600">{l.probability}%</span>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-sm text-gray-600">{l.owner}</td>
                    <td className="px-4 py-3 text-right">
                      <div className="flex items-center justify-end gap-1">
                        <button onClick={() => openModal({ title: l.name, size: 'lg', content: <div className="space-y-2"><p className="text-sm"><strong>Contact:</strong> {l.contact}</p><p className="text-sm"><strong>Email:</strong> {l.email}</p><p className="text-sm"><strong>Source:</strong> {l.source}</p><p className="text-sm"><strong>Value:</strong> ₹{l.expectedValue.toLocaleString()}</p><p className="text-sm"><strong>Probability:</strong> {l.probability}%</p><p className="text-sm"><strong>Owner:</strong> {l.owner}</p></div> })} className="p-1.5 rounded-lg hover:bg-gray-100 text-gray-500"><Eye size={15} /></button>
                        <button onClick={() => handleAdvanceLead(l)} className="p-1.5 rounded-lg hover:bg-gray-100 text-gray-500"><Edit size={15} /></button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <Pagination total={filteredLeads.length} />
        </div>
      )}

      {view === 'customers' && (
        <div>
          <SearchBar placeholder="Search customers..." value={search} onChange={setSearch} onExport={() => { exportToCSV('customers.csv', ['Code', 'Name', 'Type', 'Email', 'Outstanding', 'Status'], filteredCustomers.map(c => [c.code, c.name, c.type, c.email, c.outstanding, c.status])); showToast('success', 'Exported', 'Customers exported'); }} />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredCustomers.map(c => (
              <div key={c.id} className="bg-white rounded-xl border border-gray-200 p-5 hover:shadow-lg transition-shadow">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-gradient-to-br from-blue-400 to-indigo-500 rounded-lg flex items-center justify-center text-white font-bold text-sm">{c.name[0]}</div>
                    <div><p className="text-sm font-semibold text-gray-900">{c.name}</p><p className="text-xs text-gray-500">{c.code} · {c.type}</p></div>
                  </div>
                  <StatusBadge status={c.status} />
                </div>
                <div className="space-y-2 mt-4">
                  <div className="flex items-center gap-2 text-xs text-gray-500"><Mail size={12} /> {c.contact}</div>
                  <div className="flex items-center gap-2 text-xs text-gray-500"><Building2 size={12} /> {c.email}</div>
                </div>
                <div className="mt-4 pt-3 border-t border-gray-100 flex items-center justify-between">
                  <div><p className="text-xs text-gray-500">Outstanding</p><p className="text-sm font-semibold text-gray-900">₹{c.outstanding.toLocaleString()}</p></div>
                  <div className="text-right"><p className="text-xs text-gray-500">Credit Limit</p><p className="text-sm font-semibold text-gray-900">₹{(c.creditLimit / 100000).toFixed(1)}L</p></div>
                </div>
                <button onClick={() => openModal({ title: c.name, size: 'lg', content: <div className="space-y-2"><p className="text-sm"><strong>Code:</strong> {c.code}</p><p className="text-sm"><strong>Type:</strong> {c.type}</p><p className="text-sm"><strong>Email:</strong> {c.email}</p><p className="text-sm"><strong>Outstanding:</strong> ₹{c.outstanding.toLocaleString()}</p><p className="text-sm"><strong>Credit Limit:</strong> ₹{c.creditLimit.toLocaleString()}</p></div> })} className="mt-3 w-full py-2 text-xs bg-blue-50 text-blue-600 rounded-lg hover:bg-blue-100 font-medium">View Details</button>
              </div>
            ))}
          </div>
        </div>
      )}

      {view === 'pipeline' && (
        <div className="grid grid-cols-1 md:grid-cols-6 gap-3">
          {pipelineStages.map(stage => {
            const stageLeads = leads.filter(l => l.status === stage);
            return (
              <div key={stage} className="bg-gray-50 rounded-xl p-3">
                <div className="flex items-center justify-between mb-3">
                  <h4 className="text-xs font-semibold text-gray-700">{stage}</h4>
                  <div className={`w-5 h-5 rounded-full ${stageColors[stage]} text-white text-[10px] flex items-center justify-center font-bold`}>{stageLeads.length}</div>
                </div>
                <div className="space-y-2">
                  {stageLeads.map(l => (
                    <div key={l.id} onClick={() => openModal({ title: l.name, size: 'md', content: <div className="space-y-2"><p className="text-sm"><strong>Contact:</strong> {l.contact}</p><p className="text-sm"><strong>Value:</strong> ₹{l.expectedValue.toLocaleString()}</p><p className="text-sm"><strong>Owner:</strong> {l.owner}</p></div> })} className="bg-white rounded-lg p-3 border border-gray-200 shadow-sm hover:shadow-md transition-shadow cursor-pointer">
                      <p className="text-xs font-medium text-gray-900">{l.name}</p>
                      <p className="text-xs text-gray-500 mt-0.5">{l.contact}</p>
                      <p className="text-xs font-semibold text-blue-600 mt-1">₹{(l.expectedValue / 1000).toFixed(0)}K</p>
                    </div>
                  ))}
                  {stageLeads.length === 0 && <p className="text-xs text-gray-400 text-center py-4">Empty</p>}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {view === 'opportunities' && (
        <div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
            <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl p-4 text-white"><div className="flex items-center gap-2 mb-1 opacity-90"><Target size={14} /> <p className="text-xs font-medium">Total Pipeline</p></div><p className="text-2xl font-bold">₹{(crmOpportunities.reduce((s, o) => s + o.amount, 0) / 100000).toFixed(1)}L</p></div>
            <div className="bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-xl p-4 text-white"><div className="flex items-center gap-2 mb-1 opacity-90"><TrendingUp size={14} /> <p className="text-xs font-medium">Weighted Value</p></div><p className="text-2xl font-bold">₹{(crmOpportunities.reduce((s, o) => s + o.amount * o.probability / 100, 0) / 100000).toFixed(1)}L</p></div>
            <div className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl p-4 text-white"><div className="flex items-center gap-2 mb-1 opacity-90"><Briefcase size={14} /> <p className="text-xs font-medium">Won This Month</p></div><p className="text-2xl font-bold">{crmOpportunities.filter(o => o.stage === 'Won').length}</p></div>
            <div className="bg-gradient-to-br from-amber-500 to-amber-600 rounded-xl p-4 text-white"><div className="flex items-center gap-2 mb-1 opacity-90"><Clock size={14} /> <p className="text-xs font-medium">Avg Deal Size</p></div><p className="text-2xl font-bold">₹{(crmOpportunities.reduce((s, o) => s + o.amount, 0) / crmOpportunities.length / 1000).toFixed(0)}K</p></div>
          </div>
          <SearchBar placeholder="Search opportunities..." value={search} onChange={setSearch} onExport={() => { exportToCSV('opportunities.csv', ['Name', 'Customer', 'Amount', 'Stage', 'Probability'], crmOpportunities.map(o => [o.name, o.customer, o.amount, o.stage, o.probability])); showToast('success', 'Exported', 'Opportunities exported'); }} />
          <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50 border-b border-gray-200">
                  <tr>
                    <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase">Opportunity</th>
                    <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase">Customer</th>
                    <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase">Amount</th>
                    <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase">Stage</th>
                    <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase">Probability</th>
                    <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase">Close Date</th>
                    <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase">Owner</th>
                    <th className="text-right px-4 py-3 text-xs font-semibold text-gray-500 uppercase">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {crmOpportunities.filter(o => !search || o.name.toLowerCase().includes(search.toLowerCase()) || o.customer.toLowerCase().includes(search.toLowerCase())).map(o => (
                    <tr key={o.id} className="hover:bg-gray-50">
                      <td className="px-4 py-3">
                        <p className="text-sm font-medium text-gray-900">{o.name}</p>
                        <p className="text-xs text-gray-500">{o.products} products · vs {o.competitor}</p>
                      </td>
                      <td className="px-4 py-3">
                        <p className="text-sm text-gray-900">{o.customer}</p>
                        <p className="text-xs text-gray-500">{o.contact}</p>
                      </td>
                      <td className="px-4 py-3 text-sm font-semibold text-gray-900">₹{(o.amount / 1000).toFixed(0)}K</td>
                      <td className="px-4 py-3"><StatusBadge status={o.stage} /></td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-2"><div className="w-16 bg-gray-200 rounded-full h-1.5"><div className="bg-blue-500 h-1.5 rounded-full" style={{ width: `${o.probability}%` }}></div></div><span className="text-xs font-medium text-gray-700">{o.probability}%</span></div>
                      </td>
                      <td className="px-4 py-3 text-sm text-gray-500">{o.expectedClose}</td>
                      <td className="px-4 py-3 text-sm text-gray-600">{o.owner}</td>
                      <td className="px-4 py-3 text-right">
                        <button onClick={() => openModal({ title: o.name, size: 'lg', content: (
                          <div className="space-y-4">
                            <div className="grid grid-cols-2 gap-4 p-4 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl">
                              <div><p className="text-xs text-gray-500 mb-1">Customer</p><div className="flex items-center gap-2"><Building2 size={14} className="text-blue-600" /><p className="text-sm font-medium text-gray-900">{o.customer}</p></div></div>
                              <div><p className="text-xs text-gray-500 mb-1">Contact</p><div className="flex items-center gap-2"><Mail size={14} className="text-blue-600" /><p className="text-sm font-medium text-gray-900">{o.contact}</p></div></div>
                              <div><p className="text-xs text-gray-500 mb-1">Amount</p><div className="flex items-center gap-2"><DollarSign size={14} className="text-emerald-600" /><p className="text-sm font-bold text-gray-900">₹{o.amount.toLocaleString()}</p></div></div>
                              <div><p className="text-xs text-gray-500 mb-1">Probability</p><div className="flex items-center gap-2"><Target size={14} className="text-purple-600" /><p className="text-sm font-bold text-gray-900">{o.probability}%</p></div></div>
                            </div>
                            <div className="grid grid-cols-2 gap-3 text-sm">
                              <div className="p-3 bg-gray-50 rounded-lg"><p className="text-xs text-gray-500">Expected Close</p><p className="font-medium text-gray-900 flex items-center gap-1 mt-1"><Calendar size={12} /> {o.expectedClose}</p></div>
                              <div className="p-3 bg-gray-50 rounded-lg"><p className="text-xs text-gray-500">Owner</p><p className="font-medium text-gray-900 flex items-center gap-1 mt-1"><Briefcase size={12} /> {o.owner}</p></div>
                              <div className="p-3 bg-gray-50 rounded-lg"><p className="text-xs text-gray-500">Competitor</p><p className="font-medium text-gray-900 mt-1">{o.competitor}</p></div>
                              <div className="p-3 bg-gray-50 rounded-lg"><p className="text-xs text-gray-500">Products</p><p className="font-medium text-gray-900 mt-1">{o.products} items</p></div>
                            </div>
                            <div><p className="text-xs font-semibold text-gray-700 mb-2">Weighted Forecast</p><div className="w-full bg-gray-200 rounded-full h-4 overflow-hidden"><div className="h-full bg-gradient-to-r from-blue-500 to-indigo-500 flex items-center justify-end pr-2 text-xs text-white font-bold" style={{ width: `${o.probability}%` }}>₹{((o.amount * o.probability) / 100000).toFixed(1)}L</div></div></div>
                            <div className="flex gap-2 pt-2">
                              <button onClick={() => showToast('info', 'Logging Activity', 'Opening activity log...')} className="flex-1 px-3 py-2 text-xs bg-blue-50 text-blue-600 rounded-lg hover:bg-blue-100 flex items-center justify-center gap-1"><MessageSquare size={12} /> Log Activity</button>
                              <button onClick={() => showToast('info', 'Schedule Meeting', 'Opening meeting scheduler...')} className="flex-1 px-3 py-2 text-xs bg-purple-50 text-purple-600 rounded-lg hover:bg-purple-100 flex items-center justify-center gap-1"><Calendar size={12} /> Schedule</button>
                              <button onClick={() => showToast('info', 'Convert to Order', 'Creating sales order...')} className="flex-1 px-3 py-2 text-xs bg-emerald-50 text-emerald-600 rounded-lg hover:bg-emerald-100 flex items-center justify-center gap-1"><Check size={12} /> Convert</button>
                            </div>
                          </div>
                        ) })} className="p-1.5 rounded-lg hover:bg-gray-100 text-gray-500"><Eye size={15} /></button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {view === 'activities' && (
        <div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
            <div className="bg-white rounded-xl border border-gray-200 p-4"><p className="text-sm text-gray-500">Total Activities</p><p className="text-2xl font-bold text-gray-900 mt-1">{crmActivities.length}</p></div>
            <div className="bg-white rounded-xl border border-gray-200 p-4"><p className="text-sm text-gray-500">Completed</p><p className="text-2xl font-bold text-emerald-600 mt-1">{crmActivities.filter(a => a.status === 'Completed').length}</p></div>
            <div className="bg-white rounded-xl border border-gray-200 p-4"><p className="text-sm text-gray-500">Scheduled</p><p className="text-2xl font-bold text-blue-600 mt-1">{crmActivities.filter(a => a.status === 'Scheduled').length}</p></div>
            <div className="bg-white rounded-xl border border-gray-200 p-4"><p className="text-sm text-gray-500">Pending Tasks</p><p className="text-2xl font-bold text-amber-600 mt-1">{crmActivities.filter(a => a.status === 'Pending').length}</p></div>
          </div>
          <SearchBar placeholder="Search activities..." value={search} onChange={setSearch} onExport={() => { exportToCSV('activities.csv', ['Type', 'Subject', 'Related', 'Owner', 'Date', 'Status'], crmActivities.map(a => [a.type, a.subject, a.related, a.owner, a.date, a.status])); showToast('success', 'Exported', 'Activities exported'); }} />
          <div className="bg-white rounded-xl border border-gray-200 divide-y divide-gray-100">
            {crmActivities.filter(a => !search || a.subject.toLowerCase().includes(search.toLowerCase()) || a.related.toLowerCase().includes(search.toLowerCase())).map(a => {
              const typeIcons: Record<string, React.ReactNode> = { Call: <Phone size={14} className="text-blue-600" />, Email: <Mail size={14} className="text-purple-600" />, Meeting: <Calendar size={14} className="text-emerald-600" />, Note: <FileText size={14} className="text-amber-600" />, Task: <Check size={14} className="text-red-600" /> };
              return (
                <div key={a.id} className="p-4 hover:bg-gray-50 flex items-start gap-3">
                  <div className="w-9 h-9 rounded-full bg-gray-100 flex items-center justify-center flex-shrink-0">{typeIcons[a.type]}</div>
                  <div className="flex-1">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <p className="text-sm font-medium text-gray-900">{a.subject}</p>
                        <p className="text-xs text-gray-500 mt-0.5">{a.related} · {a.owner}</p>
                      </div>
                      <StatusBadge status={a.status} />
                    </div>
                    <p className="text-xs text-gray-600 mt-2 italic">"{a.outcome}"</p>
                    <div className="flex items-center gap-3 mt-2 text-xs text-gray-400"><Clock size={11} /> {a.date}</div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {view === 'meetings' && (
        <div>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-6">
            <div className="bg-white rounded-xl border border-gray-200 p-4"><p className="text-sm text-gray-500">Upcoming Meetings</p><p className="text-2xl font-bold text-blue-600 mt-1">{crmMeetings.filter(m => m.status === 'Upcoming').length}</p></div>
            <div className="bg-white rounded-xl border border-gray-200 p-4"><p className="text-sm text-gray-500">Completed</p><p className="text-2xl font-bold text-emerald-600 mt-1">{crmMeetings.filter(m => m.status === 'Completed').length}</p></div>
            <div className="bg-white rounded-xl border border-gray-200 p-4"><p className="text-sm text-gray-500">This Week</p><p className="text-2xl font-bold text-purple-600 mt-1">{crmMeetings.length}</p></div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {crmMeetings.map(m => (
              <div key={m.id} className="bg-white rounded-xl border border-gray-200 p-5 hover:shadow-lg transition-shadow">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-3"><div className={`w-10 h-10 rounded-lg flex items-center justify-center text-white ${m.type === 'Video Call' ? 'bg-blue-500' : 'bg-emerald-500'}`}><Calendar size={18} /></div><div><p className="text-sm font-semibold text-gray-900">{m.subject}</p><p className="text-xs text-gray-500">{m.with}</p></div></div>
                  <StatusBadge status={m.status} />
                </div>
                <div className="space-y-2 text-sm">
                  <div className="flex items-center gap-2 text-gray-600"><Calendar size={14} /> <span>{m.date}</span> · <Clock size={14} /> <span>{m.time}</span></div>
                  <div className="flex items-center gap-2 text-gray-600"><MapPin size={14} /> <span>{m.location}</span></div>
                  <div className="flex items-center gap-2 text-gray-600"><Briefcase size={14} /> <span>{m.attendees} attendees · {m.type}</span></div>
                </div>
                <div className="flex gap-2 mt-4 pt-3 border-t border-gray-100">
                  <button onClick={() => showToast('info', 'Joining Meeting', `Opening ${m.location}...`)} className="flex-1 px-3 py-2 text-xs bg-blue-600 text-white rounded-lg hover:bg-blue-700">{m.status === 'Upcoming' ? 'Join' : 'View'}</button>
                  <button onClick={() => showToast('info', 'Meeting Details', `Opening ${m.subject} details...`)} className="px-3 py-2 text-xs border border-gray-300 rounded-lg hover:bg-gray-50">Details</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {view === 'campaigns' && (
        <div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
            <div className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl p-4 text-white"><p className="text-xs font-medium opacity-90">Total Campaigns</p><p className="text-2xl font-bold mt-1">{crmEmailCampaigns.length}</p></div>
            <div className="bg-white rounded-xl border border-gray-200 p-4"><p className="text-sm text-gray-500">Emails Sent</p><p className="text-2xl font-bold text-gray-900 mt-1">{crmEmailCampaigns.reduce((s, c) => s + c.sentTo, 0).toLocaleString()}</p></div>
            <div className="bg-white rounded-xl border border-gray-200 p-4"><p className="text-sm text-gray-500">Avg Open Rate</p><p className="text-2xl font-bold text-emerald-600 mt-1">{((crmEmailCampaigns.filter(c => c.opens > 0).reduce((s, c) => s + c.opens / c.sentTo, 0) / crmEmailCampaigns.filter(c => c.opens > 0).length) * 100).toFixed(1)}%</p></div>
            <div className="bg-white rounded-xl border border-gray-200 p-4"><p className="text-sm text-gray-500">Avg CTR</p><p className="text-2xl font-bold text-blue-600 mt-1">{((crmEmailCampaigns.filter(c => c.clicks > 0).reduce((s, c) => s + c.clicks / c.sentTo, 0) / crmEmailCampaigns.filter(c => c.clicks > 0).length) * 100).toFixed(1)}%</p></div>
          </div>
          <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50 border-b border-gray-200">
                  <tr>
                    <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase">Campaign</th>
                    <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase">Subject</th>
                    <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase">Sent</th>
                    <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase">Opens</th>
                    <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase">Clicks</th>
                    <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase">Date</th>
                    <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase">Status</th>
                    <th className="text-right px-4 py-3 text-xs font-semibold text-gray-500 uppercase">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {crmEmailCampaigns.map(c => (
                    <tr key={c.id} className="hover:bg-gray-50">
                      <td className="px-4 py-3 text-sm font-medium text-gray-900">{c.name}</td>
                      <td className="px-4 py-3 text-sm text-gray-600 max-w-xs truncate">{c.subject}</td>
                      <td className="px-4 py-3 text-sm font-semibold text-gray-900">{c.sentTo.toLocaleString()}</td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-2"><span className="text-sm text-gray-900 font-medium">{c.opens}</span><span className="text-xs text-gray-500">({c.sentTo > 0 ? ((c.opens / c.sentTo) * 100).toFixed(0) : 0}%)</span></div>
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-2"><span className="text-sm text-gray-900 font-medium">{c.clicks}</span><span className="text-xs text-gray-500">({c.sentTo > 0 ? ((c.clicks / c.sentTo) * 100).toFixed(0) : 0}%)</span></div>
                      </td>
                      <td className="px-4 py-3 text-sm text-gray-500">{c.sent}</td>
                      <td className="px-4 py-3"><StatusBadge status={c.status} /></td>
                      <td className="px-4 py-3 text-right">
                        <button onClick={() => openModal({ title: c.name, size: 'lg', content: (
                          <div className="space-y-4">
                            <div className="grid grid-cols-3 gap-3">
                              <div className="p-4 bg-blue-50 rounded-lg text-center"><p className="text-xs text-gray-500">Sent</p><p className="text-2xl font-bold text-blue-600">{c.sentTo.toLocaleString()}</p></div>
                              <div className="p-4 bg-emerald-50 rounded-lg text-center"><p className="text-xs text-gray-500">Opens</p><p className="text-2xl font-bold text-emerald-600">{c.opens}</p><p className="text-xs text-gray-500">{c.sentTo > 0 ? ((c.opens / c.sentTo) * 100).toFixed(1) : 0}%</p></div>
                              <div className="p-4 bg-purple-50 rounded-lg text-center"><p className="text-xs text-gray-500">Clicks</p><p className="text-2xl font-bold text-purple-600">{c.clicks}</p><p className="text-xs text-gray-500">{c.sentTo > 0 ? ((c.clicks / c.sentTo) * 100).toFixed(1) : 0}%</p></div>
                            </div>
                            <div className="p-4 bg-gray-50 rounded-lg"><p className="text-xs text-gray-500 mb-1">Email Subject</p><p className="text-sm font-medium text-gray-900">{c.subject}</p></div>
                            <div><p className="text-xs font-semibold text-gray-700 mb-2">Funnel Visualization</p><div className="space-y-2"><div className="flex items-center gap-3"><span className="text-xs text-gray-500 w-16">Sent</span><div className="flex-1 bg-blue-500 h-8 rounded flex items-center justify-end pr-2 text-white text-xs font-bold">{c.sentTo.toLocaleString()}</div></div><div className="flex items-center gap-3"><span className="text-xs text-gray-500 w-16">Opened</span><div className="flex-1 bg-emerald-500 h-8 rounded flex items-center justify-end pr-2 text-white text-xs font-bold" style={{ width: `${(c.opens / c.sentTo) * 100}%` }}>{c.opens}</div></div><div className="flex items-center gap-3"><span className="text-xs text-gray-500 w-16">Clicked</span><div className="flex-1 bg-purple-500 h-8 rounded flex items-center justify-end pr-2 text-white text-xs font-bold" style={{ width: `${(c.clicks / c.sentTo) * 100}%` }}>{c.clicks}</div></div></div></div>
                          </div>
                        ) })} className="p-1.5 rounded-lg hover:bg-gray-100 text-gray-500"><Eye size={15} /></button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {view === 'forecast' && (
        <div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
            <div className="bg-gradient-to-br from-blue-500 to-indigo-600 rounded-xl p-5 text-white">
              <div className="flex items-center gap-2 mb-2 opacity-90"><BarChart3 size={16} /> <p className="text-xs font-medium">Q1 2024 Forecast</p></div>
              <p className="text-3xl font-bold">₹43.8L</p>
              <p className="text-xs opacity-80 mt-1">Based on weighted pipeline</p>
            </div>
            <div className="bg-white rounded-xl border border-gray-200 p-5"><p className="text-xs text-gray-500 font-semibold uppercase">Best Case</p><p className="text-2xl font-bold text-emerald-600 mt-1">₹43.8L</p><p className="text-xs text-gray-500 mt-1">All opps close at stated probability</p></div>
            <div className="bg-white rounded-xl border border-gray-200 p-5"><p className="text-xs text-gray-500 font-semibold uppercase">Committed</p><p className="text-2xl font-bold text-blue-600 mt-1">₹8.5L</p><p className="text-xs text-gray-500 mt-1">Deals at 80%+ probability</p></div>
            <div className="bg-white rounded-xl border border-gray-200 p-5"><p className="text-xs text-gray-500 font-semibold uppercase">Pipeline Total</p><p className="text-2xl font-bold text-gray-900 mt-1">₹43.8L</p><p className="text-xs text-gray-500 mt-1">All open opportunities</p></div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-white rounded-xl border border-gray-200 p-6">
              <h3 className="font-semibold text-gray-900 mb-4">Forecast by Stage</h3>
              <div className="space-y-3">
                {pipelineStages.slice(0, -1).map(stage => {
                  const stageOpps = crmOpportunities.filter(o => o.stage === stage);
                  const stageValue = stageOpps.reduce((s, o) => s + o.amount * o.probability / 100, 0);
                  const maxVal = Math.max(...pipelineStages.map(s => crmOpportunities.filter(o => o.stage === s).reduce((sum, o) => sum + o.amount * o.probability / 100, 0)));
                  return (
                    <div key={stage}>
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-sm font-medium text-gray-700">{stage}</span>
                        <span className="text-sm font-bold text-gray-900">₹{(stageValue / 100000).toFixed(2)}L ({stageOpps.length})</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-3">
                        <div className={`h-3 rounded-full ${stageColors[stage]}`} style={{ width: `${maxVal > 0 ? (stageValue / maxVal) * 100 : 0}%` }}></div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="bg-white rounded-xl border border-gray-200 p-6">
              <h3 className="font-semibold text-gray-900 mb-4">Sales by Rep</h3>
              <div className="space-y-3">
                {Array.from(new Set(crmOpportunities.map(o => o.owner))).map(owner => {
                  const ownerOpps = crmOpportunities.filter(o => o.owner === owner);
                  const ownerValue = ownerOpps.reduce((s, o) => s + o.amount * o.probability / 100, 0);
                  const wonCount = ownerOpps.filter(o => o.stage === 'Won').length;
                  return (
                    <div key={owner} className="p-3 bg-gray-50 rounded-lg">
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-2"><div className="w-8 h-8 bg-gradient-to-br from-blue-400 to-indigo-500 rounded-full flex items-center justify-center text-white text-xs font-bold">{owner.split(' ').map(n => n[0]).join('')}</div><div><p className="text-sm font-medium text-gray-900">{owner}</p><p className="text-xs text-gray-500">{ownerOpps.length} opps · {wonCount} won</p></div></div>
                        <p className="text-sm font-bold text-gray-900">₹{(ownerValue / 100000).toFixed(1)}L</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// =================== SELLING ===================
function SellingModule() {
  const { showToast, openModal } = useApp();
  const [view, setView] = useState<'orders' | 'customers' | 'invoices'>('orders');
  const [orders, setOrders] = useState(rawSalesOrders);
  const [customers] = useState(rawCustomers);
  const [search, setSearch] = useState('');
  const [assignerState, setAssignerState] = useState<{ show: boolean; type: 'Authorize' | 'Approve'; orderId: string } | null>(null);
  const [printDoc, setPrintDoc] = useState<'Invoice' | 'Purchase Order' | 'Delivery Note' | null>(null);

  const totalRevenue = orders.reduce((s, o) => s + o.amount, 0);
  const filteredOrders = search ? orders.filter(o => o.customer.toLowerCase().includes(search.toLowerCase()) || o.id.toLowerCase().includes(search.toLowerCase())) : orders;

  const handleApprove = (o: typeof orders[0]) => {
    setAssignerState({ show: true, type: 'Approve', orderId: o.id });
  };

  const handleAssignerConfirm = (assignee: string, note: string) => {
    if (assignerState) {
      setOrders(prev => prev.map(x => x.id === assignerState.orderId ? { ...x, status: 'Approved' } : x));
      showToast('success', `${assignerState.type} Request Sent`, `${assignerState.orderId} sent to ${assignee} for ${assignerState.type.toLowerCase()}${note ? ` with note: "${note}"` : ''}`);
    }
  };

  const handleViewOrder = (o: typeof orders[0]) => {
    openModal({
      title: `Sales Order ${o.id}`,
      size: 'xl',
      content: (
        <div className="space-y-4">
          <div className="grid grid-cols-4 gap-3">
            <div className="p-4 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl border border-blue-200"><p className="text-xs text-blue-700 font-semibold uppercase">Customer</p><p className="text-sm font-bold text-gray-900 mt-1">{o.customer}</p></div>
            <div className="p-4 bg-gradient-to-br from-emerald-50 to-teal-50 rounded-xl border border-emerald-200"><p className="text-xs text-emerald-700 font-semibold uppercase">Total Amount</p><p className="text-sm font-bold text-gray-900 mt-1">₹{o.amount.toLocaleString()}</p></div>
            <div className="p-4 bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl border border-purple-200"><p className="text-xs text-purple-700 font-semibold uppercase">Items</p><p className="text-sm font-bold text-gray-900 mt-1">{o.items} line items</p></div>
            <div className="p-4 bg-gradient-to-br from-amber-50 to-orange-50 rounded-xl border border-amber-200"><p className="text-xs text-amber-700 font-semibold uppercase">Delivery Date</p><p className="text-sm font-bold text-gray-900 mt-1">{o.deliveryDate}</p></div>
          </div>
          <div className="p-4 bg-gray-50 rounded-xl">
            <h4 className="text-sm font-semibold text-gray-900 mb-3">Line Items</h4>
            <table className="w-full text-sm">
              <thead><tr className="text-xs text-gray-500 uppercase border-b border-gray-200"><th className="text-left pb-2">Item</th><th className="text-right pb-2">Qty</th><th className="text-right pb-2">Rate</th><th className="text-right pb-2">Amount</th></tr></thead>
              <tbody>
                {[{ name: 'Software License', qty: 2, rate: o.amount * 0.4 }, { name: 'Implementation', qty: 1, rate: o.amount * 0.35 }, { name: 'Training', qty: 1, rate: o.amount * 0.25 }].map((it, i) => (
                  <tr key={i} className="border-b border-gray-100"><td className="py-2 text-gray-900">{it.name}</td><td className="text-right py-2 text-gray-600">{it.qty}</td><td className="text-right py-2 text-gray-600">₹{it.rate.toLocaleString()}</td><td className="text-right py-2 font-semibold text-gray-900">₹{(it.qty * it.rate).toLocaleString()}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="p-3 bg-gray-50 rounded-lg"><p className="text-xs text-gray-500">Order Date</p><p className="text-sm font-medium text-gray-900 flex items-center gap-1 mt-1"><Calendar size={12} /> {o.date}</p></div>
            <div className="p-3 bg-gray-50 rounded-lg"><p className="text-xs text-gray-500">Status</p><p className="text-sm font-medium text-gray-900 mt-1">{o.status}</p></div>
          </div>
          <div className="flex gap-2 pt-2 border-t border-gray-200">
            <button onClick={() => setPrintDoc('Invoice')} className="flex-1 px-3 py-2 text-xs bg-blue-50 text-blue-600 rounded-lg hover:bg-blue-100 flex items-center justify-center gap-1"><FileText size={12} /> Customize Invoice</button>
            <button onClick={() => setPrintDoc('Delivery Note')} className="flex-1 px-3 py-2 text-xs bg-purple-50 text-purple-600 rounded-lg hover:bg-purple-100 flex items-center justify-center gap-1"><FileText size={12} /> Delivery Note</button>
            <button onClick={() => showToast('info', 'Convert to Invoice', 'Creating invoice from order...')} className="flex-1 px-3 py-2 text-xs bg-emerald-50 text-emerald-600 rounded-lg hover:bg-emerald-100 flex items-center justify-center gap-1"><Check size={12} /> Invoice</button>
          </div>
        </div>
      )
    });
  };

  const handleNewOrder = () => {
    openModal({
      title: 'Create Sales Order',
      size: 'lg',
      content: (
        <form onSubmit={e => { e.preventDefault(); showToast('success', 'Order Created', 'New sales order saved as draft'); }} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div><label className="block text-sm font-medium text-gray-700 mb-1">Customer *</label><select required className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm">{customers.map(c => <option key={c.id}>{c.name}</option>)}</select></div>
            <div><label className="block text-sm font-medium text-gray-700 mb-1">Order Date *</label><input type="date" required className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm" /></div>
            <div><label className="block text-sm font-medium text-gray-700 mb-1">Delivery Date</label><input type="date" className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm" /></div>
            <div><label className="block text-sm font-medium text-gray-700 mb-1">Payment Terms</label><select className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"><option>Net 30</option><option>Net 60</option><option>Cash on Delivery</option></select></div>
          </div>
          <div className="border border-gray-200 rounded-lg p-4">
            <div className="flex items-center justify-between mb-2"><p className="text-sm font-semibold text-gray-900">Line Items</p><button type="button" onClick={() => showToast('info', 'Add Item', 'Opening item selector...')} className="text-xs text-blue-600 hover:underline">+ Add Item</button></div>
            <p className="text-xs text-gray-400">No items added yet</p>
          </div>
          <div className="flex justify-end gap-2 pt-4 border-t border-gray-200">
            <button type="button" className="px-4 py-2 text-sm border border-gray-300 rounded-lg hover:bg-gray-50">Save Draft</button>
            <button type="submit" className="px-4 py-2 text-sm bg-blue-600 text-white rounded-lg hover:bg-blue-700">Create Order</button>
          </div>
        </form>
      )
    });
  };

  return (
    <div>
      <PageHeader title="Selling" subtitle="Manage customers, sales orders, and invoices" action={handleNewOrder} actionLabel="New Sales Order" />

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        <div className="bg-white rounded-xl border border-gray-200 p-4"><p className="text-sm text-gray-500">Total Orders</p><p className="text-2xl font-bold text-gray-900 mt-1">{orders.length}</p></div>
        <div className="bg-white rounded-xl border border-gray-200 p-4"><p className="text-sm text-gray-500">Total Revenue</p><p className="text-2xl font-bold text-blue-600 mt-1">₹{(totalRevenue / 100000).toFixed(1)}L</p></div>
        <div className="bg-white rounded-xl border border-gray-200 p-4"><p className="text-sm text-gray-500">Pending Approval</p><p className="text-2xl font-bold text-amber-600 mt-1">{orders.filter(o => o.status.includes('Pending')).length}</p></div>
        <div className="bg-white rounded-xl border border-gray-200 p-4"><p className="text-sm text-gray-500">Avg Order Value</p><p className="text-2xl font-bold text-emerald-600 mt-1">₹{(totalRevenue / orders.length / 1000).toFixed(0)}K</p></div>
      </div>

      <div className="flex items-center gap-1 bg-gray-100 rounded-lg p-1 mb-6 w-fit">
        {(['orders', 'invoices', 'customers'] as const).map(v => (
          <button key={v} onClick={() => setView(v)} className={`px-4 py-2 text-sm rounded-md transition-colors capitalize ${view === v ? 'bg-white shadow text-gray-900 font-medium' : 'text-gray-600'}`}>
            {v === 'orders' ? 'Sales Orders' : v}
          </button>
        ))}
      </div>

      {view === 'orders' && (
        <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
          <SearchBar placeholder="Search orders..." value={search} onChange={setSearch} onExport={() => { exportToCSV('sales_orders.csv', ['Order #', 'Customer', 'Date', 'Items', 'Amount', 'Status'], filteredOrders.map(o => [o.id, o.customer, o.date, o.items, o.amount, o.status])); showToast('success', 'Exported', 'Sales orders exported'); }} />
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase">Order #</th>
                  <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase">Customer</th>
                  <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase">Date</th>
                  <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase">Items</th>
                  <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase">Amount</th>
                  <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase">Delivery</th>
                  <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase">Status</th>
                  <th className="text-right px-4 py-3 text-xs font-semibold text-gray-500 uppercase">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {filteredOrders.map(o => (
                  <tr key={o.id} className="hover:bg-gray-50">
                    <td className="px-4 py-3 text-sm font-mono font-medium text-blue-600">{o.id}</td>
                    <td className="px-4 py-3 text-sm text-gray-900">{o.customer}</td>
                    <td className="px-4 py-3 text-sm text-gray-500">{o.date}</td>
                    <td className="px-4 py-3 text-sm text-gray-600">{o.items}</td>
                    <td className="px-4 py-3 text-sm font-semibold text-gray-900">₹{(o.amount / 1000).toFixed(0)}K</td>
                    <td className="px-4 py-3 text-sm text-gray-500">{o.deliveryDate}</td>
                    <td className="px-4 py-3"><StatusBadge status={o.status} /></td>
                    <td className="px-4 py-3 text-right">
                      <div className="flex items-center justify-end gap-1">
                        <button onClick={() => handleViewOrder(o)} className="p-1.5 rounded-lg hover:bg-gray-100 text-gray-500"><Eye size={15} /></button>
                        {o.status.includes('Pending') && <button onClick={() => handleApprove(o)} className="px-2 py-1 text-xs bg-emerald-600 text-white rounded hover:bg-emerald-700">Approve</button>}
                        <button onClick={() => setPrintDoc('Invoice')} className="p-1.5 rounded-lg hover:bg-gray-100 text-gray-500" title="Customize Template"><Printer size={15} /></button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <Pagination total={filteredOrders.length} />
        </div>
      )}

      {view === 'invoices' && (
        <div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
            <div className="bg-gradient-to-br from-blue-500 to-indigo-600 rounded-xl p-4 text-white"><p className="text-xs font-medium opacity-90">Total Invoices</p><p className="text-2xl font-bold mt-1">{orders.length}</p></div>
            <div className="bg-white rounded-xl border border-gray-200 p-4"><p className="text-sm text-gray-500">Paid</p><p className="text-2xl font-bold text-emerald-600 mt-1">₹{(totalRevenue * 0.6 / 100000).toFixed(1)}L</p></div>
            <div className="bg-white rounded-xl border border-gray-200 p-4"><p className="text-sm text-gray-500">Pending</p><p className="text-2xl font-bold text-amber-600 mt-1">₹{(totalRevenue * 0.3 / 100000).toFixed(1)}L</p></div>
            <div className="bg-white rounded-xl border border-gray-200 p-4"><p className="text-sm text-gray-500">Overdue</p><p className="text-2xl font-bold text-red-600 mt-1">₹{(totalRevenue * 0.1 / 100000).toFixed(1)}L</p></div>
          </div>
          <SearchBar placeholder="Search invoices..." value={search} onChange={setSearch} onExport={() => { exportToCSV('invoices.csv', ['Invoice #', 'Customer', 'Date', 'Amount', 'Status'], filteredOrders.map(o => [o.id.replace('SO', 'INV'), o.customer, o.date, o.amount, o.status])); showToast('success', 'Exported', 'Invoices exported'); }} />
          <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50 border-b border-gray-200">
                  <tr>
                    <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase">Invoice #</th>
                    <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase">Customer</th>
                    <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase">Issue Date</th>
                    <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase">Due Date</th>
                    <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase">Amount</th>
                    <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase">Balance</th>
                    <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase">Status</th>
                    <th className="text-right px-4 py-3 text-xs font-semibold text-gray-500 uppercase">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {filteredOrders.map((o, i) => {
                    const invNo = o.id.replace('SO', 'INV');
                    const paid = o.status === 'Completed' ? o.amount : o.status === 'Partially Delivered' ? o.amount * 0.5 : 0;
                    const balance = o.amount - paid;
                    const status = balance === 0 ? 'Paid' : balance < o.amount ? 'Partially Paid' : i % 4 === 0 ? 'Overdue' : 'Unpaid';
                    return (
                      <tr key={o.id} className="hover:bg-gray-50">
                        <td className="px-4 py-3"><div className="flex items-center gap-2"><FileText size={14} className="text-blue-500" /><span className="text-sm font-mono font-medium text-blue-600">{invNo}</span></div></td>
                        <td className="px-4 py-3 text-sm text-gray-900">{o.customer}</td>
                        <td className="px-4 py-3 text-sm text-gray-500">{o.date}</td>
                        <td className="px-4 py-3 text-sm text-gray-500">{o.deliveryDate}</td>
                        <td className="px-4 py-3 text-sm font-semibold text-gray-900">₹{(o.amount / 1000).toFixed(0)}K</td>
                        <td className="px-4 py-3 text-sm font-medium text-gray-700">₹{(balance / 1000).toFixed(0)}K</td>
                        <td className="px-4 py-3"><StatusBadge status={status} /></td>
                        <td className="px-4 py-3 text-right">
                          <div className="flex items-center justify-end gap-1">
                            <button onClick={() => setPrintDoc('Invoice')} className="p-1.5 rounded-lg hover:bg-gray-100 text-gray-500" title="View Invoice"><Eye size={15} /></button>
                            <button onClick={() => showToast('info', 'Send', `Sending invoice ${invNo} via email...`)} className="p-1.5 rounded-lg hover:bg-gray-100 text-gray-500" title="Email"><Mail size={15} /></button>
                            {status !== 'Paid' && <button onClick={() => showToast('info', 'Record Payment', 'Opening payment receipt form...')} className="px-2 py-1 text-xs bg-emerald-600 text-white rounded hover:bg-emerald-700">Payment</button>}
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
            <Pagination total={filteredOrders.length} />
          </div>
        </div>
      )}

      {view === 'customers' && (
        <div>
          <SearchBar placeholder="Search customers..." value={search} onChange={setSearch} onExport={() => { exportToCSV('customers.csv', ['Code', 'Name', 'Type', 'Status'], customers.map(c => [c.code, c.name, c.type, c.status])); showToast('success', 'Exported', 'Customers exported'); }} />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {customers.map(c => (
              <div key={c.id} className="bg-white rounded-xl border border-gray-200 p-5">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-emerald-400 to-teal-500 rounded-lg flex items-center justify-center text-white font-bold">{c.name[0]}</div>
                  <div><p className="text-sm font-semibold text-gray-900">{c.name}</p><p className="text-xs text-gray-500">{c.code}</p></div>
                </div>
                <div className="text-xs text-gray-500 space-y-1"><div className="flex items-center gap-1"><Mail size={11} /> {c.email}</div></div>
              </div>
            ))}
          </div>
        </div>
      )}

      {assignerState?.show && (
        <ApprovalAssignerModal
          type={assignerState.type}
          onClose={() => setAssignerState(null)}
          onConfirm={(assignee, note) => { handleAssignerConfirm(assignee, note); setAssignerState(null); }}
        />
      )}
      {printDoc && <PrintTemplateEditor docType={printDoc} onClose={() => setPrintDoc(null)} />}
    </div>
  );
}

// =================== BUYING ===================
function BuyingModule() {
  const { showToast, openModal, confirm } = useApp();
  const [view, setView] = useState<'orders' | 'suppliers'>('orders');
  const [orders, setOrders] = useState(rawPurchaseOrders);
  const [search, setSearch] = useState('');
  const totalSpend = orders.reduce((s, o) => s + o.amount, 0);

  const filtered = search ? orders.filter(o => o.supplier.toLowerCase().includes(search.toLowerCase()) || o.id.toLowerCase().includes(search.toLowerCase())) : orders;

  const handleAuthorize = (o: typeof orders[0]) => {
    confirm({ title: 'Authorize Purchase Order', message: `Authorize ${o.id} for ₹${o.amount.toLocaleString()}?`, onConfirm: () => { setOrders(prev => prev.map(x => x.id === o.id ? { ...x, status: 'Approved' } : x)); showToast('success', 'PO Authorized', `${o.id} has been authorized`); } });
  };

  return (
    <div>
      <PageHeader title="Buying (Procurement)" subtitle="Manage suppliers, purchase orders, and goods receipt" action={() => openModal({ title: 'New Purchase Order', size: 'lg', content: <form onSubmit={e => { e.preventDefault(); showToast('success', 'PO Created', 'New purchase order saved as draft'); }} className="space-y-4"><div className="grid grid-cols-2 gap-4"><div><label className="block text-sm font-medium text-gray-700 mb-1">Supplier *</label><select required className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm">{suppliers.map(s => <option key={s.id}>{s.name}</option>)}</select></div><div><label className="block text-sm font-medium text-gray-700 mb-1">Expected Delivery</label><input type="date" className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm" /></div></div><button type="submit" className="px-4 py-2 text-sm bg-blue-600 text-white rounded-lg hover:bg-blue-700">Create PO</button></form> })} actionLabel="New Purchase Order" />

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        <div className="bg-white rounded-xl border border-gray-200 p-4"><p className="text-sm text-gray-500">Total POs</p><p className="text-2xl font-bold text-gray-900 mt-1">{orders.length}</p></div>
        <div className="bg-white rounded-xl border border-gray-200 p-4"><p className="text-sm text-gray-500">Total Spend</p><p className="text-2xl font-bold text-blue-600 mt-1">₹{(totalSpend / 100000).toFixed(1)}L</p></div>
        <div className="bg-white rounded-xl border border-gray-200 p-4"><p className="text-sm text-gray-500">Active Suppliers</p><p className="text-2xl font-bold text-emerald-600 mt-1">{suppliers.length}</p></div>
        <div className="bg-white rounded-xl border border-gray-200 p-4"><p className="text-sm text-gray-500">Pending Approval</p><p className="text-2xl font-bold text-amber-600 mt-1">{orders.filter(o => o.status.includes('Pending')).length}</p></div>
      </div>

      <div className="flex items-center gap-1 bg-gray-100 rounded-lg p-1 mb-6 w-fit">
        {(['orders', 'suppliers'] as const).map(v => (
          <button key={v} onClick={() => setView(v)} className={`px-4 py-2 text-sm rounded-md transition-colors ${view === v ? 'bg-white shadow text-gray-900 font-medium' : 'text-gray-600'}`}>
            {v === 'orders' ? 'Purchase Orders' : 'Suppliers'}
          </button>
        ))}
      </div>

      {view === 'orders' && (
        <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
          <SearchBar placeholder="Search POs..." value={search} onChange={setSearch} onExport={() => { exportToCSV('purchase_orders.csv', ['PO #', 'Supplier', 'Date', 'Amount', 'Status'], filtered.map(o => [o.id, o.supplier, o.date, o.amount, o.status])); showToast('success', 'Exported', 'Purchase orders exported'); }} />
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase">PO #</th>
                  <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase">Supplier</th>
                  <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase">Date</th>
                  <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase">Items</th>
                  <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase">Amount</th>
                  <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase">Expected</th>
                  <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase">Status</th>
                  <th className="text-right px-4 py-3 text-xs font-semibold text-gray-500 uppercase">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {filtered.map(o => (
                  <tr key={o.id} className="hover:bg-gray-50">
                    <td className="px-4 py-3 text-sm font-mono font-medium text-blue-600">{o.id}</td>
                    <td className="px-4 py-3 text-sm text-gray-900">{o.supplier}</td>
                    <td className="px-4 py-3 text-sm text-gray-500">{o.date}</td>
                    <td className="px-4 py-3 text-sm text-gray-600">{o.items}</td>
                    <td className="px-4 py-3 text-sm font-semibold text-gray-900">₹{(o.amount / 1000).toFixed(0)}K</td>
                    <td className="px-4 py-3 text-sm text-gray-500">{o.expectedDelivery}</td>
                    <td className="px-4 py-3"><StatusBadge status={o.status} /></td>
                    <td className="px-4 py-3 text-right">
                      <div className="flex items-center justify-end gap-1">
                        {o.status.includes('Pending') && <button onClick={() => handleAuthorize(o)} className="px-2 py-1 text-xs bg-emerald-600 text-white rounded hover:bg-emerald-700">Authorize</button>}
                        <button onClick={() => openModal({ title: o.id, size: 'md', content: <div className="space-y-2"><p className="text-sm"><strong>Supplier:</strong> {o.supplier}</p><p className="text-sm"><strong>Amount:</strong> ₹{o.amount.toLocaleString()}</p><p className="text-sm"><strong>Expected:</strong> {o.expectedDelivery}</p><p className="text-sm"><strong>Status:</strong> {o.status}</p></div> })} className="p-1.5 rounded-lg hover:bg-gray-100 text-gray-500"><Eye size={15} /></button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <Pagination total={filtered.length} />
        </div>
      )}

      {view === 'suppliers' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {suppliers.map(s => (
            <div key={s.id} className="bg-white rounded-xl border border-gray-200 p-5">
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-amber-400 to-orange-500 rounded-lg flex items-center justify-center text-white font-bold">{s.name[0]}</div>
                  <div><p className="text-sm font-semibold text-gray-900">{s.name}</p><p className="text-xs text-gray-500">{s.code}</p></div>
                </div>
                <StatusBadge status={s.status} />
              </div>
              <div className="grid grid-cols-2 gap-4 mt-4 pt-3 border-t border-gray-100">
                <div><p className="text-xs text-gray-500">Outstanding</p><p className="text-sm font-semibold text-gray-900">₹{s.outstanding.toLocaleString()}</p></div>
                <div><p className="text-xs text-gray-500">Credit Limit</p><p className="text-sm font-semibold text-gray-900">₹{(s.creditLimit / 100000).toFixed(1)}L</p></div>
              </div>
              <button onClick={() => openModal({ title: s.name, size: 'md', content: <div className="space-y-2"><p className="text-sm"><strong>Contact:</strong> {s.contact}</p><p className="text-sm"><strong>Email:</strong> {s.email}</p><p className="text-sm"><strong>Outstanding:</strong> ₹{s.outstanding.toLocaleString()}</p><p className="text-sm"><strong>Credit Limit:</strong> ₹{s.creditLimit.toLocaleString()}</p></div> })} className="mt-3 w-full py-2 text-xs bg-blue-50 text-blue-600 rounded-lg hover:bg-blue-100 font-medium">View Details</button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// =================== STOCK ===================
function StockModule() {
  const { showToast, openModal } = useApp();
  const [stock] = useState(rawStockItems);
  const [search, setSearch] = useState('');
  const totalValue = stock.reduce((s, i) => s + i.value, 0);
  const lowStock = stock.filter(i => i.qty <= i.reorderLevel);
  const filtered = search ? stock.filter(i => i.name.toLowerCase().includes(search.toLowerCase()) || i.code.toLowerCase().includes(search.toLowerCase())) : stock;

  const handleReorder = (item: typeof stock[0]) => {
    openModal({
      title: `Reorder ${item.name}`,
      size: 'md',
      content: (
        <form onSubmit={e => { e.preventDefault(); showToast('success', 'Reorder Request', `Reorder request created for ${item.name}`); }} className="space-y-4">
          <div><label className="block text-sm font-medium text-gray-700 mb-1">Current Quantity</label><p className="text-sm text-gray-900 font-medium">{item.qty} units</p></div>
          <div><label className="block text-sm font-medium text-gray-700 mb-1">Reorder Level</label><p className="text-sm text-gray-900 font-medium">{item.reorderLevel} units</p></div>
          <div><label className="block text-sm font-medium text-gray-700 mb-1">Quantity to Order *</label><input type="number" required defaultValue={item.reorderLevel * 2} className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm" /></div>
          <div><label className="block text-sm font-medium text-gray-700 mb-1">Preferred Supplier</label><select className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm">{suppliers.map(s => <option key={s.id}>{s.name}</option>)}</select></div>
          <button type="submit" className="w-full px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 text-sm">Create Reorder Request</button>
        </form>
      )
    });
  };

  return (
    <div>
      <PageHeader title="Stock (Inventory)" subtitle="Manage inventory, warehouses, and stock movements" action={() => openModal({ title: 'Stock Entry', size: 'lg', content: <form onSubmit={e => { e.preventDefault(); showToast('success', 'Stock Entry', 'Stock entry recorded'); }} className="space-y-4"><div className="grid grid-cols-2 gap-4"><div><label className="block text-sm font-medium text-gray-700 mb-1">Type</label><select className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"><option>Receipt</option><option>Issue</option><option>Transfer</option><option>Adjustment</option></select></div><div><label className="block text-sm font-medium text-gray-700 mb-1">Warehouse</label><select className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"><option>Main Warehouse</option><option>Warehouse B</option></select></div></div><button type="submit" className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 text-sm">Submit Entry</button></form> })} actionLabel="Stock Entry" />

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        <div className="bg-white rounded-xl border border-gray-200 p-4"><p className="text-sm text-gray-500">Total Items</p><p className="text-2xl font-bold text-gray-900 mt-1">{stock.length}</p></div>
        <div className="bg-white rounded-xl border border-gray-200 p-4"><p className="text-sm text-gray-500">Total Value</p><p className="text-2xl font-bold text-blue-600 mt-1">₹{(totalValue / 100000).toFixed(1)}L</p></div>
        <div className="bg-white rounded-xl border border-gray-200 p-4"><p className="text-sm text-gray-500">Low Stock Alerts</p><p className="text-2xl font-bold text-red-600 mt-1">{lowStock.length}</p></div>
        <div className="bg-white rounded-xl border border-gray-200 p-4"><p className="text-sm text-gray-500">Warehouses</p><p className="text-2xl font-bold text-emerald-600 mt-1">2</p></div>
      </div>

      {lowStock.length > 0 && (
        <div className="bg-red-50 border border-red-200 rounded-xl p-4 mb-6 flex items-center gap-3">
          <AlertCircle size={20} className="text-red-500 flex-shrink-0" />
          <p className="text-sm text-red-800 flex-1"><strong>Alert:</strong> {lowStock.length} item(s) below reorder level</p>
          <button onClick={() => lowStock.forEach(handleReorder)} className="px-3 py-1.5 text-xs bg-red-600 text-white rounded-lg hover:bg-red-700">Reorder All</button>
        </div>
      )}

      <SearchBar placeholder="Search items..." value={search} onChange={setSearch} onExport={() => { exportToCSV('stock.csv', ['Code', 'Name', 'Group', 'Warehouse', 'Qty', 'Rate', 'Value'], filtered.map(i => [i.code, i.name, i.group, i.warehouse, i.qty, i.rate, i.value])); showToast('success', 'Exported', 'Stock data exported'); }} />

      <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase">Item</th>
                <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase">Group</th>
                <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase">Warehouse</th>
                <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase">Qty</th>
                <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase">Rate</th>
                <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase">Value</th>
                <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase">Reorder</th>
                <th className="text-right px-4 py-3 text-xs font-semibold text-gray-500 uppercase">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {filtered.map(i => (
                <tr key={i.id} className={`hover:bg-gray-50 ${i.qty <= i.reorderLevel ? 'bg-red-50/50' : ''}`}>
                  <td className="px-4 py-3"><p className="text-sm font-medium text-gray-900">{i.name}</p><p className="text-xs text-gray-500">{i.code}</p></td>
                  <td className="px-4 py-3 text-sm text-gray-600">{i.group}</td>
                  <td className="px-4 py-3 text-sm text-gray-600">{i.warehouse}</td>
                  <td className="px-4 py-3"><span className={`text-sm font-bold ${i.qty <= i.reorderLevel ? 'text-red-600' : 'text-gray-900'}`}>{i.qty}</span></td>
                  <td className="px-4 py-3 text-sm text-gray-600">₹{i.rate.toLocaleString()}</td>
                  <td className="px-4 py-3 text-sm font-medium text-gray-900">₹{(i.value / 1000).toFixed(0)}K</td>
                  <td className="px-4 py-3 text-sm text-gray-500">{i.reorderLevel}</td>
                  <td className="px-4 py-3 text-right">
                    <div className="flex items-center justify-end gap-1">
                      {i.qty <= i.reorderLevel && <button onClick={() => handleReorder(i)} className="px-2 py-1 text-xs bg-red-600 text-white rounded hover:bg-red-700">Reorder</button>}
                      <button onClick={() => openModal({ title: i.name, size: 'md', content: <div className="space-y-2"><p className="text-sm"><strong>Code:</strong> {i.code}</p><p className="text-sm"><strong>Group:</strong> {i.group}</p><p className="text-sm"><strong>Warehouse:</strong> {i.warehouse}</p><p className="text-sm"><strong>Quantity:</strong> {i.qty}</p><p className="text-sm"><strong>Rate:</strong> ₹{i.rate.toLocaleString()}</p><p className="text-sm"><strong>Value:</strong> ₹{i.value.toLocaleString()}</p></div> })} className="p-1.5 rounded-lg hover:bg-gray-100 text-gray-500"><Eye size={15} /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <Pagination total={filtered.length} />
      </div>
    </div>
  );
}

// =================== ACCOUNTING ===================
function AccountingModule() {
  const { showToast, openModal } = useApp();
  const [expandedAccounts, setExpandedAccounts] = useState<Record<number, boolean>>({ 1: true, 7: true, 10: true, 11: true, 14: true });
  const toggleAccount = (id: number) => setExpandedAccounts(prev => ({ ...prev, [id]: !prev[id] }));
  const topLevelAccounts = chartOfAccounts.filter(a => a.parent === null);
  const childAccounts = (parentId: number) => chartOfAccounts.filter(a => a.parent === parentId);
  const typeColors: Record<string, string> = { Asset: 'text-blue-600', Liability: 'text-red-600', Equity: 'text-purple-600', Income: 'text-emerald-600', Expense: 'text-amber-600' };

  return (
    <div>
      <PageHeader title="Accounting" subtitle="Chart of accounts, journal entries, and financial reports" action={() => openModal({ title: 'New Journal Entry', size: 'lg', content: <form onSubmit={e => { e.preventDefault(); showToast('success', 'Entry Created', 'Journal entry saved as draft'); }} className="space-y-4"><div className="grid grid-cols-2 gap-4"><div><label className="block text-sm font-medium text-gray-700 mb-1">Entry Date</label><input type="date" className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm" /></div><div><label className="block text-sm font-medium text-gray-700 mb-1">Entry Type</label><select className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"><option>Journal</option><option>Payment</option><option>Receipt</option><option>Contra</option></select></div></div><div><label className="block text-sm font-medium text-gray-700 mb-1">Narration</label><textarea rows={2} className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"></textarea></div><button type="submit" className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 text-sm">Save Journal Entry</button></form> })} actionLabel="Journal Entry" />

      <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-6">
        <div className="bg-white rounded-xl border border-gray-200 p-4"><p className="text-sm text-gray-500">Total Assets</p><p className="text-xl font-bold text-blue-600 mt-1">₹1.5Cr</p></div>
        <div className="bg-white rounded-xl border border-gray-200 p-4"><p className="text-sm text-gray-500">Liabilities</p><p className="text-xl font-bold text-red-600 mt-1">₹45L</p></div>
        <div className="bg-white rounded-xl border border-gray-200 p-4"><p className="text-sm text-gray-500">Equity</p><p className="text-xl font-bold text-purple-600 mt-1">₹80L</p></div>
        <div className="bg-white rounded-xl border border-gray-200 p-4"><p className="text-sm text-gray-500">Revenue (YTD)</p><p className="text-xl font-bold text-emerald-600 mt-1">₹1.2Cr</p></div>
        <div className="bg-white rounded-xl border border-gray-200 p-4"><p className="text-sm text-gray-500">Expenses (YTD)</p><p className="text-xl font-bold text-amber-600 mt-1">₹75L</p></div>
      </div>

      <div className="grid grid-cols-3 gap-3 mb-6">
        <button onClick={() => showToast('info', 'Trial Balance', 'Generating trial balance report...')} className="bg-white rounded-xl border border-gray-200 p-4 hover:border-blue-500 hover:shadow-lg transition-all text-left">
          <p className="text-sm font-semibold text-gray-900">Trial Balance</p>
          <p className="text-xs text-gray-500 mt-1">View all account balances</p>
        </button>
        <button onClick={() => showToast('info', 'Profit & Loss', 'Generating P&L statement...')} className="bg-white rounded-xl border border-gray-200 p-4 hover:border-blue-500 hover:shadow-lg transition-all text-left">
          <p className="text-sm font-semibold text-gray-900">Profit & Loss</p>
          <p className="text-xs text-gray-500 mt-1">Income and expense analysis</p>
        </button>
        <button onClick={() => showToast('info', 'Balance Sheet', 'Generating balance sheet...')} className="bg-white rounded-xl border border-gray-200 p-4 hover:border-blue-500 hover:shadow-lg transition-all text-left">
          <p className="text-sm font-semibold text-gray-900">Balance Sheet</p>
          <p className="text-xs text-gray-500 mt-1">Assets, liabilities, equity</p>
        </button>
      </div>

      <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
        <div className="px-4 py-3 border-b border-gray-200 font-semibold text-gray-900 flex items-center justify-between">
          <span>Chart of Accounts</span>
          <button onClick={() => { exportToCSV('chart_of_accounts.csv', ['Code', 'Name', 'Type', 'Balance'], chartOfAccounts.filter(a => !a.isGroup).map(a => [a.code, a.name, a.type, a.balance])); showToast('success', 'Exported', 'Chart of accounts exported'); }} className="text-xs text-blue-600 hover:underline flex items-center gap-1"><Download size={12} /> Export</button>
        </div>
        <div className="p-4">
          {topLevelAccounts.map(account => (
            <div key={account.id} className="mb-2">
              <button onClick={() => toggleAccount(account.id)} className="flex items-center gap-2 w-full text-left py-2 hover:bg-gray-50 rounded-lg px-2">
                <span className="text-gray-400 text-xs">{expandedAccounts[account.id] ? '▼' : '▶'}</span>
                <span className="text-sm font-mono text-gray-500">{account.code}</span>
                <span className="text-sm font-semibold text-gray-900">{account.name}</span>
                <span className={`text-sm font-bold ml-auto ${typeColors[account.type]}`}>₹{(account.balance / 100000).toFixed(1)}L</span>
              </button>
              {expandedAccounts[account.id] && (
                <div className="ml-8">
                  {childAccounts(account.id).map(child => (
                    <button key={child.id} onClick={() => openModal({ title: child.name, size: 'md', content: <div className="space-y-2"><p className="text-sm"><strong>Code:</strong> {child.code}</p><p className="text-sm"><strong>Type:</strong> {child.type}</p><p className="text-sm"><strong>Balance:</strong> ₹{child.balance.toLocaleString()}</p></div> })} className="flex items-center gap-2 w-full text-left py-1.5 px-2 hover:bg-gray-50 rounded-lg">
                      {child.isGroup ? <span className="text-gray-400 text-xs">▶</span> : <span className="w-3"></span>}
                      <span className="text-sm font-mono text-gray-500">{child.code}</span>
                      <span className="text-sm text-gray-700">{child.name}</span>
                      {!child.isGroup && <span className="text-sm font-medium ml-auto text-gray-900">₹{(child.balance / 100000).toFixed(1)}L</span>}
                    </button>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// =================== PROJECTS ===================
function ProjectsModule() {
  const { showToast, openModal } = useApp();
  return (
    <div>
      <PageHeader title="Projects" subtitle="Manage projects, tasks, timesheets, and milestones" action={() => openModal({ title: 'New Project', size: 'lg', content: <form onSubmit={e => { e.preventDefault(); showToast('success', 'Project Created', 'New project initiated'); }} className="space-y-4"><div className="grid grid-cols-2 gap-4"><div><label className="block text-sm font-medium text-gray-700 mb-1">Project Name *</label><input required className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm" /></div><div><label className="block text-sm font-medium text-gray-700 mb-1">Type</label><select className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"><option>Internal</option><option>External</option><option>R&D</option></select></div><div><label className="block text-sm font-medium text-gray-700 mb-1">Start Date</label><input type="date" className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm" /></div><div><label className="block text-sm font-medium text-gray-700 mb-1">Budget (₹)</label><input type="number" className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm" /></div></div><button type="submit" className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 text-sm">Create Project</button></form> })} actionLabel="New Project" />

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        <div className="bg-white rounded-xl border border-gray-200 p-4"><p className="text-sm text-gray-500">Active Projects</p><p className="text-2xl font-bold text-gray-900 mt-1">{projects.filter(p => p.status === 'In Progress').length}</p></div>
        <div className="bg-white rounded-xl border border-gray-200 p-4"><p className="text-sm text-gray-500">Total Budget</p><p className="text-2xl font-bold text-blue-600 mt-1">₹{(projects.reduce((s, p) => s + p.budget, 0) / 100000).toFixed(0)}L</p></div>
        <div className="bg-white rounded-xl border border-gray-200 p-4"><p className="text-sm text-gray-500">Avg Progress</p><p className="text-2xl font-bold text-emerald-600 mt-1">{Math.round(projects.reduce((s, p) => s + p.progress, 0) / projects.length)}%</p></div>
        <div className="bg-white rounded-xl border border-gray-200 p-4"><p className="text-sm text-gray-500">Over Budget</p><p className="text-2xl font-bold text-red-600 mt-1">0</p></div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {projects.map(p => (
          <div key={p.id} className="bg-white rounded-xl border border-gray-200 p-5 hover:shadow-lg transition-shadow cursor-pointer" onClick={() => openModal({ title: p.name, size: 'lg', content: <div className="space-y-3"><div className="grid grid-cols-2 gap-3"><p className="text-sm"><strong>Code:</strong> {p.code}</p><p className="text-sm"><strong>Type:</strong> {p.type}</p><p className="text-sm"><strong>Customer:</strong> {p.customer}</p><p className="text-sm"><strong>Manager:</strong> {p.manager}</p><p className="text-sm"><strong>Start:</strong> {p.startDate}</p><p className="text-sm"><strong>End:</strong> {p.endDate}</p><p className="text-sm"><strong>Budget:</strong> ₹{p.budget.toLocaleString()}</p><p className="text-sm"><strong>Spent:</strong> ₹{p.spent.toLocaleString()}</p></div><div><p className="text-sm font-medium mb-1">Progress: {p.progress}%</p><div className="w-full bg-gray-200 rounded-full h-2"><div className="bg-blue-500 h-2 rounded-full" style={{ width: `${p.progress}%` }}></div></div></div></div> })}>
            <div className="flex items-start justify-between mb-3">
              <div><p className="text-xs text-gray-500 font-mono">{p.code}</p><h3 className="text-lg font-semibold text-gray-900">{p.name}</h3></div>
              <StatusBadge status={p.status} />
            </div>
            <div className="flex items-center gap-4 text-xs text-gray-500 mb-4"><span>{p.type}</span><span>·</span><span>Manager: {p.manager}</span></div>
            <div className="mb-3">
              <div className="flex items-center justify-between text-sm mb-1"><span className="text-gray-600">Progress</span><span className="font-semibold text-gray-900">{p.progress}%</span></div>
              <div className="w-full bg-gray-200 rounded-full h-2.5"><div className={`h-2.5 rounded-full transition-all ${p.progress >= 60 ? 'bg-emerald-500' : p.progress >= 30 ? 'bg-blue-500' : 'bg-amber-500'}`} style={{ width: `${p.progress}%` }}></div></div>
            </div>
            <div className="flex items-center justify-between pt-3 border-t border-gray-100">
              <div><p className="text-xs text-gray-500">Budget</p><p className="text-sm font-semibold text-gray-900">₹{(p.budget / 100000).toFixed(1)}L</p></div>
              <div><p className="text-xs text-gray-500">Spent</p><p className={`text-sm font-semibold ${p.spent > p.budget ? 'text-red-600' : 'text-gray-900'}`}>₹{(p.spent / 100000).toFixed(1)}L</p></div>
              <div className="text-right"><p className="text-xs text-gray-500">Variance</p><p className={`text-sm font-semibold ${p.budget - p.spent >= 0 ? 'text-emerald-600' : 'text-red-600'}`}>{((p.budget - p.spent) / 100000).toFixed(1)}L</p></div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// =================== SUPPORT ===================
function SupportModule() {
  const { showToast, openModal, confirm } = useApp();
  const [tickets, setTickets] = useState(rawSupportTickets);
  const [search, setSearch] = useState('');
  const filtered = search ? tickets.filter(t => t.subject.toLowerCase().includes(search.toLowerCase()) || t.id.toLowerCase().includes(search.toLowerCase()) || t.customer.toLowerCase().includes(search.toLowerCase())) : tickets;

  const handleAssign = (t: typeof tickets[0]) => {
    openModal({
      title: `Assign Ticket ${t.id}`,
      size: 'md',
      content: (
        <form onSubmit={e => { e.preventDefault(); const form = e.target as HTMLFormElement; const agent = (form.querySelector('select') as HTMLSelectElement).value; setTickets(prev => prev.map(x => x.id === t.id ? { ...x, assignedTo: agent, status: 'Assigned' } : x)); showToast('success', 'Ticket Assigned', `${t.id} assigned to ${agent}`); }} className="space-y-4">
          <div><label className="block text-sm font-medium text-gray-700 mb-1">Select Agent *</label><select required className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"><option>Deepa Nair</option><option>Rajesh Kumar</option><option>Karan Singh</option></select></div>
          <div><label className="block text-sm font-medium text-gray-700 mb-1">Internal Note</label><textarea rows={2} className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"></textarea></div>
          <button type="submit" className="w-full px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 text-sm">Assign Ticket</button>
        </form>
      )
    });
  };

  const handleResolve = (t: typeof tickets[0]) => {
    confirm({ title: 'Resolve Ticket', message: `Mark ${t.id} as resolved?`, onConfirm: () => { setTickets(prev => prev.map(x => x.id === t.id ? { ...x, status: 'Resolved' } : x)); showToast('success', 'Ticket Resolved', `${t.id} marked as resolved`); } });
  };

  const handleNewTicket = () => {
    openModal({
      title: 'New Support Ticket',
      size: 'lg',
      content: (
        <form onSubmit={e => { e.preventDefault(); showToast('success', 'Ticket Created', 'New ticket TKT-007 created'); }} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div><label className="block text-sm font-medium text-gray-700 mb-1">Customer *</label><select required className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm">{rawCustomers.map(c => <option key={c.id}>{c.name}</option>)}</select></div>
            <div><label className="block text-sm font-medium text-gray-700 mb-1">Priority</label><select className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"><option>Low</option><option>Medium</option><option>High</option><option>Urgent</option></select></div>
          </div>
          <div><label className="block text-sm font-medium text-gray-700 mb-1">Subject *</label><input required className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm" /></div>
          <div><label className="block text-sm font-medium text-gray-700 mb-1">Description *</label><textarea rows={4} required className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"></textarea></div>
          <button type="submit" className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 text-sm">Create Ticket</button>
        </form>
      )
    });
  };

  return (
    <div>
      <PageHeader title="Support" subtitle="Manage support tickets, SLAs, and knowledge base" action={handleNewTicket} actionLabel="New Ticket" />

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        <div className="bg-white rounded-xl border border-gray-200 p-4"><p className="text-sm text-gray-500">Open Tickets</p><p className="text-2xl font-bold text-red-600 mt-1">{tickets.filter(t => t.status === 'Open').length}</p></div>
        <div className="bg-white rounded-xl border border-gray-200 p-4"><p className="text-sm text-gray-500">In Progress</p><p className="text-2xl font-bold text-blue-600 mt-1">{tickets.filter(t => t.status === 'In Progress').length}</p></div>
        <div className="bg-white rounded-xl border border-gray-200 p-4"><p className="text-sm text-gray-500">Resolved (Month)</p><p className="text-2xl font-bold text-emerald-600 mt-1">{tickets.filter(t => t.status === 'Resolved').length}</p></div>
        <div className="bg-white rounded-xl border border-gray-200 p-4"><p className="text-sm text-gray-500">Avg Resolution</p><p className="text-2xl font-bold text-purple-600 mt-1">4.2 hrs</p></div>
      </div>

      {tickets.filter(t => t.priority === 'Urgent' && t.status !== 'Resolved').length > 0 && (
        <div className="bg-red-50 border border-red-200 rounded-xl p-4 mb-6 flex items-center gap-3">
          <AlertCircle size={20} className="text-red-500 flex-shrink-0" />
          <p className="text-sm text-red-800"><strong>{tickets.filter(t => t.priority === 'Urgent' && t.status !== 'Resolved').length} urgent ticket(s)</strong> need immediate attention!</p>
        </div>
      )}

      <SearchBar placeholder="Search tickets..." value={search} onChange={setSearch} onExport={() => { exportToCSV('tickets.csv', ['Ticket #', 'Customer', 'Priority', 'Status', 'Assigned To'], filtered.map(t => [t.id, t.customer, t.priority, t.status, t.assignedTo])); showToast('success', 'Exported', 'Tickets exported'); }} />

      <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase">Ticket</th>
                <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase">Customer</th>
                <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase">Priority</th>
                <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase">Status</th>
                <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase">Assigned To</th>
                <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase">SLA Deadline</th>
                <th className="text-right px-4 py-3 text-xs font-semibold text-gray-500 uppercase">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {filtered.map(t => (
                <tr key={t.id} className={`hover:bg-gray-50 ${t.priority === 'Urgent' ? 'bg-red-50/30' : ''}`}>
                  <td className="px-4 py-3"><p className="text-sm font-mono font-medium text-blue-600">{t.id}</p><p className="text-xs text-gray-600 mt-0.5 max-w-[200px] truncate">{t.subject}</p></td>
                  <td className="px-4 py-3 text-sm text-gray-700">{t.customer}</td>
                  <td className="px-4 py-3"><StatusBadge status={t.priority} /></td>
                  <td className="px-4 py-3"><StatusBadge status={t.status} /></td>
                  <td className="px-4 py-3 text-sm text-gray-600">{t.assignedTo}</td>
                  <td className="px-4 py-3 text-sm text-gray-500">{t.slaDeadline}</td>
                  <td className="px-4 py-3 text-right">
                    <div className="flex items-center justify-end gap-1">
                      <button onClick={() => openModal({ title: t.id, size: 'lg', content: <div className="space-y-2"><p className="text-sm"><strong>Subject:</strong> {t.subject}</p><p className="text-sm"><strong>Customer:</strong> {t.customer}</p><p className="text-sm"><strong>Priority:</strong> {t.priority}</p><p className="text-sm"><strong>Status:</strong> {t.status}</p><p className="text-sm"><strong>Assigned:</strong> {t.assignedTo}</p><p className="text-sm"><strong>SLA:</strong> {t.slaDeadline}</p></div> })} className="p-1.5 rounded-lg hover:bg-gray-100 text-gray-500"><Eye size={15} /></button>
                      {t.assignedTo === '-' && <button onClick={() => handleAssign(t)} className="px-2 py-1 text-xs bg-blue-600 text-white rounded hover:bg-blue-700">Assign</button>}
                      {t.status !== 'Resolved' && t.assignedTo !== '-' && <button onClick={() => handleResolve(t)} className="px-2 py-1 text-xs bg-emerald-600 text-white rounded hover:bg-emerald-700">Resolve</button>}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <Pagination total={filtered.length} />
      </div>
    </div>
  );
}

export { CRMModule, SellingModule, BuyingModule, StockModule, AccountingModule, ProjectsModule, SupportModule };
