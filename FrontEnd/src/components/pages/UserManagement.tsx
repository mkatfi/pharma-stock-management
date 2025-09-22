// import React, { useState } from 'react';
// import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
// import { Button } from '@/components/ui/button';
// import { Input } from '@/components/ui/input';
// import { Badge } from '@/components/ui/badge';
// import { 
//   Plus,
//   Edit,
//   UserMinus,
//   User,
//   BarChart3,
//   TrendingUp,
//   TrendingDown
// } from 'lucide-react';

// const UserManagement = () => {
//   const [searchTerm, setSearchTerm] = useState('');
//   const [selectedRole, setSelectedRole] = useState('All Roles');
//   const [selectedStatus, setSelectedStatus] = useState('All Status');

//   const users = [
//     {
//       id: 1,
//       name: 'Dr. Sarah Johnson',
//       email: 'sarah.johnson@pharmacy.com',
//       role: 'Admin',
//       status: 'Active',
//       lastLogin: '2 hours ago',
//       permissions: 'Full Access',
//       avatar: '/api/placeholder/40/40'
//     },
//     {
//       id: 2,
//       name: 'Mike Chen',
//       email: 'mike.chen@pharmacy.com',
//       role: 'Pharmacist',
//       status: 'Active',
//       lastLogin: '1 day ago',
//       permissions: 'Stock Management',
//       avatar: '/api/placeholder/40/40'
//     },
//     {
//       id: 3,
//       name: 'Lisa Rodriguez',
//       email: 'lisa.rodriguez@pharmacy.com',
//       role: 'Staff',
//       status: 'Inactive',
//       lastLogin: '1 week ago',
//       permissions: 'Read Only',
//       avatar: '/api/placeholder/40/40'
//     }
//   ];

//   const topSellingProducts = [
//     { rank: 1, name: 'Amoxicillin 500mg', unitsSold: '847 units sold', revenue: '$13,551' },
//     { rank: 2, name: 'Paracetamol 500mg', unitsSold: '623 units sold', revenue: '$8,089' },
//     { rank: 3, name: 'Ibuprofen 400mg', unitsSold: '456 units sold', revenue: '$3,876' },
//     { rank: 4, name: 'Vitamin D3 1000IU', unitsSold: '321 units sold', revenue: '$7,062' },
//     { rank: 5, name: 'Aspirin 325mg', unitsSold: '287 units sold', revenue: '$1,937' }
//   ];

//   const handleAddUser = () => {
//     console.log('Add new user');
//   };

//   const handleEditUser = (userId: number) => {
//     console.log('Edit user:', userId);
//   };

//   const handleDeleteUser = (userId: number) => {
//     console.log('Delete user:', userId);
//   };

//   const getStatusBadge = (status: string) => {
//     return status === 'Active' ? (
//       <Badge className="bg-green-100 text-green-800 hover:bg-green-100">Active</Badge>
//     ) : (
//       <Badge className="bg-gray-100 text-gray-800 hover:bg-gray-100">Inactive</Badge>
//     );
//   };

//   const getRoleBadge = (role: string) => {
//     const roleColors = {
//       'Admin': 'bg-purple-100 text-purple-800',
//       'Pharmacist': 'bg-blue-100 text-blue-800',
//       'Staff': 'bg-gray-100 text-gray-800'
//     };
    
//     return (
//       <Badge className={`${roleColors[role as keyof typeof roleColors]} hover:${roleColors[role as keyof typeof roleColors]}`}>
//         {role}
//       </Badge>
//     );
//   };

//   return (
//     <div className="max-w-7xl mx-auto p-6 bg-white space-y-6">
//       {/* User Management Section */}
//       <Card>
//         <CardHeader>
//           <div className="flex items-center justify-between">
//             <CardTitle className="text-xl font-semibold text-gray-900">
//               User Management
//             </CardTitle>
//             <Button onClick={handleAddUser}>
//               <Plus className="w-4 h-4 mr-2" />
//               Add User
//             </Button>
//           </div>
//         </CardHeader>
        
