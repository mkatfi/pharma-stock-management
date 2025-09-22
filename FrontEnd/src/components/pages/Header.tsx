import React from 'react';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import {
    Bell,
    Package,
    Search,
    Settings,
    User
} from 'lucide-react';

const Header = () => {
    return (
        <header className="bg-white border-b border-gray-200 px-6 py-4 border rounded-lg mb-4">
            <div className="grid grid-cols-3 items-center justify-center">
                <div className="flex items-center space-x-4">
                    <div className="flex items-center space-x-2">
                        <div className="w-8 h-8 bg-gray-700 rounded-lg flex items-center justify-center">
                            <Package className="w-5 h-5 text-white" />
                        </div>
                        <div>
                            <h1 className="text-xl font-semibold text-gray-900">PharmStock</h1>
                            <p className="text-sm text-gray-500">Inventory Management</p>
                        </div>
                    </div>
                    {/* <nav className="hidden md:flex space-x-8 ml-8">
                        <Button variant="ghost" className="text-blue-600 border-b-2 border-blue-600">
                            Header
                        </Button>
                        <Button variant="ghost" className="text-gray-600">Stock</Button>
                        <Button variant="ghost" className="text-gray-600">History</Button>
                        <Button variant="ghost" className="text-gray-600">Reports</Button>
                        </nav> */}
                </div>
                <div className="relative w-full grid space-x-4 ">
                    <Input
                        placeholder="Search products, suppliers..."
                        className="w-full pl-10 grid space-x-4 text-center text-sm p-1"
                    />
                    <div className="absolute left-3 top-1/2 transform -translate-y-1/2">
                       <Search size={16} strokeWidth={3} className="w-4 h-4 text-gray-400 text-center" />
                    </div>
                </div>
                <div className="flex justify-end items-center space-x-4  w-1/3.lg:w-1/4">
                    <div className="relative">
                        <Bell className="w-5 h-5 text-gray-600" />
                        <Badge className="absolute -top-2 -right-2 w-5 h-5 rounded-full bg-red-500 text-white text-xs flex items-center justify-center p-0">
                            1
                        </Badge>
                    </div>
                    <Settings className="w-5 h-5 text-gray-600 cursor-pointer" />
                    <div className="flex items-center space-x-2">
                        <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center">
                            <User className="w-4 h-4 text-white" />
                        </div>
                        <div className="text-sm">
                            <p className="font-medium text-gray-900">Dr. Sarah Johnson</p>
                            <p className="text-gray-500">Admin</p>
                        </div>
                    </div>
                </div>
            </div>
        </header>
    );
};

export default Header;