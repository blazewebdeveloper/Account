import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Calculator, Download, Eye, DollarSign, Users, Calendar } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";

interface SalaryRecord {
  id: string;
  employeeId: string;
  employeeName: string;
  department: string;
  month: string;
  year: number;
  daysPresent: number;
  totalDays: number;
  basicSalary: number;
  allowances: number;
  deductions: number;
  netSalary: number;
  status: "paid" | "pending" | "partial";
  paidDate?: string;
}

interface Employee {
  id: string;
  name: string;
  department: string;
  basicSalary: number;
  allowances: number;
}

export default function SalaryLedger() {
  const employees: Employee[] = [
    { id: "1", name: "Rajesh Kumar", department: "Production", basicSalary: 25000, allowances: 5000 },
    { id: "2", name: "Priya Singh", department: "Quality", basicSalary: 22000, allowances: 4000 },
    { id: "3", name: "Amit Sharma", department: "Production", basicSalary: 20000, allowances: 3000 },
    { id: "4", name: "Sunita Devi", department: "Administration", basicSalary: 18000, allowances: 2000 },
    { id: "5", name: "Rahul Verma", department: "Maintenance", basicSalary: 21000, allowances: 3500 }
  ];

  const [salaryRecords, setSalaryRecords] = useState<SalaryRecord[]>([
    {
      id: "1",
      employeeId: "1",
      employeeName: "Rajesh Kumar",
      department: "Production",
      month: "July",
      year: 2025,
      daysPresent: 26,
      totalDays: 30,
      basicSalary: 25000,
      allowances: 5000,
      deductions: 1500,
      netSalary: 26000,
      status: "paid",
      paidDate: "2025-07-31"
    },
    {
      id: "2",
      employeeId: "2",
      employeeName: "Priya Singh",
      department: "Quality",
      month: "July",
      year: 2025,
      daysPresent: 28,
      totalDays: 30,
      basicSalary: 22000,
      allowances: 4000,
      deductions: 1200,
      netSalary: 23200,
      status: "paid",
      paidDate: "2025-07-31"
    },
    {
      id: "3",
      employeeId: "3",
      employeeName: "Amit Sharma",
      department: "Production",
      month: "August",
      year: 2025,
      daysPresent: 22,
      totalDays: 31,
      basicSalary: 20000,
      allowances: 3000,
      deductions: 800,
      netSalary: 16387,
      status: "pending"
    }
  ]);

  const [selectedMonth, setSelectedMonth] = useState("August");
  const [selectedYear, setSelectedYear] = useState(2025);
  const [newSalary, setNewSalary] = useState<Partial<SalaryRecord>>({
    month: "August",
    year: 2025
  });

  const months = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
  ];

  const calculateSalary = (employeeId: string, daysPresent: number, totalDays: number) => {
    const employee = employees.find(emp => emp.id === employeeId);
    if (!employee) return { netSalary: 0, basicSalary: 0, allowances: 0, deductions: 0 };

    const dailyRate = employee.basicSalary / totalDays;
    const earnedBasic = dailyRate * daysPresent;
    const earnedAllowances = (employee.allowances / totalDays) * daysPresent;
    
    // Calculate deductions (10% PF, 5% other deductions)
    const deductions = (earnedBasic + earnedAllowances) * 0.15;
    const netSalary = earnedBasic + earnedAllowances - deductions;

    return {
      basicSalary: earnedBasic,
      allowances: earnedAllowances,
      deductions,
      netSalary
    };
  };

  const handleGenerateSalary = () => {
    if (newSalary.employeeId && newSalary.daysPresent && newSalary.totalDays) {
      const employee = employees.find(emp => emp.id === newSalary.employeeId)!;
      const calculated = calculateSalary(newSalary.employeeId, newSalary.daysPresent, newSalary.totalDays);
      
      const salaryRecord: SalaryRecord = {
        id: Date.now().toString(),
        employeeId: newSalary.employeeId,
        employeeName: employee.name,
        department: employee.department,
        month: newSalary.month || "August",
        year: newSalary.year || 2025,
        daysPresent: newSalary.daysPresent,
        totalDays: newSalary.totalDays,
        basicSalary: calculated.basicSalary,
        allowances: calculated.allowances,
        deductions: calculated.deductions,
        netSalary: calculated.netSalary,
        status: "pending"
      };
      
      setSalaryRecords([...salaryRecords, salaryRecord]);
      setNewSalary({ month: "August", year: 2025 });
    }
  };

  const updateSalaryStatus = (id: string, status: "paid" | "pending" | "partial") => {
    setSalaryRecords(records => 
      records.map(record => 
        record.id === id 
          ? { ...record, status, paidDate: status === "paid" ? new Date().toISOString().split('T')[0] : undefined }
          : record
      )
    );
  };

  const filteredRecords = salaryRecords.filter(
    record => record.month === selectedMonth && record.year === selectedYear
  );

  const totalSalaryAmount = filteredRecords.reduce((sum, record) => sum + record.netSalary, 0);
  const paidAmount = filteredRecords.filter(r => r.status === "paid").reduce((sum, record) => sum + record.netSalary, 0);
  const pendingAmount = filteredRecords.filter(r => r.status === "pending").reduce((sum, record) => sum + record.netSalary, 0);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Salary Ledger</h1>
          <p className="text-muted-foreground">Employee Salary Management</p>
        </div>
        
        <Dialog>
          <DialogTrigger asChild>
            <Button className="bg-gradient-primary">
              <Calculator className="h-4 w-4 mr-2" />
              Generate Salary
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-md">
            <DialogHeader>
              <DialogTitle>Generate Employee Salary</DialogTitle>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div>
                <Label htmlFor="employee">Employee</Label>
                <Select value={newSalary.employeeId} onValueChange={(value) => setNewSalary({ ...newSalary, employeeId: value })}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select employee" />
                  </SelectTrigger>
                  <SelectContent>
                    {employees.map(emp => (
                      <SelectItem key={emp.id} value={emp.id}>
                        {emp.name} - {emp.department}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="month">Month</Label>
                  <Select value={newSalary.month} onValueChange={(value) => setNewSalary({ ...newSalary, month: value })}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {months.map(month => (
                        <SelectItem key={month} value={month}>{month}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="year">Year</Label>
                  <Input
                    id="year"
                    type="number"
                    value={newSalary.year || 2025}
                    onChange={(e) => setNewSalary({ ...newSalary, year: Number(e.target.value) })}
                  />
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="daysPresent">Days Present</Label>
                  <Input
                    id="daysPresent"
                    type="number"
                    placeholder="0"
                    value={newSalary.daysPresent || ""}
                    onChange={(e) => setNewSalary({ ...newSalary, daysPresent: Number(e.target.value) })}
                  />
                </div>
                <div>
                  <Label htmlFor="totalDays">Total Days</Label>
                  <Input
                    id="totalDays"
                    type="number"
                    placeholder="30"
                    value={newSalary.totalDays || ""}
                    onChange={(e) => setNewSalary({ ...newSalary, totalDays: Number(e.target.value) })}
                  />
                </div>
              </div>
              
              {newSalary.employeeId && newSalary.daysPresent && newSalary.totalDays && (
                <div className="p-4 bg-muted/50 rounded-lg">
                  <p className="text-sm font-medium mb-2">Salary Calculation Preview</p>
                  {(() => {
                    const calc = calculateSalary(newSalary.employeeId, newSalary.daysPresent, newSalary.totalDays);
                    return (
                      <div className="space-y-1 text-sm">
                        <div className="flex justify-between">
                          <span>Basic Salary:</span>
                          <span>₹{calc.basicSalary.toFixed(0)}</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Allowances:</span>
                          <span>₹{calc.allowances.toFixed(0)}</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Deductions:</span>
                          <span>-₹{calc.deductions.toFixed(0)}</span>
                        </div>
                        <div className="flex justify-between font-medium border-t pt-1">
                          <span>Net Salary:</span>
                          <span>₹{calc.netSalary.toFixed(0)}</span>
                        </div>
                      </div>
                    );
                  })()}
                </div>
              )}
              
              <Button onClick={handleGenerateSalary} className="w-full bg-gradient-primary">
                Generate Salary
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Month/Year Filter */}
      <Card className="p-4 shadow-elegant">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <Calendar className="h-4 w-4 text-muted-foreground" />
            <Label htmlFor="filterMonth">Month:</Label>
            <Select value={selectedMonth} onValueChange={setSelectedMonth}>
              <SelectTrigger className="w-32">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {months.map(month => (
                  <SelectItem key={month} value={month}>{month}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="flex items-center gap-2">
            <Label htmlFor="filterYear">Year:</Label>
            <Input
              id="filterYear"
              type="number"
              value={selectedYear}
              onChange={(e) => setSelectedYear(Number(e.target.value))}
              className="w-20"
            />
          </div>
        </div>
      </Card>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card className="p-6 shadow-elegant">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-muted-foreground">Total Employees</p>
              <p className="text-2xl font-bold text-foreground">{filteredRecords.length}</p>
            </div>
            <Users className="h-8 w-8 text-primary" />
          </div>
        </Card>
        
        <Card className="p-6 shadow-elegant">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-muted-foreground">Total Salary</p>
              <p className="text-2xl font-bold text-foreground">₹{totalSalaryAmount.toLocaleString()}</p>
            </div>
            <DollarSign className="h-8 w-8 text-primary" />
          </div>
        </Card>
        
        <Card className="p-6 shadow-elegant">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-muted-foreground">Paid Amount</p>
              <p className="text-2xl font-bold text-success">₹{paidAmount.toLocaleString()}</p>
            </div>
            <DollarSign className="h-8 w-8 text-success" />
          </div>
        </Card>
        
        <Card className="p-6 shadow-elegant">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-muted-foreground">Pending Amount</p>
              <p className="text-2xl font-bold text-destructive">₹{pendingAmount.toLocaleString()}</p>
            </div>
            <DollarSign className="h-8 w-8 text-destructive" />
          </div>
        </Card>
      </div>

      {/* Salary Records Table */}
      <Card className="shadow-elegant">
        <div className="p-4 border-b flex items-center justify-between">
          <h3 className="text-lg font-semibold text-foreground">
            Salary Records - {selectedMonth} {selectedYear}
          </h3>
          <Button variant="outline" size="sm">
            <Download className="h-4 w-4 mr-2" />
            Export
          </Button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-muted/50 border-b">
              <tr>
                <th className="text-left p-4 font-medium">Employee</th>
                <th className="text-left p-4 font-medium">Department</th>
                <th className="text-center p-4 font-medium">Days Present</th>
                <th className="text-right p-4 font-medium">Basic Salary</th>
                <th className="text-right p-4 font-medium">Allowances</th>
                <th className="text-right p-4 font-medium">Deductions</th>
                <th className="text-right p-4 font-medium">Net Salary</th>
                <th className="text-center p-4 font-medium">Status</th>
                <th className="text-center p-4 font-medium">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredRecords.map((record) => (
                <tr key={record.id} className="border-b hover:bg-muted/30 transition-colors">
                  <td className="p-4">
                    <div>
                      <p className="font-medium text-foreground">{record.employeeName}</p>
                      <p className="text-sm text-muted-foreground">{record.daysPresent}/{record.totalDays} days</p>
                    </div>
                  </td>
                  <td className="p-4 text-sm">{record.department}</td>
                  <td className="p-4 text-center text-sm">{record.daysPresent}/{record.totalDays}</td>
                  <td className="p-4 text-right text-sm">₹{record.basicSalary.toFixed(0)}</td>
                  <td className="p-4 text-right text-sm">₹{record.allowances.toFixed(0)}</td>
                  <td className="p-4 text-right text-sm">₹{record.deductions.toFixed(0)}</td>
                  <td className="p-4 text-right font-medium">₹{record.netSalary.toFixed(0)}</td>
                  <td className="p-4 text-center">
                    <Badge 
                      variant={
                        record.status === "paid" ? "default" :
                        record.status === "partial" ? "secondary" :
                        "destructive"
                      }
                      className={
                        record.status === "paid" ? "bg-success text-success-foreground" :
                        record.status === "partial" ? "bg-warning text-warning-foreground" :
                        "bg-destructive text-destructive-foreground"
                      }
                    >
                      {record.status}
                    </Badge>
                  </td>
                  <td className="p-4 text-center">
                    <div className="flex items-center justify-center gap-2">
                      {record.status === "pending" && (
                        <Button 
                          variant="outline" 
                          size="sm"
                          onClick={() => updateSalaryStatus(record.id, "paid")}
                        >
                          Mark Paid
                        </Button>
                      )}
                      <Button variant="ghost" size="sm">
                        <Eye className="h-4 w-4" />
                      </Button>
                    </div>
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