//         <CardContent>
//           {/* Filters */}
//           <div className="flex items-center space-x-4 mb-6">
//             <div className="flex-1">
//               <Input
//                 placeholder="Search users..."
//                 value={searchTerm}
//                 onChange={(e) => setSearchTerm(e.target.value)}
//                 className="max-w-md"
//               />
//             </div>
//             <select 
//               value={selectedRole}
//               onChange={(e) => setSelectedRole(e.target.value)}
//               className="px-3 py-2 border border-gray-300 rounded-md text-sm"
//             >
//               <option>All Roles</option>
//               <option>Admin</option>
//               <option>Pharmacist</option>
//               <option>Staff</option>
//             </select>
//             <select 
//               value={selectedStatus}
//               onChange={(e) => setSelectedStatus(e.target.value)}
//               className="px-3 py-2 border border-gray-300 rounded-md text-sm"
//             >
//               <option>All Status</option>
//               <option>Active</option>
//               <option>Inactive</option>
//             </select>
//           </div>

//           {/* Users Table */}
//           <div className="overflow-x-auto">
//             <table className="w-full">
//               <thead className="bg-gray-50 border-b">
//                 <tr>
//                   <th className="text-left p-4 text-sm font-medium text-gray-600 uppercase tracking-wider">
//                     USER
//                   </th>
//                   <th className="text-left p-4 text-sm font-medium text-gray-600 uppercase tracking-wider">
//                     ROLE
//                   </th>
//                   <th className="text-left p-4 text-sm font-medium text-gray-600 uppercase tracking-wider">
//                     STATUS
//                   </th>
//                   <th className="text-left p-4 text-sm font-medium text-gray-600 uppercase tracking-wider">
//                     LAST LOGIN
//                   </th>
//                   <th className="text-left p-4 text-sm font-medium text-gray-600 uppercase tracking-wider">
//                     PERMISSIONS
//                   </th>
//                   <th className="text-left p-4 text-sm font-medium text-gray-600 uppercase tracking-wider">
//                     ACTIONS
//                   </th>
//                 </tr>
//               </thead>
//               <tbody className="divide-y divide-gray-200">
//                 {users.map((user) => (
//                   <tr key={user.id} className="hover:bg-gray-50">
//                     <td className="p-4">
//                       <div className="flex items-center space-x-3">
//                         <div className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center">
//                           <User className="w-5 h-5 text-gray-600" />
//                         </div>
//                         <div>
//                           <p className="font-medium text-gray-900">{user.name}</p>
//                           <p className="text-sm text-gray-500">{user.email}</p>
//                         </div>
//                       </div>
//                     </td>
//                     <td className="p-4">
//                       {getRoleBadge(user.role)}
//                     </td>
//                     <td className="p-4">
//                       {getStatusBadge(user.status)}
//                     </td>
//                     <td className="p-4 text-sm text-gray-900">{user.lastLogin}</td>
//                     <td className="p-4 text-sm text-gray-900">{user.permissions}</td>
//                     <td className="p-4">
//                       <div className="flex items-center space-x-2">
//                         <Button 
//                           variant="ghost" 
//                           size="sm"
//                           onClick={() => handleEditUser(user.id)}
//                         >
//                           <Edit className="w-4 h-4" />
//                         </Button>
//                         <Button 
//                           variant="ghost" 
//                           size="sm"
//                           onClick={() => handleDeleteUser(user.id)}
//                         >
//                           <UserMinus className="w-4 h-4" />
//                         </Button>
//                       </div>
//                     </td>
//                   </tr>
//                 ))}
//               </tbody>
//             </table>
//           </div>
//         </CardContent>
//       </Card>

//       {/* Financial Overview and Top Selling Products *********************************************************************/}
//       <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
//         {/* Financial Overview */}
//         <Card>
//           <CardHeader className="flex flex-row items-center justify-between">
//             <CardTitle className="text-lg font-semibold text-gray-900">
//               Financial Overview
//             </CardTitle>
//             <select className="text-sm border rounded px-2 py-1">
//               <option>This Month</option>
//               <option>Last Month</option>
//               <option>This Quarter</option>
//             </select>
//           </CardHeader>
//           <CardContent>
//             <div className="grid grid-cols-2 gap-6 mb-6">
//               <div className="text-center">
//                 <div className="text-2xl font-bold text-gray-900">$47,892</div>
//                 <div className="text-sm text-gray-600">Total Revenue</div>
//                 <div className="flex items-center justify-center text-sm text-green-600 mt-1">
//                   <TrendingUp className="w-3 h-3 mr-1" />
//                   +12.5% from last month
//                 </div>
//               </div>
//               <div className="text-center">
//                 <div className="text-2xl font-bold text-gray-900">$32,156</div>
//                 <div className="text-sm text-gray-600">Total Cost</div>
//                 <div className="flex items-center justify-center text-sm text-red-600 mt-1">
//                   <TrendingUp className="w-3 h-3 mr-1" />
//                   +8.2% from last month
//                 </div>
//               </div>
//             </div>
            
