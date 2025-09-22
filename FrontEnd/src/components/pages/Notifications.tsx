'use client';

import { useState } from 'react';
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
// import {
//     Select,
//     SelectContent,
//     SelectItem,
//     SelectTrigger,
//     SelectValue
// } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import {
    Bell,
    BellOff,
    Mail,
    Package,
    Calendar,
    Shield,
    Save,
    RotateCcw,
    User,
    Users
} from 'lucide-react';

// TypeScript interfaces
interface NotificationSettings {
    lowStock: {
        enabled: boolean;
        threshold: number;
        recipients: string[];
        channels: ('email' | 'in-app')[];
    };
    expiryAlerts: {
        enabled: boolean;
        daysBefore: number;
        recipients: string[];
        channels: ('email' | 'in-app')[];
    };
    systemAlerts: {
        enabled: boolean;
        alertTypes: ('failed-login' | 'user-created' | 'stock-adjusted')[];
        recipients: string[];
        channels: ('email' | 'in-app')[];
    };
}

interface RecipientGroup {
    id: string;
    name: string;
    emails: string[];
    type: 'role' | 'custom';
}

// Mock data
const initialSettings: NotificationSettings = {
    lowStock: {
        enabled: true,
        threshold: 5,
        recipients: ['pharmacists@clinic.org', 'admin@clinic.org'],
        channels: ['email', 'in-app']
    },
    expiryAlerts: {
        enabled: true,
        daysBefore: 30,
        recipients: ['inventory@clinic.org', 'pharmacists@clinic.org'],
        channels: ['email', 'in-app']
    },
    systemAlerts: {
        enabled: true,
        alertTypes: ['failed-login', 'user-created', 'stock-adjusted'],
        recipients: ['admin@clinic.org', 'security@clinic.org'],
        channels: ['email']
    }
};

const recipientGroups: RecipientGroup[] = [
    {
        id: '1',
        name: 'Administrators',
        emails: ['admin@clinic.org', 'director@clinic.org'],
        type: 'role'
    },
    {
        id: '2',
        name: 'Pharmacists',
        emails: ['pharmacists@clinic.org', 'pharmacy-manager@clinic.org'],
        type: 'role'
    },
    {
        id: '3',
        name: 'Inventory Team',
        emails: ['inventory@clinic.org', 'stock-manager@clinic.org'],
        type: 'role'
    },
    {
        id: '4',
        name: 'Custom Group',
        emails: ['alerts@clinic.org'],
        type: 'custom'
    }
];

const alertTypes = [
    { id: 'failed-login', label: 'Failed Login Attempts', description: 'Multiple unsuccessful login attempts' },
    { id: 'user-created', label: 'New User Accounts', description: 'When a new user is registered' },
    { id: 'stock-adjusted', label: 'Stock Level Changes', description: 'Significant stock adjustments' },
    { id: 'beneficiary-created', label: 'New Beneficiaries', description: 'When new beneficiaries are added' },
    { id: 'critical-low-stock', label: 'Critical Stock Levels', description: 'When stock reaches critical levels' }
];

