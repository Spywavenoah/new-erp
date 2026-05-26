import { useState, useMemo } from 'react';
import {
  Search, Plus, Filter, Download, Eye, Edit, MoreVertical,
  ChevronLeft, ChevronRight, Check, X, AlertCircle, Star
} from 'lucide-react';
import { employees, jobOpenings as rawJobOpenings, candidates as rawCandidates, leaveApplications as rawLeaveApplications, expenseClaims as rawExpenseClaims, attendanceData, performanceCycles } from '../data/mockData';
import { useApp, exportToCSV } from '../components/ui';

function StatusBadge({ status }: { status: string }) {
  const colors: Record<string, string> = {
    'Active': 'bg-emerald-100 text-emerald-700', 'Published': 'bg-blue-100 text-blue-700',
    'Draft': 'bg-gray-100 text-gray-600', 'Closed': 'bg-gray-200 text-gray-500',
    'Approved': 'bg-emerald-100 text-emerald-700', 'Pending Approval': 'bg-amber-100 text-amber-700',
    'Pending Authorization': 'bg-orange-100 text-orange-700', 'Submitted': 'bg-blue-100 text-blue-700',
    'Completed': 'bg-emerald-100 text-emerald-700', 'On Leave': 'bg-purple-100 text-purple-700',
    'Notice Period': 'bg-red-100 text-red-700', 'Inactive': 'bg-gray-200 text-gray-500',
    'Hired': 'bg-emerald-100 text-emerald-700', 'Offer': 'bg-cyan-100 text-cyan-700',
    'Technical Interview': 'bg-indigo-100 text-indigo-700', 'HR Interview': 'bg-violet-100 text-violet-700',
    'Screening': 'bg-yellow-100 text-yellow-700', 'Self Appraisal': 'bg-blue-100 text-blue-700',
    'Not Started': 'bg-gray-100 text-gray-500', 'Processing': 'bg-amber-100 text-amber-700',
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

interface SearchBarProps {
  placeholder?: string;
  value: string;
  onChange: (v: string) => void;
  onExport?: () => void;
}

function SearchBar({ placeholder = 'Search...', value, onChange, onExport }: SearchBarProps) {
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
        {Array.from({ length: totalPages }, (_, i) => i + 1).slice(0, 5).map(p => (
          <button key={p} onClick={() => setPage(p)} className={`px-3 py-2 rounded-lg text-sm ${p === page ? 'bg-blue-600 text-white' : 'border border-gray-300 hover:bg-gray-50'}`}>{p}</button>
        ))}
        <button onClick={() => setPage(p => Math.min(totalPages, p + 1))} className="p-2 rounded-lg border border-gray-300 hover:bg-gray-50 disabled:opacity-50" disabled={page === totalPages}><ChevronRight size={16} /></button>
      </div>
    </div>
  );
}

// =================== EMPLOYEE LIFECYCLE ===================
function EmployeeList() {
  const { showToast, openModal, confirm } = useApp();
  const [search, setSearch] = useState('');
  const [empList, setEmpList] = useState(employees);

  const filtered = useMemo(() => {
    if (!search) return empList;
    const q = search.toLowerCase();
    return empList.filter(e =>
      e.firstName.toLowerCase().includes(q) ||
      e.lastName.toLowerCase().includes(q) ||
      e.code.toLowerCase().includes(q) ||
      e.department.toLowerCase().includes(q) ||
      e.email.toLowerCase().includes(q)
    );
  }, [search, empList]);

  const handleAddEmployee = () => {
    openModal({
      title: 'Add New Employee',
      size: 'lg',
      content: (
        <form onSubmit={e => { e.preventDefault(); showToast('success', 'Employee Added', 'New employee has been created successfully'); }} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div><label className="block text-sm font-medium text-gray-700 mb-1">First Name *</label><input type="text" required className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none" /></div>
            <div><label className="block text-sm font-medium text-gray-700 mb-1">Last Name *</label><input type="text" required className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none" /></div>
            <div><label className="block text-sm font-medium text-gray-700 mb-1">Email *</label><input type="email" required className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none" /></div>
            <div><label className="block text-sm font-medium text-gray-700 mb-1">Phone</label><input type="tel" className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none" /></div>
            <div><label className="block text-sm font-medium text-gray-700 mb-1">Department *</label><select className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"><option>Engineering</option><option>Sales</option><option>HR</option><option>Finance</option></select></div>
            <div><label className="block text-sm font-medium text-gray-700 mb-1">Designation *</label><input type="text" className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none" /></div>
            <div><label className="block text-sm font-medium text-gray-700 mb-1">Joining Date *</label><input type="date" className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm" /></div>
            <div><label className="block text-sm font-medium text-gray-700 mb-1">Employment Type</label><select className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"><option>Full-time</option><option>Part-time</option><option>Contract</option><option>Intern</option></select></div>
          </div>
          <div className="flex justify-end gap-2 pt-4 border-t border-gray-200">
            <button type="button" onClick={() => window.history.back()} className="px-4 py-2 text-sm border border-gray-300 rounded-lg hover:bg-gray-50">Cancel</button>
            <button type="submit" className="px-4 py-2 text-sm bg-blue-600 text-white rounded-lg hover:bg-blue-700">Save Employee</button>
          </div>
        </form>
      )
    });
  };

  const handleViewEmployee = (emp: typeof employees[0]) => {
    openModal({
      title: `Employee Profile - ${emp.firstName} ${emp.lastName}`,
      size: 'lg',
      content: (
        <div className="space-y-4">
          <div className="flex items-center gap-4 pb-4 border-b border-gray-200">
            <div className="w-16 h-16 bg-gradient-to-br from-blue-400 to-indigo-500 rounded-full flex items-center justify-center text-white text-xl font-bold">{emp.firstName[0]}{emp.lastName[0]}</div>
            <div>
              <h3 className="text-lg font-semibold text-gray-900">{emp.firstName} {emp.lastName}</h3>
              <p className="text-sm text-gray-500">{emp.code} · {emp.designation}</p>
              <StatusBadge status={emp.status} />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div><p className="text-xs text-gray-500">Email</p><p className="text-sm font-medium text-gray-900">{emp.email}</p></div>
            <div><p className="text-xs text-gray-500">Phone</p><p className="text-sm font-medium text-gray-900">{emp.phone}</p></div>
            <div><p className="text-xs text-gray-500">Department</p><p className="text-sm font-medium text-gray-900">{emp.department}</p></div>
            <div><p className="text-xs text-gray-500">Manager</p><p className="text-sm font-medium text-gray-900">{emp.manager}</p></div>
            <div><p className="text-xs text-gray-500">Joining Date</p><p className="text-sm font-medium text-gray-900">{emp.joiningDate}</p></div>
            <div><p className="text-xs text-gray-500">Status</p><StatusBadge status={emp.status} /></div>
          </div>
          <div className="pt-4 border-t border-gray-200">
            <h4 className="text-sm font-semibold text-gray-900 mb-2">Quick Actions</h4>
            <div className="flex flex-wrap gap-2">
              <button onClick={() => showToast('info', 'Promotion Process', 'Opening promotion workflow...')} className="px-3 py-1.5 text-xs bg-purple-100 text-purple-700 rounded-lg hover:bg-purple-200">Promote</button>
              <button onClick={() => showToast('info', 'Transfer Process', 'Opening transfer workflow...')} className="px-3 py-1.5 text-xs bg-blue-100 text-blue-700 rounded-lg hover:bg-blue-200">Transfer</button>
              <button onClick={() => showToast('info', 'Documents', 'Opening document manager...')} className="px-3 py-1.5 text-xs bg-cyan-100 text-cyan-700 rounded-lg hover:bg-cyan-200">Documents</button>
              <button onClick={() => showToast('info', 'Payroll', 'Opening payroll details...')} className="px-3 py-1.5 text-xs bg-emerald-100 text-emerald-700 rounded-lg hover:bg-emerald-200">Payroll</button>
            </div>
          </div>
        </div>
      )
    });
  };

  const handleEditEmployee = (emp: typeof employees[0]) => {
    showToast('info', 'Edit Mode', `Editing employee ${emp.firstName} ${emp.lastName}`);
    handleViewEmployee(emp);
  };

  const handleExport = () => {
    exportToCSV(
      'employees.csv',
      ['Code', 'First Name', 'Last Name', 'Email', 'Department', 'Designation', 'Status', 'Joining Date'],
      filtered.map(e => [e.code, e.firstName, e.lastName, e.email, e.department, e.designation, e.status, e.joiningDate])
    );
    showToast('success', 'Export Complete', `${filtered.length} employees exported to CSV`);
  };

  return (
    <div>
      <PageHeader title="Employee Lifecycle" subtitle="Manage employee records, profiles, and status changes" action={handleAddEmployee} actionLabel="Add Employee" />

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        <div className="bg-white rounded-xl border border-gray-200 p-4"><p className="text-sm text-gray-500">Total Employees</p><p className="text-2xl font-bold text-gray-900 mt-1">{empList.length}</p></div>
        <div className="bg-white rounded-xl border border-gray-200 p-4"><p className="text-sm text-gray-500">Active</p><p className="text-2xl font-bold text-emerald-600 mt-1">{empList.filter(e => e.status === 'Active').length}</p></div>
        <div className="bg-white rounded-xl border border-gray-200 p-4"><p className="text-sm text-gray-500">On Leave</p><p className="text-2xl font-bold text-purple-600 mt-1">{empList.filter(e => e.status === 'On Leave').length}</p></div>
        <div className="bg-white rounded-xl border border-gray-200 p-4"><p className="text-sm text-gray-500">Notice Period</p><p className="text-2xl font-bold text-red-600 mt-1">{empList.filter(e => e.status === 'Notice Period').length}</p></div>
      </div>

      <SearchBar placeholder="Search employees by name, code, department..." value={search} onChange={setSearch} onExport={handleExport} />

      <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase">Employee</th>
                <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase">Department</th>
                <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase">Designation</th>
                <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase">Status</th>
                <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase">Joining</th>
                <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase">Manager</th>
                <th className="text-right px-4 py-3 text-xs font-semibold text-gray-500 uppercase">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {filtered.map(emp => (
                <tr key={emp.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 bg-gradient-to-br from-blue-400 to-indigo-500 rounded-full flex items-center justify-center text-white text-xs font-bold">{emp.firstName[0]}{emp.lastName[0]}</div>
                      <div>
                        <p className="text-sm font-medium text-gray-900">{emp.firstName} {emp.lastName}</p>
                        <p className="text-xs text-gray-500">{emp.code} · {emp.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-sm text-gray-700">{emp.department}</td>
                  <td className="px-4 py-3 text-sm text-gray-700">{emp.designation}</td>
                  <td className="px-4 py-3"><StatusBadge status={emp.status} /></td>
                  <td className="px-4 py-3 text-sm text-gray-500">{emp.joiningDate}</td>
                  <td className="px-4 py-3 text-sm text-gray-500">{emp.manager}</td>
                  <td className="px-4 py-3 text-right">
                    <div className="flex items-center justify-end gap-1">
                      <button onClick={() => handleViewEmployee(emp)} className="p-1.5 rounded-lg hover:bg-gray-100 text-gray-500" title="View"><Eye size={15} /></button>
                      <button onClick={() => handleEditEmployee(emp)} className="p-1.5 rounded-lg hover:bg-gray-100 text-gray-500" title="Edit"><Edit size={15} /></button>
                      <button
                        onClick={() => confirm({ title: 'Deactivate Employee?', message: `Are you sure you want to deactivate ${emp.firstName} ${emp.lastName}?`, variant: 'danger', confirmLabel: 'Deactivate', onConfirm: () => { setEmpList(prev => prev.map(e => e.id === emp.id ? { ...e, status: 'Inactive' } : e)); showToast('success', 'Employee Deactivated', `${emp.firstName} ${emp.lastName} has been marked inactive`); } })}
                        className="p-1.5 rounded-lg hover:bg-gray-100 text-gray-500" title="More"><MoreVertical size={15} /></button>
                    </div>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && <tr><td colSpan={7} className="text-center py-8 text-sm text-gray-500">No employees found matching your search</td></tr>}
            </tbody>
          </table>
        </div>
        <Pagination total={filtered.length} />
      </div>
    </div>
  );
}

// =================== RECRUITMENT ===================
function Recruitment() {
  const { showToast, openModal, confirm } = useApp();
  const [view, setView] = useState<'openings' | 'candidates' | 'pipeline'>('openings');
  const [jobs, setJobs] = useState(rawJobOpenings);
  const [candidates, setCandidates] = useState(rawCandidates);
  const [search, setSearch] = useState('');

  const pipelineStages = ['Screening', 'Technical Interview', 'HR Interview', 'Offer', 'Hired'];

  const handleNewOpening = () => {
    openModal({
      title: 'Create New Job Opening',
      size: 'lg',
      content: (
        <form onSubmit={e => { e.preventDefault(); showToast('success', 'Job Opening Created', 'Your new job opening has been saved as draft'); }} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div><label className="block text-sm font-medium text-gray-700 mb-1">Position Title *</label><input type="text" required className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm" /></div>
            <div><label className="block text-sm font-medium text-gray-700 mb-1">Department *</label><select className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"><option>Engineering</option><option>Sales</option><option>HR</option></select></div>
            <div><label className="block text-sm font-medium text-gray-700 mb-1">Experience Required</label><input type="text" placeholder="3-5 years" className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm" /></div>
            <div><label className="block text-sm font-medium text-gray-700 mb-1">Max Salary (₹)</label><input type="number" className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm" /></div>
          </div>
          <div><label className="block text-sm font-medium text-gray-700 mb-1">Required Skills</label><input type="text" placeholder="React, TypeScript, Node.js" className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm" /></div>
          <div><label className="block text-sm font-medium text-gray-700 mb-1">Job Description</label><textarea rows={4} className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"></textarea></div>
          <div className="flex justify-end gap-2 pt-4 border-t border-gray-200">
            <button type="button" onClick={() => {}} className="px-4 py-2 text-sm border border-gray-300 rounded-lg hover:bg-gray-50">Save as Draft</button>
            <button type="submit" className="px-4 py-2 text-sm bg-blue-600 text-white rounded-lg hover:bg-blue-700">Publish Opening</button>
          </div>
        </form>
      )
    });
  };

  const handleApproveCandidate = (c: typeof candidates[0]) => {
    confirm({
      title: 'Approve Candidate',
      message: `Move ${c.name} to the next stage?`,
      confirmLabel: 'Advance',
      onConfirm: () => {
        const stageOrder = ['Screening', 'Technical Interview', 'HR Interview', 'Offer', 'Hired'];
        const currentIdx = stageOrder.indexOf(c.stage);
        if (currentIdx < stageOrder.length - 1) {
          setCandidates(prev => prev.map(x => x.id === c.id ? { ...x, stage: stageOrder[currentIdx + 1] } : x));
          showToast('success', 'Candidate Advanced', `${c.name} moved to ${stageOrder[currentIdx + 1]}`);
        }
      }
    });
  };

  const handleRejectCandidate = (c: typeof candidates[0]) => {
    confirm({
      title: 'Reject Candidate',
      message: `Are you sure you want to reject ${c.name}?`,
      variant: 'danger',
      confirmLabel: 'Reject',
      onConfirm: () => {
        setCandidates(prev => prev.filter(x => x.id !== c.id));
        showToast('info', 'Candidate Rejected', `${c.name} has been removed from the pipeline`);
      }
    });
  };

  const filteredJobs = search ? jobs.filter(j => j.title.toLowerCase().includes(search.toLowerCase()) || j.department.toLowerCase().includes(search.toLowerCase())) : jobs;
  const filteredCandidates = search ? candidates.filter(c => c.name.toLowerCase().includes(search.toLowerCase()) || c.position.toLowerCase().includes(search.toLowerCase())) : candidates;

  const handleExport = () => {
    if (view === 'openings') {
      exportToCSV('job_openings.csv', ['Title', 'Department', 'Status', 'Applicants', 'Experience', 'Posted'], filteredJobs.map(j => [j.title, j.department, j.status, j.applicants, j.experience, j.postedDate]));
      showToast('success', 'Export Complete', 'Job openings exported');
    } else {
      exportToCSV('candidates.csv', ['Name', 'Email', 'Position', 'Stage', 'Source', 'Rating'], filteredCandidates.map(c => [c.name, c.email, c.position, c.stage, c.source, c.rating]));
      showToast('success', 'Export Complete', 'Candidates exported');
    }
  };

  return (
    <div>
      <PageHeader title="Recruitment" subtitle="Manage job openings, candidates, and hiring pipeline" action={handleNewOpening} actionLabel="New Job Opening" />

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        <div className="bg-white rounded-xl border border-gray-200 p-4"><p className="text-sm text-gray-500">Open Positions</p><p className="text-2xl font-bold text-gray-900 mt-1">{jobs.filter(j => j.status === 'Published').length}</p></div>
        <div className="bg-white rounded-xl border border-gray-200 p-4"><p className="text-sm text-gray-500">Total Applicants</p><p className="text-2xl font-bold text-blue-600 mt-1">{jobs.reduce((s, j) => s + j.applicants, 0)}</p></div>
        <div className="bg-white rounded-xl border border-gray-200 p-4"><p className="text-sm text-gray-500">Interviews This Week</p><p className="text-2xl font-bold text-purple-600 mt-1">8</p></div>
        <div className="bg-white rounded-xl border border-gray-200 p-4"><p className="text-sm text-gray-500">Avg Time to Hire</p><p className="text-2xl font-bold text-emerald-600 mt-1">18 days</p></div>
      </div>

      <div className="flex items-center gap-1 bg-gray-100 rounded-lg p-1 mb-6 w-fit">
        {(['openings', 'candidates', 'pipeline'] as const).map(v => (
          <button key={v} onClick={() => setView(v)} className={`px-4 py-2 text-sm rounded-md transition-colors ${view === v ? 'bg-white shadow text-gray-900 font-medium' : 'text-gray-600'}`}>
            {v === 'openings' ? 'Job Openings' : v === 'candidates' ? 'Candidates' : 'Pipeline'}
          </button>
        ))}
      </div>

      <SearchBar placeholder={`Search ${view}...`} value={search} onChange={setSearch} onExport={handleExport} />

      {view === 'openings' && (
        <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase">Position</th>
                  <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase">Department</th>
                  <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase">Experience</th>
                  <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase">Status</th>
                  <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase">Applicants</th>
                  <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase">Posted</th>
                  <th className="text-right px-4 py-3 text-xs font-semibold text-gray-500 uppercase">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {filteredJobs.map(job => (
                  <tr key={job.id} className="hover:bg-gray-50">
                    <td className="px-4 py-3 text-sm font-medium text-gray-900">{job.title}</td>
                    <td className="px-4 py-3 text-sm text-gray-600">{job.department}</td>
                    <td className="px-4 py-3 text-sm text-gray-600">{job.experience}</td>
                    <td className="px-4 py-3"><StatusBadge status={job.status} /></td>
                    <td className="px-4 py-3 text-sm text-gray-900 font-medium">{job.applicants}</td>
                    <td className="px-4 py-3 text-sm text-gray-500">{job.postedDate}</td>
                    <td className="px-4 py-3 text-right">
                      <div className="flex items-center justify-end gap-1">
                        <button onClick={() => openModal({ title: job.title, size: 'lg', content: <div><p className="text-sm text-gray-600 mb-2"><strong>Department:</strong> {job.department}</p><p className="text-sm text-gray-600 mb-2"><strong>Experience:</strong> {job.experience}</p><p className="text-sm text-gray-600 mb-2"><strong>Applicants:</strong> {job.applicants}</p><p className="text-sm text-gray-600"><strong>Status:</strong> {job.status}</p></div> })} className="p-1.5 rounded-lg hover:bg-gray-100 text-gray-500"><Eye size={15} /></button>
                        <button onClick={() => { showToast('info', 'Edit Mode', `Editing ${job.title}`); }} className="p-1.5 rounded-lg hover:bg-gray-100 text-gray-500"><Edit size={15} /></button>
                        {job.status === 'Published' && (
                          <button onClick={() => confirm({ title: 'Close Opening?', message: `Close the job opening "${job.title}"?`, variant: 'danger', onConfirm: () => { setJobs(prev => prev.map(j => j.id === job.id ? { ...j, status: 'Closed' } : j)); showToast('success', 'Opening Closed', `${job.title} has been closed`); } })} className="px-2 py-1 text-xs bg-red-50 text-red-600 rounded hover:bg-red-100">Close</button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <Pagination total={filteredJobs.length} />
        </div>
      )}

      {view === 'candidates' && (
        <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase">Candidate</th>
                  <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase">Position</th>
                  <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase">Stage</th>
                  <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase">Source</th>
                  <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase">Rating</th>
                  <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase">Applied</th>
                  <th className="text-right px-4 py-3 text-xs font-semibold text-gray-500 uppercase">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {filteredCandidates.map(c => (
                  <tr key={c.id} className="hover:bg-gray-50">
                    <td className="px-4 py-3"><p className="text-sm font-medium text-gray-900">{c.name}</p><p className="text-xs text-gray-500">{c.email}</p></td>
                    <td className="px-4 py-3 text-sm text-gray-600">{c.position}</td>
                    <td className="px-4 py-3"><StatusBadge status={c.stage} /></td>
                    <td className="px-4 py-3 text-sm text-gray-600">{c.source}</td>
                    <td className="px-4 py-3"><div className="flex items-center gap-1"><Star size={14} className="text-amber-400 fill-amber-400" /><span className="text-sm font-medium text-gray-900">{c.rating}</span></div></td>
                    <td className="px-4 py-3 text-sm text-gray-500">{c.appliedDate}</td>
                    <td className="px-4 py-3 text-right">
                      <div className="flex items-center justify-end gap-1">
                        <button onClick={() => openModal({ title: c.name, size: 'lg', content: <div className="space-y-2"><p className="text-sm"><strong>Email:</strong> {c.email}</p><p className="text-sm"><strong>Position:</strong> {c.position}</p><p className="text-sm"><strong>Stage:</strong> {c.stage}</p><p className="text-sm"><strong>Source:</strong> {c.source}</p><p className="text-sm"><strong>Rating:</strong> {c.rating}/5</p></div> })} className="p-1.5 rounded-lg hover:bg-gray-100 text-gray-500"><Eye size={15} /></button>
                        <button onClick={() => handleApproveCandidate(c)} className="p-1.5 rounded-lg hover:bg-emerald-50 text-emerald-600" title="Advance"><Check size={15} /></button>
                        <button onClick={() => handleRejectCandidate(c)} className="p-1.5 rounded-lg hover:bg-red-50 text-red-600" title="Reject"><X size={15} /></button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <Pagination total={filteredCandidates.length} />
        </div>
      )}

      {view === 'pipeline' && (
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
          {pipelineStages.map(stage => {
            const stageCandidates = candidates.filter(c => c.stage === stage);
            return (
              <div key={stage} className="bg-gray-50 rounded-xl p-4">
                <div className="flex items-center justify-between mb-3">
                  <h4 className="text-sm font-semibold text-gray-700">{stage}</h4>
                  <span className="bg-gray-200 text-gray-600 text-xs font-medium px-2 py-0.5 rounded-full">{stageCandidates.length}</span>
                </div>
                <div className="space-y-2">
                  {stageCandidates.map(c => (
                    <div key={c.id} className="bg-white rounded-lg p-3 border border-gray-200 shadow-sm hover:shadow-md transition-shadow cursor-pointer" onClick={() => openModal({ title: c.name, size: 'md', content: <div className="space-y-2"><p className="text-sm"><strong>Email:</strong> {c.email}</p><p className="text-sm"><strong>Position:</strong> {c.position}</p><p className="text-sm"><strong>Source:</strong> {c.source}</p><p className="text-sm"><strong>Rating:</strong> {c.rating}/5</p></div> })}>
                      <p className="text-sm font-medium text-gray-900">{c.name}</p>
                      <p className="text-xs text-gray-500 mt-0.5">{c.position}</p>
                      <div className="flex items-center gap-1 mt-2"><Star size={12} className="text-amber-400 fill-amber-400" /><span className="text-xs text-gray-600">{c.rating}</span><span className="text-xs text-gray-400 ml-auto">{c.source}</span></div>
                    </div>
                  ))}
                  {stageCandidates.length === 0 && <p className="text-xs text-gray-400 text-center py-4">No candidates</p>}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

// =================== LEAVES ===================
function Leaves() {
  const { showToast, confirm } = useApp();
  const [leaves, setLeaves] = useState(rawLeaveApplications);
  const [search, setSearch] = useState('');

  const filtered = search ? leaves.filter(l => l.employee.toLowerCase().includes(search.toLowerCase()) || l.type.toLowerCase().includes(search.toLowerCase())) : leaves;

  const handleAuthorize = (l: typeof leaves[0]) => {
    confirm({ title: 'Authorize Leave', message: `Authorize ${l.employee}'s ${l.type} application?`, onConfirm: () => { setLeaves(prev => prev.map(x => x.id === l.id ? { ...x, status: 'Pending Approval' } : x)); showToast('success', 'Leave Authorized', `${l.employee}'s leave has been authorized`); } });
  };

  const handleApprove = (l: typeof leaves[0]) => {
    confirm({ title: 'Approve Leave', message: `Approve ${l.employee}'s ${l.type} application?`, onConfirm: () => { setLeaves(prev => prev.map(x => x.id === l.id ? { ...x, status: 'Approved' } : x)); showToast('success', 'Leave Approved', `${l.employee}'s leave has been approved`); } });
  };

  const handleReject = (l: typeof leaves[0]) => {
    confirm({ title: 'Reject Leave', message: `Reject ${l.employee}'s leave application?`, variant: 'danger', onConfirm: () => { setLeaves(prev => prev.map(x => x.id === l.id ? { ...x, status: 'Rejected' } : x)); showToast('info', 'Leave Rejected', `${l.employee}'s leave has been rejected`); } });
  };

  const handleExport = () => {
    exportToCSV('leaves.csv', ['Employee', 'Type', 'From', 'To', 'Days', 'Reason', 'Status'], filtered.map(l => [l.employee, l.type, l.from, l.to, l.days, l.reason, l.status]));
    showToast('success', 'Export Complete', 'Leave applications exported');
  };

  return (
    <div>
      <PageHeader title="Leave Management" subtitle="Manage leave applications, balances, and approvals" action={() => showToast('info', 'Apply Leave', 'Opening leave application form...')} actionLabel="Apply Leave" />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {[
          { type: 'Annual Leave', allocated: 24, used: 6, available: 18, color: 'bg-blue-500' },
          { type: 'Sick Leave', allocated: 12, used: 3, available: 9, color: 'bg-red-500' },
          { type: 'Casual Leave', allocated: 10, used: 4, available: 6, color: 'bg-amber-500' },
          { type: 'Maternity Leave', allocated: 180, used: 0, available: 180, color: 'bg-purple-500' },
        ].map(lb => (
          <div key={lb.type} className="bg-white rounded-xl border border-gray-200 p-5">
            <div className="flex items-center justify-between mb-3"><h4 className="text-sm font-semibold text-gray-900">{lb.type}</h4><div className={`w-2.5 h-2.5 rounded-full ${lb.color}`}></div></div>
            <div className="flex items-end justify-between mb-2"><span className="text-3xl font-bold text-gray-900">{lb.available}</span><span className="text-xs text-gray-500">of {lb.allocated} days</span></div>
            <div className="w-full bg-gray-200 rounded-full h-2 mb-2"><div className={`h-2 rounded-full ${lb.color}`} style={{ width: `${(lb.used / lb.allocated) * 100}%` }}></div></div>
            <p className="text-xs text-gray-500">{lb.used} used · {lb.allocated} allocated</p>
          </div>
        ))}
      </div>

      <SearchBar placeholder="Search leave applications..." value={search} onChange={setSearch} onExport={handleExport} />

      <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase">Employee</th>
                <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase">Leave Type</th>
                <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase">Period</th>
                <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase">Days</th>
                <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase">Reason</th>
                <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase">Status</th>
                <th className="text-right px-4 py-3 text-xs font-semibold text-gray-500 uppercase">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {filtered.map(la => (
                <tr key={la.id} className="hover:bg-gray-50">
                  <td className="px-4 py-3 text-sm font-medium text-gray-900">{la.employee}</td>
                  <td className="px-4 py-3 text-sm text-gray-600">{la.type}</td>
                  <td className="px-4 py-3 text-sm text-gray-600">{la.from} → {la.to}</td>
                  <td className="px-4 py-3 text-sm font-medium text-gray-900">{la.days}</td>
                  <td className="px-4 py-3 text-sm text-gray-500">{la.reason}</td>
                  <td className="px-4 py-3"><StatusBadge status={la.status} /></td>
                  <td className="px-4 py-3 text-right">
                    <div className="flex items-center justify-end gap-1">
                      {la.status === 'Pending Authorization' && <button onClick={() => handleAuthorize(la)} className="px-2 py-1 text-xs bg-blue-600 text-white rounded hover:bg-blue-700">Authorize</button>}
                      {la.status === 'Pending Approval' && (<>
                        <button onClick={() => handleApprove(la)} className="px-2 py-1 text-xs bg-emerald-600 text-white rounded hover:bg-emerald-700">Approve</button>
                        <button onClick={() => handleReject(la)} className="px-2 py-1 text-xs bg-red-600 text-white rounded hover:bg-red-700">Reject</button>
                      </>)}
                      {la.status === 'Draft' && <button onClick={() => { setLeaves(prev => prev.map(x => x.id === la.id ? { ...x, status: 'Pending Authorization' } : x)); showToast('info', 'Submitted', `${la.employee}'s leave has been submitted`); }} className="px-2 py-1 text-xs bg-blue-600 text-white rounded hover:bg-blue-700">Submit</button>}
                      <button onClick={() => showToast('info', 'Leave Details', `${la.employee}: ${la.type} (${la.from} to ${la.to})`)} className="p-1.5 rounded-lg hover:bg-gray-100 text-gray-500"><Eye size={15} /></button>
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

// =================== ATTENDANCE ===================
function Attendance() {
  const { showToast } = useApp();
  const [clockedIn, setClockedIn] = useState(true);

  return (
    <div>
      <PageHeader title="Shift & Attendance" subtitle="Track employee attendance, shifts, and overtime" action={() => showToast('info', 'Manual Entry', 'Opening manual attendance entry form...')} actionLabel="Manual Entry" />

      <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-6">
        <div className="bg-white rounded-xl border border-gray-200 p-4"><p className="text-sm text-gray-500">Present Today</p><p className="text-2xl font-bold text-emerald-600 mt-1">10</p></div>
        <div className="bg-white rounded-xl border border-gray-200 p-4"><p className="text-sm text-gray-500">Absent</p><p className="text-2xl font-bold text-red-600 mt-1">1</p></div>
        <div className="bg-white rounded-xl border border-gray-200 p-4"><p className="text-sm text-gray-500">On Leave</p><p className="text-2xl font-bold text-purple-600 mt-1">1</p></div>
        <div className="bg-white rounded-xl border border-gray-200 p-4"><p className="text-sm text-gray-500">Late</p><p className="text-2xl font-bold text-amber-600 mt-1">2</p></div>
        <div className="bg-white rounded-xl border border-gray-200 p-4"><p className="text-sm text-gray-500">Total Hours</p><p className="text-2xl font-bold text-blue-600 mt-1">82h</p></div>
      </div>

      <div className="bg-gradient-to-br from-blue-600 to-indigo-700 rounded-xl p-6 mb-6 text-white">
        <div className="flex items-center justify-between flex-wrap gap-4">
          <div>
            <h3 className="text-lg font-semibold">Clock In / Clock Out</h3>
            <p className="text-blue-200 text-sm mt-1">January 26, 2024 · Friday</p>
            <div className="flex items-center gap-4 mt-4">
              <div className="text-center"><p className="text-xs text-blue-200">Check In</p><p className="text-xl font-bold">09:15 AM</p></div>
              <div className="w-12 h-0.5 bg-blue-400"></div>
              <div className="text-center"><p className="text-xs text-blue-200">Check Out</p><p className="text-xl font-bold">{clockedIn ? '--:--' : '05:45 PM'}</p></div>
              <div className="w-12 h-0.5 bg-blue-400"></div>
              <div className="text-center"><p className="text-xs text-blue-200">Working Hours</p><p className="text-xl font-bold">{clockedIn ? '8h 15m' : '8h 30m'}</p></div>
            </div>
          </div>
          <button onClick={() => { setClockedIn(!clockedIn); showToast('success', clockedIn ? 'Clocked Out' : 'Clocked In', clockedIn ? 'Your attendance has been recorded' : 'Welcome back! You are now clocked in'); }} className="px-6 py-3 bg-white text-blue-600 rounded-xl font-semibold hover:bg-blue-50 transition-colors">{clockedIn ? 'Clock Out' : 'Clock In'}</button>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
        <div className="px-4 py-3 border-b border-gray-200 font-semibold text-gray-900">Weekly Attendance Summary</div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase">Date</th>
                <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase">Present</th>
                <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase">Absent</th>
                <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase">On Leave</th>
                <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase">Late</th>
                <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase">Total Hours</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {attendanceData.map(a => (
                <tr key={a.date} className="hover:bg-gray-50">
                  <td className="px-4 py-3 text-sm font-medium text-gray-900">{a.date}</td>
                  <td className="px-4 py-3 text-sm text-emerald-600 font-medium">{a.present}</td>
                  <td className="px-4 py-3 text-sm text-red-600 font-medium">{a.absent}</td>
                  <td className="px-4 py-3 text-sm text-purple-600 font-medium">{a.onLeave}</td>
                  <td className="px-4 py-3 text-sm text-amber-600 font-medium">{a.late}</td>
                  <td className="px-4 py-3 text-sm text-gray-700">{a.totalHours}h</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

// =================== PERFORMANCE ===================
function Performance() {
  const { showToast } = useApp();
  return (
    <div>
      <PageHeader title="Performance Management" subtitle="Appraisal cycles, goals, and 360-degree feedback" action={() => showToast('info', 'New Cycle', 'Opening appraisal cycle creation wizard...')} actionLabel="New Appraisal Cycle" />

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        <div className="bg-white rounded-xl border border-gray-200 p-4"><p className="text-sm text-gray-500">Active Cycles</p><p className="text-2xl font-bold text-blue-600 mt-1">1</p></div>
        <div className="bg-white rounded-xl border border-gray-200 p-4"><p className="text-sm text-gray-500">Self Appraisals Due</p><p className="text-2xl font-bold text-amber-600 mt-1">8</p></div>
        <div className="bg-white rounded-xl border border-gray-200 p-4"><p className="text-sm text-gray-500">Avg Rating</p><p className="text-2xl font-bold text-emerald-600 mt-1">3.8/5</p></div>
        <div className="bg-white rounded-xl border border-gray-200 p-4"><p className="text-sm text-gray-500">PIPs Active</p><p className="text-2xl font-bold text-red-600 mt-1">1</p></div>
      </div>

      <div className="bg-white rounded-xl border border-gray-200 overflow-hidden mb-6">
        <div className="px-4 py-3 border-b border-gray-200 font-semibold text-gray-900">Appraisal Cycles</div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase">Cycle</th>
                <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase">Period</th>
                <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase">Type</th>
                <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase">Employees</th>
                <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase">Status</th>
                <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase">Deadline</th>
                <th className="text-right px-4 py-3 text-xs font-semibold text-gray-500 uppercase">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {performanceCycles.map(pc => (
                <tr key={pc.id} className="hover:bg-gray-50">
                  <td className="px-4 py-3 text-sm font-medium text-gray-900">{pc.name}</td>
                  <td className="px-4 py-3 text-sm text-gray-600">{pc.period}</td>
                  <td className="px-4 py-3 text-sm text-gray-600">{pc.type}</td>
                  <td className="px-4 py-3 text-sm text-gray-900 font-medium">{pc.employees}</td>
                  <td className="px-4 py-3"><StatusBadge status={pc.status} /></td>
                  <td className="px-4 py-3 text-sm text-gray-500">{pc.deadline}</td>
                  <td className="px-4 py-3 text-right">
                    <button onClick={() => showToast('info', 'Cycle Details', `Opening ${pc.name} details...`)} className="p-1.5 rounded-lg hover:bg-gray-100 text-gray-500"><Eye size={15} /></button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <h3 className="font-semibold text-gray-900 mb-4">Sample Goal Progress - Rajesh Kumar</h3>
        <div className="space-y-4">
          {[
            { goal: 'Complete ERP Module Development', target: '4 modules', progress: 75, status: 'In Progress' },
            { goal: 'Reduce Bug Rate by 20%', target: '< 5 bugs/sprint', progress: 60, status: 'In Progress' },
            { goal: 'Mentor 2 Junior Developers', target: '2 mentees', progress: 100, status: 'Achieved' },
            { goal: 'Implement CI/CD Pipeline', target: 'Full automation', progress: 40, status: 'In Progress' },
          ].map((g, i) => (
            <div key={i} className="flex items-center gap-4">
              <div className="flex-1">
                <div className="flex items-center justify-between mb-1"><p className="text-sm font-medium text-gray-900">{g.goal}</p><span className="text-xs text-gray-500">{g.target}</span></div>
                <div className="flex items-center gap-3">
                  <div className="flex-1 bg-gray-200 rounded-full h-2"><div className={`h-2 rounded-full transition-all ${g.progress >= 100 ? 'bg-emerald-500' : g.progress >= 50 ? 'bg-blue-500' : 'bg-amber-500'}`} style={{ width: `${g.progress}%` }}></div></div>
                  <span className="text-xs font-medium text-gray-600 w-10 text-right">{g.progress}%</span>
                  <StatusBadge status={g.status} />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// =================== EXPENSE CLAIMS ===================
function ExpenseClaims() {
  const { showToast, confirm } = useApp();
  const [claims, setClaims] = useState(rawExpenseClaims);
  const [search, setSearch] = useState('');

  const filtered = search ? claims.filter(c => c.employee.toLowerCase().includes(search.toLowerCase()) || c.category.toLowerCase().includes(search.toLowerCase())) : claims;
  const totalExpenses = claims.reduce((s, e) => s + e.amount, 0);

  const handleApprove = (ec: typeof claims[0]) => {
    confirm({ title: 'Approve Expense', message: `Approve ${ec.employee}'s ₹${ec.amount.toLocaleString()} ${ec.category} claim?`, onConfirm: () => { setClaims(prev => prev.map(x => x.id === ec.id ? { ...x, status: 'Approved' } : x)); showToast('success', 'Expense Approved', `₹${ec.amount.toLocaleString()} approved for ${ec.employee}`); } });
  };

  const handleReject = (ec: typeof claims[0]) => {
    confirm({ title: 'Reject Expense', message: `Reject ${ec.employee}'s expense claim?`, variant: 'danger', onConfirm: () => { setClaims(prev => prev.map(x => x.id === ec.id ? { ...x, status: 'Rejected' } : x)); showToast('info', 'Expense Rejected', `${ec.employee}'s claim has been rejected`); } });
  };

  return (
    <div>
      <PageHeader title="Expense Claims" subtitle="Manage expense reports, approvals, and reimbursements" action={() => showToast('info', 'New Claim', 'Opening expense claim form...')} actionLabel="New Claim" />

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        <div className="bg-white rounded-xl border border-gray-200 p-4"><p className="text-sm text-gray-500">Total Claims (Month)</p><p className="text-2xl font-bold text-gray-900 mt-1">₹{totalExpenses.toLocaleString()}</p></div>
        <div className="bg-white rounded-xl border border-gray-200 p-4"><p className="text-sm text-gray-500">Pending Approval</p><p className="text-2xl font-bold text-amber-600 mt-1">{claims.filter(c => c.status === 'Submitted' || c.status === 'Pending Approval').length}</p></div>
        <div className="bg-white rounded-xl border border-gray-200 p-4"><p className="text-sm text-gray-500">Approved</p><p className="text-2xl font-bold text-emerald-600 mt-1">₹{claims.filter(c => c.status === 'Approved').reduce((s, c) => s + c.amount, 0).toLocaleString()}</p></div>
        <div className="bg-white rounded-xl border border-gray-200 p-4"><p className="text-sm text-gray-500">Reimbursed</p><p className="text-2xl font-bold text-blue-600 mt-1">₹0</p></div>
      </div>

      <SearchBar placeholder="Search expense claims..." value={search} onChange={setSearch} onExport={() => { exportToCSV('expenses.csv', ['Employee', 'Category', 'Amount', 'Date', 'Description', 'Status'], filtered.map(c => [c.employee, c.category, c.amount, c.date, c.description, c.status])); showToast('success', 'Exported', 'Expense claims exported'); }} />

      <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase">Employee</th>
                <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase">Category</th>
                <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase">Amount</th>
                <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase">Date</th>
                <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase">Description</th>
                <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase">Receipt</th>
                <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase">Status</th>
                <th className="text-right px-4 py-3 text-xs font-semibold text-gray-500 uppercase">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {filtered.map(ec => (
                <tr key={ec.id} className="hover:bg-gray-50">
                  <td className="px-4 py-3 text-sm font-medium text-gray-900">{ec.employee}</td>
                  <td className="px-4 py-3 text-sm text-gray-600">{ec.category}</td>
                  <td className="px-4 py-3 text-sm font-semibold text-gray-900">₹{ec.amount.toLocaleString()}</td>
                  <td className="px-4 py-3 text-sm text-gray-500">{ec.date}</td>
                  <td className="px-4 py-3 text-sm text-gray-500 max-w-[200px] truncate">{ec.description}</td>
                  <td className="px-4 py-3">{ec.receipt ? <span className="text-emerald-600 text-xs flex items-center gap-1"><Check size={12} /> Attached</span> : <span className="text-red-500 text-xs flex items-center gap-1"><AlertCircle size={12} /> Missing</span>}</td>
                  <td className="px-4 py-3"><StatusBadge status={ec.status} /></td>
                  <td className="px-4 py-3 text-right">
                    <div className="flex items-center justify-end gap-1">
                      {(ec.status === 'Submitted' || ec.status === 'Pending Approval') && (<>
                        <button onClick={() => handleApprove(ec)} className="px-2 py-1 text-xs bg-emerald-600 text-white rounded hover:bg-emerald-700">Approve</button>
                        <button onClick={() => handleReject(ec)} className="px-2 py-1 text-xs bg-red-600 text-white rounded hover:bg-red-700">Reject</button>
                      </>)}
                      <button onClick={() => showToast('info', 'Expense Details', `${ec.employee}: ${ec.category} - ₹${ec.amount.toLocaleString()}`)} className="p-1.5 rounded-lg hover:bg-gray-100 text-gray-500"><Eye size={15} /></button>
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

export default function HRModule({ module }: { module?: string }) {
  switch (module) {
    case 'hr-employees': return <EmployeeList />;
    case 'hr-recruitment': return <Recruitment />;
    case 'hr-leaves': return <Leaves />;
    case 'hr-attendance': return <Attendance />;
    case 'hr-performance': return <Performance />;
    case 'hr-expenses': return <ExpenseClaims />;
    default: return <EmployeeList />;
  }
}