//             {/* Chart Placeholder */}
//             <div className="h-48 bg-gray-50 rounded-lg flex items-center justify-center">
//               <div className="text-center">
//                 <BarChart3 className="w-12 h-12 text-gray-400 mx-auto mb-2" />
//                 <p className="text-sm text-gray-500">Revenue vs Cost Chart</p>
//               </div>
//             </div>
//           </CardContent>
//         </Card>

//         {/* Top Selling Products **********************=================================================*/}
//         <Card>
//           <CardHeader>
//             <CardTitle className="text-lg font-semibold text-gray-900">
//               Top Selling Products
//             </CardTitle>
//           </CardHeader>
//           <CardContent>
//             <div className="space-y-4">
//               {topSellingProducts.map((product) => (
//                 <div key={product.rank} className="flex items-center justify-between py-2">
//                   <div className="flex items-center space-x-3">
//                     <div className="w-6 h-6 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center text-sm font-medium">
//                       {product.rank}
//                     </div>
//                     <div>
//                       <p className="font-medium text-gray-900 text-sm">{product.name}</p>
//                       <p className="text-xs text-gray-500">{product.unitsSold}</p>
//                     </div>
//                   </div>
//                   <div className="text-sm font-medium text-gray-900">
//                     {product.revenue}
//                   </div>
//                 </div>
//               ))}
//             </div>
//           </CardContent>
//         </Card>
//       </div>
//     </div>
//   );
// };

// export default UserManagement;



import { useState, useEffect } from 'react';
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from '@/components/ui/table';
import { 
  Card, 
  CardContent, 
  CardDescription, 
  CardHeader, 
  CardTitle 
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { 
  Dialog, 
  DialogContent, 
  DialogDescription, 
  DialogFooter, 
  DialogHeader, 
  DialogTitle 
} from '@/components/ui/dialog';
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from '@/components/ui/select';
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuTrigger 
} from '@/components/ui/dropdown-menu';
import { Badge } from '@/components/ui/badge';
import { Label } from '@/components/ui/label';
import { 
  Search, 
  Plus, 
  MoreVertical, 
  Edit, 
  UserX, 
  UserCheck,
  Shield,
  UserCog
} from 'lucide-react';

// TypeScript interfaces
interface User {
  id: string;
  username: string;
  email: string;
  fullName: string;
  role: UserRole;
  lastLogin: string | null;
  status: 'active' | 'inactive';
  createdAt: string;
}

type UserRole = 'admin' | 'pharmacist' | 'technician' | 'health-worker';

interface UserFormData {
  username: string;
  email: string;
  fullName: string;
  role: UserRole;
  password: string;
  confirmPassword: string;
}

// Mock data - replace with actual API calls
const mockUsers: User[] = [
  {
    id: '1',
    username: 'admin.john',
    email: 'john.admin@clinic.org',
    fullName: 'John Smith',
    role: 'admin',
    lastLogin: '2024-01-15T10:30:00Z',
    status: 'active',
    createdAt: '2024-01-01T00:00:00Z'
  },
  {
    id: '2',
    username: 'pharma.maria',
    email: 'maria.garcia@clinic.org',
    fullName: 'Maria Garcia',
    role: 'pharmacist',
    lastLogin: '2024-01-15T09:15:00Z',
    status: 'active',
    createdAt: '2024-01-02T00:00:00Z'
  },
  {
    id: '3',
    username: 'tech.david',
    email: 'david.wang@clinic.org',
    fullName: 'David Wang',
    role: 'technician',
    lastLogin: '2024-01-14T16:45:00Z',
    status: 'active',
    createdAt: '2024-01-05T00:00:00Z'
  },
  {
    id: '4',
    username: 'clerk.sarah',
    email: 'sarah.jones@clinic.org',
    fullName: 'Sarah Jones',
    role: 'health-worker',
    lastLogin: null,
    status: 'inactive',
    createdAt: '2024-01-10T00:00:00Z'
  }
];

