import { Routes, Route, Link, Outlet, useLocation } from 'react-router-dom';
import { Settings, Users, LayoutDashboard, Menu, CreditCard, Briefcase, FileText, PieChart, BookOpen, BarChart3, Package, ShoppingCart, Truck, Contact, Handshake, CheckSquare, Bell, LayoutTemplate, History, MonitorSmartphone, Receipt, Monitor, Sparkles, ShoppingBag, Folder, ShieldAlert, LifeBuoy } from 'lucide-react';
import TenantDashboard from './pages/tenant/TenantDashboard';
import TenantSettings from './pages/tenant/TenantSettings';
import TenantMembers from './pages/tenant/TenantMembers';
import TenantBilling from './pages/tenant/TenantBilling';
import HrDashboard from './pages/hr/HrDashboard';
import HrEmployees from './pages/hr/HrEmployees';
import HrPayroll from './pages/hr/HrPayroll';
import AccDashboard from './pages/accounting/AccDashboard';
import AccChartOfAccounts from './pages/accounting/AccChartOfAccounts';
import AccJournals from './pages/accounting/AccJournals';
import AccReports from './pages/accounting/AccReports';
import ErpDashboard from './pages/erp/ErpDashboard';
import ErpInventory from './pages/erp/ErpInventory';
import ErpPurchaseOrders from './pages/erp/ErpPurchaseOrders';
import ErpSalesOrders from './pages/erp/ErpSalesOrders';
import CrmDashboard from './pages/crm/CrmDashboard';
import CrmContacts from './pages/crm/CrmContacts';
import CrmDeals from './pages/crm/CrmDeals';
import CrmTasks from './pages/crm/CrmTasks';
import NotifDashboard from './pages/notification/NotifDashboard';
import NotifTemplates from './pages/notification/NotifTemplates';
import NotifHistory from './pages/notification/NotifHistory';
import NotifSettings from './pages/notification/NotifSettings';
import CreateOrganization from './pages/onboarding/CreateOrganization';
import PosDashboard from './pages/pos/PosDashboard';
import PosTerminal from './pages/pos/PosTerminal';
import PosOrders from './pages/pos/PosOrders';
import ReportingDashboard from './pages/reporting/ReportingDashboard';
import DocumentManager from './pages/documents/DocumentManager';
import SuperAdminDashboard from './pages/admin/SuperAdminDashboard';
import SupportCenter from './pages/support/SupportCenter';
import Marketplace from './pages/marketplace/Marketplace';
import AIAssistant from './pages/ai/AIAssistant';

