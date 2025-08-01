import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  TrendingUp, 
  TrendingDown, 
  Package, 
  Users, 
  DollarSign, 
  AlertTriangle,
  Calendar
} from "lucide-react";

export default function Dashboard() {
  const stats = [
    {
      title: "Today's Income",
      value: "₹45,200",
      change: "+12.5%",
      isPositive: true,
      icon: TrendingUp,
      color: "success"
    },
    {
      title: "Today's Expenses", 
      value: "₹28,800",
      change: "+8.2%",
      isPositive: false,
      icon: TrendingDown,
      color: "destructive"
    },
    {
      title: "Stock Items",
      value: "1,247",
      change: "12 low stock",
      isPositive: false,
      icon: Package,
      color: "warning"
    },
    {
      title: "Employees Present",
      value: "87/92",
      change: "94.5%",
      isPositive: true,
      icon: Users,
      color: "primary"
    }
  ];

  const recentTransactions = [
    { id: 1, description: "Steel Rod Purchase", amount: "₹15,000", type: "expense", date: "Today 2:30 PM" },
    { id: 2, description: "Product A Sales", amount: "₹25,000", type: "income", date: "Today 1:45 PM" },
    { id: 3, description: "Electricity Bill", amount: "₹8,500", type: "expense", date: "Today 11:20 AM" },
    { id: 4, description: "Product B Sales", amount: "₹18,200", type: "income", date: "Today 10:15 AM" },
  ];

  const lowStockItems = [
    { item: "Steel Rod 10mm", current: 85, minimum: 100, unit: "kg" },
    { item: "Bolts M8", current: 450, minimum: 500, unit: "pcs" },
    { item: "Paint - Blue", current: 12, minimum: 20, unit: "liters" },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Dashboard</h1>
          <p className="text-muted-foreground">Manufacturing Accounting Overview</p>
        </div>
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <Calendar className="h-4 w-4" />
          {new Date().toLocaleDateString('en-IN', { 
            weekday: 'long', 
            year: 'numeric', 
            month: 'long', 
            day: 'numeric' 
          })}
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <Card key={index} className="p-6 shadow-elegant hover:shadow-strong transition-shadow">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">{stat.title}</p>
                  <p className="text-2xl font-bold text-foreground mt-1">{stat.value}</p>
                  <div className="flex items-center gap-1 mt-2">
                    <Badge 
                      variant={stat.isPositive ? "default" : "secondary"}
                      className={`text-xs ${
                        stat.color === 'success' ? 'bg-success text-success-foreground' :
                        stat.color === 'destructive' ? 'bg-destructive text-destructive-foreground' :
                        stat.color === 'warning' ? 'bg-warning text-warning-foreground' :
                        'bg-primary text-primary-foreground'
                      }`}
                    >
                      {stat.change}
                    </Badge>
                  </div>
                </div>
                <div className={`p-3 rounded-full ${
                  stat.color === 'success' ? 'bg-success/10' :
                  stat.color === 'destructive' ? 'bg-destructive/10' :
                  stat.color === 'warning' ? 'bg-warning/10' :
                  'bg-primary/10'
                }`}>
                  <Icon className={`h-6 w-6 ${
                    stat.color === 'success' ? 'text-success' :
                    stat.color === 'destructive' ? 'text-destructive' :
                    stat.color === 'warning' ? 'text-warning' :
                    'text-primary'
                  }`} />
                </div>
              </div>
            </Card>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Transactions */}
        <Card className="p-6 shadow-elegant">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-foreground">Recent Transactions</h3>
            <DollarSign className="h-5 w-5 text-primary" />
          </div>
          <div className="space-y-3">
            {recentTransactions.map((transaction) => (
              <div key={transaction.id} className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                <div>
                  <p className="font-medium text-foreground">{transaction.description}</p>
                  <p className="text-sm text-muted-foreground">{transaction.date}</p>
                </div>
                <div className={`text-right ${
                  transaction.type === 'income' ? 'text-success' : 'text-destructive'
                }`}>
                  <p className="font-semibold">
                    {transaction.type === 'income' ? '+' : '-'}{transaction.amount}
                  </p>
                  <p className="text-xs capitalize">{transaction.type}</p>
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Low Stock Alert */}
        <Card className="p-6 shadow-elegant">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-foreground">Low Stock Alerts</h3>
            <AlertTriangle className="h-5 w-5 text-warning" />
          </div>
          <div className="space-y-3">
            {lowStockItems.map((item, index) => (
              <div key={index} className="flex items-center justify-between p-3 bg-warning/5 border border-warning/20 rounded-lg">
                <div>
                  <p className="font-medium text-foreground">{item.item}</p>
                  <p className="text-sm text-muted-foreground">
                    Current: {item.current} {item.unit} | Min: {item.minimum} {item.unit}
                  </p>
                </div>
                <Badge variant="outline" className="text-warning border-warning">
                  Low Stock
                </Badge>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}