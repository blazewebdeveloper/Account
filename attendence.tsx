import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Calendar, Users, Clock, Plus, Search } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";

interface Employee {
  id: string;
  name: string;
  department: string;
  designation: string;
  employeeId: string;
}

interface AttendanceRecord {
  id: string;
  employeeId: string;
  date: string;
  timeIn: string;
  timeOut: string;
  status: "present" | "absent" | "late" | "half-day";
  workingHours: number;
}

export default function Attendance() {
  const [employees] = useState<Employee[]>([
    { id: "1", name: "Rajesh Kumar", department: "Production", designation: "Supervisor", employeeId: "EMP001" },
    { id: "2", name: "Priya Singh", department: "Quality", designation: "Inspector", employeeId: "EMP002" },
    { id: "3", name: "Amit Sharma", department: "Production", designation: "Operator", employeeId: "EMP003" },
    { id: "4", name: "Sunita Devi", department: "Administration", designation: "Clerk", employeeId: "EMP004" },
    { id: "5", name: "Rahul Verma", department: "Maintenance", designation: "Technician", employeeId: "EMP005" }
  ]);

  const [attendanceRecords, setAttendanceRecords] = useState<AttendanceRecord[]>([
    { id: "1", employeeId: "1", date: "2025-08-01", timeIn: "09:00", timeOut: "18:00", status: "present", workingHours: 9 },
    { id: "2", employeeId: "2", date: "2025-08-01", timeIn: "09:15", timeOut: "18:00", status: "late", workingHours: 8.75 },
    { id: "3", employeeId: "3", date: "2025-08-01", timeIn: "09:00", timeOut: "18:00", status: "present", workingHours: 9 },
    { id: "4", employeeId: "4", date: "2025-08-01", timeIn: "", timeOut: "", status: "absent", workingHours: 0 },
    { id: "5", employeeId: "5", date: "2025-08-01", timeIn: "09:00", timeOut: "13:00", status: "half-day", workingHours: 4 }
  ]);

  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
  const [newRecord, setNewRecord] = useState<Partial<AttendanceRecord>>({
    date: new Date().toISOString().split('T')[0],
    status: "present"
  });

  const getTodayAttendance = () => {
    const today = selectedDate;
    const todayRecords = attendanceRecords.filter(record => record.date === today);
    const present = todayRecords.filter(r => r.status === "present" || r.status === "late" || r.status === "half-day").length;
    const absent = todayRecords.filter(r => r.status === "absent").length;
    const late = todayRecords.filter(r => r.status === "late").length;
    
    return { present, absent, late, total: employees.length };
  };

  const handleMarkAttendance = () => {
    if (newRecord.employeeId && newRecord.timeIn) {
      const workingHours = newRecord.timeOut && newRecord.timeIn ? 
        calculateWorkingHours(newRecord.timeIn, newRecord.timeOut) : 0;
      
      const record: AttendanceRecord = {
        id: Date.now().toString(),
        employeeId: newRecord.employeeId,
        date: newRecord.date || selectedDate,
        timeIn: newRecord.timeIn,
        timeOut: newRecord.timeOut || "",
        status: newRecord.status || "present",
        workingHours
      };
      
      // Remove existing record for same employee and date
      const updatedRecords = attendanceRecords.filter(
        r => !(r.employeeId === record.employeeId && r.date === record.date)
      );
      
      setAttendanceRecords([...updatedRecords, record]);
      setNewRecord({ date: selectedDate, status: "present" });
    }
  };

  const calculateWorkingHours = (timeIn: string, timeOut: string): number => {
    const inTime = new Date(`2000-01-01T${timeIn}`);
    const outTime = new Date(`2000-01-01T${timeOut}`);
    const diffMs = outTime.getTime() - inTime.getTime();
    return diffMs / (1000 * 60 * 60); // Convert to hours
  };

  const stats = getTodayAttendance();
  const attendancePercentage = ((stats.present / stats.total) * 100).toFixed(1);

  const getEmployeeAttendance = (employeeId: string) => {
    return attendanceRecords.find(record => 
      record.employeeId === employeeId && record.date === selectedDate
    );
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Attendance Management</h1>
          <p className="text-muted-foreground">Employee Attendance Tracking</p>
        </div>
        
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <Calendar className="h-4 w-4 text-muted-foreground" />
            <Input
              type="date"
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
              className="w-auto"
            />
          </div>
          
          <Dialog>
            <DialogTrigger asChild>
              <Button className="bg-gradient-primary">
                <Plus className="h-4 w-4 mr-2" />
                Mark Attendance
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-md">
              <DialogHeader>
                <DialogTitle>Mark Attendance</DialogTitle>
              </DialogHeader>
              <div className="grid gap-4 py-4">
                <div>
                  <Label htmlFor="employee">Employee</Label>
                  <Select value={newRecord.employeeId} onValueChange={(value) => setNewRecord({ ...newRecord, employeeId: value })}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select employee" />
                    </SelectTrigger>
                    <SelectContent>
                      {employees.map(emp => (
                        <SelectItem key={emp.id} value={emp.id}>
                          {emp.name} ({emp.employeeId})
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                
                <div>
                  <Label htmlFor="date">Date</Label>
                  <Input
                    id="date"
                    type="date"
                    value={newRecord.date}
                    onChange={(e) => setNewRecord({ ...newRecord, date: e.target.value })}
                  />
                </div>
                
                <div>
                  <Label htmlFor="status">Status</Label>
                  <Select value={newRecord.status} onValueChange={(value: "present" | "absent" | "late" | "half-day") => setNewRecord({ ...newRecord, status: value })}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="present">Present</SelectItem>
                      <SelectItem value="late">Late</SelectItem>
                      <SelectItem value="half-day">Half Day</SelectItem>
                      <SelectItem value="absent">Absent</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="timeIn">Time In</Label>
                    <Input
                      id="timeIn"
                      type="time"
                      value={newRecord.timeIn || ""}
                      onChange={(e) => setNewRecord({ ...newRecord, timeIn: e.target.value })}
                    />
                  </div>
                  <div>
                    <Label htmlFor="timeOut">Time Out</Label>
                    <Input
                      id="timeOut"
                      type="time"
                      value={newRecord.timeOut || ""}
                      onChange={(e) => setNewRecord({ ...newRecord, timeOut: e.target.value })}
                    />
                  </div>
                </div>
                
                <Button onClick={handleMarkAttendance} className="w-full bg-gradient-primary">
                  Mark Attendance
                </Button>
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card className="p-6 shadow-elegant">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-muted-foreground">Present Today</p>
              <p className="text-2xl font-bold text-success">{stats.present}</p>
            </div>
            <Users className="h-8 w-8 text-success" />
          </div>
        </Card>
        
        <Card className="p-6 shadow-elegant">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-muted-foreground">Absent Today</p>
              <p className="text-2xl font-bold text-destructive">{stats.absent}</p>
            </div>
            <Users className="h-8 w-8 text-destructive" />
          </div>
        </Card>
        
        <Card className="p-6 shadow-elegant">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-muted-foreground">Late Arrivals</p>
              <p className="text-2xl font-bold text-warning">{stats.late}</p>
            </div>
            <Clock className="h-8 w-8 text-warning" />
          </div>
        </Card>
        
        <Card className="p-6 shadow-elegant">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-muted-foreground">Attendance %</p>
              <p className="text-2xl font-bold text-primary">{attendancePercentage}%</p>
            </div>
            <Calendar className="h-8 w-8 text-primary" />
          </div>
        </Card>
      </div>

      {/* Attendance Table */}
      <Card className="shadow-elegant">
        <div className="p-4 border-b">
          <h3 className="text-lg font-semibold text-foreground">
            Attendance for {new Date(selectedDate).toLocaleDateString('en-IN', { 
              weekday: 'long', 
              year: 'numeric', 
              month: 'long', 
              day: 'numeric' 
            })}
          </h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-muted/50 border-b">
              <tr>
                <th className="text-left p-4 font-medium">Employee</th>
                <th className="text-left p-4 font-medium">Department</th>
                <th className="text-left p-4 font-medium">Designation</th>
                <th className="text-center p-4 font-medium">Time In</th>
                <th className="text-center p-4 font-medium">Time Out</th>
                <th className="text-center p-4 font-medium">Working Hours</th>
                <th className="text-center p-4 font-medium">Status</th>
              </tr>
            </thead>
            <tbody>
              {employees.map((employee) => {
                const attendance = getEmployeeAttendance(employee.id);
                return (
                  <tr key={employee.id} className="border-b hover:bg-muted/30 transition-colors">
                    <td className="p-4">
                      <div>
                        <p className="font-medium text-foreground">{employee.name}</p>
                        <p className="text-sm text-muted-foreground">{employee.employeeId}</p>
                      </div>
                    </td>
                    <td className="p-4 text-sm">{employee.department}</td>
                    <td className="p-4 text-sm">{employee.designation}</td>
                    <td className="p-4 text-center text-sm">
                      {attendance?.timeIn || "-"}
                    </td>
                    <td className="p-4 text-center text-sm">
                      {attendance?.timeOut || "-"}
                    </td>
                    <td className="p-4 text-center text-sm">
                      {attendance?.workingHours ? `${attendance.workingHours}h` : "-"}
                    </td>
                    <td className="p-4 text-center">
                      <Badge 
                        variant={
                          !attendance ? "secondary" :
                          attendance.status === "present" ? "default" :
                          attendance.status === "late" ? "secondary" :
                          attendance.status === "half-day" ? "secondary" :
                          "destructive"
                        }
                        className={
                          !attendance ? "bg-muted text-muted-foreground" :
                          attendance.status === "present" ? "bg-success text-success-foreground" :
                          attendance.status === "late" ? "bg-warning text-warning-foreground" :
                          attendance.status === "half-day" ? "bg-accent text-accent-foreground" :
                          "bg-destructive text-destructive-foreground"
                        }
                      >
                        {attendance?.status || "Not Marked"}
                      </Badge>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}