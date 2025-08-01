import { useState } from "react";
import { Button } from "@/components/ui/button";
import { 
  BookOpen, 
  Package, 
  Users, 
  DollarSign, 
  BarChart3, 
  Menu,
  X,
  Factory
} from "lucide-react";

interface LayoutProps {
  children: React.ReactNode;
  activeModule: string;
  onModuleChange: (module: string) => void;
}

const modules = [
  { id: "dashboard", label: "Dashboard", icon: BarChart3 },
  { id: "daybook", label: "Daybook", icon: BookOpen },
  { id: "ledger", label: "Ledger", icon: DollarSign },
  { id: "stock", label: "Stock", icon: Package },
  { id: "attendance", label: "Attendance", icon: Users },
  { id: "salary", label: "Salary Ledger", icon: DollarSign },
];

export default function Layout({ children, activeModule, onModuleChange }: LayoutProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-card border-b border-border shadow-elegant">
        <div className="flex items-center justify-between px-4 h-16">
          <div className="flex items-center gap-3">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="lg:hidden"
            >
              {sidebarOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </Button>
            <div className="flex items-center gap-2">
              <Factory className="h-8 w-8 text-primary" />
              <div>
                <h1 className="text-xl font-bold text-foreground">ManufactureERP</h1>
                <p className="text-sm text-muted-foreground">Manufacturing Accounting System</p>
              </div>
            </div>
          </div>
          <div className="text-sm text-muted-foreground">
            Welcome, Admin
          </div>
        </div>
      </header>

      <div className="flex">
        {/* Sidebar */}
        <aside className={`${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        } lg:translate-x-0 fixed lg:static inset-y-0 left-0 z-50 w-64 bg-sidebar border-r border-sidebar-border transition-transform duration-300 ease-in-out`}>
          <div className="flex flex-col h-full pt-16 lg:pt-0">
            <nav className="flex-1 px-4 py-6 space-y-2">
              {modules.map((module) => {
                const Icon = module.icon;
                const isActive = activeModule === module.id;
                
                return (
                  <Button
                    key={module.id}
                    variant={isActive ? "default" : "ghost"}
                    className={`w-full justify-start gap-3 ${
                      isActive 
                        ? "bg-sidebar-primary text-sidebar-primary-foreground" 
                        : "text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
                    }`}
                    onClick={() => {
                      onModuleChange(module.id);
                      setSidebarOpen(false);
                    }}
                  >
                    <Icon className="h-5 w-5" />
                    {module.label}
                  </Button>
                );
              })}
            </nav>
            
            <div className="p-4 border-t border-sidebar-border">
              <p className="text-xs text-sidebar-foreground/60">
                Version 1.0.0
              </p>
            </div>
          </div>
        </aside>

        {/* Overlay for mobile */}
        {sidebarOpen && (
          <div 
            className="lg:hidden fixed inset-0 bg-black/50 z-40"
            onClick={() => setSidebarOpen(false)}
          />
        )}

        {/* Main Content */}
        <main className="flex-1 min-h-screen p-6">
          {children}
        </main>
      </div>
    </div>
  );
}