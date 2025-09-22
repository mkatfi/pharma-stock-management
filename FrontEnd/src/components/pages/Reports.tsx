import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { 
  FileText,
  BarChart3,
  Clock,
  AlertTriangle,
  TrendingDown,
  FileSpreadsheet,
  Eye
} from 'lucide-react';

const Reports = () => {
  const [selectedReport, setSelectedReport] = useState('stock-summary');
  const [dateRange, setDateRange] = useState({
    startDate: '',
    endDate: ''
  });
  const [expiryPeriod, setExpiryPeriod] = useState('30');
  const [generatedReport, setGeneratedReport] = useState<any>(null);
  const [isGenerating, setIsGenerating] = useState(false);

  const reportTypes = [
    {
      id: 'stock-summary',
      name: 'Stock Summary Report',
      description: 'Overview of all stock including quantities, values, and status',
      icon: BarChart3,
      requiresDateRange: false
    },
    {
      id: 'expiry-report',
      name: 'Expiry Report',
      description: 'List of products expiring within selected time frame',
      icon: AlertTriangle,
      requiresDateRange: false,
      hasExpiryPeriod: true
    },
    {
      id: 'consumption-report',
      name: 'Consumption Report',
      description: 'Shows product usage and dispensing patterns over time',
      icon: TrendingDown,
      requiresDateRange: true
    },
    {
      id: 'audit-trail',
      name: 'Audit Trail Report',
      description: 'Filtered activity logs and system changes',
      icon: Clock,
      requiresDateRange: true
    }
  ];

  const handleDateChange = (field: 'startDate' | 'endDate', value: string) => {
    setDateRange(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const generateSampleData = (reportType: string) => {
    switch (reportType) {
      case 'stock-summary':
        return {
          title: 'Stock Summary Report',
          generatedAt: new Date().toLocaleString(),
          data: [
            { category: 'Antibiotics', products: 15, totalValue: '$12,450', lowStock: 2 },
            { category: 'Pain Relief', products: 12, totalValue: '$8,320', lowStock: 1 },
            { category: 'Vitamins', products: 8, totalValue: '$6,780', lowStock: 0 },
            { category: 'Other', products: 18, totalValue: '$9,240', lowStock: 3 }
          ],
          totals: { products: 53, value: '$36,790', lowStock: 6 }
        };
      
      case 'expiry-report':
        return {
          title: `Products Expiring in Next ${expiryPeriod} Days`,
          generatedAt: new Date().toLocaleString(),
          data: [
            { product: 'Ibuprofen 400mg', batch: 'IBU-2025-001', quantity: 25, expiryDate: '2025-10-15', daysLeft: 23 },
            { product: 'Aspirin 325mg', batch: 'ASP-2025-002', quantity: 45, expiryDate: '2025-10-28', daysLeft: 36 },
            { product: 'Vitamin C 500mg', batch: 'VTC-2025-003', quantity: 12, expiryDate: '2025-11-02', daysLeft: 41 }
          ]
        };
      
      case 'consumption-report':
        return {
          title: 'Consumption Report',
          period: `${dateRange.startDate} to ${dateRange.endDate}`,
          generatedAt: new Date().toLocaleString(),
          data: [
            { product: 'Amoxicillin 500mg', dispensed: 156, remaining: 245, avgDaily: 5.2 },
            { product: 'Paracetamol 500mg', dispensed: 89, remaining: 156, avgDaily: 3.0 },
            { product: 'Ibuprofen 400mg', dispensed: 45, remaining: 12, avgDaily: 1.5 }
          ]
        };
      
      case 'audit-trail':
        return {
          title: 'Audit Trail Report',
          period: `${dateRange.startDate} to ${dateRange.endDate}`,
          generatedAt: new Date().toLocaleString(),
          data: [
            { timestamp: '2025-09-22 14:30', user: 'Dr. Sarah Johnson', action: 'Stock Added', details: 'Amoxicillin 500mg - 100 units' },
            { timestamp: '2025-09-22 12:15', user: 'Mike Chen', action: 'Stock Withdrawal', details: 'Ibuprofen 400mg - 25 units' },
            { timestamp: '2025-09-21 16:45', user: 'Dr. Sarah Johnson', action: 'Product Updated', details: 'Paracetamol 500mg - Price updated' }
          ]
        };
      
      default:
        return null;
    }
  };

  const handleGenerateReport = async () => {
    setIsGenerating(true);
    
    // Simulate API call
    setTimeout(() => {
      const reportData = generateSampleData(selectedReport);
      setGeneratedReport(reportData);
      setIsGenerating(false);
    }, 1500);
  };

  const handleExportPDF = () => {
    console.log('Export to PDF:', generatedReport);
    // Implementation for PDF export
  };

  const handleExportCSV = () => {
    console.log('Export to CSV:', generatedReport);
    // Implementation for CSV export
  };

  const selectedReportConfig = reportTypes.find(report => report.id === selectedReport);

  return (
    <div className="max-w-7xl mx-auto p-6 bg-white space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="text-xl font-semibold text-gray-900">
            Reports
          </CardTitle>
          <p className="text-sm text-gray-600 mt-1">
            Generate structured, printable, and exportable reports for decision-making
          </p>
        </CardHeader>
        
        <CardContent>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Report Configuration */}
            <div className="lg:col-span-1 space-y-6">
              {/* Report Type Selection */}
              <div>
                <Label className="text-sm font-medium text-gray-900 mb-4 block">
                  Select Report Type
                </Label>
                <RadioGroup value={selectedReport} onValueChange={setSelectedReport}>
                  {reportTypes.map((report) => {
                    const IconComponent = report.icon;
                    return (
                      <div key={report.id} className="flex items-start space-x-3 p-3 rounded-lg border hover:bg-gray-50">
                        <RadioGroupItem value={report.id} id={report.id} className="mt-1" />
                        <div className="flex-1">
                          <Label htmlFor={report.id} className="flex items-center space-x-2 cursor-pointer">
                            <IconComponent className="w-4 h-4 text-gray-600" />
                            <span className="font-medium text-gray-900">{report.name}</span>
                          </Label>
                          <p className="text-xs text-gray-500 mt-1">{report.description}</p>
                        </div>
                      </div>
                    );
                  })}
                </RadioGroup>
              </div>

              {/* Date Range Picker */}
              {selectedReportConfig?.requiresDateRange && (
                <div>
                  <Label className="text-sm font-medium text-gray-900 mb-3 block">
                    Date Range
                  </Label>
                  <div className="space-y-3">
                    <div>
                      <Label htmlFor="startDate" className="text-sm text-gray-600">Start Date</Label>
                      <Input
                        id="startDate"
                        type="date"
                        value={dateRange.startDate}
                        onChange={(e) => handleDateChange('startDate', e.target.value)}
                        className="mt-1"
                      />
                    </div>
                    <div>
                      <Label htmlFor="endDate" className="text-sm text-gray-600">End Date</Label>
                      <Input
                        id="endDate"
                        type="date"
                        value={dateRange.endDate}
                        onChange={(e) => handleDateChange('endDate', e.target.value)}
                        className="mt-1"
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* Expiry Period Selection */}
              {selectedReportConfig?.hasExpiryPeriod && (
                <div>
                  <Label className="text-sm font-medium text-gray-900 mb-3 block">
                    Expiry Time Frame
                  </Label>
                  <select 
                    value={expiryPeriod}
                    onChange={(e) => setExpiryPeriod(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  >
                    <option value="30">Next 30 days</option>
                    <option value="60">Next 60 days</option>
                    <option value="90">Next 90 days</option>
                  </select>
                </div>
              )}

              {/* Generate Report Button */}
              <Button 
                onClick={handleGenerateReport}
                disabled={isGenerating}
                className="w-full"
              >
                {isGenerating ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
                    Generating...
                  </>
                ) : (
                  <>
                    <Eye className="w-4 h-4 mr-2" />
                    Generate Report
                  </>
                )}
              </Button>
            </div>

            {/* Report Display */}
            <div className="lg:col-span-2">
              {generatedReport ? (
                <Card>
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <div>
                        <CardTitle className="text-lg font-semibold text-gray-900">
                          {generatedReport.title}
                        </CardTitle>
                        <p className="text-sm text-gray-500 mt-1">
                          Generated on: {generatedReport.generatedAt}
                        </p>
                        {generatedReport.period && (
                          <p className="text-sm text-gray-500">Period: {generatedReport.period}</p>
                        )}
                      </div>
                      <div className="flex space-x-2">
                        <Button variant="outline" size="sm" onClick={handleExportCSV}>
                          <FileSpreadsheet className="w-4 h-4 mr-2" />
                          CSV
                        </Button>
                        <Button variant="outline" size="sm" onClick={handleExportPDF}>
                          <FileText className="w-4 h-4 mr-2" />
                          PDF
                        </Button>
                      </div>
                    </div>
                  </CardHeader>
                  
                  <CardContent>
                    <div className="overflow-x-auto">
                      {selectedReport === 'stock-summary' && (
                        <div>
                          <table className="w-full border-collapse border border-gray-200">
                            <thead>
                              <tr className="bg-gray-50">
                                <th className="border border-gray-200 p-3 text-left">Category</th>
                                <th className="border border-gray-200 p-3 text-left">Products</th>
                                <th className="border border-gray-200 p-3 text-left">Total Value</th>
                                <th className="border border-gray-200 p-3 text-left">Low Stock</th>
                              </tr>
                            </thead>
                            <tbody>
                              {generatedReport.data.map((row: any, index: number) => (
                                <tr key={index}>
                                  <td className="border border-gray-200 p-3">{row.category}</td>
                                  <td className="border border-gray-200 p-3">{row.products}</td>
                                  <td className="border border-gray-200 p-3">{row.totalValue}</td>
                                  <td className="border border-gray-200 p-3">{row.lowStock}</td>
                                </tr>
                              ))}
                              <tr className="bg-gray-50 font-medium">
                                <td className="border border-gray-200 p-3">Total</td>
                                <td className="border border-gray-200 p-3">{generatedReport.totals.products}</td>
                                <td className="border border-gray-200 p-3">{generatedReport.totals.value}</td>
                                <td className="border border-gray-200 p-3">{generatedReport.totals.lowStock}</td>
                              </tr>
                            </tbody>
                          </table>
                        </div>
                      )}

                      {selectedReport === 'expiry-report' && (
                        <table className="w-full border-collapse border border-gray-200">
                          <thead>
                            <tr className="bg-gray-50">
                              <th className="border border-gray-200 p-3 text-left">Product</th>
                              <th className="border border-gray-200 p-3 text-left">Batch</th>
                              <th className="border border-gray-200 p-3 text-left">Quantity</th>
                              <th className="border border-gray-200 p-3 text-left">Expiry Date</th>
                              <th className="border border-gray-200 p-3 text-left">Days Left</th>
                            </tr>
                          </thead>
                          <tbody>
                            {generatedReport.data.map((row: any, index: number) => (
                              <tr key={index}>
                                <td className="border border-gray-200 p-3">{row.product}</td>
                                <td className="border border-gray-200 p-3">{row.batch}</td>
                                <td className="border border-gray-200 p-3">{row.quantity}</td>
                                <td className="border border-gray-200 p-3">{row.expiryDate}</td>
                                <td className="border border-gray-200 p-3">
                                  <span className={`px-2 py-1 rounded text-sm ${
                                    row.daysLeft < 30 ? 'bg-red-100 text-red-800' : 'bg-orange-100 text-orange-800'
                                  }`}>
                                    {row.daysLeft} days
                                  </span>
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      )}

                      {selectedReport === 'consumption-report' && (
                        <table className="w-full border-collapse border border-gray-200">
                          <thead>
                            <tr className="bg-gray-50">
                              <th className="border border-gray-200 p-3 text-left">Product</th>
                              <th className="border border-gray-200 p-3 text-left">Dispensed</th>
                              <th className="border border-gray-200 p-3 text-left">Remaining</th>
                              <th className="border border-gray-200 p-3 text-left">Avg Daily</th>
                            </tr>
                          </thead>
                          <tbody>
                            {generatedReport.data.map((row: any, index: number) => (
                              <tr key={index}>
                                <td className="border border-gray-200 p-3">{row.product}</td>
                                <td className="border border-gray-200 p-3">{row.dispensed}</td>
                                <td className="border border-gray-200 p-3">{row.remaining}</td>
                                <td className="border border-gray-200 p-3">{row.avgDaily}</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      )}

                      {selectedReport === 'audit-trail' && (
                        <table className="w-full border-collapse border border-gray-200">
                          <thead>
                            <tr className="bg-gray-50">
                              <th className="border border-gray-200 p-3 text-left">Timestamp</th>
                              <th className="border border-gray-200 p-3 text-left">User</th>
                              <th className="border border-gray-200 p-3 text-left">Action</th>
                              <th className="border border-gray-200 p-3 text-left">Details</th>
                            </tr>
                          </thead>
                          <tbody>
                            {generatedReport.data.map((row: any, index: number) => (
                              <tr key={index}>
                                <td className="border border-gray-200 p-3">{row.timestamp}</td>
                                <td className="border border-gray-200 p-3">{row.user}</td>
                                <td className="border border-gray-200 p-3">{row.action}</td>
                                <td className="border border-gray-200 p-3">{row.details}</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      )}
                    </div>
                  </CardContent>
                </Card>
              ) : (
                <Card>
                  <CardContent className="p-12">
                    <div className="text-center">
                      <FileText className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                      <h3 className="text-lg font-medium text-gray-900 mb-2">No Report Generated</h3>
                      <p className="text-sm text-gray-500 mb-4">
                        Select a report type and configure the parameters, then click "Generate Report" to view the results.
                      </p>
                    </div>
                  </CardContent>
                </Card>
              )}
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default Reports;