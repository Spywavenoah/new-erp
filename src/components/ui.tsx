import { createContext, useContext, useState, useCallback, ReactNode } from 'react';
import { CheckCircle, XCircle, AlertCircle, Info, X, AlertTriangle, User, Download, Eye, Edit, Trash2, Play, Pause, FileText, Building2, Calendar, Plus } from 'lucide-react';
import { users } from '../data/mockData';

// =================== TYPES ===================
export interface Toast { id: string; type: 'success' | 'error' | 'warning' | 'info'; title: string; message?: string; }
export interface ModalConfig { title: string; content: ReactNode; size?: 'sm' | 'md' | 'lg' | 'xl' | 'full'; onClose?: () => void; }
export interface ConfirmConfig { title: string; message: string; confirmLabel?: string; cancelLabel?: string; variant?: 'primary' | 'danger'; onConfirm: () => void; }

interface AppContextType {
  toasts: Toast[];
  showToast: (type: Toast['type'], title: string, message?: string) => void;
  closeModal: () => void;
  openModal: (config: ModalConfig) => void;
  modal: ModalConfig | null;
  confirm: (config: ConfirmConfig) => void;
  confirmState: ConfirmConfig | null;
  clearConfirm: () => void;
}

const AppContext = createContext<AppContextType | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<Toast[]>([]);
  const [modal, setModal] = useState<ModalConfig | null>(null);
  const [confirmState, setConfirmState] = useState<ConfirmConfig | null>(null);

  const showToast = useCallback((type: Toast['type'], title: string, message?: string) => {
    const id = Math.random().toString(36).slice(2);
    setToasts(prev => [...prev, { id, type, title, message }]);
    setTimeout(() => setToasts(prev => prev.filter(t => t.id !== id)), 3500);
  }, []);

  const openModal = useCallback((config: ModalConfig) => setModal(config), []);
  const closeModal = useCallback(() => { modal?.onClose?.(); setModal(null); }, [modal]);
  const confirm = useCallback((config: ConfirmConfig) => setConfirmState(config), []);
  const clearConfirm = useCallback(() => setConfirmState(null), []);

  return (
    <AppContext.Provider value={{ toasts, showToast, modal, openModal, closeModal, confirmState, confirm, clearConfirm }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}

// =================== TOAST CONTAINER ===================
export function ToastContainer() {
  const { toasts } = useApp();
  const icons = { success: <CheckCircle className="text-emerald-500" size={20} />, error: <XCircle className="text-red-500" size={20} />, warning: <AlertCircle className="text-amber-500" size={20} />, info: <Info className="text-blue-500" size={20} /> };
  const borders = { success: 'border-l-emerald-500', error: 'border-l-red-500', warning: 'border-l-amber-500', info: 'border-l-blue-500' };

  return (
    <div className="fixed bottom-6 right-6 z-[100] space-y-2 pointer-events-none">
      {toasts.map(t => (
        <div key={t.id} className={`bg-white border-l-4 ${borders[t.type]} shadow-xl rounded-lg p-4 min-w-[300px] max-w-[420px] flex items-start gap-3 pointer-events-auto animate-slide-in`}>
          <div className="flex-shrink-0 mt-0.5">{icons[t.type]}</div>
          <div className="flex-1 min-w-0"><p className="text-sm font-semibold text-gray-900">{t.title}</p>{t.message && <p className="text-xs text-gray-500 mt-0.5">{t.message}</p>}</div>
        </div>
      ))}
      <style>{`@keyframes slide-in { from { transform: translateX(120%); opacity: 0; } to { transform: translateX(0); opacity: 1; } } .animate-slide-in { animation: slide-in 0.3s ease-out; }`}</style>
    </div>
  );
}

export function ModalContainer() {
  const { modal, closeModal } = useApp();
  if (!modal) return null;
  const sizes = { sm: 'max-w-md', md: 'max-w-xl', lg: 'max-w-3xl', xl: 'max-w-5xl', full: 'max-w-7xl' };
  return (
    <div className="fixed inset-0 z-[90] flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-fade-in" onClick={closeModal}>
      <div className={`bg-white rounded-xl shadow-2xl w-full ${sizes[modal.size || 'md']} max-h-[90vh] flex flex-col animate-scale-in`} onClick={e => e.stopPropagation()}>
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-200 flex-shrink-0">
          <h3 className="text-lg font-semibold text-gray-900">{modal.title}</h3>
          <button onClick={closeModal} className="p-1.5 rounded-lg hover:bg-gray-100 text-gray-500"><X size={18} /></button>
        </div>
        <div className="overflow-y-auto p-6 flex-1">{modal.content}</div>
      </div>
      <style>{`@keyframes fade-in { from { opacity: 0; } to { opacity: 1; } } @keyframes scale-in { from { transform: scale(0.95); opacity: 0; } to { transform: scale(1); opacity: 1; } } .animate-fade-in { animation: fade-in 0.2s ease-out; } .animate-scale-in { animation: scale-in 0.2s ease-out; }`}</style>
    </div>
  );
}

export function ConfirmContainer() {
  const { confirmState, clearConfirm } = useApp();
  if (!confirmState) return null;
  const handleConfirm = () => { confirmState.onConfirm(); clearConfirm(); };
  return (
    <div className="fixed inset-0 z-[95] flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm" onClick={clearConfirm}>
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-md p-6 animate-scale-in" onClick={e => e.stopPropagation()}>
        <div className="flex items-start gap-3">
          <div className={`p-2 rounded-full ${confirmState.variant === 'danger' ? 'bg-red-100' : 'bg-blue-100'}`}>
            <AlertTriangle size={20} className={confirmState.variant === 'danger' ? 'text-red-600' : 'text-blue-600'} />
          </div>
          <div className="flex-1"><h3 className="font-semibold text-gray-900">{confirmState.title}</h3><p className="text-sm text-gray-600 mt-1">{confirmState.message}</p></div>
        </div>
        <div className="flex items-center justify-end gap-2 mt-6">
          <button onClick={clearConfirm} className="px-4 py-2 text-sm border border-gray-300 rounded-lg hover:bg-gray-50">{confirmState.cancelLabel || 'Cancel'}</button>
          <button onClick={handleConfirm} className={`px-4 py-2 text-sm text-white rounded-lg ${confirmState.variant === 'danger' ? 'bg-red-600 hover:bg-red-700' : 'bg-blue-600 hover:bg-blue-700'}`}>{confirmState.confirmLabel || 'Confirm'}</button>
        </div>
        <style>{`@keyframes scale-in { from { transform: scale(0.95); opacity: 0; } to { transform: scale(1); opacity: 1; } } .animate-scale-in { animation: scale-in 0.15s ease-out; }`}</style>
      </div>
    </div>
  );
}

// =================== EXPORT HELPER ===================
export function exportToCSV(filename: string, headers: string[], rows: (string | number)[][]) {
  const escape = (cell: string | number) => `"${String(cell).replace(/"/g, '""')}"`;
  const lines = [headers.join(','), ...rows.map(r => r.map(escape).join(','))];
  const csv = lines.join('\n');
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  link.click();
  URL.revokeObjectURL(url);
}

// =================== APPROVAL ASSIGNEE PICKER ===================
export function useApprovalFlow() {
  const { showToast } = useApp();
  const [assignerState, setAssignerState] = useState<{ show: boolean; type: 'Authorize' | 'Approve'; onConfirm: (assignee: string, note: string) => void } | null>(null);

  const showAssigner = (type: 'Authorize' | 'Approve', onConfirm: (assignee: string, note: string) => void) => {
    setAssignerState({ show: true, type, onConfirm });
  };

  return {
    assignerState,
    setAssignerState,
    showAssigner,
    ApprovalAssignerModal: assignerState?.show ? () => (
      <ApprovalAssignerModal
        type={assignerState.type}
        onClose={() => setAssignerState(null)}
        onConfirm={(assignee, note) => {
          assignerState.onConfirm(assignee, note);
          setAssignerState(null);
        }}
      />
    ) : () => null
  };
}

export function ApprovalAssignerModal({ type, onClose, onConfirm }: { type: 'Authorize' | 'Approve'; onClose: () => void; onConfirm: (assignee: string, note: string) => void }) {
  const [selected, setSelected] = useState('');
  const [note, setNote] = useState('');
  const approvers = users.filter(u => u.role.includes('Manager') || u.role.includes('Admin'));

  return (
    <div className="fixed inset-0 z-[92] flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm" onClick={onClose}>
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-lg p-6 animate-scale-in" onClick={e => e.stopPropagation()}>
        <div className="flex items-start gap-3 mb-4">
          <div className="p-2 rounded-full bg-blue-100"><User size={20} className="text-blue-600" /></div>
          <div><h3 className="font-semibold text-gray-900">Assign {type}</h3><p className="text-sm text-gray-600">Select who should {type.toLowerCase()} this request</p></div>
        </div>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">{type} By *</label>
            <div className="space-y-2 max-h-48 overflow-y-auto border border-gray-200 rounded-lg p-2">
              {approvers.map(u => (
                <button key={u.id} onClick={() => setSelected(u.name)} className={`w-full flex items-center gap-3 p-2.5 rounded-lg transition-all ${selected === u.name ? 'bg-blue-50 border-2 border-blue-500' : 'border-2 border-transparent hover:bg-gray-50'}`}>
                  <div className="w-8 h-8 bg-gradient-to-br from-blue-400 to-indigo-500 rounded-full flex items-center justify-center text-white text-xs font-bold">{u.name.split(' ').map(n => n[0]).join('')}</div>
                  <div className="text-left flex-1"><p className="text-sm font-medium text-gray-900">{u.name}</p><p className="text-xs text-gray-500">{u.role}</p></div>
                  {selected === u.name && <CheckCircle size={16} className="text-blue-600" />}
                </button>
              ))}
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Note to {type.toLowerCase()} (optional)</label>
            <textarea value={note} onChange={e => setNote(e.target.value)} rows={3} placeholder="Add any context or instructions..." className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none" />
          </div>
          <div className="flex justify-end gap-2 pt-3 border-t border-gray-200">
            <button onClick={onClose} className="px-4 py-2 text-sm border border-gray-300 rounded-lg hover:bg-gray-50">Cancel</button>
            <button disabled={!selected} onClick={() => onConfirm(selected, note)} className="px-4 py-2 text-sm bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50">Send {type} Request</button>
          </div>
        </div>
      </div>
    </div>
  );
}

// =================== PRINT TEMPLATE EDITOR ===================
export function PrintTemplateEditor({ docType, onClose }: { docType: 'Invoice' | 'Purchase Order' | 'Supply Acknowledgement' | 'Quotation' | 'Payslip' | 'Delivery Note'; onClose: () => void }) {
  const [template, setTemplate] = useState({
    logoPosition: 'left' as 'left' | 'center' | 'right',
    primaryColor: '#2563eb',
    showLogo: true,
    showCompanyName: true,
    showTaxId: true,
    showFooter: true,
    fontSize: 'medium' as 'small' | 'medium' | 'large',
    orientation: 'portrait' as 'portrait' | 'landscape',
    pageSize: 'A4' as 'A4' | 'Letter' | 'Legal',
    headerText: 'ASuit Technologies Pvt Ltd',
    footerText: 'Thank you for your business! Contact us at support@asuit.com',
    terms: 'Payment terms: Net 30. Late payments subject to 2% monthly interest.',
    notes: 'This is a computer-generated document.',
  });
  const { showToast } = useApp();

  const colors = ['#2563eb', '#7c3aed', '#059669', '#dc2626', '#d97706', '#0891b2', '#4f46e5', '#db2777'];

  return (
    <div className="fixed inset-0 z-[93] flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-6xl max-h-[92vh] flex flex-col">
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-200 flex-shrink-0">
          <div><h3 className="text-lg font-semibold text-gray-900">Customize {docType} Template</h3><p className="text-xs text-gray-500">Design how your {docType.toLowerCase()} will look</p></div>
          <button onClick={onClose} className="p-1.5 rounded-lg hover:bg-gray-100 text-gray-500"><X size={18} /></button>
        </div>
        <div className="flex flex-1 overflow-hidden">
          {/* Left: Controls */}
          <div className="w-80 border-r border-gray-200 p-5 overflow-y-auto bg-gray-50 flex-shrink-0">
            <div className="space-y-5">
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-2 uppercase">Brand Color</label>
                <div className="grid grid-cols-4 gap-2">
                  {colors.map(c => (
                    <button key={c} onClick={() => setTemplate(t => ({ ...t, primaryColor: c }))} className={`w-full h-10 rounded-lg transition-all ${template.primaryColor === c ? 'ring-2 ring-offset-2 ring-gray-900 scale-105' : ''}`} style={{ backgroundColor: c }}></button>
                  ))}
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-2 uppercase">Logo Position</label>
                <div className="grid grid-cols-3 gap-2">
                  {(['left', 'center', 'right'] as const).map(pos => (
                    <button key={pos} onClick={() => setTemplate(t => ({ ...t, logoPosition: pos }))} className={`px-3 py-2 text-xs rounded-lg border capitalize ${template.logoPosition === pos ? 'bg-blue-600 text-white border-blue-600' : 'bg-white border-gray-300'}`}>{pos}</button>
                  ))}
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-2 uppercase">Page Size</label>
                <div className="grid grid-cols-3 gap-2">
                  {(['A4', 'Letter', 'Legal'] as const).map(s => (
                    <button key={s} onClick={() => setTemplate(t => ({ ...t, pageSize: s }))} className={`px-3 py-2 text-xs rounded-lg border ${template.pageSize === s ? 'bg-blue-600 text-white border-blue-600' : 'bg-white border-gray-300'}`}>{s}</button>
                  ))}
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-2 uppercase">Orientation</label>
                <div className="grid grid-cols-2 gap-2">
                  {(['portrait', 'landscape'] as const).map(o => (
                    <button key={o} onClick={() => setTemplate(t => ({ ...t, orientation: o }))} className={`px-3 py-2 text-xs rounded-lg border capitalize ${template.orientation === o ? 'bg-blue-600 text-white border-blue-600' : 'bg-white border-gray-300'}`}>{o}</button>
                  ))}
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-2 uppercase">Font Size</label>
                <div className="grid grid-cols-3 gap-2">
                  {(['small', 'medium', 'large'] as const).map(s => (
                    <button key={s} onClick={() => setTemplate(t => ({ ...t, fontSize: s }))} className={`px-3 py-2 text-xs rounded-lg border capitalize ${template.fontSize === s ? 'bg-blue-600 text-white border-blue-600' : 'bg-white border-gray-300'}`}>{s}</button>
                  ))}
                </div>
              </div>
              <div className="space-y-2">
                <label className="block text-xs font-semibold text-gray-700 uppercase">Show Elements</label>
                {(['showLogo', 'showCompanyName', 'showTaxId', 'showFooter'] as const).map(k => (
                  <label key={k} className="flex items-center justify-between p-2 bg-white rounded-lg border border-gray-200 cursor-pointer">
                    <span className="text-sm text-gray-700">{k.replace('show', '').replace(/([A-Z])/g, ' $1').trim()}</span>
                    <input type="checkbox" checked={template[k]} onChange={e => setTemplate(t => ({ ...t, [k]: e.target.checked }))} className="rounded text-blue-600" />
                  </label>
                ))}
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-2 uppercase">Header Text</label>
                <input value={template.headerText} onChange={e => setTemplate(t => ({ ...t, headerText: e.target.value }))} className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg" />
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-2 uppercase">Footer Message</label>
                <textarea value={template.footerText} onChange={e => setTemplate(t => ({ ...t, footerText: e.target.value }))} rows={2} className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg" />
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-2 uppercase">Terms & Conditions</label>
                <textarea value={template.terms} onChange={e => setTemplate(t => ({ ...t, terms: e.target.value }))} rows={2} className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg" />
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-2 uppercase">Additional Notes</label>
                <textarea value={template.notes} onChange={e => setTemplate(t => ({ ...t, notes: e.target.value }))} rows={2} className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg" />
              </div>
            </div>
          </div>
          {/* Right: Preview */}
          <div className="flex-1 p-6 overflow-y-auto bg-slate-100">
            <div className={`mx-auto bg-white shadow-xl ${template.orientation === 'landscape' ? 'max-w-5xl' : 'max-w-2xl'}`} style={{ aspectRatio: template.orientation === 'landscape' ? '1.414 / 1' : '1 / 1.414', fontSize: template.fontSize === 'small' ? '12px' : template.fontSize === 'large' ? '16px' : '14px' }}>
              <div className="p-8 h-full flex flex-col" style={{ color: template.primaryColor }}>
                {/* Header */}
                <div className={`flex items-start gap-4 pb-4 border-b-2 ${template.logoPosition === 'center' ? 'justify-center text-center' : template.logoPosition === 'right' ? 'justify-end flex-row-reverse' : ''}`} style={{ borderColor: template.primaryColor }}>
                  {template.showLogo && <div className="w-16 h-16 rounded-lg flex items-center justify-center text-white font-bold text-2xl flex-shrink-0" style={{ backgroundColor: template.primaryColor }}>A</div>}
                  <div>
                    {template.showCompanyName && <h1 className="text-2xl font-bold" style={{ color: template.primaryColor }}>{template.headerText}</h1>}
                    <p className="text-xs text-gray-600 mt-1">123 Business Park, Mumbai 400001, India</p>
                    {template.showTaxId && <p className="text-xs text-gray-600">GSTIN: 27AABCU9603R1ZM | PAN: AABCU9603R</p>}
                  </div>
                </div>
                {/* Title */}
                <div className="py-4">
                  <h2 className="text-3xl font-bold" style={{ color: template.primaryColor }}>{docType.toUpperCase()}</h2>
                  <p className="text-xs text-gray-500">#{docType === 'Invoice' ? 'INV-2024-001' : docType === 'Purchase Order' ? 'PO-2024-001' : 'ACK-2024-001'}</p>
                </div>
                {/* Bill To */}
                <div className="grid grid-cols-2 gap-4 pb-4 border-b border-gray-200">
                  <div><p className="text-xs font-semibold text-gray-500 uppercase">Bill To</p><p className="font-semibold text-gray-900">CloudNine Solutions</p><p className="text-xs text-gray-600">David Wilson</p><p className="text-xs text-gray-600">david@cloudnine.com</p></div>
                  <div className="text-right"><p className="text-xs font-semibold text-gray-500 uppercase">Date</p><p className="font-semibold text-gray-900">Jan 26, 2024</p><p className="text-xs font-semibold text-gray-500 uppercase mt-2">Due Date</p><p className="font-semibold text-gray-900">Feb 25, 2024</p></div>
                </div>
                {/* Items */}
                <div className="flex-1 py-4">
                  <table className="w-full">
                    <thead><tr style={{ backgroundColor: template.primaryColor, color: 'white' }}><th className="text-left p-2 text-xs">Item</th><th className="text-right p-2 text-xs">Qty</th><th className="text-right p-2 text-xs">Rate</th><th className="text-right p-2 text-xs">Amount</th></tr></thead>
                    <tbody>
                      <tr className="border-b border-gray-200"><td className="p-2 text-xs text-gray-900">Software License</td><td className="p-2 text-xs text-right">2</td><td className="p-2 text-xs text-right">₹50,000</td><td className="p-2 text-xs text-right">₹100,000</td></tr>
                      <tr className="border-b border-gray-200"><td className="p-2 text-xs text-gray-900">Implementation</td><td className="p-2 text-xs text-right">1</td><td className="p-2 text-xs text-right">₹80,000</td><td className="p-2 text-xs text-right">₹80,000</td></tr>
                    </tbody>
                  </table>
                  <div className="mt-3 flex justify-end">
                    <div className="w-48"><div className="flex justify-between text-xs"><span>Subtotal</span><span>₹180,000</span></div><div className="flex justify-between text-xs"><span>GST (18%)</span><span>₹32,400</span></div><div className="flex justify-between font-bold text-sm pt-2 border-t-2 mt-2" style={{ borderColor: template.primaryColor, color: template.primaryColor }}><span>Total</span><span>₹212,400</span></div></div>
                  </div>
                </div>
                {/* Footer */}
                {template.showFooter && (
                  <div className="pt-4 border-t border-gray-200 space-y-2">
                    <p className="text-xs text-gray-600"><strong>Terms:</strong> {template.terms}</p>
                    <p className="text-xs text-gray-600"><strong>Notes:</strong> {template.notes}</p>
                    <p className="text-xs text-center italic text-gray-500 mt-3">{template.footerText}</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
        <div className="px-6 py-4 border-t border-gray-200 flex items-center justify-between flex-shrink-0 bg-gray-50">
          <div className="flex items-center gap-2">
            <button onClick={() => showToast('info', 'Preview', 'Opening full preview...')} className="px-3 py-2 text-sm border border-gray-300 rounded-lg hover:bg-white flex items-center gap-1"><Eye size={14} /> Preview</button>
            <button onClick={() => showToast('info', 'Downloading', 'Downloading PDF template...')} className="px-3 py-2 text-sm border border-gray-300 rounded-lg hover:bg-white flex items-center gap-1"><Download size={14} /> Download PDF</button>
          </div>
          <div className="flex items-center gap-2">
            <button onClick={onClose} className="px-4 py-2 text-sm border border-gray-300 rounded-lg hover:bg-white">Cancel</button>
            <button onClick={() => { showToast('success', 'Template Saved', `${docType} template customized successfully`); onClose(); }} className="px-4 py-2 text-sm bg-blue-600 text-white rounded-lg hover:bg-blue-700">Save Template</button>
          </div>
        </div>
      </div>
    </div>
  );
}

// =================== CUSTOM FIELD BUILDER ===================
export function CustomFieldBuilder({ onClose }: { onClose: () => void }) {
  const [fields, setFields] = useState([
    { id: 1, module: 'Employee', label: 'Blood Group', name: 'blood_group', type: 'Select', required: false, options: 'A+, A-, B+, B-, O+, O-, AB+' },
    { id: 2, module: 'Customer', label: 'Industry', name: 'industry', type: 'Select', required: false, options: 'Tech, Finance, Healthcare, Manufacturing' },
    { id: 3, module: 'Item', label: 'Barcode', name: 'barcode', type: 'Text', required: true, options: '' },
  ]);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [form, setForm] = useState({ module: 'Employee', label: '', name: '', type: 'Text', required: false, options: '' });
  const { showToast, confirm } = useApp();
  const modules = ['Employee', 'Customer', 'Supplier', 'Item', 'Sales Order', 'Purchase Order', 'Lead', 'Project'];
  const types = ['Text', 'Number', 'Date', 'Select', 'Checkbox', 'Textarea', 'Email', 'Phone', 'Currency', 'Attachment'];

  const handleSave = () => {
    if (!form.label || !form.name) { showToast('error', 'Validation Error', 'Label and name are required'); return; }
    if (editingId) {
      setFields(prev => prev.map(f => f.id === editingId ? { ...f, ...form } : f));
      showToast('success', 'Field Updated', `"${form.label}" updated successfully`);
    } else {
      setFields(prev => [...prev, { id: Date.now(), ...form }]);
      showToast('success', 'Field Created', `"${form.label}" added to ${form.module}`);
    }
    setForm({ module: 'Employee', label: '', name: '', type: 'Text', required: false, options: '' });
    setEditingId(null);
  };

  const handleEdit = (f: typeof fields[0]) => { setForm(f); setEditingId(f.id); };
  const handleDelete = (f: typeof fields[0]) => { confirm({ title: 'Delete Field?', message: `Delete custom field "${f.label}"? Data will be preserved but field will be removed from forms.`, variant: 'danger', onConfirm: () => { setFields(prev => prev.filter(x => x.id !== f.id)); showToast('success', 'Field Deleted', `"${f.label}" has been deleted`); } }); };

  return (
    <div className="fixed inset-0 z-[93] flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-5xl max-h-[90vh] flex flex-col">
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-200">
          <div><h3 className="text-lg font-semibold text-gray-900">Custom Field Builder</h3><p className="text-xs text-gray-500">Add custom fields to any module without code</p></div>
          <button onClick={onClose} className="p-1.5 rounded-lg hover:bg-gray-100 text-gray-500"><X size={18} /></button>
        </div>
        <div className="flex flex-1 overflow-hidden">
          {/* Form */}
          <div className="w-96 border-r border-gray-200 p-5 overflow-y-auto bg-gray-50 flex-shrink-0">
            <h4 className="text-sm font-semibold text-gray-900 mb-3">{editingId ? 'Edit Field' : 'Add New Field'}</h4>
            <div className="space-y-3">
              <div><label className="block text-xs font-medium text-gray-700 mb-1">Module *</label><select value={form.module} onChange={e => setForm(f => ({ ...f, module: e.target.value }))} className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm">{modules.map(m => <option key={m}>{m}</option>)}</select></div>
              <div><label className="block text-xs font-medium text-gray-700 mb-1">Label *</label><input value={form.label} onChange={e => setForm(f => ({ ...f, label: e.target.value }))} placeholder="e.g., Blood Group" className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm" /></div>
              <div><label className="block text-xs font-medium text-gray-700 mb-1">Field Name *</label><input value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value.toLowerCase().replace(/\s+/g, '_') }))} placeholder="e.g., blood_group" className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm font-mono" /></div>
              <div><label className="block text-xs font-medium text-gray-700 mb-1">Type *</label><select value={form.type} onChange={e => setForm(f => ({ ...f, type: e.target.value }))} className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm">{types.map(t => <option key={t}>{t}</option>)}</select></div>
              <label className="flex items-center gap-2 p-2 bg-white rounded-lg border border-gray-200"><input type="checkbox" checked={form.required} onChange={e => setForm(f => ({ ...f, required: e.target.checked }))} className="rounded text-blue-600" /><span className="text-sm">Required Field</span></label>
              {(form.type === 'Select') && <div><label className="block text-xs font-medium text-gray-700 mb-1">Options (comma-separated)</label><input value={form.options} onChange={e => setForm(f => ({ ...f, options: e.target.value }))} placeholder="Option1, Option2, Option3" className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm" /></div>}
              <div className="flex gap-2 pt-2">
                <button onClick={handleSave} className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg text-sm hover:bg-blue-700">{editingId ? 'Update' : 'Add'} Field</button>
                {editingId && <button onClick={() => { setEditingId(null); setForm({ module: 'Employee', label: '', name: '', type: 'Text', required: false, options: '' }); }} className="px-4 py-2 border border-gray-300 rounded-lg text-sm">Cancel</button>}
              </div>
            </div>
          </div>
          {/* List */}
          <div className="flex-1 p-5 overflow-y-auto">
            <h4 className="text-sm font-semibold text-gray-900 mb-3">Custom Fields ({fields.length})</h4>
            <div className="space-y-2">
              {fields.length === 0 && <div className="text-center py-8 text-sm text-gray-400">No custom fields yet. Add one using the form.</div>}
              {fields.map(f => (
                <div key={f.id} className="flex items-center justify-between p-3 bg-white border border-gray-200 rounded-lg hover:shadow-sm">
                  <div className="flex-1">
                    <div className="flex items-center gap-2"><span className="px-2 py-0.5 bg-blue-100 text-blue-700 rounded text-xs font-medium">{f.module}</span><span className="text-sm font-medium text-gray-900">{f.label}</span>{f.required && <span className="text-xs text-red-500">*</span>}</div>
                    <div className="flex items-center gap-2 mt-1"><span className="text-xs font-mono text-gray-500">{f.name}</span><span className="text-xs text-gray-400">·</span><span className="text-xs text-gray-500">{f.type}</span></div>
                    {f.options && <p className="text-xs text-gray-400 mt-1 truncate max-w-xs">Options: {f.options}</p>}
                  </div>
                  <div className="flex gap-1 ml-3">
                    <button onClick={() => handleEdit(f)} className="p-1.5 rounded hover:bg-gray-100 text-gray-500"><Edit size={14} /></button>
                    <button onClick={() => handleDelete(f)} className="p-1.5 rounded hover:bg-red-50 text-red-500"><Trash2 size={14} /></button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// =================== INVOICE PREVIEW ===================
interface InvoiceData {
  number: string;
  date: string;
  dueDate: string;
  customer: { name: string; address: string; email: string; gstin?: string; phone?: string };
  company: { name: string; address: string; email: string; gstin: string; phone: string; bank?: { name: string; account: string; ifsc: string; branch: string } };
  items: { description: string; qty: number; rate: number; discount?: number; taxRate?: number }[];
  notes?: string;
  terms?: string;
  primaryColor?: string;
}

export function InvoicePreview({ data, onClose }: { data: InvoiceData; onClose: () => void }) {
  const { showToast } = useApp();
  const color = data.primaryColor || '#1e40af';
  const subtotal = data.items.reduce((s, i) => s + (i.qty * i.rate - (i.discount || 0)), 0);
  const taxTotal = data.items.reduce((s, i) => s + ((i.qty * i.rate - (i.discount || 0)) * (i.taxRate || 18) / 100), 0);
  const grandTotal = subtotal + taxTotal;

  return (
    <div className="fixed inset-0 z-[93] flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-4xl max-h-[92vh] flex flex-col">
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-200 flex-shrink-0">
          <div><h3 className="text-lg font-semibold text-gray-900">Invoice Preview</h3><p className="text-xs text-gray-500">{data.number}</p></div>
          <div className="flex items-center gap-2">
            <button onClick={() => { window.print(); showToast('info', 'Printing', 'Opening print dialog...'); }} className="px-3 py-1.5 text-sm border border-gray-300 rounded-lg hover:bg-gray-50 flex items-center gap-1"><FileText size={14} /> Print</button>
            <button onClick={() => showToast('success', 'Downloaded', 'Invoice PDF downloaded')} className="px-3 py-1.5 text-sm border border-gray-300 rounded-lg hover:bg-gray-50 flex items-center gap-1"><Download size={14} /> Download</button>
            <button onClick={onClose} className="p-1.5 rounded-lg hover:bg-gray-100 text-gray-500"><X size={18} /></button>
          </div>
        </div>
        <div className="flex-1 overflow-y-auto p-8 bg-slate-100">
          <div className="bg-white shadow-xl max-w-3xl mx-auto" id="invoice-printable">
            {/* Header */}
            <div className="p-8 pb-6" style={{ borderBottom: `3px solid ${color}` }}>
              <div className="flex items-start justify-between">
                <div>
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-14 h-14 rounded-lg flex items-center justify-center text-white text-2xl font-bold" style={{ backgroundColor: color }}>{data.company.name[0]}</div>
                    <div>
                      <h1 className="text-xl font-bold text-gray-900">{data.company.name}</h1>
                      <p className="text-xs text-gray-500">{data.company.address}</p>
                    </div>
                  </div>
                  <div className="text-xs text-gray-600 space-y-0.5 mt-2">
                    <p>GSTIN: {data.company.gstin}</p>
                    <p>Email: {data.company.email} | Phone: {data.company.phone}</p>
                  </div>
                </div>
                <div className="text-right">
                  <h2 className="text-4xl font-bold tracking-tight" style={{ color }}>INVOICE</h2>
                  <p className="text-sm text-gray-600 mt-2"><strong className="text-gray-900">#</strong> {data.number}</p>
                </div>
              </div>
            </div>

            {/* Dates & Bill To */}
            <div className="px-8 py-6 grid grid-cols-3 gap-6">
              <div className="col-span-2">
                <p className="text-xs font-semibold uppercase tracking-wider mb-2" style={{ color }}>Bill To</p>
                <p className="text-base font-bold text-gray-900">{data.customer.name}</p>
                <p className="text-sm text-gray-600 mt-1 whitespace-pre-line">{data.customer.address}</p>
                {data.customer.gstin && <p className="text-xs text-gray-500 mt-1">GSTIN: {data.customer.gstin}</p>}
                {data.customer.email && <p className="text-xs text-gray-500">{data.customer.email}</p>}
                {data.customer.phone && <p className="text-xs text-gray-500">{data.customer.phone}</p>}
              </div>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between"><span className="text-gray-500">Invoice Date:</span><span className="font-semibold text-gray-900">{data.date}</span></div>
                <div className="flex justify-between"><span className="text-gray-500">Due Date:</span><span className="font-semibold text-gray-900">{data.dueDate}</span></div>
                <div className="flex justify-between"><span className="text-gray-500">Terms:</span><span className="font-semibold text-gray-900">Net 30</span></div>
              </div>
            </div>

            {/* Items Table */}
            <div className="px-8 pb-4">
              <table className="w-full text-sm">
                <thead>
                  <tr style={{ backgroundColor: color, color: 'white' }}>
                    <th className="text-left py-2.5 px-3 rounded-l">#</th>
                    <th className="text-left py-2.5 px-3">Description</th>
                    <th className="text-right py-2.5 px-3">Qty</th>
                    <th className="text-right py-2.5 px-3">Rate</th>
                    <th className="text-right py-2.5 px-3">Disc.</th>
                    <th className="text-right py-2.5 px-3">Tax</th>
                    <th className="text-right py-2.5 px-3 rounded-r">Amount</th>
                  </tr>
                </thead>
                <tbody>
                  {data.items.map((item, i) => {
                    const net = item.qty * item.rate - (item.discount || 0);
                    const tax = net * (item.taxRate || 18) / 100;
                    return (
                      <tr key={i} className={i % 2 === 0 ? 'bg-gray-50' : 'bg-white'}>
                        <td className="py-2.5 px-3 text-gray-600">{i + 1}</td>
                        <td className="py-2.5 px-3 text-gray-900">{item.description}</td>
                        <td className="py-2.5 px-3 text-right text-gray-700">{item.qty}</td>
                        <td className="py-2.5 px-3 text-right text-gray-700">₹{item.rate.toLocaleString()}</td>
                        <td className="py-2.5 px-3 text-right text-gray-700">₹{(item.discount || 0).toLocaleString()}</td>
                        <td className="py-2.5 px-3 text-right text-gray-700">{item.taxRate || 18}%</td>
                        <td className="py-2.5 px-3 text-right font-semibold text-gray-900">₹{(net + tax).toLocaleString()}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            {/* Totals */}
            <div className="px-8 pb-6 flex justify-end">
              <div className="w-80 space-y-1.5 text-sm">
                <div className="flex justify-between"><span className="text-gray-600">Subtotal:</span><span className="font-medium text-gray-900">₹{subtotal.toLocaleString()}</span></div>
                <div className="flex justify-between"><span className="text-gray-600">Tax:</span><span className="font-medium text-gray-900">₹{taxTotal.toLocaleString()}</span></div>
                <div className="flex justify-between text-lg pt-2 mt-2 font-bold" style={{ borderTop: `2px solid ${color}`, color }}>
                  <span>Total:</span><span>₹{grandTotal.toLocaleString()}</span>
                </div>
              </div>
            </div>

            {/* Amount in Words */}
            <div className="px-8 pb-6">
              <div className="p-3 rounded" style={{ backgroundColor: `${color}15` }}>
                <p className="text-xs text-gray-600"><strong>Amount in Words:</strong> <span className="italic">Rupees {numberToWords(grandTotal)} Only</span></p>
              </div>
            </div>

            {/* Bank Details & Signature */}
            {data.company.bank && (
              <div className="px-8 pb-6 grid grid-cols-2 gap-6">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider mb-2" style={{ color }}>Bank Details</p>
                  <div className="text-xs text-gray-700 space-y-0.5">
                    <p><strong>Bank Name:</strong> {data.company.bank.name}</p>
                    <p><strong>Account No:</strong> {data.company.bank.account}</p>
                    <p><strong>IFSC Code:</strong> {data.company.bank.ifsc}</p>
                    <p><strong>Branch:</strong> {data.company.bank.branch}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-xs font-semibold uppercase tracking-wider mb-2" style={{ color }}>For {data.company.name}</p>
                  <div className="h-16 border-b border-gray-400 mx-auto mb-1 w-48"></div>
                  <p className="text-xs text-gray-600">Authorized Signatory</p>
                </div>
              </div>
            )}

            {/* Terms & Notes */}
            <div className="px-8 py-4 bg-gray-50 border-t border-gray-200 text-xs text-gray-600 space-y-1">
              {data.terms && <p><strong className="text-gray-800">Terms:</strong> {data.terms}</p>}
              {data.notes && <p><strong className="text-gray-800">Notes:</strong> {data.notes}</p>}
              <p className="text-center text-gray-400 italic pt-2">This is a computer-generated invoice. No signature required for amounts below ₹50,000.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function numberToWords(n: number): string {
  if (n === 0) return 'Zero';
  const ones = ['', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten', 'Eleven', 'Twelve', 'Thirteen', 'Fourteen', 'Fifteen', 'Sixteen', 'Seventeen', 'Eighteen', 'Nineteen'];
  const tens = ['', '', 'Twenty', 'Thirty', 'Forty', 'Fifty', 'Sixty', 'Seventy', 'Eighty', 'Ninety'];
  const format = (num: number): string => {
    if (num < 20) return ones[num];
    if (num < 100) return tens[Math.floor(num / 10)] + (num % 10 ? ' ' + ones[num % 10] : '');
    if (num < 1000) return ones[Math.floor(num / 100)] + ' Hundred' + (num % 100 ? ' and ' + format(num % 100) : '');
    if (num < 100000) return format(Math.floor(num / 1000)) + ' Thousand' + (num % 1000 ? ' ' + format(num % 1000) : '');
    if (num < 10000000) return format(Math.floor(num / 100000)) + ' Lakh' + (num % 100000 ? ' ' + format(num % 100000) : '');
    return format(Math.floor(num / 10000000)) + ' Crore' + (num % 10000000 ? ' ' + format(num % 10000000) : '');
  };
  return format(Math.floor(n));
}

// =================== DETAILED PURCHASE ORDER FORM ===================
interface POLineItem { id: number; item: string; description: string; qty: number; rate: number; discount: number; taxRate: number; }

export function DetailedPOForm({ suppliers, onClose, onSave }: { suppliers: { id: number; name: string }[]; onClose: () => void; onSave: (data: unknown) => void }) {
  const { showToast } = useApp();
  const [form, setForm] = useState({
    supplier: suppliers[0]?.name || '',
    orderDate: new Date().toISOString().slice(0, 10),
    deliveryDate: '',
    paymentTerms: 'Net 30',
    shippingAddress: '',
    billingAddress: '',
    contactPerson: '',
    phone: '',
    email: '',
    notes: '',
    terms: 'Delivery within 30 days. Goods subject to quality inspection. Payment as per agreed terms.',
  });
  const [items, setItems] = useState<POLineItem[]>([
    { id: 1, item: '', description: '', qty: 1, rate: 0, discount: 0, taxRate: 18 },
  ]);

  const addItem = () => setItems([...items, { id: Date.now(), item: '', description: '', qty: 1, rate: 0, discount: 0, taxRate: 18 }]);
  const removeItem = (id: number) => setItems(items.filter(i => i.id !== id));
  const updateItem = (id: number, field: keyof POLineItem, value: string | number) => setItems(items.map(i => i.id === id ? { ...i, [field]: value } : i));

  const totals = items.reduce((acc, i) => {
    const net = i.qty * i.rate - i.discount;
    const tax = net * i.taxRate / 100;
    return { subtotal: acc.subtotal + net, tax: acc.tax + tax, total: acc.total + net + tax };
  }, { subtotal: 0, tax: 0, total: 0 });

  return (
    <div className="fixed inset-0 z-[93] flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-6xl max-h-[92vh] flex flex-col">
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-200 flex-shrink-0">
          <div><h3 className="text-lg font-semibold text-gray-900">New Purchase Order</h3><p className="text-xs text-gray-500">Create detailed purchase order with line items</p></div>
          <button onClick={onClose} className="p-1.5 rounded-lg hover:bg-gray-100 text-gray-500"><X size={18} /></button>
        </div>
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {/* Supplier Details */}
          <div className="bg-blue-50 rounded-xl p-5 border border-blue-100">
            <h4 className="text-sm font-semibold text-blue-900 mb-3 flex items-center gap-2"><Building2 size={16} /> Supplier Details</h4>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              <div><label className="block text-xs font-medium text-gray-700 mb-1">Supplier *</label><select value={form.supplier} onChange={e => setForm({ ...form, supplier: e.target.value })} required className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm bg-white">{suppliers.map(s => <option key={s.id}>{s.name}</option>)}</select></div>
              <div><label className="block text-xs font-medium text-gray-700 mb-1">Contact Person</label><input value={form.contactPerson} onChange={e => setForm({ ...form, contactPerson: e.target.value })} className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm" /></div>
              <div><label className="block text-xs font-medium text-gray-700 mb-1">Phone</label><input value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm" /></div>
              <div className="md:col-span-2"><label className="block text-xs font-medium text-gray-700 mb-1">Email</label><input type="email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm" /></div>
              <div><label className="block text-xs font-medium text-gray-700 mb-1">Payment Terms *</label><select value={form.paymentTerms} onChange={e => setForm({ ...form, paymentTerms: e.target.value })} className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm bg-white"><option>Net 15</option><option>Net 30</option><option>Net 45</option><option>Net 60</option><option>Cash on Delivery</option><option>Advance 50%</option></select></div>
            </div>
          </div>

          {/* Dates & Addresses */}
          <div className="bg-white rounded-xl p-5 border border-gray-200">
            <h4 className="text-sm font-semibold text-gray-900 mb-3 flex items-center gap-2"><Calendar size={16} /> Order Information</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="grid grid-cols-2 gap-3">
                <div><label className="block text-xs font-medium text-gray-700 mb-1">Order Date *</label><input type="date" value={form.orderDate} onChange={e => setForm({ ...form, orderDate: e.target.value })} className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm" /></div>
                <div><label className="block text-xs font-medium text-gray-700 mb-1">Expected Delivery *</label><input type="date" value={form.deliveryDate} onChange={e => setForm({ ...form, deliveryDate: e.target.value })} className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm" /></div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div><label className="block text-xs font-medium text-gray-700 mb-1">Shipping Address</label><input value={form.shippingAddress} onChange={e => setForm({ ...form, shippingAddress: e.target.value })} placeholder="Warehouse A, Mumbai" className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm" /></div>
                <div><label className="block text-xs font-medium text-gray-700 mb-1">Billing Address</label><input value={form.billingAddress} onChange={e => setForm({ ...form, billingAddress: e.target.value })} placeholder="HO, Mumbai" className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm" /></div>
              </div>
            </div>
          </div>

          {/* Line Items */}
          <div className="bg-white rounded-xl p-5 border border-gray-200">
            <div className="flex items-center justify-between mb-3">
              <h4 className="text-sm font-semibold text-gray-900 flex items-center gap-2"><FileText size={16} /> Line Items</h4>
              <button onClick={addItem} className="px-3 py-1.5 text-xs bg-blue-600 text-white rounded-lg hover:bg-blue-700 flex items-center gap-1"><Plus size={12} /> Add Item</button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-gray-50 border-b border-gray-200">
                    <th className="text-left px-2 py-2 text-xs font-semibold text-gray-500 w-8">#</th>
                    <th className="text-left px-2 py-2 text-xs font-semibold text-gray-500">Item</th>
                    <th className="text-left px-2 py-2 text-xs font-semibold text-gray-500">Description</th>
                    <th className="text-right px-2 py-2 text-xs font-semibold text-gray-500 w-20">Qty</th>
                    <th className="text-right px-2 py-2 text-xs font-semibold text-gray-500 w-28">Rate (₹)</th>
                    <th className="text-right px-2 py-2 text-xs font-semibold text-gray-500 w-24">Disc. (₹)</th>
                    <th className="text-right px-2 py-2 text-xs font-semibold text-gray-500 w-20">Tax %</th>
                    <th className="text-right px-2 py-2 text-xs font-semibold text-gray-500 w-28">Amount</th>
                    <th className="w-10"></th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {items.map((item, idx) => {
                    const net = item.qty * item.rate - item.discount;
                    const tax = net * item.taxRate / 100;
                    const amount = net + tax;
                    return (
                      <tr key={item.id}>
                        <td className="px-2 py-2 text-gray-400">{idx + 1}</td>
                        <td className="px-2 py-1"><input value={item.item} onChange={e => updateItem(item.id, 'item', e.target.value)} placeholder="Item name" className="w-full px-2 py-1 border border-gray-300 rounded text-xs" /></td>
                        <td className="px-2 py-1"><input value={item.description} onChange={e => updateItem(item.id, 'description', e.target.value)} placeholder="Description" className="w-full px-2 py-1 border border-gray-300 rounded text-xs" /></td>
                        <td className="px-2 py-1"><input type="number" min="1" value={item.qty} onChange={e => updateItem(item.id, 'qty', parseFloat(e.target.value) || 0)} className="w-full px-2 py-1 border border-gray-300 rounded text-xs text-right" /></td>
                        <td className="px-2 py-1"><input type="number" min="0" value={item.rate} onChange={e => updateItem(item.id, 'rate', parseFloat(e.target.value) || 0)} className="w-full px-2 py-1 border border-gray-300 rounded text-xs text-right" /></td>
                        <td className="px-2 py-1"><input type="number" min="0" value={item.discount} onChange={e => updateItem(item.id, 'discount', parseFloat(e.target.value) || 0)} className="w-full px-2 py-1 border border-gray-300 rounded text-xs text-right" /></td>
                        <td className="px-2 py-1"><input type="number" min="0" max="100" value={item.taxRate} onChange={e => updateItem(item.id, 'taxRate', parseFloat(e.target.value) || 0)} className="w-full px-2 py-1 border border-gray-300 rounded text-xs text-right" /></td>
                        <td className="px-2 py-2 text-right font-semibold text-gray-900">₹{amount.toLocaleString()}</td>
                        <td className="px-2 py-1">{items.length > 1 && <button onClick={() => removeItem(item.id)} className="p-1 rounded hover:bg-red-50 text-red-500"><Trash2 size={14} /></button>}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            {/* Totals */}
            <div className="mt-4 flex justify-end">
              <div className="w-80 bg-gray-50 rounded-lg p-4 space-y-1.5">
                <div className="flex justify-between text-sm"><span className="text-gray-600">Subtotal:</span><span className="font-medium text-gray-900">₹{totals.subtotal.toLocaleString()}</span></div>
                <div className="flex justify-between text-sm"><span className="text-gray-600">Tax:</span><span className="font-medium text-gray-900">₹{totals.tax.toLocaleString()}</span></div>
                <div className="flex justify-between text-base font-bold pt-2 mt-2 border-t-2 border-blue-600 text-blue-700"><span>Grand Total:</span><span>₹{totals.total.toLocaleString()}</span></div>
              </div>
            </div>
          </div>

          {/* Notes & Terms */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-white rounded-xl p-5 border border-gray-200">
              <label className="block text-sm font-semibold text-gray-900 mb-2">Notes to Supplier</label>
              <textarea value={form.notes} onChange={e => setForm({ ...form, notes: e.target.value })} rows={3} placeholder="Special instructions, quality requirements..." className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm" />
            </div>
            <div className="bg-white rounded-xl p-5 border border-gray-200">
              <label className="block text-sm font-semibold text-gray-900 mb-2">Terms & Conditions</label>
              <textarea value={form.terms} onChange={e => setForm({ ...form, terms: e.target.value })} rows={3} className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm" />
            </div>
          </div>
        </div>
        <div className="px-6 py-4 border-t border-gray-200 flex items-center justify-between flex-shrink-0 bg-gray-50">
          <p className="text-xs text-gray-500">PO Number will be auto-generated on save (PO-2024-XXXX)</p>
          <div className="flex items-center gap-2">
            <button onClick={onClose} className="px-4 py-2 text-sm border border-gray-300 rounded-lg hover:bg-white">Cancel</button>
            <button onClick={() => { showToast('info', 'Saved as Draft', 'Purchase order saved as draft'); onSave(form); }} className="px-4 py-2 text-sm border border-gray-300 rounded-lg hover:bg-white">Save Draft</button>
            <button onClick={() => { if (items.some(i => !i.item || i.rate <= 0)) { showToast('error', 'Validation Error', 'Please fill all item details'); return; } showToast('success', 'PO Created', 'Purchase order created and pending authorization'); onSave(form); }} className="px-4 py-2 text-sm bg-blue-600 text-white rounded-lg hover:bg-blue-700">Create PO</button>
          </div>
        </div>
      </div>
    </div>
  );
}

// =================== SCHEDULED JOBS MANAGER ===================
export function ScheduledJobsManager({ onClose }: { onClose: () => void }) {
  const [jobs, setJobs] = useState([
    { id: 1, name: 'Daily Payroll Calculation', cron: '0 0 * * *', lastRun: '2024-01-26 00:00', nextRun: '2024-01-27 00:00', status: 'Active' as const, module: 'Payroll' },
    { id: 2, name: 'Leave Balance Accrual', cron: '0 2 1 * *', lastRun: '2024-01-01 02:00', nextRun: '2024-02-01 02:00', status: 'Active' as const, module: 'HR > Leaves' },
    { id: 3, name: 'Stock Reorder Alerts', cron: '0 9 * * *', lastRun: '2024-01-26 09:00', nextRun: '2024-01-27 09:00', status: 'Active' as const, module: 'Stock' },
    { id: 4, name: 'Email Queue Processor', cron: '*/5 * * * *', lastRun: '2024-01-26 09:55', nextRun: '2024-01-26 10:00', status: 'Active' as const, module: 'System' },
    { id: 5, name: 'Depreciation Posting', cron: '0 0 1 * *', lastRun: '2024-01-01 00:00', nextRun: '2024-02-01 00:00', status: 'Paused' as const, module: 'Assets' },
    { id: 6, name: 'Weekly Database Backup', cron: '0 3 * * 0', lastRun: '2024-01-21 03:00', nextRun: '2024-01-28 03:00', status: 'Active' as const, module: 'System' },
    { id: 7, name: 'SLA Violation Check', cron: '*/15 * * * *', lastRun: '2024-01-26 09:45', nextRun: '2024-01-26 10:00', status: 'Active' as const, module: 'Support' },
  ]);
  const { showToast, confirm } = useApp();

  const handleToggle = (j: typeof jobs[0]) => {
    setJobs(prev => prev.map(x => x.id === j.id ? { ...x, status: x.status === 'Active' ? 'Paused' : 'Active' } : x));
    showToast('success', 'Job Updated', `${j.name} ${j.status === 'Active' ? 'paused' : 'resumed'}`);
  };

  const handleRun = (j: typeof jobs[0]) => {
    confirm({ title: 'Run Job Now?', message: `Execute "${j.name}" immediately?`, onConfirm: () => { setJobs(prev => prev.map(x => x.id === j.id ? { ...x, lastRun: new Date().toISOString().slice(0, 16).replace('T', ' ') } : x)); showToast('success', 'Job Executed', `${j.name} executed successfully`); } });
  };

  return (
    <div className="fixed inset-0 z-[93] flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-5xl max-h-[90vh] flex flex-col">
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-200">
          <div><h3 className="text-lg font-semibold text-gray-900">Scheduled Jobs</h3><p className="text-xs text-gray-500">Manage automated tasks and cron schedules</p></div>
          <button onClick={onClose} className="p-1.5 rounded-lg hover:bg-gray-100 text-gray-500"><X size={18} /></button>
        </div>
        <div className="flex-1 overflow-y-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200 sticky top-0">
              <tr>
                <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase">Job Name</th>
                <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase">Schedule</th>
                <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase">Module</th>
                <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase">Last Run</th>
                <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase">Next Run</th>
                <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase">Status</th>
                <th className="text-right px-4 py-3 text-xs font-semibold text-gray-500 uppercase">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {jobs.map(j => (
                <tr key={j.id} className="hover:bg-gray-50">
                  <td className="px-4 py-3"><p className="text-sm font-medium text-gray-900">{j.name}</p><p className="text-xs text-gray-500 mt-0.5">ID: {j.id}</p></td>
                  <td className="px-4 py-3"><span className="px-2 py-1 bg-gray-100 font-mono text-xs rounded">{j.cron}</span></td>
                  <td className="px-4 py-3 text-sm text-gray-600">{j.module}</td>
                  <td className="px-4 py-3 text-xs text-gray-500">{j.lastRun}</td>
                  <td className="px-4 py-3 text-xs text-gray-500">{j.nextRun}</td>
                  <td className="px-4 py-3">
                    <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${j.status === 'Active' ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'}`}>{j.status}</span>
                  </td>
                  <td className="px-4 py-3 text-right">
                    <div className="flex items-center justify-end gap-1">
                      <button onClick={() => handleRun(j)} className="p-1.5 rounded hover:bg-blue-50 text-blue-600" title="Run now"><Play size={14} /></button>
                      <button onClick={() => handleToggle(j)} className="p-1.5 rounded hover:bg-gray-100 text-gray-500" title={j.status === 'Active' ? 'Pause' : 'Resume'}>{j.status === 'Active' ? <Pause size={14} /> : <Play size={14} />}</button>
                      <button onClick={() => showToast('info', 'Edit Job', `Opening ${j.name} configuration...`)} className="p-1.5 rounded hover:bg-gray-100 text-gray-500"><Edit size={14} /></button>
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
