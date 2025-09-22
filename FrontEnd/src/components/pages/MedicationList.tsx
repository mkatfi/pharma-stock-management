// src/components/MedicationList.tsx
import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { PlusCircle, Search, Edit, Trash2, Eye } from 'lucide-react';

interface Medication {
  id: number;
  name: string;
  description: string;
  quantity: number;
  minStockLevel: number;
  category: string;
  lastUpdated: string;
}

const MedicationList = () => {
  const [medications, setMedications] = useState<Medication[]>([]);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    // Mock data for demonstration
    const mockMedications: Medication[] = [
      {
        id: 1,
        name: 'Paracetamol 500mg',
        description: 'Pain reliever and fever reducer',
        quantity: 150,
        minStockLevel: 50,
        category: 'Analgesic',
        lastUpdated: '2023-10-15',
      },
      {
        id: 2,
        name: 'Amoxicillin 250mg',
        description: 'Antibiotic medication',
        quantity: 45,
        minStockLevel: 30,
        category: 'Antibiotic',
        lastUpdated: '2023-10-18',
      },
      {
        id: 3,
        name: 'Lisinopril 10mg',
        description: 'ACE inhibitor for blood pressure',
        quantity: 22,
        minStockLevel: 25,
        category: 'Cardiovascular',
        lastUpdated: '2023-10-20',
      },
    ];
    setMedications(mockMedications);
  }, []);

  const filteredMedications = medications.filter(med =>
    med.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    med.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getStockStatus = (quantity: number, minStockLevel: number) => {
    if (quantity === 0) return { status: 'Out of Stock', variant: 'destructive' as const };
    if (quantity <= minStockLevel) return { status: 'Low Stock', variant: 'secondary' as const };
    return { status: 'In Stock', variant: 'default' as const };
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex justify-between items-center">
          <span>Medication Inventory</span>
          <Button>
            <PlusCircle className="mr-2 h-4 w-4" /> Add Medication
          </Button>
        </CardTitle>
        <CardDescription>
          Manage your pharmaceutical inventory efficiently
        </CardDescription>
        <div className="relative max-w-sm">
          <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search medications..."
            className="pl-8"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Name</TableHead>
              <TableHead>Category</TableHead>
              <TableHead>Quantity</TableHead>
              <TableHead>Min Stock</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Last Updated</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredMedications.map((medication) => {
              const stockStatus = getStockStatus(medication.quantity, medication.minStockLevel);
              return (
                <TableRow key={medication.id}>
                  <TableCell className="font-medium">{medication.name}</TableCell>
                  <TableCell>{medication.category}</TableCell>
                  <TableCell>{medication.quantity}</TableCell>
                  <TableCell>{medication.minStockLevel}</TableCell>
                  <TableCell>
                    <Badge variant={stockStatus.variant}>
                      {stockStatus.status}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    {new Date(medication.lastUpdated).toLocaleDateString()}
                  </TableCell>
                  <TableCell className="text-right">
                    <Button variant="outline" size="sm" className="mr-2">
                      <Eye className="h-4 w-4" />
                    </Button>
                    <Button variant="outline" size="sm" className="mr-2">
                      <Edit className="h-4 w-4" />
                    </Button>
                    <Button variant="outline" size="sm">
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
};

export default MedicationList;