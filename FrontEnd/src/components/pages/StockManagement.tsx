import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Checkbox } from '@/components/ui/checkbox';
import { 
  Bell, 
  Settings, 
  User, 
  Download, 
  Plus, 
  TrendingUp, 
  AlertTriangle, 
  Package, 
  Truck,
  BarChart3,
  Home,
  Archive,
  Clock,
  FileText,
  Users,
  Grid3x3,
  UserCog,
  Shield,
  Sliders,
  Filter,
  Edit,
  Trash2,
  MoreHorizontal,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';

const StockManagement = () => {
  const [selectedItems, setSelectedItems] = useState<string[]>([]);
  
  const stockData = [
    {
      id: "AMX-500-001",
      name: "Amoxicillin 500mg",
      category: "Antibiotics",
      stock: "245 units",
      price: "$15.99",
      expiry: "Dec 2025",
      supplier: "PharmaCorp",
      status: "In Stock",
      statusColor: "green"
    },
    {
      id: "IBU-400-002",
      name: "Ibuprofen 400mg",
      category: "Pain Relief",
      stock: "12 units",
      price: "$8.50",
      expiry: "Mar 2025",
      supplier: "MediSupply",
      status: "Low Stock",
      statusColor: "orange"
    },
    {
      id: "VIT-D3-003",
      name: "Vitamin D3 1000IU",
      category: "Vitamins",
      stock: "0 units",
      price: "$22.00",
      expiry: "Jan 2025",
      supplier: "HealthPlus",
      status: "Out of Stock",
      statusColor: "red"
    },
    {
      id: "PAR-500-004",
      name: "Paracetamol 500mg",
      category: "Pain Relief",
      stock: "156 units",
      price: "$12.99",
      expiry: "Aug 2025",
      supplier: "PharmaCorp",
      status: "In Stock",
      statusColor: "green"
    },
    {
      id: "ASP-325-005",
      name: "Aspirin 325mg",
      category: "Pain Relief",
      stock: "8 units",
      price: "$6.75",
      expiry: "Jun 2025",
      supplier: "MediSupply",
      status: "Low Stock",
      statusColor: "orange"
    }
  ];

  const handleSelectAll = (checked: boolean) => {
    if (checked) {
      setSelectedItems(stockData.map(item => item.id));
    } else {
      setSelectedItems([]);
    }
  };

  const handleSelectItem = (itemId: string, checked: boolean) => {
    if (checked) {
      setSelectedItems([...selectedItems, itemId]);
    } else {
      setSelectedItems(selectedItems.filter(id => id !== itemId));
    }
  };

  const getStatusBadge = (status: string, color: string) => {
    const colorClasses = {
      green: "bg-green-100 text-green-800",
      orange: "bg-orange-100 text-orange-800",
      red: "bg-red-100 text-red-800"
    };
    
    return (
      <Badge className={`${colorClasses[color as keyof typeof colorClasses]} hover:${colorClasses[color as keyof typeof colorClasses]}`}>
        {status}
      </Badge>
    );
  };

  return (
        <main className="flex-1 p-6">
          {/* Page Header */}
          <div className="flex items-center justify-between mb-6">
            <h1 className="text-2xl font-semibold text-gray-900">Stock Management</h1>
            <div className="flex space-x-3">
              <Button variant="outline">
                <Filter className="w-4 h-4 mr-2" />
                Filter
              </Button>
              <Button variant="outline">
                <Download className="w-4 h-4 mr-2" />
                Export
              </Button>
              <Button>
                <Plus className="w-4 h-4 mr-2" />
                Add Product
              </Button>
            </div>
          </div>

          {/* Filters and Search */}
          <div className="flex items-center space-x-4 mb-6">
            <div className="flex-1">
              <Input 
                placeholder="Search products..."
                className="max-w-md"
              />
            </div>
            <select className="px-3 py-2 border border-gray-300 rounded-md text-sm">
              <option>All Categories</option>
              <option>Antibiotics</option>
              <option>Pain Relief</option>
              <option>Vitamins</option>
              <option>Other</option>
            </select>
            <select className="px-3 py-2 border border-gray-300 rounded-md text-sm">
              <option>All Status</option>
              <option>In Stock</option>
              <option>Low Stock</option>
              <option>Out of Stock</option>
            </select>
          </div>

          {/* Stock Table */}
          <Card>
            <CardContent className="p-0">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50 border-b">
                    <tr>
                      <th className="text-left p-4 w-12">
                        <Checkbox 
                          checked={selectedItems.length === stockData.length}
                          onCheckedChange={handleSelectAll}
                        />
                      </th>
                      <th className="text-left p-4 text-sm font-medium text-gray-600 uppercase tracking-wider">
                        PRODUCT
                      </th>
                      <th className="text-left p-4 text-sm font-medium text-gray-600 uppercase tracking-wider">
                        CATEGORY
                      </th>
                      <th className="text-left p-4 text-sm font-medium text-gray-600 uppercase tracking-wider">
                        STOCK
                      </th>
                      <th className="text-left p-4 text-sm font-medium text-gray-600 uppercase tracking-wider">
                        PRICE
                      </th>
                      <th className="text-left p-4 text-sm font-medium text-gray-600 uppercase tracking-wider">
                        EXPIRY
                      </th>
                      <th className="text-left p-4 text-sm font-medium text-gray-600 uppercase tracking-wider">
                        SUPPLIER
                      </th>
                      <th className="text-left p-4 text-sm font-medium text-gray-600 uppercase tracking-wider">
                        STATUS
                      </th>
                      <th className="text-left p-4 text-sm font-medium text-gray-600 uppercase tracking-wider">
                        ACTIONS
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    {stockData.map((item) => (
                      <tr key={item.id} className="hover:bg-gray-50">
                        <td className="p-4">
                          <Checkbox 
                            checked={selectedItems.includes(item.id)}
                            onCheckedChange={(checked) => handleSelectItem(item.id, checked as boolean)}
                          />
                        </td>
                        <td className="p-4">
                          <div className="flex items-center space-x-3">
                            <div className="w-8 h-8 bg-gray-200 rounded-lg flex items-center justify-center">
                              <Package className="w-4 h-4 text-gray-600" />
                            </div>
                            <div>
                              <p className="font-medium text-gray-900">{item.name}</p>
                              <p className="text-sm text-gray-500">SKU: {item.id}</p>
                            </div>
                          </div>
                        </td>
                        <td className="p-4 text-sm text-gray-900">{item.category}</td>
                        <td className="p-4 text-sm text-gray-900">{item.stock}</td>
                        <td className="p-4 text-sm text-gray-900">{item.price}</td>
                        <td className="p-4 text-sm text-gray-900">{item.expiry}</td>
                        <td className="p-4 text-sm text-gray-900">{item.supplier}</td>
                        <td className="p-4">
                          {getStatusBadge(item.status, item.statusColor)}
                        </td>
                        <td className="p-4">
                          <div className="flex items-center space-x-2">
                            <Button variant="ghost" size="sm">
                              <Edit className="w-4 h-4" />
                            </Button>
                            <Button variant="ghost" size="sm">
                              <Trash2 className="w-4 h-4" />
                            </Button>
                            <Button variant="ghost" size="sm">
                              <MoreHorizontal className="w-4 h-4" />
                            </Button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              
              {/* Pagination */}
              <div className="flex items-center justify-between px-4 py-3 border-t">
                <p className="text-sm text-gray-700">
                  Showing 1 to 5 of 2,847 results
                </p>
                <div className="flex items-center space-x-2">
                  <Button variant="outline" size="sm">
                    <ChevronLeft className="w-4 h-4" />
                  </Button>
                  <Button variant="outline" size="sm" className="bg-blue-600 text-white">
                    1
                  </Button>
                  <Button variant="outline" size="sm">
                    2
                  </Button>
                  <Button variant="outline" size="sm">
                    3
                  </Button>
                  <span className="text-sm text-gray-500">...</span>
                  <Button variant="outline" size="sm">
                    570
                  </Button>
                  <Button variant="outline" size="sm">
                    <ChevronRight className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </main>
  );
};

export default StockManagement;