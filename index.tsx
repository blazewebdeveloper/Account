import { useState } from "react";
import Layout from "@/components/Layout";
import Dashboard from "@/components/Dashboard";
import Daybook from "@/components/Daybook";
import Ledger from "@/components/Ledger";
import Stock from "@/components/Stock";
import Attendance from "@/components/Attendance";
import SalaryLedger from "@/components/SalaryLedger";

const Index = () => {
  const [activeModule, setActiveModule] = useState("dashboard");

  const renderModule = () => {
    switch (activeModule) {
      case "dashboard":
        return <Dashboard />;
      case "daybook":
        return <Daybook />;
      case "ledger":
        return <Ledger />;
      case "stock":
        return <Stock />;
      case "attendance":
        return <Attendance />;
      case "salary":
        return <SalaryLedger />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <Layout activeModule={activeModule} onModuleChange={setActiveModule}>
      {renderModule()}
    </Layout>
  );
};

export default Index;
