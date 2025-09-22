import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { 
  Filter,
  Download,
  Plus,
  Minus,
  Edit,
  AlertTriangle,
  Truck,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';

const ActivityHistory = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedProduct, setSelectedProduct] = useState('All Products');
  const [selectedAction, setSelectedAction] = useState('All Actions');
  const [selectedDate, setSelectedDate] = useState('');

  const activities = [
    {
      id: 1,
      type: 'stock_added',
      icon: Plus,
      iconColor: 'text-green-600',
      iconBg: 'bg-green-100',
      title: 'Stock Added',
      description: 'Amoxicillin 500mg - 100 units added to inventory',
      details: [
        { label: 'User', value: 'Dr. Sarah Johnson' },
        { label: 'Batch', value: 'AMX2025001' },
        { label: 'Supplier', value: 'PharmaCorp' }
      ],
      timestamp: '2 hours ago'
    },
    {
      id: 2,
      type: 'stock_withdrawal',
      icon: Minus,
      iconColor: 'text-blue-600',
      iconBg: 'bg-blue-100',
      title: 'Stock Withdrawal',
      description: 'Ibuprofen 400mg - 25 units dispensed to patient',
      details: [
        { label: 'User', value: 'Pharmacist Mike' },
        { label: 'Prescription', value: 'RX-2025-0847' },
        { label: 'Remaining', value: '12 units' }
      ],
      timestamp: '4 hours ago'
    },
    {
      id: 3,
      type: 'product_updated',
      icon: Edit,
      iconColor: 'text-yellow-600',
      iconBg: 'bg-yellow-100',
      title: 'Product Updated',
      description: 'Paracetamol 500mg - Price updated from $11.99 to $12.99',
      details: [
        { label: 'User', value: 'Dr. Sarah Johnson' },
        { label: 'Reason', value: 'Market price adjustment' }
      ],
      timestamp: '6 hours ago'
    },
    {
      id: 4,
      type: 'low_stock_alert',
      icon: AlertTriangle,
      iconColor: 'text-orange-600',
      iconBg: 'bg-orange-100',
      title: 'Low Stock Alert',
      description: 'Aspirin 325mg - Stock level below threshold (8 units remaining)',
      details: [
        { label: 'Threshold', value: '10 units' },
        { label: 'Action Required', value: 'Reorder' }
      ],
      timestamp: '8 hours ago'
    },
    {
      id: 5,
      type: 'purchase_order',
      icon: Truck,
      iconColor: 'text-purple-600',
      iconBg: 'bg-purple-100',
      title: 'Purchase Order Created',
      description: 'Order #PO-2025-001 placed with MediSupply Corp for multiple items',
      details: [
        { label: 'User', value: 'Dr. Sarah Johnson' },
        { label: 'Items', value: '15' },
        { label: 'Total', value: '$2,847.50' }
      ],
      timestamp: '1 day ago'
    }
  ];

  const handleFilter = () => {
    console.log('Apply filters');
  };

  const handleExport = () => {
    console.log('Export activities');
  };

  return (
    <div className="max-w-6xl mx-auto p-6 bg-white">
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="text-xl font-semibold text-gray-900">
              Activity History & Logs
            </CardTitle>
            <div className="flex space-x-3">
              <Button variant="outline" onClick={handleFilter}>
                <Filter className="w-4 h-4 mr-2" />
                Filter
              </Button>
              <Button variant="outline" onClick={handleExport}>
                <Download className="w-4 h-4 mr-2" />
                Export
              </Button>
            </div>
          </div>
        </CardHeader>
        
        <CardContent>
          {/* Filters */}
          <div className="flex flex-wrap items-center gap-4 mb-6">
            <div className="flex-1 min-w-64">
              <Input
                placeholder="Search activities..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full"
              />
            </div>
            <select 
              value={selectedProduct}
              onChange={(e) => setSelectedProduct(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-md text-sm min-w-32"
            >
              <option>All Products</option>
              <option>Amoxicillin 500mg</option>
              <option>Ibuprofen 400mg</option>
              <option>Paracetamol 500mg</option>
              <option>Aspirin 325mg</option>
            </select>
            <select 
              value={selectedAction}
              onChange={(e) => setSelectedAction(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-md text-sm min-w-32"
            >
              <option>All Actions</option>
              <option>Stock Added</option>
              <option>Stock Withdrawal</option>
              <option>Product Updated</option>
              <option>Low Stock Alert</option>
              <option>Purchase Order</option>
            </select>
            <input
              type="date"
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-md text-sm"
              placeholder="mm/dd/yyyy"
            />
          </div>

          {/* Activity List */}
          <div className="space-y-4">
            {activities.map((activity) => {
              const IconComponent = activity.icon;
              return (
                <div key={activity.id} className="flex items-start space-x-4 p-4 border border-gray-200 rounded-lg hover:bg-gray-50">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center ${activity.iconBg}`}>
                    <IconComponent className={`w-5 h-5 ${activity.iconColor}`} />
                  </div>
                  
                  <div className="flex-1">
                    <div className="flex items-start justify-between">
                      <div>
                        <h3 className="text-sm font-medium text-gray-900 mb-1">
                          {activity.title}
                        </h3>
                        <p className="text-sm text-gray-600 mb-2">
                          {activity.description}
                        </p>
                        <div className="flex flex-wrap gap-4 text-xs text-gray-500">
                          {activity.details.map((detail, index) => (
                            <span key={index}>
                              <span className="font-medium">{detail.label}:</span> {detail.value}
                            </span>
                          ))}
                        </div>
                      </div>
                      <span className="text-xs text-gray-400 whitespace-nowrap ml-4">
                        {activity.timestamp}
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Pagination */}
          <div className="flex items-center justify-between mt-6 pt-4 border-t">
            <p className="text-sm text-gray-700">
              Showing 1 to 5 of 1,247 activities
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
                250
              </Button>
              <Button variant="outline" size="sm">
                <ChevronRight className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default ActivityHistory;