import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';
import { Switch } from '@/components/ui/switch';
import { 
  Download,
  FileText
} from 'lucide-react';

const SettingsPreferences = () => {
  const [settings, setSettings] = useState({
    // General Settings
    darkMode: false,
    emailNotifications: true,
    autoBackup: true,
    
    // Stock Settings
    defaultLowStockThreshold: '10',
    expiryAlertDays: '30',
    
    // Notification Preferences
    lowStockAlerts: true,
    productExpiryAlerts: true,
    newSupplierOrders: false,
    systemUpdates: true,
    
    // Security Settings
    sessionTimeout: '30',
    twoFactorAuth: false,
    loginAttemptNotifications: true
  });

  const handleToggle = (setting: string) => {
    setSettings(prev => ({
      ...prev,
      [setting]: !prev[setting as keyof typeof prev]
    }));
  };

  const handleInputChange = (setting: string, value: string) => {
    setSettings(prev => ({
      ...prev,
      [setting]: value
    }));
  };

  const handleSaveChanges = () => {
    console.log('Save changes:', settings);
  };

  const handleResetToDefault = () => {
    console.log('Reset to default settings');
  };

  const handleExportAllData = () => {
    console.log('Export all data');
  };

  const handleExportStockReport = () => {
    console.log('Export stock report');
  };

  return (
    <div className="max-w-6xl mx-auto p-6 bg-white">
      <Card>
        <CardHeader>
          <CardTitle className="text-xl font-semibold text-gray-900">
            Settings & Preferences
          </CardTitle>
          <p className="text-sm text-gray-600 mt-1">
            Customize your pharmacy management system
          </p>
        </CardHeader>
        
        <CardContent>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Left Column */}
            <div className="space-y-6">
              {/* General Settings */}
              <div>
                <h3 className="text-lg font-medium text-gray-900 mb-4">General Settings</h3>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <Label className="text-sm font-medium text-gray-700">Dark Mode</Label>
                      <p className="text-sm text-gray-500">Switch to dark theme</p>
                    </div>
                    <Switch 
                      checked={settings.darkMode}
                      onCheckedChange={() => handleToggle('darkMode')}
                    />
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div>
                      <Label className="text-sm font-medium text-gray-700">Email Notifications</Label>
                      <p className="text-sm text-gray-500">Receive alerts via email</p>
                    </div>
                    <Switch 
                      checked={settings.emailNotifications}
                      onCheckedChange={() => handleToggle('emailNotifications')}
                    />
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div>
                      <Label className="text-sm font-medium text-gray-700">Auto Backup</Label>
                      <p className="text-sm text-gray-500">Daily automatic backups</p>
                    </div>
                    <Switch 
                      checked={settings.autoBackup}
                      onCheckedChange={() => handleToggle('autoBackup')}
                    />
                  </div>
                </div>
              </div>

              {/* Stock Alerts */}
              <div>
                <h3 className="text-lg font-medium text-gray-900 mb-4">Stock Alerts</h3>
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="lowStockThreshold" className="text-sm font-medium text-gray-700">
                      Default Low Stock Threshold
                    </Label>
                    <Input
                      id="lowStockThreshold"
                      value={settings.defaultLowStockThreshold}
                      onChange={(e) => handleInputChange('defaultLowStockThreshold', e.target.value)}
                      className="mt-1 w-full"
                    />
                    <p className="text-xs text-gray-500 mt-1">Alert when stock falls below this level</p>
                  </div>
                  
                  <div>
                    <Label htmlFor="expiryDays" className="text-sm font-medium text-gray-700">
                      Expiry Alert Days
                    </Label>
                    <Input
                      id="expiryDays"
                      value={settings.expiryAlertDays}
                      onChange={(e) => handleInputChange('expiryAlertDays', e.target.value)}
                      className="mt-1 w-full"
                    />
                    <p className="text-xs text-gray-500 mt-1">Alert X days before expiry</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column */}
            <div className="space-y-6">
              {/* Notification Preferences */}
              <div>
                <h3 className="text-lg font-medium text-gray-900 mb-4">Notification Preferences</h3>
                <div className="space-y-3">
                  <div className="flex items-center space-x-2">
                    <Checkbox
                      id="lowStockAlerts"
                      checked={settings.lowStockAlerts}
                      onCheckedChange={() => handleToggle('lowStockAlerts')}
                    />
                    <Label htmlFor="lowStockAlerts" className="text-sm text-gray-700">
                      Low stock alerts
                    </Label>
                  </div>
                  
                  <div className="flex items-center space-x-2">
                    <Checkbox
                      id="productExpiryAlerts"
                      checked={settings.productExpiryAlerts}
                      onCheckedChange={() => handleToggle('productExpiryAlerts')}
                    />
                    <Label htmlFor="productExpiryAlerts" className="text-sm text-gray-700">
                      Product expiry alerts
                    </Label>
                  </div>
                  
                  <div className="flex items-center space-x-2">
                    <Checkbox
                      id="newSupplierOrders"
                      checked={settings.newSupplierOrders}
                      onCheckedChange={() => handleToggle('newSupplierOrders')}
                    />
                    <Label htmlFor="newSupplierOrders" className="text-sm text-gray-700">
                      New supplier orders
                    </Label>
                  </div>
                  
                  <div className="flex items-center space-x-2">
                    <Checkbox
                      id="systemUpdates"
                      checked={settings.systemUpdates}
                      onCheckedChange={() => handleToggle('systemUpdates')}
                    />
                    <Label htmlFor="systemUpdates" className="text-sm text-gray-700">
                      System updates
                    </Label>
                  </div>
                </div>
              </div>

              {/* Security Settings */}
              <div>
                <h3 className="text-lg font-medium text-gray-900 mb-4">Security Settings</h3>
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="sessionTimeout" className="text-sm font-medium text-gray-700">
                      Session Timeout (minutes)
                    </Label>
                    <select 
                      id="sessionTimeout"
                      value={settings.sessionTimeout}
                      onChange={(e) => handleInputChange('sessionTimeout', e.target.value)}
                      className="mt-1 w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    >
                      <option value="15">15 minutes</option>
                      <option value="30">30 minutes</option>
                      <option value="60">1 hour</option>
                      <option value="120">2 hours</option>
                    </select>
                  </div>
                  
                  <div className="flex items-center space-x-2">
                    <Checkbox
                      id="twoFactorAuth"
                      checked={settings.twoFactorAuth}
                      onCheckedChange={() => handleToggle('twoFactorAuth')}
                    />
                    <Label htmlFor="twoFactorAuth" className="text-sm text-gray-700">
                      Enable two-factor authentication
                    </Label>
                  </div>
                  
                  <div className="flex items-center space-x-2">
                    <Checkbox
                      id="loginAttemptNotifications"
                      checked={settings.loginAttemptNotifications}
                      onCheckedChange={() => handleToggle('loginAttemptNotifications')}
                    />
                    <Label htmlFor="loginAttemptNotifications" className="text-sm text-gray-700">
                      Login attempt notifications
                    </Label>
                  </div>
                </div>
              </div>

              {/* Data Export */}
              <div>
                <h3 className="text-lg font-medium text-gray-900 mb-4">Data Export</h3>
                <div className="space-y-3">
                  <Button 
                    variant="outline" 
                    onClick={handleExportAllData}
                    className="w-full justify-center"
                  >
                    <Download className="w-4 h-4 mr-2" />
                    Export All Data
                  </Button>
                  
                  <Button 
                    variant="outline" 
                    onClick={handleExportStockReport}
                    className="w-full justify-center"
                  >
                    <FileText className="w-4 h-4 mr-2" />
                    Export Stock Report
                  </Button>
                </div>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex justify-end space-x-3 mt-8 pt-6 border-t">
            <Button variant="outline" onClick={handleResetToDefault}>
              Reset to Default
            </Button>
            <Button onClick={handleSaveChanges} className="bg-gray-900 hover:bg-gray-800">
              Save Changes
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Footer
      <div className="flex items-center justify-between mt-8 pt-4 border-t text-sm text-gray-500">
        <div className="flex items-center space-x-4">
          <span>© 2025 PharmStock. All rights reserved.</span>
          <a href="#" className="hover:text-gray-700">Privacy Policy</a>
          <a href="#" className="hover:text-gray-700">Terms of Service</a>
          <a href="#" className="hover:text-gray-700">Support</a>
        </div>
        <div className="flex items-center space-x-4">
          <span>Version 2.1.0</span>
          <div className="flex items-center space-x-1">
            <div className="w-2 h-2 bg-green-500 rounded-full"></div>
            <span>System Operational</span>
          </div>
        </div>
      </div> */}
    </div>
  );
};

export default SettingsPreferences;