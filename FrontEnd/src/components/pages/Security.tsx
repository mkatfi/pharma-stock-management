import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
// import { Textarea } from '@/components/ui/textarea';
import { Textarea } from '@/components/ui/textarea'; // Update this path if your Textarea component is located elsewhere, e.g. './Textarea' or '@/components/Textarea'
import { FiRefreshCw, FiEye, FiEyeOff, FiCopy } from 'react-icons/fi';

interface SecuritySettings {
  passwordPolicy: {
    minLength: string;
    requireUppercase: boolean;
    requireLowercase: boolean;
    requireNumbers: boolean;
    requireSpecialChars: boolean;
    expiry: string;
  };
  accessControl: {
    maxFailedAttempts: string;
    lockoutDuration: string;
    enableIpWhitelist: boolean;
    allowedIps: string;
  };
  sessionManagement: {
    autoLogoutMinutes: string;
    maxConcurrentSessions: string;
    forceLogoutOnPasswordChange: boolean;
  };
  twoFactor: {
    requireForAllUsers: boolean;
    requireForAdmins: boolean;
    method: string;
  };
  apiSecurity: {
    productionKey: string;
    testKey: string;
  };
  rateLimiting: {
    requestsPerMinute: string;
    requestsPerHour: string;
    blockSuspiciousIps: boolean;
  };
}

