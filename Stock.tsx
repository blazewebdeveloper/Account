import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Plus, Search, Package, AlertTriangle, TrendingUp, TrendingDown } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";

interface StockItem {
  id: string;
  name: string;
  category: string;
  unit: string;
  openingStock: number;
  inward: number;
  outward: number;
  currentStock: number;
  minimumStock: number;
  rate: number;
  lastUpdated: string;
}

export default function Stock() {
  const [stockItems, setStockItems] = useState<StockItem[]>([
    {
      id: "1",
      name: "Steel Rod 10mm",
      category: "Raw Materials",
      unit: "kg",
      openingStock: 1000,
      inward: 500,
      outward: 415,
      currentStock: 1085,
      minimumStock: 100,
      rate: 65,
      lastUpdated: "2025-08-01"
    },
    {
      id: "2",
      name: "Bolts M8 x 20mm",
      category: "Hardware",
      unit: "pcs",
      openingStock: 2000,
      inward: 1000,
      outward: 1550,
      currentStock: 1450,
      minimumStock: 500,
      rate: 2.5,
      lastUpdated: "2025-08-01"
    },
    {
      id: "3", 
      name: "Paint - Industrial Blue",
      category: "Consumables",
      unit: "liters",
      openingStock: 50,
      inward: 20,
      outward: 58,
      currentStock: 12,
      minimumStock: 20,
      rate: 450,
      lastUpdated: "2025-08-01"
    },
    {
      id: "4",
      name: "Product A - Complete",
      category: "Finished Goods",
      unit: "pcs",
      openingStock: 100,
      inward: 25,
      outward: 30,
      currentStock: 95,
      minimumStock: 50,
      rate: 1200,
      lastUpdated: "2025-08-01"
    }
  ]);

  const [newItem, setNewItem] = useState<Partial<StockItem>>({
    unit: "pcs",
    category: "Raw Materials"
  });
  const [searchTerm, setSearchTerm] = useState("");
  const [filterCategory, setFilterCategory] = useState<string>("all");

  const categories = ["Raw Materials", "Hardware", "Consumables", "Finished Goods", "Work in Progress"];

  const handleAddItem = () => {
    if (newItem.name && newItem.openingStock !== undefined && newItem.minimumStock !== undefined && newItem.rate !== undefined) {
      const item: StockItem = {
        id: Date.now().toString(),
        name: newItem.name,
        category: newItem.category || "Raw Materials",
        unit: newItem.unit || "pcs",
        openingStock: Number(newItem.openingStock),
        inward: 0,
        outward: 0,
        currentStock: Number(newItem.openingStock),
        minimumStock: Number(newItem.minimumStock),
        rate: Number(newItem.rate),
        lastUpdated: new Date().toISOString().split('T')[0]
      };
      
      setStockItems([...stockItems, item]);
      setNewItem({ unit: "pcs", category: "Raw Materials" });
    }
  };

  const filteredItems = stockItems.filter(item => {
    const matchesSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         item.category.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = filterCategory === "all" || item.category === filterCategory;
    return matchesSearch && matchesCategory;
  });

  const totalValue = stockItems.reduce((sum, item) => sum + (item.currentStock * item.rate), 0);
  const lowStockItems = stockItems.filter(item => item.currentStock <= item.minimumStock);

  const getStockStatus = (item: StockItem) => {
    if (item.currentStock <= item.minimumStock) return "low";
    if (item.currentStock <= item.minimumStock * 1.5) return "medium";
    return "good";
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Stock Management</h1>
          <p className="text-muted-foreground">Inventory Tracking & Control</p>
        </div>
        
        <Dialog>
          <DialogTrigger asChild>
            <Button className="bg-gradient-primary">
              <Plus className="h-4 w-4 mr-2" />
              Add Item
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-md">
            <DialogHeader>
              <DialogTitle>Add New Stock Item</DialogTitle>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div>
                <Label htmlFor="itemName">Item Name</Label>
                <Input
                  id="itemName"
                  placeholder="Enter item name"
                  value={newItem.name || ""}
                  onChange={(e) => setNewItem({ ...newItem, name: e.target.value })}
                />
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="category">Category</Label>
                  <Select value={newItem.category} onValueChange={(value) => setNewItem({ ...newItem, category: value })}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {categories.map(cat => (
                        <SelectItem key={cat} value={cat}>{cat}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="unit">Unit</Label>
                  <Select value={newItem.unit} onValueChange={(value) => setNewItem({ ...newItem, unit: value })}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="pcs">Pieces</SelectItem>
                      <SelectItem value="kg">Kilograms</SelectItem>
                      <SelectItem value="liters">Liters</SelectItem>
                      <SelectItem value="meters">Meters</SelectItem>
                      <SelectItem value="boxes">Boxes</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="openingStock">Opening Stock</Label>
                  <Input
                    id="openingStock"
                    type="number"
                    placeholder="0"
                    value={newItem.openingStock || ""}
                    onChange={(e) => setNewItem({ ...newItem, openingStock: Number(e.target.value) })}
                  />
                </div>
                <div>
                  <Label htmlFor="minimumStock">Minimum Stock</Label>
                  <Input
                    id="minimumStock"
                    type="number"
                    placeholder="0"
                    value={newItem.minimumStock || ""}
                    onChange={(e) => setNewItem({ ...newItem, minimumStock: Number(e.target.value) })}
                  />
                </div>
              </div>
              
              <div>
                <Label htmlFor="rate">Rate per Unit (₹)</Label>
                <Input
                  id="rate"
                  type="number"
                  placeholder="0.00"
                  value={newItem.rate || ""}
                  onChange={(e) => setNewItem({ ...newItem, rate: Number(e.target.value) })}
                />
              </div>
              
              <Button onClick={handleAddItem} className="w-full bg-gradient-primary">
                Add Item
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card className="p-6 shadow-elegant">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-muted-foreground">Total Items</p>
              <p className="text-2xl font-bold text-foreground">{stockItems.length}</p>
            </div>
            <Package className="h-8 w-8 text-primary" />
          </div>
        </Card>
        
        <Card className="p-6 shadow-elegant">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-muted-foreground">Total Value</p>
              <p className="text-2xl font-bold text-foreground">₹{totalValue.toLocaleString()}</p>
            </div>
            <TrendingUp className="h-8 w-8 text-success" />
          </div>
        </Card>
        
        <Card className="p-6 shadow-elegant">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-muted-foreground">Low Stock Items</p>
              <p className="text-2xl font-bold text-warning">{lowStockItems.length}</p>
            </div>
            <AlertTriangle className="h-8 w-8 text-warning" />
          </div>
        </Card>
        
        <Card className="p-6 shadow-elegant">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-muted-foreground">Categories</p>
              <p className="text-2xl font-bold text-foreground">{categories.length}</p>
            </div>
            <TrendingDown className="h-8 w-8 text-secondary" />
          </div>
        </Card>
      </div>

      {/* Filters and Search */}
      <Card className="p-4 shadow-elegant">
        <div className="flex flex-col sm:flex-row gap-4 items-center">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search items..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
          <Select value={filterCategory} onValueChange={setFilterCategory}>
            <SelectTrigger className="w-48">
              <SelectValue placeholder="Filter by category" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Categories</SelectItem>
              {categories.map(cat => (
                <SelectItem key={cat} value={cat}>{cat}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </Card>

      {/* Stock Table */}
      <Card className="shadow-elegant">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-muted/50 border-b">
              <tr>
                <th className="text-left p-4 font-medium">Item Name</th>
                <th className="text-left p-4 font-medium">Category</th>
                <th className="text-center p-4 font-medium">Unit</th>
                <th className="text-right p-4 font-medium">Opening</th>
                <th className="text-right p-4 font-medium">Inward</th>
                <th className="text-right p-4 font-medium">Outward</th>
                <th className="text-right p-4 font-medium">Current</th>
                <th className="text-right p-4 font-medium">Rate</th>
                <th className="text-right p-4 font-medium">Value</th>
                <th className="text-center p-4 font-medium">Status</th>
              </tr>
            </thead>
            <tbody>
              {filteredItems.map((item) => {
                const status = getStockStatus(item);
                return (
                  <tr key={item.id} className="border-b hover:bg-muted/30 transition-colors">
                    <td className="p-4">
                      <div>
                        <p className="font-medium text-foreground">{item.name}</p>
                        <p className="text-sm text-muted-foreground">Min: {item.minimumStock} {item.unit}</p>
                      </div>
                    </td>
                    <td className="p-4 text-sm">{item.category}</td>
                    <td className="p-4 text-center text-sm">{item.unit}</td>
                    <td className="p-4 text-right text-sm">{item.openingStock}</td>
                    <td className="p-4 text-right text-sm text-success">+{item.inward}</td>
                    <td className="p-4 text-right text-sm text-destructive">-{item.outward}</td>
                    <td className="p-4 text-right font-medium">{item.currentStock}</td>
                    <td className="p-4 text-right text-sm">₹{item.rate}</td>
                    <td className="p-4 text-right font-medium">₹{(item.currentStock * item.rate).toLocaleString()}</td>
                    <td className="p-4 text-center">
                      <Badge 
                        variant={status === "good" ? "default" : status === "medium" ? "secondary" : "destructive"}
                        className={
                          status === "good" ? "bg-success text-success-foreground" :
                          status === "medium" ? "bg-warning text-warning-foreground" :
                          "bg-destructive text-destructive-foreground"
                        }
                      >
                        {status === "good" ? "Good" : status === "medium" ? "Medium" : "Low"}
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