function NotificationsPage() {
    const [settings, setSettings] = useState<NotificationSettings>(initialSettings);
    const [newEmail, setNewEmail] = useState<{ [key: string]: string }>({});
    const [hasChanges, setHasChanges] = useState(false);

    const handleToggle = (section: keyof NotificationSettings) => {
        setSettings(prev => ({
            ...prev,
            [section]: {
                ...prev[section],
                enabled: !prev[section].enabled
            }
        }));
        setHasChanges(true);
    };

    // const handleDaysBeforeChange = (value: string) => {
    //     setSettings(prev => ({
    //         ...prev,
    //         expiryAlerts: {
    //             ...prev.expiryAlerts,
    //             daysBefore: parseInt(value)
    //         }
    //     }));
    //     setHasChanges(true);
    // };

    // const handleThresholdChange = (value: string) => {
    //     setSettings(prev => ({
    //         ...prev,
    //         lowStock: {
    //             ...prev.lowStock,
    //             threshold: parseInt(value)
    //         }
    //     }));
    //     setHasChanges(true);
    // };

    const handleChannelToggle = (section: keyof NotificationSettings, channel: 'email' | 'in-app') => {
        setSettings(prev => ({
            ...prev,
            [section]: {
                ...prev[section],
                channels: prev[section].channels.includes(channel)
                    ? prev[section].channels.filter(c => c !== channel)
                    : [...prev[section].channels, channel]
            }
        }));
        setHasChanges(true);
    };

    const handleAlertTypeToggle = (alertType: string) => {
        setSettings(prev => ({
            ...prev,
            systemAlerts: {
                ...prev.systemAlerts,
                alertTypes: prev.systemAlerts.alertTypes.includes(alertType as any)
                    ? prev.systemAlerts.alertTypes.filter(type => type !== alertType)
                    : [...prev.systemAlerts.alertTypes, alertType as any]
            }
        }));
        setHasChanges(true);
    };

    const addRecipient = (section: keyof NotificationSettings, email: string) => {
        if (email && !settings[section].recipients.includes(email)) {
            setSettings(prev => ({
                ...prev,
                [section]: {
                    ...prev[section],
                    recipients: [...prev[section].recipients, email]
                }
            }));
            setNewEmail(prev => ({ ...prev, [section]: '' }));
            setHasChanges(true);
        }
    };

    const removeRecipient = (section: keyof NotificationSettings, email: string) => {
        setSettings(prev => ({
            ...prev,
            [section]: {
                ...prev[section],
                recipients: prev[section].recipients.filter(e => e !== email)
            }
        }));
        setHasChanges(true);
    };

    const addRecipientGroup = (section: keyof NotificationSettings, group: RecipientGroup) => {
        const newRecipients = [...new Set([...settings[section].recipients, ...group.emails])];
        setSettings(prev => ({
            ...prev,
            [section]: {
                ...prev[section],
                recipients: newRecipients
            }
        }));
        setHasChanges(true);
    };

    const handleSave = () => {
        // Here you would make an API call to save the settings
        console.log('Saving settings:', settings);
        setHasChanges(false);
        // Show success message
    };

    const handleReset = () => {
        setSettings(initialSettings);
        setHasChanges(false);
    };

    const NotificationCard = ({
        title,
        description,
        icon: Icon,
        section,
        children
    }: {
        title: string;
        description: string;
        icon: any;
        section: keyof NotificationSettings;
        children: React.ReactNode;
    }) => (
        <Card>
            <CardHeader>
                <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                        <div className="p-2 bg-primary/10 rounded-lg">
                            <Icon className="w-5 h-5 text-primary" />
                        </div>
                        <div>
                            <CardTitle className="text-lg">{title}</CardTitle>
                            <CardDescription>{description}</CardDescription>
                        </div>
                    </div>
                    <Switch
                        checked={settings[section].enabled}
                        onCheckedChange={() => handleToggle(section)}
                    />
                </div>
            </CardHeader>
            <CardContent className={!settings[section].enabled ? 'opacity-50' : ''}>
                {children}
            </CardContent>
        </Card>
    );

    const RecipientManager = ({ section }: { section: keyof NotificationSettings }) => (
        <div className="space-y-4">
            <div>
                <Label className="text-sm font-medium">Delivery Channels</Label>
                <div className="flex space-x-4 mt-2">
                    <div className="flex items-center space-x-2">
                        <Switch
                            checked={settings[section].channels.includes('email')}
                            onCheckedChange={() => handleChannelToggle(section, 'email')}
                            disabled={!settings[section].enabled}
                        />
                        <Label htmlFor="email-channel" className="flex items-center">
                            <Mail className="w-4 h-4 mr-1" />
                            Email
                        </Label>
                    </div>
                    <div className="flex items-center space-x-2">
                        <Switch
                            checked={settings[section].channels.includes('in-app')}
                            onCheckedChange={() => handleChannelToggle(section, 'in-app')}
                            disabled={!settings[section].enabled}
                        />
                        <Label htmlFor="inapp-channel" className="flex items-center">
                            <Bell className="w-4 h-4 mr-1" />
                            In-App
                        </Label>
                    </div>
                </div>
            </div>

            <Separator />

            <div>
                <Label className="text-sm font-medium">Recipient Groups</Label>
                <div className="flex flex-wrap gap-2 mt-2">
                    {recipientGroups.map(group => (
                        <Badge
                            key={group.id}
                            variant="secondary"
                            className="cursor-pointer hover:bg-secondary/80"
                            onClick={() => settings[section].enabled && addRecipientGroup(section, group)}
                        >
                            <Users className="w-3 h-3 mr-1" />
                            {group.name}
                        </Badge>
                    ))}
                </div>
            </div>

            <div>
                <Label className="text-sm font-medium">Recipient Email Addresses</Label>
                <div className="flex space-x-2 mt-2">
                    <Input
                        placeholder="Add email address"
                        value={newEmail[section] || ''}
                        onChange={(e) => setNewEmail(prev => ({ ...prev, [section]: e.target.value }))}
                        disabled={!settings[section].enabled}
                        onKeyPress={(e) => {
                            if (e.key === 'Enter') {
                                addRecipient(section, newEmail[section] || '');
                            }
                        }}
                    />
                    <Button
                        type="button"
                        variant="outline"
                        onClick={() => addRecipient(section, newEmail[section] || '')}
                        disabled={!settings[section].enabled}
                    >
                        Add
                    </Button>
                </div>

                <div className="mt-2 space-y-1">
                    {settings[section].recipients.map(email => (
                        <div key={email} className="flex items-center justify-between p-2 bg-muted rounded">
                            <div className="flex items-center">
                                <User className="w-3 h-3 mr-2 text-muted-foreground" />
                                <span className="text-sm">{email}</span>
                            </div>
                            <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => removeRecipient(section, email)}
                                disabled={!settings[section].enabled}
                            >
                                <BellOff className="w-3 h-3" />
                            </Button>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Notification Settings</h1>
                    <p className="text-muted-foreground">
                        Configure alert preferences and recipient settings
                    </p>
                </div>
                <div className="flex space-x-2">
                    <Button variant="outline" onClick={handleReset} disabled={!hasChanges}>
                        <RotateCcw className="w-4 h-4 mr-2" />
                        Reset
                    </Button>
                    <Button onClick={handleSave} disabled={!hasChanges}>
                        <Save className="w-4 h-4 mr-2" />
                        Save Changes
                    </Button>
                </div>
            </div>

            <div className="grid gap-8 md:grid-cols-2">

                {/* System Alerts */}
                <NotificationCard
                    title="System Alerts"
                    description="Important system events and security notifications"
                    icon={Shield}
                    section="systemAlerts"
                >
                    <div className="space-y-4">
                        <div>
                            <Label className="text-sm font-medium">Alert Types</Label>
                            <div className="grid gap-2 mt-2">
                                {alertTypes.map(alert => (
                                    <div key={alert.id} className="flex items-center space-x-2">
                                        <Switch
                                            checked={settings.systemAlerts.alertTypes.includes(alert.id as any)}
                                            onCheckedChange={() => handleAlertTypeToggle(alert.id)}
                                            disabled={!settings.systemAlerts.enabled}
                                        />
                                        <div>
                                            <Label htmlFor={alert.id} className="text-sm font-normal cursor-pointer">
                                                {alert.label}
                                            </Label>
                                            <p className="text-xs text-muted-foreground">{alert.description}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                        <RecipientManager section="systemAlerts" />
                    </div>
                </NotificationCard>
                {/* Preview Section */}
                <Card>
                    <CardHeader>
                        <CardTitle>Notification Preview</CardTitle>
                        <CardDescription>
                            Examples of how your notifications will appear
                        </CardDescription>

                    </CardHeader>
                    <CardContent>
                        <div className="space-y-3 mt-5">
                            <div className="p-3 border rounded-lg">
                                <div className="flex items-center space-x-2 text-sm">
                                    <Package className="w-4 h-4 text-amber-500" />
                                    <span className="font-medium">Low Stock Alert</span>
                                    <Badge variant="outline" className="ml-auto">Email</Badge>
                                </div>
                                <p className="text-sm text-muted-foreground mt-1">
                                    Paracetamol 500mg is running low (3 units remaining)
                                </p>
                            </div>

                            <div className="p-3 border rounded-lg">
                                <div className="flex items-center space-x-2 text-sm">
                                    <Calendar className="w-4 h-4 text-red-500" />
                                    <span className="font-medium">Expiry Warning</span>
                                    <Badge variant="outline" className="ml-auto">In-App</Badge>
                                </div>
                                <p className="text-sm text-muted-foreground mt-1">
                                    Amoxicillin 250mg expires in 14 days (2024-02-15)
                                </p>
                            </div>

                            <div className="p-3 border rounded-lg">
                                <div className="flex items-center space-x-2 text-sm">
                                    <Shield className="w-4 h-4 text-blue-500" />
                                    <span className="font-medium">Security Alert</span>
                                    <Badge variant="outline" className="ml-auto">Email</Badge>
                                </div>
                                <p className="text-sm text-muted-foreground mt-1">
                                    3 failed login attempts detected for user: technician.david
                                </p>
                            </div>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
export default NotificationsPage;