const SecurityPage: React.FC = () => {
  const [settings, setSettings] = useState<SecuritySettings>({
    passwordPolicy: {
      minLength: '8',
      requireUppercase: true,
      requireLowercase: true,
      requireNumbers: true,
      requireSpecialChars: false,
      expiry: 'never'
    },
    accessControl: {
      maxFailedAttempts: '3',
      lockoutDuration: '5',
      enableIpWhitelist: false,
      allowedIps: '192.168.1.0/24\n10.0.0.1\n203.0.113.0/24'
    },
    sessionManagement: {
      autoLogoutMinutes: '15',
      maxConcurrentSessions: '1',
      forceLogoutOnPasswordChange: true
    },
    twoFactor: {
      requireForAllUsers: false,
      requireForAdmins: true,
      method: 'sms'
    },
    apiSecurity: {
      productionKey: 'pk_live_••••••••••••••••',
      testKey: 'pk_test_••••••••••••••••'
    },
    rateLimiting: {
      requestsPerMinute: '60',
      requestsPerHour: '1000',
      blockSuspiciousIps: true
    }
  });

  const [showKeys, setShowKeys] = useState({
    production: false,
    test: false
  });

  const updateSettings = (section: keyof SecuritySettings, field: string, value: any) => {
    setSettings(prev => ({
      ...prev,
      [section]: {
        ...prev[section],
        [field]: value
      }
    }));
  };

  const generateNewKey = (keyType: 'production' | 'test') => {
    const newKey = keyType === 'production' 
      ? 'pk_live_' + Math.random().toString(36).substring(2, 18)
      : 'pk_test_' + Math.random().toString(36).substring(2, 18);
    
    updateSettings('apiSecurity', keyType === 'production' ? 'productionKey' : 'testKey', newKey);
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
  };

  return (
    <div className="max-w-6xl mx-auto p-6 space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Security Settings</h1>
          <p className="text-gray-600 mt-1">Configure system-wide security policies and access controls</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" className="flex items-center gap-2">
            <FiRefreshCw className="w-4 h-4" />
            Security Log
          </Button>
          <Button className="bg-blue-600 hover:bg-blue-700">Save Changes</Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Password Policy */}
        <Card>
          <CardHeader>
            <CardTitle>Password Policy</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label htmlFor="minLength">Minimum Password Length</Label>
              <Select 
                value={settings.passwordPolicy.minLength} 
                onValueChange={(value) => updateSettings('passwordPolicy', 'minLength', value)}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="6">6 characters</SelectItem>
                  <SelectItem value="8">8 characters</SelectItem>
                  <SelectItem value="10">10 characters</SelectItem>
                  <SelectItem value="12">12 characters</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-3">
              <div className="flex items-center space-x-2">
                <Checkbox 
                  id="uppercase"
                  checked={settings.passwordPolicy.requireUppercase}
                  onCheckedChange={(checked) => updateSettings('passwordPolicy', 'requireUppercase', checked)}
                />
                <Label htmlFor="uppercase">Require uppercase letters</Label>
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox 
                  id="lowercase"
                  checked={settings.passwordPolicy.requireLowercase}
                  onCheckedChange={(checked) => updateSettings('passwordPolicy', 'requireLowercase', checked)}
                />
                <Label htmlFor="lowercase">Require lowercase letters</Label>
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox 
                  id="numbers"
                  checked={settings.passwordPolicy.requireNumbers}
                  onCheckedChange={(checked) => updateSettings('passwordPolicy', 'requireNumbers', checked)}
                />
                <Label htmlFor="numbers">Require numbers</Label>
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox 
                  id="special"
                  checked={settings.passwordPolicy.requireSpecialChars}
                  onCheckedChange={(checked) => updateSettings('passwordPolicy', 'requireSpecialChars', checked)}
                />
                <Label htmlFor="special">Require special characters</Label>
              </div>
            </div>

            <div>
              <Label htmlFor="expiry">Password Expiry</Label>
              <Select 
                value={settings.passwordPolicy.expiry} 
                onValueChange={(value) => updateSettings('passwordPolicy', 'expiry', value)}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="never">Never</SelectItem>
                  <SelectItem value="30">30 days</SelectItem>
                  <SelectItem value="90">90 days</SelectItem>
                  <SelectItem value="180">180 days</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        {/* Access Control */}
        <Card>
          <CardHeader>
            <CardTitle>Access Control</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label htmlFor="failedAttempts">Maximum Failed Attempts</Label>
              <Select 
                value={settings.accessControl.maxFailedAttempts} 
                onValueChange={(value) => updateSettings('accessControl', 'maxFailedAttempts', value)}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="3">3 attempts</SelectItem>
                  <SelectItem value="5">5 attempts</SelectItem>
                  <SelectItem value="10">10 attempts</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label htmlFor="lockout">Account Lockout Duration</Label>
              <Select 
                value={settings.accessControl.lockoutDuration} 
                onValueChange={(value) => updateSettings('accessControl', 'lockoutDuration', value)}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="1">1 minute</SelectItem>
                  <SelectItem value="5">5 minutes</SelectItem>
                  <SelectItem value="15">15 minutes</SelectItem>
                  <SelectItem value="30">30 minutes</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-3">
              <div className="flex items-center space-x-2">
                <Checkbox 
                  id="ipWhitelist"
                  checked={settings.accessControl.enableIpWhitelist}
                  onCheckedChange={(checked) => updateSettings('accessControl', 'enableIpWhitelist', checked)}
                />
                <Label htmlFor="ipWhitelist">Enable IP whitelist</Label>
              </div>
              
              {settings.accessControl.enableIpWhitelist && (
                <div>
                  <Label htmlFor="allowedIps">Allowed IP Addresses</Label>
                  <Textarea
                    id="allowedIps"
                    value={settings.accessControl.allowedIps}
                    onChange={(e) => updateSettings('accessControl', 'allowedIps', e.target.value)}
                    placeholder="Enter IP addresses or ranges, one per line"
                    className="min-h-20"
                  />
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Session Management */}
        <Card>
          <CardHeader>
            <CardTitle>Session Management</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label htmlFor="autoLogout">Auto Logout After Inactivity</Label>
              <Select 
                value={settings.sessionManagement.autoLogoutMinutes} 
                onValueChange={(value) => updateSettings('sessionManagement', 'autoLogoutMinutes', value)}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="5">5 minutes</SelectItem>
                  <SelectItem value="15">15 minutes</SelectItem>
                  <SelectItem value="30">30 minutes</SelectItem>
                  <SelectItem value="60">1 hour</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label htmlFor="maxSessions">Maximum Concurrent Sessions</Label>
              <Select 
                value={settings.sessionManagement.maxConcurrentSessions} 
                onValueChange={(value) => updateSettings('sessionManagement', 'maxConcurrentSessions', value)}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="1">1 session</SelectItem>
                  <SelectItem value="3">3 sessions</SelectItem>
                  <SelectItem value="5">5 sessions</SelectItem>
                  <SelectItem value="unlimited">Unlimited</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="flex items-center space-x-2">
              <Checkbox 
                id="forceLogout"
                checked={settings.sessionManagement.forceLogoutOnPasswordChange}
                onCheckedChange={(checked) => updateSettings('sessionManagement', 'forceLogoutOnPasswordChange', checked)}
              />
              <Label htmlFor="forceLogout">Force logout on password change</Label>
            </div>
          </CardContent>
        </Card>

        {/* Two-Factor Authentication */}
        <Card>
          <CardHeader>
            <CardTitle>Two-Factor Authentication</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-3">
              <div className="flex items-center space-x-2">
                <Checkbox 
                  id="require2faAll"
                  checked={settings.twoFactor.requireForAllUsers}
                  onCheckedChange={(checked) => updateSettings('twoFactor', 'requireForAllUsers', checked)}
                />
                <Label htmlFor="require2faAll">Require 2FA for all users</Label>
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox 
                  id="require2faAdmins"
                  checked={settings.twoFactor.requireForAdmins}
                  onCheckedChange={(checked) => updateSettings('twoFactor', 'requireForAdmins', checked)}
                />
                <Label htmlFor="require2faAdmins">Require 2FA for administrators</Label>
              </div>
            </div>

            <div>
              <Label htmlFor="2faMethod">2FA Method</Label>
              <Select 
                value={settings.twoFactor.method} 
                onValueChange={(value) => updateSettings('twoFactor', 'method', value)}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="sms">SMS</SelectItem>
                  <SelectItem value="email">Email</SelectItem>
                  <SelectItem value="authenticator">Authenticator App</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        {/* API Security */}
        <Card>
          <CardHeader>
            <CardTitle>API Security</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label htmlFor="prodKey">Production API Key</Label>
              <div className="flex items-center space-x-2">
                <Input
                  type={showKeys.production ? "text" : "password"}
                  value={settings.apiSecurity.productionKey}
                  readOnly
                  className="font-mono"
                />
                <Button 
                  size="sm" 
                  variant="outline"
                  onClick={() => setShowKeys(prev => ({ ...prev, production: !prev.production }))}
                >
                  {showKeys.production ? <FiEyeOff className="w-4 h-4" /> : <FiEye className="w-4 h-4" />}
                </Button>
                <Button 
                  size="sm" 
                  variant="outline"
                  onClick={() => copyToClipboard(settings.apiSecurity.productionKey)}
                >
                  <FiCopy className="w-4 h-4" />
                </Button>
              </div>
            </div>

            <div>
              <Label htmlFor="testKey">Test API Key</Label>
              <div className="flex items-center space-x-2">
                <Input
                  type={showKeys.test ? "text" : "password"}
                  value={settings.apiSecurity.testKey}
                  readOnly
                  className="font-mono"
                />
                <Button 
                  size="sm" 
                  variant="outline"
                  onClick={() => setShowKeys(prev => ({ ...prev, test: !prev.test }))}
                >
                  {showKeys.test ? <FiEyeOff className="w-4 h-4" /> : <FiEye className="w-4 h-4" />}
                </Button>
                <Button 
                  size="sm" 
                  variant="outline"
                  onClick={() => copyToClipboard(settings.apiSecurity.testKey)}
                >
                  <FiCopy className="w-4 h-4" />
                </Button>
              </div>
            </div>

            <Button 
              onClick={() => generateNewKey('production')} 
              className="w-full"
              variant="outline"
            >
              Generate New API Key
            </Button>
          </CardContent>
        </Card>

        {/* Rate Limiting */}
        <Card>
          <CardHeader>
            <CardTitle>Rate Limiting</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label htmlFor="requestsPerMinute">Requests per minute</Label>
              <Select 
                value={settings.rateLimiting.requestsPerMinute} 
                onValueChange={(value) => updateSettings('rateLimiting', 'requestsPerMinute', value)}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="60">60 requests</SelectItem>
                  <SelectItem value="100">100 requests</SelectItem>
                  <SelectItem value="200">200 requests</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label htmlFor="requestsPerHour">Requests per hour</Label>
              <Select 
                value={settings.rateLimiting.requestsPerHour} 
                onValueChange={(value) => updateSettings('rateLimiting', 'requestsPerHour', value)}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="1000">1000 requests</SelectItem>
                  <SelectItem value="5000">5000 requests</SelectItem>
                  <SelectItem value="10000">10000 requests</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="flex items-center space-x-2">
              <Checkbox 
                id="blockSuspicious"
                checked={settings.rateLimiting.blockSuspiciousIps}
                onCheckedChange={(checked) => updateSettings('rateLimiting', 'blockSuspiciousIps', checked)}
              />
              <Label htmlFor="blockSuspicious">Block suspicious IP addresses</Label>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default SecurityPage;