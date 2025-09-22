import React, { useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  ArrowLeft,
  Edit,
  Trash2,
  Package,
  Plus,
  Minus,
  CheckCircle,
  XCircle,
  AlertCircle
} from 'lucide-react';

const ProductDetails = () => {
  const [activeTab, setActiveTab] = useState('Details');
  
  const productData = {
    name: 'Amoxicillin 500mg',
    sku: 'AMX-500-001',
    category: 'Antibiotics',
    currentStock: 245,
    unitPrice: 15.99,
    expiryDate: 'Dec 15, 2025',
    supplier: 'PharmaCorp',
    status: 'In Stock',
    description: 'Amoxicillin is a penicillin antibiotic used to treat bacterial infections. It works by stopping the growth of bacteria. This antibiotic treats only bacterial infections and will not work for viral infections.',
    storageInfo: {
      roomTemperature: true,
      prescriptionRequired: true,
      controlledSubstance: false
    },
    stockAlerts: {
      lowStockThreshold: 50,
      reorderPoint: 25,
      economicOrderQty: 500
    },
    manufacturingDetails: {
      batchNumber: 'AMX2025001',
      manufacturingDate: 'Jan 15, 2025',
      ndcNumber: '12345-678-90'
    }
  };

  const tabs = ['Details', 'Documents', 'History'];

  const handleBack = () => {
    console.log('Navigate back to stock management');
  };

  const handleEdit = () => {
    console.log('Edit product');
  };

  const handleDelete = () => {
    console.log('Delete product');
  };

  const handleRestock = () => {
    console.log('Restock product');
  };

  const handleWithdrawStock = () => {
    console.log('Withdraw stock');
  };

  return (
    <div className="max-w-6xl mx-auto p-6 bg-white">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-4">
          <Button variant="ghost" size="sm" onClick={handleBack}>
            <ArrowLeft className="w-4 h-4 mr-2" />
          </Button>
          <div>
            <h1 className="text-2xl font-semibold text-gray-900">{productData.name}</h1>
            <p className="text-sm text-gray-500">SKU: {productData.sku}</p>
          </div>
        </div>
        <div className="flex space-x-2">
          <Button variant="outline" onClick={handleEdit}>
            <Edit className="w-4 h-4 mr-2" />
            Edit Product
          </Button>
          <Button variant="destructive" onClick={handleDelete}>
            <Trash2 className="w-4 h-4 mr-2" />
            Delete
          </Button>
        </div>
      </div>

      {/* Tabs */}
      <div className="border-b border-gray-200 mb-6">
        <nav className="flex space-x-8">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`py-2 px-1 border-b-2 font-medium text-sm ${
                activeTab === tab
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              {tab}
            </button>
          ))}
        </nav>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column - Product Image */}
        <div className="lg:col-span-1">
          <Card>
            <CardContent className="p-6">
              <div className="aspect-square bg-gray-100 rounded-lg flex items-center justify-center mb-4">
                <div className="text-center">
                  <Package className="w-16 h-16 text-gray-400 mx-auto mb-2" />
                  <p className="text-sm text-gray-500">Product Image</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Right Column - Product Details */}
        <div className="lg:col-span-2 space-y-6">
          {activeTab === 'Details' && (
            <>
              {/* Basic Information */}
              <Card>
                <CardContent className="p-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <h3 className="text-sm font-medium text-gray-500 mb-4">Basic Information</h3>
                      <div className="space-y-3">
                        <div className="flex justify-between">
                          <span className="text-sm text-gray-600">Category</span>
                          <span className="text-sm font-medium text-gray-900">{productData.category}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-sm text-gray-600">Current Stock</span>
                          <span className="text-sm font-medium text-gray-900">{productData.currentStock} units</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-sm text-gray-600">Unit Price</span>
                          <span className="text-sm font-medium text-gray-900">${productData.unitPrice}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-sm text-gray-600">Expiry Date</span>
                          <span className="text-sm font-medium text-gray-900">{productData.expiryDate}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-sm text-gray-600">Supplier</span>
                          <span className="text-sm font-medium text-gray-900">{productData.supplier}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-sm text-gray-600">Status</span>
                          <Badge className="bg-green-100 text-green-800 hover:bg-green-100">
                            {productData.status}
                          </Badge>
                        </div>
                      </div>
                    </div>

                    <div>
                      <h3 className="text-sm font-medium text-gray-500 mb-4">Stock Alerts</h3>
                      <div className="space-y-3">
                        <div className="flex justify-between">
                          <span className="text-sm text-gray-600">Low Stock Threshold</span>
                          <span className="text-sm font-medium text-gray-900">{productData.stockAlerts.lowStockThreshold} units</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-sm text-gray-600">Reorder Point</span>
                          <span className="text-sm font-medium text-gray-900">{productData.stockAlerts.reorderPoint} units</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-sm text-gray-600">Economic Order Qty</span>
                          <span className="text-sm font-medium text-gray-900">{productData.stockAlerts.economicOrderQty} units</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Product Description */}
              <Card>
                <CardContent className="p-6">
                  <h3 className="text-sm font-medium text-gray-900 mb-3">Product Description</h3>
                  <p className="text-sm text-gray-600 leading-relaxed">
                    {productData.description}
                  </p>
                </CardContent>
              </Card>

              {/* Storage Information and Manufacturing Details */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card>
                  <CardContent className="p-6">
                    <h3 className="text-sm font-medium text-gray-900 mb-4">Storage Information</h3>
                    <div className="space-y-3">
                      <div className="flex items-center space-x-2">
                        <CheckCircle className="w-4 h-4 text-green-500" />
                        <span className="text-sm text-gray-700">Room Temperature Storage</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <CheckCircle className="w-4 h-4 text-green-500" />
                        <span className="text-sm text-gray-700">Prescription Required</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <XCircle className="w-4 h-4 text-gray-400" />
                        <span className="text-sm text-gray-500">Not Controlled Substance</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="p-6">
                    <h3 className="text-sm font-medium text-gray-900 mb-4">Manufacturing Details</h3>
                    <div className="space-y-3">
                      <div className="flex justify-between">
                        <span className="text-sm text-gray-600">Batch Number</span>
                        <span className="text-sm font-medium text-gray-900">{productData.manufacturingDetails.batchNumber}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm text-gray-600">Manufacturing Date</span>
                        <span className="text-sm font-medium text-gray-900">{productData.manufacturingDetails.manufacturingDate}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm text-gray-600">NDC Number</span>
                        <span className="text-sm font-medium text-gray-900">{productData.manufacturingDetails.ndcNumber}</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Stock Actions */}
              <Card>
                <CardContent className="p-6">
                  <div className="flex space-x-4">
                    <Button onClick={handleRestock} className="flex-1">
                      <Plus className="w-4 h-4 mr-2" />
                      Restock
                    </Button>
                    <Button variant="outline" onClick={handleWithdrawStock} className="flex-1">
                      <Minus className="w-4 h-4 mr-2" />
                      Withdraw Stock
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </>
          )}

          {activeTab === 'Documents' && (
            <Card>
              <CardContent className="p-6">
                <div className="text-center py-12">
                  <Package className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-lg font-medium text-gray-900 mb-2">No Documents Available</h3>
                  <p className="text-sm text-gray-500">Upload documents related to this product</p>
                  <Button className="mt-4">
                    <Plus className="w-4 h-4 mr-2" />
                    Add Document
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}

          {activeTab === 'History' && (
            <Card>
              <CardContent className="p-6">
                <div className="space-y-4">
                  <div className="flex items-start space-x-3 pb-4 border-b border-gray-200">
                    <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                      <Plus className="w-4 h-4 text-green-600" />
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-medium text-gray-900">Stock Added</p>
                      <p className="text-sm text-gray-500">100 units added to inventory</p>
                      <p className="text-xs text-gray-400 mt-1">2 days ago</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3 pb-4 border-b border-gray-200">
                    <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                      <Edit className="w-4 h-4 text-blue-600" />
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-medium text-gray-900">Product Updated</p>
                      <p className="text-sm text-gray-500">Price updated to $15.99</p>
                      <p className="text-xs text-gray-400 mt-1">1 week ago</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="w-8 h-8 bg-orange-100 rounded-full flex items-center justify-center">
                      <AlertCircle className="w-4 h-4 text-orange-600" />
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-medium text-gray-900">Low Stock Alert</p>
                      <p className="text-sm text-gray-500">Stock fell below threshold</p>
                      <p className="text-xs text-gray-400 mt-1">2 weeks ago</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;