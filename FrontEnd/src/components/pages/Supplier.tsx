import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Checkbox } from '@/components/ui/checkbox';
import { 
  Download,
  Filter,
  Plus,
  Edit,
  Trash2,
  MoreHorizontal,
  Truck,
  CheckCircle,
  XCircle,
  Package,
  Building,
  X
} from 'lucide-react';

const SupplierManagement = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('All Status');
  const [productCountFilter, setProductCountFilter] = useState('All Ranges');
  const [locationFilter, setLocationFilter] = useState('All Locations');
  const [selectedSuppliers, setSelectedSuppliers] = useState<number[]>([]);
  const [showFilters, setShowFilters] = useState(false);
  const [itemsPerPage, setItemsPerPage] = useState('10');

  // Sample supplier data
  const suppliers = [
    {
      id: 1,
      name: 'MediCore Pharmaceuticals',
      established: 1995,
      contactPerson: 'Dr. Michael Chen',
      title: 'Regional Sales Manager',
      phone: '+1 (555) 123-4567',
      mobile: '+1 (555) 987-6543',
      email: 'm.chen@medicore.com',
      orderEmail: 'orders@medicore.com',
      productsCount: 124,
      status: 'Active'
    },
    {
      id: 2,
      name: 'Global Health Solutions',
      established: 2001,
      contactPerson: 'Sarah Williams',
      title: 'Account Executive',
      phone: '+1 (555) 234-5678',
      mobile: '+1 (555) 876-5432',
      email: 's.williams@ghs.com',
      orderEmail: 'support@ghs.com',
      productsCount: 89,
      status: 'Active'
    },
    {
      id: 3,
      name: 'PharmaTech Industries',
      established: 1988,
      contactPerson: 'Robert Martinez',
      title: 'Senior Sales Rep',
      phone: '+1 (555) 345-6789',
      mobile: '+1 (555) 765-4321',
      email: 'r.martinez@pharmatech.com',
      orderEmail: 'sales@pharmatech.com',
      productsCount: 156,
      status: 'Active'
    },
    {
      id: 4,
      name: 'BioMed Solutions',
      established: 2005,
      contactPerson: 'Lisa Thompson',
      title: 'Business Development',
      phone: '+1 (555) 456-7890',
      mobile: '+1 (555) 654-3210',
      email: 'l.thompson@biomed.com',
      orderEmail: 'info@biomed.com',
      productsCount: 42,
      status: 'Inactive'
    }
  ];

  const stats = {
    totalSuppliers: 24,
    activeSuppliers: 22,
    inactiveSuppliers: 2,
    totalProducts: 1247
  };

  const handleSelectAll = (checked: boolean) => {
    if (checked) {
      setSelectedSuppliers(suppliers.map(supplier => supplier.id));
    } else {
      setSelectedSuppliers([]);
    }
  };

  const handleSelectSupplier = (supplierId: number, checked: boolean) => {
    if (checked) {
      setSelectedSuppliers([...selectedSuppliers, supplierId]);
    } else {
      setSelectedSuppliers(selectedSuppliers.filter(id => id !== supplierId));
    }
  };

  const handleAddSupplier = () => {
    console.log('Add new supplier');
  };

  const handleEditSupplier = (supplierId: number) => {
    console.log('Edit supplier:', supplierId);
  };

  const handleDeactivateSupplier = (supplierId: number) => {
    console.log('Deactivate supplier:', supplierId);
    // Note: Cannot delete if products are associated - only deactivate
  };

  const handleExport = () => {
    console.log('Export suppliers');
  };

  const handleFilter = () => {
    console.log('Apply filters');
  };

  const getStatusBadge = (status: string) => {
    return status === 'Active' ? (
      <Badge className="bg-green-100 text-green-800 hover:bg-green-100">
        Active
      </Badge>
    ) : (
      <Badge className="bg-gray-100 text-gray-800 hover:bg-gray-100">
        Inactive
      </Badge>
    );
  };

  return (
    <div className="max-w-7xl mx-auto p-6 bg-white space-y-6">
      {/* Breadcrumb */}
      {/* <div className="flex items-center text-sm text-gray-500 mb-4">
        <span>Management</span>
        <span className="mx-2">›</span>
        <span>Suppliers</span>
      </div> */}

      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">Supplier Management</h1>
          <p className="text-sm text-gray-600 mt-1">
            Manage your pharmaceutical suppliers and their contact information
          </p>
        </div>
        <div className="flex space-x-3">
          <Button variant="outline" onClick={handleExport}>
            <Download className="w-4 h-4 mr-2" />
            Export
          </Button>
          <Button variant="outline" onClick={handleFilter}>
            <Filter className="w-4 h-4 mr-2" />
            Filter
          </Button>
          <Button onClick={handleAddSupplier}>
            <Plus className="w-4 h-4 mr-2" />
            Add Supplier
          </Button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <Truck className="w-8 h-8 text-blue-600" />
              <div>
                <p className="text-sm text-gray-600">Total Suppliers</p>
                <p className="text-2xl font-bold text-gray-900">{stats.totalSuppliers}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <CheckCircle className="w-8 h-8 text-green-600" />
              <div>
                <p className="text-sm text-gray-600">Active Suppliers</p>
                <p className="text-2xl font-bold text-gray-900">{stats.activeSuppliers}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <XCircle className="w-8 h-8 text-gray-600" />
              <div>
                <p className="text-sm text-gray-600">Inactive Suppliers</p>
                <p className="text-2xl font-bold text-gray-900">{stats.inactiveSuppliers}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <Package className="w-8 h-8 text-purple-600" />
              <div>
                <p className="text-sm text-gray-600">Total Products</p>
                <p className="text-2xl font-bold text-gray-900">{stats.totalProducts}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Search & Filter Section */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="text-lg font-medium">Search & Filter</CardTitle>
            <Button 
              variant="ghost" 
              size="sm"
              onClick={() => setShowFilters(!showFilters)}
            >
              {showFilters ? <X className="w-4 h-4" /> : <Filter className="w-4 h-4" />}
            </Button>
          </div>
        </CardHeader>
        {showFilters && (
          <CardContent className="border-t">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div>
                <label className="text-sm font-medium text-gray-700 mb-2 block">
                  Search Suppliers
                </label>
                <Input
                  placeholder="Search by name..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
              <div>
                <label className="text-sm font-medium text-gray-700 mb-2 block">
                  Status
                </label>
                <select 
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm"
                >
                  <option>All Status</option>
                  <option>Active</option>
                  <option>Inactive</option>
                </select>
              </div>
              <div>
                <label className="text-sm font-medium text-gray-700 mb-2 block">
                  Product Count
                </label>
                <select 
                  value={productCountFilter}
                  onChange={(e) => setProductCountFilter(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm"
                >
                  <option>All Ranges</option>
                  <option>1-50 products</option>
                  <option>51-100 products</option>
                  <option>100+ products</option>
                </select>
              </div>
              <div>
                <label className="text-sm font-medium text-gray-700 mb-2 block">
                  Location
                </label>
                <select 
                  value={locationFilter}
                  onChange={(e) => setLocationFilter(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm"
                >
                  <option>All Locations</option>
                  <option>Local</option>
                  <option>Regional</option>
                  <option>National</option>
                </select>
              </div>
            </div>
          </CardContent>
        )}
      </Card>

      {/* Suppliers List */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="text-lg font-medium">
                Suppliers List <span className="text-sm font-normal text-gray-500">(24 total)</span>
              </CardTitle>
            </div>
            <div className="flex items-center space-x-2">
              <span className="text-sm text-gray-600">Show:</span>
              <select 
                value={itemsPerPage}
                onChange={(e) => setItemsPerPage(e.target.value)}
                className="px-2 py-1 border border-gray-300 rounded text-sm"
              >
                <option value="10">10</option>
                <option value="25">25</option>
                <option value="50">50</option>
              </select>
            </div>
          </div>
        </CardHeader>
        
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b">
                <tr>
                  <th className="text-left p-4 w-12">
                    <Checkbox 
                      checked={selectedSuppliers.length === suppliers.length}
                      onCheckedChange={handleSelectAll}
                    />
                  </th>
                  <th className="text-left p-4 text-sm font-medium text-gray-600 uppercase tracking-wider">
                    Supplier Name
                  </th>
                  <th className="text-left p-4 text-sm font-medium text-gray-600 uppercase tracking-wider">
                    Contact Person
                  </th>
                  <th className="text-left p-4 text-sm font-medium text-gray-600 uppercase tracking-wider">
                    Phone Number
                  </th>
                  <th className="text-left p-4 text-sm font-medium text-gray-600 uppercase tracking-wider">
                    Email
                  </th>
                  <th className="text-left p-4 text-sm font-medium text-gray-600 uppercase tracking-wider">
                    Products
                  </th>
                  <th className="text-left p-4 text-sm font-medium text-gray-600 uppercase tracking-wider">
                    Status
                  </th>
                  <th className="text-left p-4 text-sm font-medium text-gray-600 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {suppliers.map((supplier) => (
                  <tr key={supplier.id} className="hover:bg-gray-50">
                    <td className="p-4">
                      <Checkbox 
                        checked={selectedSuppliers.includes(supplier.id)}
                        onCheckedChange={(checked) => handleSelectSupplier(supplier.id, checked as boolean)}
                      />
                    </td>
                    <td className="p-4">
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                          <Building className="w-5 h-5 text-blue-600" />
                        </div>
                        <div>
                          <p className="font-medium text-gray-900">{supplier.name}</p>
                          <p className="text-sm text-gray-500">Est. {supplier.established}</p>
                        </div>
                      </div>
                    </td>
                    <td className="p-4">
                      <div>
                        <p className="font-medium text-gray-900">{supplier.contactPerson}</p>
                        <p className="text-sm text-gray-500">{supplier.title}</p>
                      </div>
                    </td>
                    <td className="p-4">
                      <div>
                        <p className="text-sm text-gray-900">{supplier.phone}</p>
                        <p className="text-sm text-gray-500">Mobile: {supplier.mobile}</p>
                      </div>
                    </td>
                    <td className="p-4">
                      <div>
                        <p className="text-sm text-gray-900">{supplier.email}</p>
                        <p className="text-sm text-gray-500">{supplier.orderEmail}</p>
                      </div>
                    </td>
                    <td className="p-4">
                      <div className="text-center">
                        <p className="font-medium text-gray-900">{supplier.productsCount}</p>
                        <p className="text-sm text-gray-500">products</p>
                      </div>
                    </td>
                    <td className="p-4">
                      {getStatusBadge(supplier.status)}
                    </td>
                    <td className="p-4">
                      <div className="flex items-center space-x-2">
                        <Button 
                          variant="ghost" 
                          size="sm"
                          onClick={() => handleEditSupplier(supplier.id)}
                        >
                          <Edit className="w-4 h-4" />
                        </Button>
                        <Button 
                          variant="ghost" 
                          size="sm"
                          onClick={() => handleDeactivateSupplier(supplier.id)}
                          title={supplier.productsCount > 0 ? "Cannot delete - has associated products. Will be deactivated." : "Delete supplier"}
                        >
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
              Showing 1 to 4 of 24 results
            </p>
            <div className="flex items-center space-x-2">
              <Button variant="outline" size="sm" disabled>
                Previous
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
              <Button variant="outline" size="sm">
                Next
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default SupplierManagement;