function AppLayout() {
  const location = useLocation();
  
  const navItems = [
    { name: 'Dashboard', path: '/', icon: LayoutDashboard, section: 'Tenant' },
    { name: 'Members', path: '/members', icon: Users, section: 'Tenant' },
    { name: 'Billing', path: '/billing', icon: CreditCard, section: 'Tenant' },
    { name: 'Settings', path: '/settings', icon: Settings, section: 'Tenant' },
    { name: 'HR Dashboard', path: '/hr', icon: Briefcase, section: 'HR & Payroll' },
    { name: 'Employees', path: '/hr/employees', icon: Users, section: 'HR & Payroll' },
    { name: 'Payroll', path: '/hr/payroll', icon: FileText, section: 'HR & Payroll' },
    { name: 'Accounting', path: '/accounting', icon: PieChart, section: 'Accounting' },
    { name: 'Chart of Accounts', path: '/accounting/accounts', icon: BookOpen, section: 'Accounting' },
    { name: 'Journals', path: '/accounting/journals', icon: FileText, section: 'Accounting' },
    { name: 'Reports', path: '/accounting/reports', icon: BarChart3, section: 'Accounting' },
    { name: 'ERP Dashboard', path: '/erp', icon: Package, section: 'ERP & Operations' },
    { name: 'Inventory', path: '/erp/inventory', icon: Package, section: 'ERP & Operations' },
    { name: 'Purchase Orders', path: '/erp/purchase-orders', icon: ShoppingCart, section: 'ERP & Operations' },
    { name: 'Sales Orders', path: '/erp/sales-orders', icon: Truck, section: 'ERP & Operations' },
    { name: 'CRM Dashboard', path: '/crm', icon: LayoutDashboard, section: 'CRM & Sales' },
    { name: 'Contacts', path: '/crm/contacts', icon: Contact, section: 'CRM & Sales' },
    { name: 'Deals', path: '/crm/deals', icon: Handshake, section: 'CRM & Sales' },
    { name: 'Tasks', path: '/crm/tasks', icon: CheckSquare, section: 'CRM & Sales' },
    { name: 'POS Dashboard', path: '/pos', icon: MonitorSmartphone, section: 'Point of Sale' },
    { name: 'Terminal', path: '/pos/terminal', icon: Monitor, section: 'Point of Sale' },
    { name: 'Orders', path: '/pos/orders', icon: Receipt, section: 'Point of Sale' },
    { name: 'Notifications', path: '/notifications', icon: Bell, section: 'Platform Services' },
    { name: 'Templates', path: '/notifications/templates', icon: LayoutTemplate, section: 'Platform Services' },
    { name: 'History', path: '/notifications/history', icon: History, section: 'Platform Services' },
    { name: 'Settings', path: '/notifications/settings', icon: Settings, section: 'Platform Services' },
    { name: 'Documents', path: '/documents', icon: Folder, section: 'Platform Services' },
    { name: 'Reporting', path: '/reporting', icon: BarChart3, section: 'Platform Services' },
    { name: 'AI Assistant', path: '/ai', icon: Sparkles, section: 'Platform Services' },
    { name: 'Marketplace', path: '/marketplace', icon: ShoppingBag, section: 'Ecosystem' },
    { name: 'Super Admin', path: '/admin', icon: ShieldAlert, section: 'Administration' },
    { name: 'Support', path: '/support', icon: LifeBuoy, section: 'Administration' },
  ];

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r border-gray-200 hidden md:flex md:flex-col overflow-y-auto">
        <div className="h-16 flex items-center px-6 border-b border-gray-200 flex-shrink-0">
          <div className="h-8 w-8 bg-blue-600 rounded-md flex items-center justify-center mr-3">
            <span className="text-white font-bold text-xl leading-none">H</span>
          </div>
          <span className="font-bold text-gray-900 text-lg">Haipen Cloud</span>
        </div>
        <div className="p-4 flex-1">
          <div className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-4 px-2">
            Tenant Management
          </div>
          <nav className="space-y-1 mb-8">
            {navItems.filter(item => item.section === 'Tenant').map((item) => {
              const isActive = location.pathname === item.path;
              return (
                <Link
                  key={item.name}
                  to={item.path}
                  className={`flex items-center px-2 py-2 text-sm font-medium rounded-md group transition-colors ${
                    isActive
                      ? 'bg-blue-50 text-blue-700'
                      : 'text-gray-700 hover:bg-gray-100 hover:text-gray-900'
                  }`}
                >
                  <item.icon
                    className={`mr-3 h-5 w-5 flex-shrink-0 ${
                      isActive ? 'text-blue-700' : 'text-gray-400 group-hover:text-gray-500'
                    }`}
                  />
                  {item.name}
                </Link>
              );
            })}
          </nav>
          
          <div className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-4 px-2">
            HR & Payroll
          </div>
          <nav className="space-y-1 mb-8">
            {navItems.filter(item => item.section === 'HR & Payroll').map((item) => {
              const isActive = location.pathname === item.path;
              return (
                <Link
                  key={item.name}
                  to={item.path}
                  className={`flex items-center px-2 py-2 text-sm font-medium rounded-md group transition-colors ${
                    isActive
                      ? 'bg-blue-50 text-blue-700'
                      : 'text-gray-700 hover:bg-gray-100 hover:text-gray-900'
                  }`}
                >
                  <item.icon
                    className={`mr-3 h-5 w-5 flex-shrink-0 ${
                      isActive ? 'text-blue-700' : 'text-gray-400 group-hover:text-gray-500'
                    }`}
                  />
                  {item.name}
                </Link>
              );
            })}
          </nav>

          <div className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-4 px-2">
            Accounting
          </div>
          <nav className="space-y-1 mb-8">
            {navItems.filter(item => item.section === 'Accounting').map((item) => {
              const isActive = location.pathname === item.path;
              return (
                <Link
                  key={item.name}
                  to={item.path}
                  className={`flex items-center px-2 py-2 text-sm font-medium rounded-md group transition-colors ${
                    isActive
                      ? 'bg-blue-50 text-blue-700'
                      : 'text-gray-700 hover:bg-gray-100 hover:text-gray-900'
                  }`}
                >
                  <item.icon
                    className={`mr-3 h-5 w-5 flex-shrink-0 ${
                      isActive ? 'text-blue-700' : 'text-gray-400 group-hover:text-gray-500'
                    }`}
                  />
                  {item.name}
                </Link>
              );
            })}
          </nav>

          <div className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-4 px-2">
            ERP & Operations
          </div>
          <nav className="space-y-1 mb-8">
            {navItems.filter(item => item.section === 'ERP & Operations').map((item) => {
              const isActive = location.pathname === item.path;
              return (
                <Link
                  key={item.name}
                  to={item.path}
                  className={`flex items-center px-2 py-2 text-sm font-medium rounded-md group transition-colors ${
                    isActive
                      ? 'bg-blue-50 text-blue-700'
                      : 'text-gray-700 hover:bg-gray-100 hover:text-gray-900'
                  }`}
                >
                  <item.icon
                    className={`mr-3 h-5 w-5 flex-shrink-0 ${
                      isActive ? 'text-blue-700' : 'text-gray-400 group-hover:text-gray-500'
                    }`}
                  />
                  {item.name}
                </Link>
              );
            })}
          </nav>

          <div className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-4 px-2">
            CRM & Sales
          </div>
          <nav className="space-y-1 mb-8">
            {navItems.filter(item => item.section === 'CRM & Sales').map((item) => {
              const isActive = location.pathname === item.path;
              return (
                <Link
                  key={item.name}
                  to={item.path}
                  className={`flex items-center px-2 py-2 text-sm font-medium rounded-md group transition-colors ${
                    isActive
                      ? 'bg-blue-50 text-blue-700'
                      : 'text-gray-700 hover:bg-gray-100 hover:text-gray-900'
                  }`}
                >
                  <item.icon
                    className={`mr-3 h-5 w-5 flex-shrink-0 ${
                      isActive ? 'text-blue-700' : 'text-gray-400 group-hover:text-gray-500'
                    }`}
                  />
                  {item.name}
                </Link>
              );
            })}
          </nav>

          <div className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-4 px-2">
            Point of Sale
          </div>
          <nav className="space-y-1 mb-8">
            {navItems.filter(item => item.section === 'Point of Sale').map((item) => {
              const isActive = location.pathname === item.path;
              return (
                <Link
                  key={item.name}
                  to={item.path}
                  className={`flex items-center px-2 py-2 text-sm font-medium rounded-md group transition-colors ${
                    isActive
                      ? 'bg-blue-50 text-blue-700'
                      : 'text-gray-700 hover:bg-gray-100 hover:text-gray-900'
                  }`}
                >
                  <item.icon
                    className={`mr-3 h-5 w-5 flex-shrink-0 ${
                      isActive ? 'text-blue-700' : 'text-gray-400 group-hover:text-gray-500'
                    }`}
                  />
                  {item.name}
                </Link>
              );
            })}
          </nav>

          <div className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-4 px-2">
            Platform Services
          </div>
          <nav className="space-y-1 mb-8">
            {navItems.filter(item => item.section === 'Platform Services').map((item) => {
              const isActive = location.pathname === item.path;
              return (
                <Link
                  key={item.name}
                  to={item.path}
                  className={`flex items-center px-2 py-2 text-sm font-medium rounded-md group transition-colors ${
                    isActive
                      ? 'bg-blue-50 text-blue-700'
                      : 'text-gray-700 hover:bg-gray-100 hover:text-gray-900'
                  }`}
                >
                  <item.icon
                    className={`mr-3 h-5 w-5 flex-shrink-0 ${
                      isActive ? 'text-blue-700' : 'text-gray-400 group-hover:text-gray-500'
                    }`}
                  />
                  {item.name}
                </Link>
              );
            })}
          </nav>

          <div className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-4 px-2">
            Ecosystem
          </div>
          <nav className="space-y-1 mb-8">
            {navItems.filter(item => item.section === 'Ecosystem').map((item) => {
              const isActive = location.pathname === item.path;
              return (
                <Link
                  key={item.name}
                  to={item.path}
                  className={`flex items-center px-2 py-2 text-sm font-medium rounded-md group transition-colors ${
                    isActive
                      ? 'bg-blue-50 text-blue-700'
                      : 'text-gray-700 hover:bg-gray-100 hover:text-gray-900'
                  }`}
                >
                  <item.icon
                    className={`mr-3 h-5 w-5 flex-shrink-0 ${
                      isActive ? 'text-blue-700' : 'text-gray-400 group-hover:text-gray-500'
                    }`}
                  />
                  {item.name}
                </Link>
              );
            })}
          </nav>

          <div className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-4 px-2">
            Administration
          </div>
          <nav className="space-y-1">
            {navItems.filter(item => item.section === 'Administration').map((item) => {
              const isActive = location.pathname === item.path;
              return (
                <Link
                  key={item.name}
                  to={item.path}
                  className={`flex items-center px-2 py-2 text-sm font-medium rounded-md group transition-colors ${
                    isActive
                      ? 'bg-blue-50 text-blue-700'
                      : 'text-gray-700 hover:bg-gray-100 hover:text-gray-900'
                  }`}
                >
                  <item.icon
                    className={`mr-3 h-5 w-5 flex-shrink-0 ${
                      isActive ? 'text-blue-700' : 'text-gray-400 group-hover:text-gray-500'
                    }`}
                  />
                  {item.name}
                </Link>
              );
            })}
          </nav>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col h-screen overflow-hidden">
        <header className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-4 sm:px-6 md:hidden flex-shrink-0">
          <div className="flex items-center">
            <Menu className="h-6 w-6 text-gray-500 mr-4" />
            <span className="font-bold text-gray-900">Haipen Cloud</span>
          </div>
        </header>
        <div className="flex-1 overflow-auto p-4 sm:p-6 lg:p-8">
          <div className="max-w-7xl mx-auto">
            <Outlet />
          </div>
        </div>
      </main>
    </div>
  );
}

