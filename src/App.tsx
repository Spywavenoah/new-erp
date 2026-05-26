import { useState } from 'react';
import Layout from './components/Layout';
import { AppProvider, ToastContainer, ModalContainer, ConfirmContainer } from './components/ui';
import Dashboard from './pages/Dashboard';
import HRModule from './pages/HRModule';
import { CRMModule, SellingModule, BuyingModule, StockModule, AccountingModule, ProjectsModule, SupportModule } from './pages/BusinessModules';
import { UsersModule, PayrollModule, AssetsModule, ManufacturingModule, WebsiteModule, ToolsModule, SettingsModule, IntegrationsModule } from './pages/SettingsModules';

type PageComponent = React.FC<{ module?: string; onNavigate?: (page: string) => void }>;

const moduleRoutes: Record<string, PageComponent> = {
  'dashboard': Dashboard as PageComponent,
  'hr-employees': HRModule as PageComponent,
  'hr-recruitment': HRModule as PageComponent,
  'hr-performance': HRModule as PageComponent,
  'hr-attendance': HRModule as PageComponent,
  'hr-expenses': HRModule as PageComponent,
  'hr-leaves': HRModule as PageComponent,
  'crm': CRMModule as PageComponent,
  'selling-customers': SellingModule as PageComponent,
  'selling-orders': SellingModule as PageComponent,
  'selling-invoices': SellingModule as PageComponent,
  'buying-suppliers': BuyingModule as PageComponent,
  'buying-orders': BuyingModule as PageComponent,
  'stock': StockModule as PageComponent,
  'accounting': AccountingModule as PageComponent,
  'projects': ProjectsModule as PageComponent,
  'support': SupportModule as PageComponent,
  'payroll-process': PayrollModule as PageComponent,
  'payroll-payout': PayrollModule as PageComponent,
  'payroll-tax': PayrollModule as PageComponent,
  'mfg-workorders': ManufacturingModule as PageComponent,
  'mfg-quality': ManufacturingModule as PageComponent,
  'assets': AssetsModule as PageComponent,
  'website': WebsiteModule as PageComponent,
  'users': UsersModule as PageComponent,
  'tools': ToolsModule as PageComponent,
  'settings': SettingsModule as PageComponent,
  'integrations': IntegrationsModule as PageComponent,
};

function AppContent() {
  const [currentPage, setCurrentPage] = useState('dashboard');

  const handleNavigate = (page: string) => {
    setCurrentPage(page);
    window.scrollTo(0, 0);
  };

  const Component = moduleRoutes[currentPage] || Dashboard;

  return (
    <Layout currentPage={currentPage} onNavigate={handleNavigate}>
      <Component module={currentPage} onNavigate={handleNavigate} />
    </Layout>
  );
}

export default function App() {
  return (
    <AppProvider>
      <AppContent />
      <ToastContainer />
      <ModalContainer />
      <ConfirmContainer />
    </AppProvider>
  );
}
