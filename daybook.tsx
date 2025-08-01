import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Plus, Search, Filter, Download, Eye } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";

interface DaybookEntry {
  id: string;
  date: string;
  description: string;
  type: "income" | "expense";
  account: string;
  amount: number;
  paymentMethod: string;
  reference: string;
}

export default function Daybook() {
  const [entries, setEntries] = useState<DaybookEntry[]>([
    {
      id: "1",
      date: "2025-08-01",
      description: "Steel Rod Purchase from ABC Suppliers",
      type: "expense",
      account: "Raw Materials",
      amount: 15000,
      paymentMethod: "Bank Transfer",
      reference: "PO-2025-001"
    },
    {
      id: "2", 
      date: "2025-08-01",
      description: "Product A Sales to XYZ Manufacturing",
      type: "income",
      account: "Sales",
      amount: 25000,
      paymentMethod: "Cash",
      reference: "INV-2025-001"
    },
    {
      id: "3",
      date: "2025-08-01", 
      description: "Electricity Bill Payment",
      type: "expense",
      account: "Utilities",
      amount: 8500,
      paymentMethod: "Online",
      reference: "EB-2025-07"
    }
  ]);

  const [newEntry, setNewEntry] = useState<Partial<DaybookEntry>>({
    date: new Date().toISOString().split('T')[0],
    type: "expense",
    paymentMethod: "Cash"
  });

  const [searchTerm, setSearchTerm] = useState("");
  const [filterType, setFilterType] = useState<"all" | "income" | "expense">("all");

  const handleAddEntry = () => {
    if (newEntry.description && newEntry.amount && newEntry.account) {
      const entry: DaybookEntry = {
        id: Date.now().toString(),
        date: newEntry.date || new Date().toISOString().split('T')[0],
        description: newEntry.description,
        type: newEntry.type || "expense",
        account: newEntry.account,
        amount: Number(newEntry.amount),
        paymentMethod: newEntry.paymentMethod || "Cash",
        reference: newEntry.reference || ""
      };
      
      setEntries([entry, ...entries]);
      setNewEntry({
        date: new Date().toISOString().split('T')[0],
        type: "expense",
        paymentMethod: "Cash"
      });
    }
  };

  const filteredEntries = entries.filter(entry => {
    const matchesSearch = entry.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         entry.account.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         entry.reference.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filterType === "all" || entry.type === filterType;
    return matchesSearch && matchesFilter;
  });

  const totalIncome = entries.filter(e => e.type === "income").reduce((sum, e) => sum + e.amount, 0);
  const totalExpense = entries.filter(e => e.type === "expense").reduce((sum, e) => sum + e.amount, 0);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Daybook</h1>
          <p className="text-muted-foreground">Daily Income & Expense Tracking</p>
        </div>
        
        <Dialog>
          <DialogTrigger asChild>
            <Button className="bg-gradient-primary">
              <Plus className="h-4 w-4 mr-2" />
              Add Entry
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-md">
            <DialogHeader>
              <DialogTitle>Add New Entry</DialogTitle>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="date">Date</Label>
                  <Input
                    id="date"
                    type="date"
                    value={newEntry.date}
                    onChange={(e) => setNewEntry({ ...newEntry, date: e.target.value })}
                  />
                </div>
                <div>
                  <Label htmlFor="type">Type</Label>
                  <Select value={newEntry.type} onValueChange={(value: "income" | "expense") => setNewEntry({ ...newEntry, type: value })}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="income">Income</SelectItem>
                      <SelectItem value="expense">Expense</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              
              <div>
                <Label htmlFor="description">Description</Label>
                <Textarea
                  id="description"
                  placeholder="Enter transaction description"
                  value={newEntry.description || ""}
                  onChange={(e) => setNewEntry({ ...newEntry, description: e.target.value })}
                />
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="account">Account</Label>
                  <Select value={newEntry.account} onValueChange={(value) => setNewEntry({ ...newEntry, account: value })}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select account" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Sales">Sales</SelectItem>
                      <SelectItem value="Raw Materials">Raw Materials</SelectItem>
                      <SelectItem value="Utilities">Utilities</SelectItem>
                      <SelectItem value="Salary">Salary</SelectItem>
                      <SelectItem value="Office Expenses">Office Expenses</SelectItem>
                      <SelectItem value="Maintenance">Maintenance</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="amount">Amount (₹)</Label>
                  <Input
                    id="amount"
                    type="number"
                    placeholder="0.00"
                    value={newEntry.amount || ""}
                    onChange={(e) => setNewEntry({ ...newEntry, amount: Number(e.target.value) })}
                  />
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="paymentMethod">Payment Method</Label>
                  <Select value={newEntry.paymentMethod} onValueChange={(value) => setNewEntry({ ...newEntry, paymentMethod: value })}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Cash">Cash</SelectItem>
                      <SelectItem value="Bank Transfer">Bank Transfer</SelectItem>
                      <SelectItem value="Cheque">Cheque</SelectItem>
                      <SelectItem value="Online">Online</SelectItem>
                      <SelectItem value="UPI">UPI</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="reference">Reference</Label>
                  <Input
                    id="reference"
                    placeholder="Invoice/PO number"
                    value={newEntry.reference || ""}
                    onChange={(e) => setNewEntry({ ...newEntry, reference: e.target.value })}
                  />
                </div>
              </div>
              
              <Button onClick={handleAddEntry} className="w-full bg-gradient-primary">
                Add Entry
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="p-6 shadow-elegant">
          <div className="text-center">
            <p className="text-sm font-medium text-muted-foreground">Total Income</p>
            <p className="text-2xl font-bold text-success">₹{totalIncome.toLocaleString()}</p>
          </div>
        </Card>
        <Card className="p-6 shadow-elegant">
          <div className="text-center">
            <p className="text-sm font-medium text-muted-foreground">Total Expenses</p>
            <p className="text-2xl font-bold text-destructive">₹{totalExpense.toLocaleString()}</p>
          </div>
        </Card>
        <Card className="p-6 shadow-elegant">
          <div className="text-center">
            <p className="text-sm font-medium text-muted-foreground">Net Balance</p>
            <p className={`text-2xl font-bold ${totalIncome - totalExpense >= 0 ? 'text-success' : 'text-destructive'}`}>
              ₹{(totalIncome - totalExpense).toLocaleString()}
            </p>
          </div>
        </Card>
      </div>

      {/* Filters and Search */}
      <Card className="p-4 shadow-elegant">
        <div className="flex flex-col sm:flex-row gap-4 items-center">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search transactions..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
          <div className="flex gap-2">
            <Select value={filterType} onValueChange={(value: "all" | "income" | "expense") => setFilterType(value)}>
              <SelectTrigger className="w-32">
                <Filter className="h-4 w-4 mr-2" />
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All</SelectItem>
                <SelectItem value="income">Income</SelectItem>
                <SelectItem value="expense">Expense</SelectItem>
              </SelectContent>
            </Select>
            <Button variant="outline" size="sm">
              <Download className="h-4 w-4 mr-2" />
              Export
            </Button>
          </div>
        </div>
      </Card>

      {/* Entries Table */}
      <Card className="shadow-elegant">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-muted/50 border-b">
              <tr>
                <th className="text-left p-4 font-medium">Date</th>
                <th className="text-left p-4 font-medium">Description</th>
                <th className="text-left p-4 font-medium">Account</th>
                <th className="text-left p-4 font-medium">Type</th>
                <th className="text-right p-4 font-medium">Amount</th>
                <th className="text-left p-4 font-medium">Payment</th>
                <th className="text-left p-4 font-medium">Reference</th>
                <th className="text-center p-4 font-medium">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredEntries.map((entry) => (
                <tr key={entry.id} className="border-b hover:bg-muted/30 transition-colors">
                  <td className="p-4 text-sm">
                    {new Date(entry.date).toLocaleDateString('en-IN')}
                  </td>
                  <td className="p-4">
                    <div className="max-w-xs">
                      <p className="font-medium text-foreground truncate">{entry.description}</p>
                    </div>
                  </td>
                  <td className="p-4 text-sm">{entry.account}</td>
                  <td className="p-4">
                    <Badge 
                      variant={entry.type === "income" ? "default" : "secondary"}
                      className={entry.type === "income" ? "bg-success text-success-foreground" : "bg-destructive text-destructive-foreground"}
                    >
                      {entry.type}
                    </Badge>
                  </td>
                  <td className={`p-4 text-right font-medium ${entry.type === "income" ? "text-success" : "text-destructive"}`}>
                    ₹{entry.amount.toLocaleString()}
                  </td>
                  <td className="p-4 text-sm">{entry.paymentMethod}</td>
                  <td className="p-4 text-sm">{entry.reference}</td>
                  <td className="p-4 text-center">
                    <Button variant="ghost" size="sm">
                      <Eye className="h-4 w-4" />
                    </Button>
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