export default function App() {
  return (
    <Routes>
      <Route path="/create-organization" element={<CreateOrganization />} />
      <Route path="/" element={<AppLayout />}>
        <Route index element={<TenantDashboard />} />
        <Route path="members" element={<TenantMembers />} />
        <Route path="billing" element={<TenantBilling />} />
        <Route path="settings" element={<TenantSettings />} />
        <Route path="hr" element={<HrDashboard />} />
        <Route path="hr/employees" element={<HrEmployees />} />
        <Route path="hr/payroll" element={<HrPayroll />} />
        <Route path="accounting" element={<AccDashboard />} />
        <Route path="accounting/accounts" element={<AccChartOfAccounts />} />
        <Route path="accounting/journals" element={<AccJournals />} />
        <Route path="accounting/reports" element={<AccReports />} />
        <Route path="erp" element={<ErpDashboard />} />
        <Route path="erp/inventory" element={<ErpInventory />} />
        <Route path="erp/purchase-orders" element={<ErpPurchaseOrders />} />
        <Route path="erp/sales-orders" element={<ErpSalesOrders />} />
        <Route path="crm" element={<CrmDashboard />} />
        <Route path="crm/contacts" element={<CrmContacts />} />
        <Route path="crm/deals" element={<CrmDeals />} />
        <Route path="crm/tasks" element={<CrmTasks />} />
        <Route path="pos" element={<PosDashboard />} />
        <Route path="pos/terminal" element={<PosTerminal />} />
        <Route path="pos/orders" element={<PosOrders />} />
        <Route path="notifications" element={<NotifDashboard />} />
        <Route path="notifications/templates" element={<NotifTemplates />} />
        <Route path="notifications/history" element={<NotifHistory />} />
        <Route path="notifications/settings" element={<NotifSettings />} />
        <Route path="documents" element={<DocumentManager />} />
        <Route path="reporting" element={<ReportingDashboard />} />
        <Route path="ai" element={<AIAssistant />} />
        <Route path="marketplace" element={<Marketplace />} />
        <Route path="admin" element={<SuperAdminDashboard />} />
        <Route path="support" element={<SupportCenter />} />
      </Route>
    </Routes>
  );
}
