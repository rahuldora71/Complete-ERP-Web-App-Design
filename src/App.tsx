import { useState } from "react";
import { ToastProvider } from "./components/ui/Toast";
import AppShell from "./components/layout/AppShell";
import type { PageId } from "./components/layout/Sidebar";
import type { AppUser } from "./types";

import LoginPage from "./pages/LoginPage";
import Dashboard from "./pages/Dashboard";
import CustomersPage from "./pages/CustomersPage";
import CustomerProfilePage from "./pages/CustomerProfilePage";
import OrdersPage from "./pages/OrdersPage";
import OrderDetailPage from "./pages/OrderDetailPage";
import CreateOrderPage from "./pages/CreateOrderPage";
import ProductionPage from "./pages/ProductionPage";
import CuttingPage from "./pages/CuttingPage";
import WorkersPage from "./pages/WorkersPage";
import AlterationsPage from "./pages/AlterationsPage";
import BillingPage from "./pages/BillingPage";
import PaymentsPage from "./pages/PaymentsPage";
import ReportsPage from "./pages/ReportsPage";
import ServicesPage from "./pages/ServicesPage";
import StaffPage from "./pages/StaffPage";
import FabricSamplesPage from "./pages/FabricSamplesPage";
import MeasurementsPage from "./pages/MeasurementsPage";
import ExpensesPage from "./pages/ExpensesPage";
import SettingsPage from "./pages/SettingsPage";

type AppView =
  | { type: "page"; page: PageId }
  | { type: "customer"; id: string }
  | { type: "order"; id: string }
  | { type: "create-order"; customerId?: string };

const PAGE_TITLES: Partial<Record<PageId, string>> = {
  dashboard: "Dashboard",
  customers: "Customers",
  orders: "Orders",
  measurements: "Measurements",
  production: "Production",
  cutting: "Cutting Queue",
  alterations: "Alterations",
  workers: "Workers",
  billing: "Billing",
  payments: "Payments",
  reports: "Reports",
  services: "Services & Pricing",
  staff: "Staff",
  "fabric-samples": "Fabric Samples",
  expenses: "Expenses",
  settings: "Settings",
};

export default function App() {
  const [user, setUser] = useState<AppUser | null>(null);
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const [view, setView] = useState<AppView>({ type: "page", page: "dashboard" });
  const [prevView, setPrevView] = useState<AppView | null>(null);

  const navigate = (page: PageId) => {
    setView({ type: "page", page });
  };

  const viewCustomer = (id: string) => {
    setPrevView(view);
    setView({ type: "customer", id });
  };

  const viewOrder = (id: string) => {
    setPrevView(view);
    setView({ type: "order", id });
  };

  const createOrder = (customerId?: string) => {
    setPrevView(view);
    setView({ type: "create-order", customerId });
  };

  const goBack = () => {
    if (prevView) {
      setView(prevView);
      setPrevView(null);
    } else {
      setView({ type: "page", page: "dashboard" });
    }
  };

  const orderCreated = (orderId: string) => {
    setView({ type: "order", id: orderId });
  };

  if (!user) {
    return (
      <ToastProvider>
        <div className={theme === "dark" ? "dark" : ""}>
          <LoginPage onLogin={setUser} />
        </div>
      </ToastProvider>
    );
  }

  const getCurrentPageId = (): PageId => {
    if (view.type === "page") return view.page;
    if (view.type === "customer") return "customers";
    if (view.type === "order") return "orders";
    if (view.type === "create-order") return "orders";
    return "dashboard";
  };

  const getPageTitle = (): string => {
    if (view.type === "customer") return "Customer Profile";
    if (view.type === "order") return view.id;
    if (view.type === "create-order") return "Create Order";
    return PAGE_TITLES[view.page] || "Dashboard";
  };

  const renderContent = () => {
    if (view.type === "customer") {
      return (
        <CustomerProfilePage
          customerId={view.id}
          onBack={goBack}
          onCreateOrder={(id) => createOrder(id)}
          onViewOrder={viewOrder}
        />
      );
    }

    if (view.type === "order") {
      return (
        <OrderDetailPage
          orderId={view.id}
          onBack={goBack}
          onViewCustomer={viewCustomer}
        />
      );
    }

    if (view.type === "create-order") {
      return (
        <CreateOrderPage
          onBack={goBack}
          onOrderCreated={orderCreated}
          preselectedCustomerId={view.customerId}
        />
      );
    }

    switch (view.page) {
      case "dashboard":
        return <Dashboard onNavigate={navigate} onViewOrder={viewOrder} />;
      case "customers":
        return (
          <CustomersPage
            onViewCustomer={viewCustomer}
            onCreateCustomer={() => {}}
            onCreateOrder={(id) => createOrder(id)}
          />
        );
      case "orders":
        return <OrdersPage onViewOrder={viewOrder} onCreateOrder={() => createOrder()} />;
      case "measurements":
        return <MeasurementsPage onViewCustomer={viewCustomer} />;
      case "production":
        return <ProductionPage onViewOrder={viewOrder} />;
      case "cutting":
        return <CuttingPage onViewOrder={viewOrder} />;
      case "alterations":
        return <AlterationsPage onViewOrder={viewOrder} />;
      case "workers":
        return <WorkersPage onViewOrder={viewOrder} />;
      case "billing":
        return <BillingPage onViewOrder={viewOrder} />;
      case "payments":
        return <PaymentsPage onViewOrder={viewOrder} />;
      case "reports":
        return <ReportsPage />;
      case "services":
        return <ServicesPage />;
      case "staff":
        return <StaffPage />;
      case "fabric-samples":
        return <FabricSamplesPage onViewOrder={viewOrder} />;
      case "expenses":
        return <ExpensesPage />;
      case "settings":
        return <SettingsPage />;
      default:
        return <Dashboard onNavigate={navigate} onViewOrder={viewOrder} />;
    }
  };

  return (
    <ToastProvider>
      <AppShell
        currentPage={getCurrentPageId()}
        onNavigate={navigate}
        user={user}
        theme={theme}
        onToggleTheme={() => setTheme(theme === "light" ? "dark" : "light")}
        onNewOrder={() => createOrder()}
        pageTitle={getPageTitle()}
      >
        {renderContent()}
      </AppShell>
    </ToastProvider>
  );
}
