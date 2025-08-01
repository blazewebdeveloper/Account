import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Calendar, TrendingUp, TrendingDown, DollarSign, Download, BarChart3 } from "lucide-react";

interface LedgerEntry {
  date: string;
  account: string;
  description: string;
  debit: number;
  credit: number;
  balance: number;
  type: "income" | "expense";
}

export default function Ledger() {
  const [selectedAccount, setSelectedAccount] = useState("all");
  const [selectedMonth, setSelectedMonth] = useState("all");
  const [dateRange, setDateRange] = useState({ from: "", to: "" });

  const accounts = [
    "Sales", "Raw Materials", "Utilities", "Salary", "Office Expenses", 
    "Maintenance", "Transportation", "Marketing", "Interest"
  ];

  const months = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
  ];

  // Sample ledger data (would come from daybook and other transactions)
  const ledgerEntries: LedgerEntry[] = [
    {
      date: "2025-08-01",
      account: "Sales",
      description: "Product A Sales to XYZ Manufacturing",
      debit: 0,
      credit: 25000,
      balance: 25000,
      type: "income"
    },
    {
      date: "2025-08-01",
      account: "Raw Materials",
      description: "Steel Rod Purchase from ABC Suppliers",
      debit: 15000,
      credit: 0,
      balance: -15000,
      type: "expense"
    },
    {
      date: "2025-08-01",
      account: "Utilities",
      description: "Electricity Bill Payment",
      debit: 8500,
      credit: 0,
      balance: -8500,
      type: "expense"
    },
    {
      date: "2025-07-31",
      account: "Salary",
      description: "July Salary Payment",
      debit: 150000,
      credit: 0,
      balance: -150000,
      type: "expense"
    },
    {
      date: "2025-07-30",
      account: "Sales",
      description: "Product B Sales",
      debit: 0,
      credit: 18200,
      balance: 43200,
      type: "income"
    }
  ];

  const filteredEntries = ledgerEntries.filter(entry => {
    let matchesAccount = selectedAccount === "all" || entry.account === selectedAccount;
    let matchesMonth = selectedMonth === "all" || 
      new Date(entry.date).toLocaleDateString('en-US', { month: 'long' }) === selectedMonth;
    
    let matchesDateRange = true;
    if (dateRange.from && dateRange.to) {
      const entryDate = new Date(entry.date);
      const fromDate = new Date(dateRange.from);
      const toDate = new Date(dateRange.to);
      matchesDateRange = entryDate >= fromDate && entryDate <= toDate;
    }
    
    return matchesAccount && matchesMonth && matchesDateRange;
  });

  // Calculate account-wise summary
  const accountSummary = accounts.map(account => {
    const accountEntries = ledgerEntries.filter(entry => entry.account === account);
    const totalDebit = accountEntries.reduce((sum, entry) => sum + entry.debit, 0);
    const totalCredit = accountEntries.reduce((sum, entry) => sum + entry.credit, 0);
    const balance = totalCredit - totalDebit;
    
    return {
      account,
      totalDebit,
      totalCredit,
      balance,
      entryCount: accountEntries.length
    };
  });

  const totalIncome = ledgerEntries.filter(e => e.type === "income").reduce((sum, e) => sum + e.credit, 0);
  const totalExpenses = ledgerEntries.filter(e => e.type === "expense").reduce((sum, e) => sum + e.debit, 0);
  const netProfit = totalIncome - totalExpenses;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">General Ledger</h1>
          <p className="text-muted-foreground">Account-wise Income & Expense Summary</p>
        </div>
        <Button variant="outline">
          <Download className="h-4 w-4 mr-2" />
          Export Report
        </Button>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card className="p-6 shadow-elegant">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-muted-foreground">Total Income</p>
              <p className="text-2xl font-bold text-success">₹{totalIncome.toLocaleString()}</p>
            </div>
            <TrendingUp className="h-8 w-8 text-success" />
          </div>
        </Card>
        
        <Card className="p-6 shadow-elegant">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-muted-foreground">Total Expenses</p>
              <p className="text-2xl font-bold text-destructive">₹{totalExpenses.toLocaleString()}</p>
            </div>
            <TrendingDown className="h-8 w-8 text-destructive" />
          </div>
        </Card>
        
        <Card className="p-6 shadow-elegant">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-muted-foreground">Net Profit</p>
              <p className={`text-2xl font-bold ${netProfit >= 0 ? 'text-success' : 'text-destructive'}`}>
                ₹{netProfit.toLocaleString()}
              </p>
            </div>
            <DollarSign className={`h-8 w-8 ${netProfit >= 0 ? 'text-success' : 'text-destructive'}`} />
          </div>
        </Card>
        
        <Card className="p-6 shadow-elegant">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-muted-foreground">Active Accounts</p>
              <p className="text-2xl font-bold text-primary">{accounts.length}</p>
            </div>
            <BarChart3 className="h-8 w-8 text-primary" />
          </div>
        </Card>
      </div>

      {/* Filters */}
      <Card className="p-4 shadow-elegant">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div>
            <Label htmlFor="account">Account</Label>
            <Select value={selectedAccount} onValueChange={setSelectedAccount}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Accounts</SelectItem>
                {accounts.map(account => (
                  <SelectItem key={account} value={account}>{account}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          
          <div>
            <Label htmlFor="month">Month</Label>
            <Select value={selectedMonth} onValueChange={setSelectedMonth}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Months</SelectItem>
                {months.map(month => (
                  <SelectItem key={month} value={month}>{month}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          
          <div>
            <Label htmlFor="fromDate">From Date</Label>
            <Input
              id="fromDate"
              type="date"
              value={dateRange.from}
              onChange={(e) => setDateRange({ ...dateRange, from: e.target.value })}
            />
          </div>
          
          <div>
            <Label htmlFor="toDate">To Date</Label>
            <Input
              id="toDate"
              type="date"
              value={dateRange.to}
              onChange={(e) => setDateRange({ ...dateRange, to: e.target.value })}
            />
          </div>
        </div>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Account Summary */}
        <Card className="shadow-elegant">
          <div className="p-4 border-b">
            <h3 className="text-lg font-semibold text-foreground">Account Summary</h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-muted/50 border-b">
                <tr>
                  <th className="text-left p-3 font-medium text-sm">Account</th>
                  <th className="text-right p-3 font-medium text-sm">Debit</th>
                  <th className="text-right p-3 font-medium text-sm">Credit</th>
                  <th className="text-right p-3 font-medium text-sm">Balance</th>
                </tr>
              </thead>
              <tbody>
                {accountSummary.map((summary) => (
                  <tr key={summary.account} className="border-b hover:bg-muted/30 transition-colors">
                    <td className="p-3">
                      <div>
                        <p className="font-medium text-foreground text-sm">{summary.account}</p>
                        <p className="text-xs text-muted-foreground">{summary.entryCount} entries</p>
                      </div>
                    </td>
                    <td className="p-3 text-right text-sm">
                      {summary.totalDebit > 0 ? `₹${summary.totalDebit.toLocaleString()}` : "-"}
                    </td>
                    <td className="p-3 text-right text-sm">
                      {summary.totalCredit > 0 ? `₹${summary.totalCredit.toLocaleString()}` : "-"}
                    </td>
                    <td className={`p-3 text-right text-sm font-medium ${
                      summary.balance >= 0 ? 'text-success' : 'text-destructive'
                    }`}>
                      ₹{summary.balance.toLocaleString()}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>

        {/* Recent Transactions */}
        <Card className="shadow-elegant">
          <div className="p-4 border-b">
            <h3 className="text-lg font-semibold text-foreground">Recent Transactions</h3>
          </div>
          <div className="max-h-96 overflow-y-auto">
            <div className="space-y-3 p-4">
              {filteredEntries.slice(0, 10).map((entry, index) => (
                <div key={index} className="flex items-center justify-between p-3 bg-muted/30 rounded-lg">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <Badge variant="outline" className="text-xs">
                        {entry.account}
                      </Badge>
                      <span className="text-xs text-muted-foreground">
                        {new Date(entry.date).toLocaleDateString('en-IN')}
                      </span>
                    </div>
                    <p className="font-medium text-sm text-foreground">{entry.description}</p>
                  </div>
                  <div className="text-right">
                    {entry.debit > 0 ? (
                      <p className="text-sm font-medium text-destructive">-₹{entry.debit.toLocaleString()}</p>
                    ) : (
                      <p className="text-sm font-medium text-success">+₹{entry.credit.toLocaleString()}</p>
                    )}
                    <p className="text-xs text-muted-foreground">
                      Bal: ₹{entry.balance.toLocaleString()}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Card>
      </div>

      {/* Detailed Ledger Table */}
      <Card className="shadow-elegant">
        <div className="p-4 border-b">
          <h3 className="text-lg font-semibold text-foreground">Detailed Ledger</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-muted/50 border-b">
              <tr>
                <th className="text-left p-4 font-medium">Date</th>
                <th className="text-left p-4 font-medium">Account</th>
                <th className="text-left p-4 font-medium">Description</th>
                <th className="text-right p-4 font-medium">Debit</th>
                <th className="text-right p-4 font-medium">Credit</th>
                <th className="text-right p-4 font-medium">Balance</th>
              </tr>
            </thead>
            <tbody>
              {filteredEntries.map((entry, index) => (
                <tr key={index} className="border-b hover:bg-muted/30 transition-colors">
                  <td className="p-4 text-sm">
                    {new Date(entry.date).toLocaleDateString('en-IN')}
                  </td>
                  <td className="p-4">
                    <Badge variant="outline">{entry.account}</Badge>
                  </td>
                  <td className="p-4 text-sm">{entry.description}</td>
                  <td className="p-4 text-right text-sm">
                    {entry.debit > 0 ? `₹${entry.debit.toLocaleString()}` : "-"}
                  </td>
                  <td className="p-4 text-right text-sm">
                    {entry.credit > 0 ? `₹${entry.credit.toLocaleString()}` : "-"}
                  </td>
                  <td className={`p-4 text-right text-sm font-medium ${
                    entry.balance >= 0 ? 'text-success' : 'text-destructive'
                  }`}>
                    ₹{entry.balance.toLocaleString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}