const rolePermissions = {
  admin: {
    label: 'Administrator',
    description: 'Full system access including user management',
    icon: Shield,
    color: 'bg-red-100 text-red-800'
  },
  pharmacist: {
    label: 'Pharmacist/Manager',
    description: 'Manage stock, beneficiaries, and view analytics',
    icon: UserCog,
    color: 'bg-blue-100 text-blue-800'
  },
  technician: {
    label: 'Technician/Staff',
    description: 'View stock and record dispensations',
    icon: UserCheck,
    color: 'bg-green-100 text-green-800'
  },
  'health-worker': {
    label: 'Health Worker/Data Clerk',
    description: 'Manage beneficiary information only',
    icon: UserCog,
    color: 'bg-purple-100 text-purple-800'
  }
};

export default function UserManagement() {
  const [users, setUsers] = useState<User[]>(mockUsers);
  const [filteredUsers, setFilteredUsers] = useState<User[]>(mockUsers);
  const [searchTerm, setSearchTerm] = useState('');
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingUser, setEditingUser] = useState<User | null>(null);
  const [formData, setFormData] = useState<UserFormData>({
    username: '',
    email: '',
    fullName: '',
    role: 'technician',
    password: '',
    confirmPassword: ''
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  // Filter users based on search term
  useEffect(() => {
    const filtered = users.filter(user =>
      user.username.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.fullName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.email.toLowerCase().includes(searchTerm.toLowerCase())
    );
    setFilteredUsers(filtered);
  }, [searchTerm, users]);

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(e.target.value);
  };

  const handleOpenDialog = (user?: User) => {
    if (user) {
      setEditingUser(user);
      setFormData({
        username: user.username,
        email: user.email,
        fullName: user.fullName,
        role: user.role,
        password: '',
        confirmPassword: ''
      });
    } else {
      setEditingUser(null);
      setFormData({
        username: '',
        email: '',
        fullName: '',
        role: 'technician',
        password: '',
        confirmPassword: ''
      });
    }
    setErrors({});
    setIsDialogOpen(true);
  };

  const handleCloseDialog = () => {
    setIsDialogOpen(false);
    setEditingUser(null);
    setErrors({});
  };

  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {};

    if (!formData.username.trim()) {
      newErrors.username = 'Username is required';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Email is invalid';
    }

    if (!formData.fullName.trim()) {
      newErrors.fullName = 'Full name is required';
    }

    if (!editingUser) {
      if (!formData.password) {
        newErrors.password = 'Password is required';
      } else if (formData.password.length < 6) {
        newErrors.password = 'Password must be at least 6 characters';
      }

      if (formData.password !== formData.confirmPassword) {
        newErrors.confirmPassword = 'Passwords do not match';
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) return;

    // Here you would make an API call to save the user
    if (editingUser) {
      // Update existing user
      setUsers(users.map(user => 
        user.id === editingUser.id 
          ? { ...user, ...formData, password: undefined } 
          : user
      ));
    } else {
      // Add new user
      const newUser: User = {
        id: Math.random().toString(36).substr(2, 9),
        username: formData.username,
        email: formData.email,
        fullName: formData.fullName,
        role: formData.role,
        lastLogin: null,
        status: 'active',
        createdAt: new Date().toISOString()
      };
      setUsers([...users, newUser]);
    }

    handleCloseDialog();
  };

  const handleToggleStatus = (userId: string) => {
    setUsers(users.map(user =>
      user.id === userId
        ? { ...user, status: user.status === 'active' ? 'inactive' : 'active' }
        : user
    ));
  };

  const formatDate = (dateString: string | null) => {
    if (!dateString) return 'Never';
    return new Date(dateString).toLocaleDateString();
  };

  return (
    <div className="space-y-6">
      {/* Header Section */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">User Management</h1>
          <p className="text-muted-foreground">
            Manage system users and their permissions
          </p>
        </div>
        <Button onClick={() => handleOpenDialog()}>
          <Plus className="w-4 h-4 mr-2" />
          Add User
        </Button>
      </div>

      {/* Search and Filters */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search users by name, username, or email..."
                className="pl-10"
                value={searchTerm}
                onChange={handleSearch}
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Users Table */}
      <Card>
        <CardHeader>
          <CardTitle>System Users</CardTitle>
          <CardDescription>
            {filteredUsers.length} user{filteredUsers.length !== 1 ? 's' : ''} found
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>User</TableHead>
                <TableHead>Role</TableHead>
                <TableHead>Last Login</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Created</TableHead>
                <TableHead className="w-[100px]">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredUsers.map((user) => {
                const roleConfig = rolePermissions[user.role];
                const RoleIcon = roleConfig.icon;
                
                return (
                  <TableRow key={user.id}>
                    <TableCell>
                      <div>
                        <div className="font-medium">{user.fullName}</div>
                        <div className="text-sm text-muted-foreground">
                          {user.username} • {user.email}
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge variant="secondary" className={roleConfig.color}>
                        <RoleIcon className="w-3 h-3 mr-1" />
                        {roleConfig.label}
                      </Badge>
                    </TableCell>
                    <TableCell>{formatDate(user.lastLogin)}</TableCell>
                    <TableCell>
                      <Badge 
                        variant={user.status === 'active' ? 'default' : 'secondary'}
                        className={user.status === 'active' 
                          ? 'bg-green-100 text-green-800' 
                          : 'bg-gray-100 text-gray-800'
                        }
                      >
                        {user.status === 'active' ? 'Active' : 'Inactive'}
                      </Badge>
                    </TableCell>
                    <TableCell>{formatDate(user.createdAt)}</TableCell>
                    <TableCell>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="sm">
                            <MoreVertical className="w-4 h-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem onClick={() => handleOpenDialog(user)}>
                            <Edit className="w-4 h-4 mr-2" />
                            Edit
                          </DropdownMenuItem>
                          <DropdownMenuItem 
                            onClick={() => handleToggleStatus(user.id)}
                            className={user.status === 'active' ? 'text-red-600' : 'text-green-600'}
                          >
                            {user.status === 'active' ? (
                              <>
                                <UserX className="w-4 h-4 mr-2" />
                                Deactivate
                              </>
                            ) : (
                              <>
                                <UserCheck className="w-4 h-4 mr-2" />
                                Activate
                              </>
                            )}
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Add/Edit User Dialog */}
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="sm:max-w-[500px]">
          <form onSubmit={handleSubmit}>
            <DialogHeader>
              <DialogTitle>
                {editingUser ? 'Edit User' : 'Add New User'}
              </DialogTitle>
              <DialogDescription>
                {editingUser 
                  ? 'Update user information and permissions.'
                  : 'Create a new user account with specific role permissions.'
                }
              </DialogDescription>
            </DialogHeader>

            <div className="grid gap-4 py-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="username">Username</Label>
                  <Input
                    id="username"
                    value={formData.username}
                    onChange={(e) => setFormData({ ...formData, username: e.target.value })}
                    placeholder="Enter username"
                  />
                  {errors.username && (
                    <p className="text-sm text-red-600">{errors.username}</p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="role">Role</Label>
                  <Select 
                    value={formData.role} 
                    onValueChange={(value: UserRole) => setFormData({ ...formData, role: value })}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {Object.entries(rolePermissions).map(([key, config]) => (
                        <SelectItem key={key} value={key}>
                          <div className="flex items-center">
                            <config.icon className="w-4 h-4 mr-2" />
                            {config.label}
                          </div>
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="Enter email address"
                />
                {errors.email && (
                  <p className="text-sm text-red-600">{errors.email}</p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="fullName">Full Name</Label>
                <Input
                  id="fullName"
                  value={formData.fullName}
                  onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                  placeholder="Enter full name"
                />
                {errors.fullName && (
                  <p className="text-sm text-red-600">{errors.fullName}</p>
                )}
              </div>

              {!editingUser && (
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="password">Password</Label>
                    <Input
                      id="password"
                      type="password"
                      value={formData.password}
                      onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                      placeholder="Enter password"
                    />
                    {errors.password && (
                      <p className="text-sm text-red-600">{errors.password}</p>
                    )}
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="confirmPassword">Confirm Password</Label>
                    <Input
                      id="confirmPassword"
                      type="password"
                      value={formData.confirmPassword}
                      onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                      placeholder="Confirm password"
                    />
                    {errors.confirmPassword && (
                      <p className="text-sm text-red-600">{errors.confirmPassword}</p>
                    )}
                  </div>
                </div>
              )}

              {/* Role Description */}
              <div className="p-3 bg-muted rounded-lg">
                <div className="flex items-start gap-2">
                  <Shield className="w-4 h-4 mt-0.5 flex-shrink-0" />
                  <div className="text-sm">
                    <div className="font-medium">
                      {rolePermissions[formData.role].label} Permissions
                    </div>
                    <div className="text-muted-foreground">
                      {rolePermissions[formData.role].description}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <DialogFooter>
              <Button type="button" variant="outline" onClick={handleCloseDialog}>
                Cancel
              </Button>
              <Button type="submit">
                {editingUser ? 'Update User' : 'Create User'}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}