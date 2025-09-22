// src/components/Statistics.tsx

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const data = [
  { name: 'Jan', value: 400 },
  { name: 'Feb', value: 300 },
  { name: 'Mar', value: 200 },
  { name: 'Apr', value: 278 },
  { name: 'May', value: 189 },
  { name: 'Jun', value: 239 },
  { name: 'Jul', value: 349 },
  { name: 'Aug', value: 430 },
  { name: 'Sep', value: 320 },
  { name: 'Oct', value: 500 },
];

const Statistics  = () => {
  return (
    <div className="grid grid-cols-1 gap-6">
      <Card>
        <CardHeader>
          <CardTitle>Monthly Consumption</CardTitle>
          <CardDescription>
            Medication consumption trends over the past year
          </CardDescription>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={data}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="value" fill="#8884d8" />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Stock Status</CardTitle>
            <CardDescription>
              Current inventory status overview
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex justify-between">
                <span>In Stock</span>
                <span className="font-bold">116 items</span>
              </div>
              <div className="flex justify-between">
                <span>Low Stock</span>
                <span className="font-bold text-amber-600">8 items</span>
              </div>
              <div className="flex justify-between">
                <span>Out of Stock</span>
                <span className="font-bold text-red-600">2 items</span>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader>
            <CardTitle>Categories</CardTitle>
            <CardDescription>
              Medication distribution by category
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex justify-between">
                <span>Analgesics</span>
                <span className="font-bold">42 items</span>
              </div>
              <div className="flex justify-between">
                <span>Antibiotics</span>
                <span className="font-bold">28 items</span>
              </div>
              <div className="flex justify-between">
                <span>Cardiovascular</span>
                <span className="font-bold">19 items</span>
              </div>
              <div className="flex justify-between">
                <span>Other</span>
                <span className="font-bold">35 items</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Statistics;