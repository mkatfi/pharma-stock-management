import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
// import { Textarea } from '@/components/ui/textarea';
import { Checkbox } from '@/components/ui/checkbox';
import { 
  Upload,
  X,
  Plus,
  FileText
} from 'lucide-react';

const NewProduct = () => {
  const [formData, setFormData] = useState({
    productName: '',
    category: '',
    sku: 'Auto-generated',
    supplier: '',
    quantity: '',
    unitPrice: '',
    manufacturingDate: '',
    expiryDate: '',
    description: '',
    requiresRefrigeration: false,
    controlledSubstance: false,
    prescriptionRequired: false,
    lowStockThreshold: ''
  });

  const [documents, setDocuments] = useState([
    { name: 'product-certificate.pdf', type: 'pdf' }
  ]);

  const handleInputChange = (field: string, value: string | boolean) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleRemoveDocument = (index: number) => {
    setDocuments(documents.filter((_, i) => i !== index));
  };

  const handleAddDocument = () => {
    // Simulate adding a document
    const newDoc = { name: `document-${documents.length + 1}.pdf`, type: 'pdf' };
    setDocuments([...documents, newDoc]);
  };

  const handleCancel = () => {
    // Reset form or navigate back
    console.log('Cancel clicked');
  };

  const handleSaveAsDraft = () => {
    console.log('Save as draft:', formData);
  };

  const handleAddProduct = () => {
    console.log('Add product:', formData);
  };

  return (
    <div className="flex-1 p-6">
      <Card>
        <CardHeader>
          <CardTitle className="text-xl font-semibold text-gray-900">Add New Product</CardTitle>
          <p className="text-sm text-gray-600 mt-1">Fill in the details below to add a new product to your inventory</p>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Left Column - Main Product Info */}
            <div className="lg:col-span-2 space-y-6">
              {/* Product Name */}
              <div>
                <Label htmlFor="productName" className="text-sm font-medium text-gray-700">
                  Product Name *
                </Label>
                <Input
                  id="productName"
                  placeholder="Enter product name"
                  value={formData.productName}
                  onChange={(e) => handleInputChange('productName', e.target.value)}
                  className="mt-1"
                />
              </div>

              {/* Category and SKU Row */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="category" className="text-sm font-medium text-gray-700">
                    Category *
                  </Label>
                  <select 
                    id="category"
                    className="mt-1 w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    value={formData.category}
                    onChange={(e) => handleInputChange('category', e.target.value)}
                  >
                    <option value="">Select category</option>
                    <option value="antibiotics">Antibiotics</option>
                    <option value="pain-relief">Pain Relief</option>
                    <option value="vitamins">Vitamins</option>
                    <option value="other">Other</option>
                  </select>
                </div>
                <div>
                  <Label htmlFor="sku" className="text-sm font-medium text-gray-700">
                    SKU
                  </Label>
                  <Input
                    id="sku"
                    placeholder="Auto-generated"
                    value={formData.sku}
                    onChange={(e) => handleInputChange('sku', e.target.value)}
                    className="mt-1 bg-gray-50"
                    disabled
                  />
                </div>
              </div>

              {/* Supplier */}
              <div>
                <Label htmlFor="supplier" className="text-sm font-medium text-gray-700">
                  Supplier *
                </Label>
                <select 
                  id="supplier"
                  className="mt-1 w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  value={formData.supplier}
                  onChange={(e) => handleInputChange('supplier', e.target.value)}
                >
                  <option value="">Select supplier</option>
                  <option value="pharmaCorp">PharmaCorp</option>
                  <option value="mediSupply">MediSupply</option>
                  <option value="healthPlus">HealthPlus</option>
                </select>
              </div>

              {/* Quantity and Unit Price Row */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="quantity" className="text-sm font-medium text-gray-700">
                    Quantity *
                  </Label>
                  <Input
                    id="quantity"
                    placeholder="0"
                    value={formData.quantity}
                    onChange={(e) => handleInputChange('quantity', e.target.value)}
                    className="mt-1"
                  />
                </div>
                <div>
                  <Label htmlFor="unitPrice" className="text-sm font-medium text-gray-700">
                    Unit Price *
                  </Label>
                  <div className="mt-1 relative">
                    <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500">$</span>
                    <Input
                      id="unitPrice"
                      placeholder="0.00"
                      value={formData.unitPrice}
                      onChange={(e) => handleInputChange('unitPrice', e.target.value)}
                      className="pl-8"
                    />
                  </div>
                </div>
              </div>

              {/* Manufacturing Date and Expiry Date Row */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="manufacturingDate" className="text-sm font-medium text-gray-700">
                    Manufacturing Date
                  </Label>
                  <Input
                    id="manufacturingDate"
                    type="date"
                    value={formData.manufacturingDate}
                    onChange={(e) => handleInputChange('manufacturingDate', e.target.value)}
                    className="mt-1"
                  />
                </div>
                <div>
                  <Label htmlFor="expiryDate" className="text-sm font-medium text-gray-700">
                    Expiry Date *
                  </Label>
                  <Input
                    id="expiryDate"
                    type="date"
                    value={formData.expiryDate}
                    onChange={(e) => handleInputChange('expiryDate', e.target.value)}
                    className="mt-1"
                  />
                </div>
              </div>

              {/* Description */}
              <div>
                <Label htmlFor="description" className="text-sm font-medium text-gray-700">
                  Description
                </Label>
                <textarea
                  id="description"
                  placeholder="Enter product description..."
                  rows={4}
                  value={formData.description}
                  onChange={(e) => handleInputChange('description', e.target.value)}
                  className="mt-1 w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
              </div>
            </div>

            {/* Right Column - Additional Info */}
            <div className="space-y-6">
              {/* Product Image Upload */}
              <div>
                <Label className="text-sm font-medium text-gray-700">Product Image</Label>
                <div className="mt-1 border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
                  <Upload className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                  <p className="text-sm text-gray-600 mb-1">Drag and drop your image here, or browse</p>
                  <p className="text-xs text-gray-400">PNG, JPG up to 10MB</p>
                </div>
              </div>

              {/* Documents */}
              <div>
                <Label className="text-sm font-medium text-gray-700">Documents</Label>
                <div className="mt-2 space-y-2">
                  {documents.map((doc, index) => (
                    <div key={index} className="flex items-center justify-between p-2 bg-gray-50 rounded border">
                      <div className="flex items-center space-x-2">
                        <FileText className="w-4 h-4 text-gray-500" />
                        <span className="text-sm text-gray-700">{doc.name}</span>
                      </div>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleRemoveDocument(index)}
                      >
                        <X className="w-4 h-4 text-gray-500" />
                      </Button>
                    </div>
                  ))}
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={handleAddDocument}
                    className="w-full mt-2"
                  >
                    <Plus className="w-4 h-4 mr-2" />
                    Add Document
                  </Button>
                </div>
              </div>

              {/* Storage Requirements */}
              <div>
                <Label className="text-sm font-medium text-gray-700">Storage Requirements</Label>
                <div className="mt-2 space-y-3">
                  <div className="flex items-center space-x-2">
                    <Checkbox
                      id="refrigeration"
                      checked={formData.requiresRefrigeration}
                      onCheckedChange={(checked) => handleInputChange('requiresRefrigeration', checked as boolean)}
                    />
                    <Label htmlFor="refrigeration" className="text-sm text-gray-700">
                      Requires Refrigeration
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox
                      id="controlled"
                      checked={formData.controlledSubstance}
                      onCheckedChange={(checked) => handleInputChange('controlledSubstance', checked as boolean)}
                    />
                    <Label htmlFor="controlled" className="text-sm text-gray-700">
                      Controlled Substance
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox
                      id="prescription"
                      checked={formData.prescriptionRequired}
                      onCheckedChange={(checked) => handleInputChange('prescriptionRequired', checked as boolean)}
                    />
                    <Label htmlFor="prescription" className="text-sm text-gray-700">
                      Prescription Required
                    </Label>
                  </div>
                </div>
              </div>

              {/* Low Stock Threshold */}
              <div>
                <Label htmlFor="lowStockThreshold" className="text-sm font-medium text-gray-700">
                  Low Stock Threshold
                </Label>
                <Input
                  id="lowStockThreshold"
                  placeholder="10"
                  value={formData.lowStockThreshold}
                  onChange={(e) => handleInputChange('lowStockThreshold', e.target.value)}
                  className="mt-1"
                />
                <p className="text-xs text-gray-500 mt-1">Alert when stock falls below this level</p>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex justify-end space-x-3 pt-6 border-t">
            <Button variant="outline" onClick={handleCancel}>
              Cancel
            </Button>
            <Button variant="outline" onClick={handleSaveAsDraft}>
              Save as Draft
            </Button>
            <Button onClick={handleAddProduct} className="bg-gray-900 hover:bg-gray-800">
              Add Product
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default NewProduct;


/***************************************************************************** */
/***************************************************************************** */
/***************************************************************************** */
/***************************************************************************** */
/***************************************************************************** */
/***************************************************************************** */
/***************************************************************************** */
// 'use client';

// import { useState } from 'react';
// import { useNavigate } from 'react-router-dom';
// import {
//   Card,
//   CardContent,
//   CardDescription,
//   CardHeader,
//   CardTitle
// } from '@/components/ui/card';
// import { Button } from '@/components/ui/button';
// import { Input } from '@/components/ui/input';
// import { Label } from '@/components/ui/label';
// import {
//   Select,
//   SelectContent,
//   SelectItem,
//   SelectTrigger,
//   SelectValue
// } from '@/components/ui/select';
// import { Textarea } from '@/components/ui/textarea';
// import {
//   Form,
//   FormControl,
//   FormDescription,
//   FormField,
//   FormItem,
//   FormLabel,
//   FormMessage
// } from '@/components/ui/form';
// import {
//   Dialog,
//   DialogContent,
//   DialogDescription,
//   DialogHeader,
//   DialogTitle
// } from '@/components/ui/dialog';
// import { useForm } from 'react-hook-form';
// import { zodResolver } from '@hookform/resolvers/zod';
// import { z } from 'zod';
// import {
//   Package,
//   Upload,
//   X,
//   FileText,
//   Image as ImageIcon,
//   Save,
//   ArrowLeft,
//   Plus,
// } from 'lucide-react';

// // TypeScript interfaces
// interface Category {
//   id: string;
//   name: string;
//   description: string;
// }

// interface Supplier {
//   id: string;
//   name: string;
//   contactPerson: string;
//   email: string;
// }

// interface UploadedFile {
//   id: string;
//   name: string;
//   type: 'image' | 'document';
//   size: number;
//   url: string;
// }

// // Validation schema
// const productFormSchema = z.object({
//   productName: z.string().min(1, 'Product name is required'),
//   genericName: z.string().min(1, 'Generic name is required'),
//   description: z.string().optional(),
//   categoryId: z.string().min(1, 'Category is required'),
//   supplierId: z.string().min(1, 'Supplier is required'),
//   initialQuantity: z.number().min(0, 'Quantity cannot be negative'),
//   unit: z.string().min(1, 'Unit is required'),
//   minimumStockLevel: z.number().min(0, 'Minimum stock level cannot be negative'),
//   costPrice: z.number().min(0, 'Cost price cannot be negative').optional(),
//   sellingPrice: z.number().min(0, 'Selling price cannot be negative').optional(),
//   storageLocation: z.string().min(1, 'Storage location is required'),
//   expiryDate: z.string().min(1, 'Expiry date is required'),
// });

// type ProductFormValues = z.infer<typeof productFormSchema>;

// // Mock data - replace with API calls
// const categories: Category[] = [
//   { id: '1', name: 'Analgesics', description: 'Pain relief medications' },
//   { id: '2', name: 'Antibiotics', description: 'Anti-bacterial medications' },
//   { id: '3', name: 'Antihypertensives', description: 'Blood pressure medications' },
//   { id: '4', name: 'Vitamins', description: 'Nutritional supplements' },
//   { id: '5', name: 'Antidiabetics', description: 'Diabetes medications' },
// ];

// const suppliers: Supplier[] = [
//   { id: '1', name: 'MedSupply Co.', contactPerson: 'John Smith', email: 'john@medsupply.com' },
//   { id: '2', name: 'PharmaDistributors', contactPerson: 'Maria Garcia', email: 'maria@pharmadist.com' },
//   { id: '3', name: 'Global Medical', contactPerson: 'David Chen', email: 'david@globalmed.com' },
// ];

// const units = ['Tablets', 'Capsules', 'Bottles', 'Units', 'Boxes', 'Packs', 'Vials', 'Syringes'];

// export default function AddProductPage() {
//   const navigate = useNavigate();
//   const [uploadedFiles, setUploadedFiles] = useState<UploadedFile[]>([]);
//   const [isDragOver, setIsDragOver] = useState(false);
//   const [isSubmitting, setIsSubmitting] = useState(false);
//   const [showSuccessDialog, setShowSuccessDialog] = useState(false);

//   const form = useForm<ProductFormValues>({
//     resolver: zodResolver(productFormSchema),
//     defaultValues: {
//       productName: '',
//       genericName: '',
//       description: '',
//       initialQuantity: 0,
//       minimumStockLevel: 0,
//       costPrice: 0,
//       sellingPrice: 0,
//       storageLocation: '',
//       expiryDate: '',
//     },
//   });

//   // Handle file upload
//   const handleFileUpload = (files: FileList) => {
//     const newFiles: UploadedFile[] = Array.from(files).map(file => ({
//       id: Math.random().toString(36).substr(2, 9),
//       name: file.name,
//       type: file.type.startsWith('image/') ? 'image' : 'document',
//       size: file.size,
//       url: URL.createObjectURL(file),
//     }));

//     setUploadedFiles(prev => [...prev, ...newFiles]);
//   };

//   const handleDrop = (e: React.DragEvent) => {
//     e.preventDefault();
//     setIsDragOver(false);
//     if (e.dataTransfer.files) {
//       handleFileUpload(e.dataTransfer.files);
//     }
//   };

//   const handleDragOver = (e: React.DragEvent) => {
//     e.preventDefault();
//     setIsDragOver(true);
//   };

//   const handleDragLeave = (e: React.DragEvent) => {
//     e.preventDefault();
//     setIsDragOver(false);
//   };

//   const removeFile = (fileId: string) => {
//     setUploadedFiles(prev => prev.filter(file => file.id !== fileId));
//   };

//   const onSubmit = async (data: ProductFormValues) => {
//     setIsSubmitting(true);

//     try {
//       // Simulate API call
//       await new Promise(resolve => setTimeout(resolve, 2000));

//       // Here you would send the data to your API
//       const productData = {
//         ...data,
//         uploadedFiles,
//         createdAt: new Date().toISOString(),
//         status: 'active' as const,
//       };

//       console.log('Submitting product:', productData);
//       setShowSuccessDialog(true);

//     } catch (error) {
//       console.error('Error submitting product:', error);
//     } finally {
//       setIsSubmitting(false);
//     }
//   };

//   const handleAddAnother = () => {
//     form.reset();
//     setUploadedFiles([]);
//     setShowSuccessDialog(false);
//   };

//   const handleGoToInventory = () => {
//     navigate('/stock-management');
//   };

//   return (
//     <div className="space-y-6 p-6 flex-1 bg-white">
//       {/* Header */}
//       <div className="flex justify-between items-center space-x-4">
//         <div>
//           <h1 className="text-3xl font-bold tracking-tight">Add New Product</h1>
//           <p className="text-muted-foreground">
//             Register a new medication in your inventory system
//           </p>
//         </div>
//         <Button variant="outline" size="sm" onClick={() => navigate(-1)}>
//           <ArrowLeft className="w-4 h-4 mr-2" />
//           Back
//         </Button>
//       </div>

//       <Form {...form}>
//         <form onSubmit={form.handleSubmit(onSubmit)}>
//           <div className='grid grid-rows-2 gap-6'>
//             <div className='row-span-1 grid grid-cols-2 gap-6 h-96'>
//               {/* Basic Information Card */}
//               <Card>
//                 <CardHeader>
//                   <CardTitle className="flex items-center space-x-2">
//                     <Package className="w-5 h-5" />
//                     <span>Basic Information</span>
//                   </CardTitle>
//                   <CardDescription>
//                     Enter the fundamental details about the medication
//                   </CardDescription>
//                 </CardHeader>
//                 <CardContent className="space-y-6">
//                   <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//                     <FormField
//                       control={form.control}
//                       name="productName"
//                       render={({ field }) => (
//                         <FormItem>
//                           <FormLabel>Product Name (Brand Name) *</FormLabel>
//                           <FormControl>
//                             <Input placeholder="e.g., Tylenol" {...field} />
//                           </FormControl>
//                           <FormMessage />
//                         </FormItem>
//                       )}
//                     />

//                     <FormField
//                       control={form.control}
//                       name="genericName"
//                       render={({ field }) => (
//                         <FormItem>
//                           <FormLabel>Generic Name *</FormLabel>
//                           <FormControl>
//                             <Input placeholder="e.g., Acetaminophen" {...field} />
//                           </FormControl>
//                           <FormMessage />
//                         </FormItem>
//                       )}
//                     />
//                   </div>

//                   <FormField
//                     control={form.control}
//                     name="description"
//                     render={({ field }) => (
//                       <FormItem>
//                         <FormLabel>Description</FormLabel>
//                         <FormControl>
//                           <Textarea
//                             placeholder="Product description, dosage instructions, etc."
//                             className="min-h-[100px]"
//                             {...field}
//                           />
//                         </FormControl>
//                         <FormDescription>
//                           Include any important notes about usage, contraindications, or special handling.
//                         </FormDescription>
//                         <FormMessage />
//                       </FormItem>
//                     )}
//                   />
//                 </CardContent>
//               </Card>
//               {/* Media & Documents Card */}
//               <Card>
//                 <CardHeader>
//                   <CardTitle>Media & Documents</CardTitle>
//                   <CardDescription>
//                     Upload product images or documentation (optional)
//                   </CardDescription>
//                 </CardHeader>
//                 <CardContent>
//                   <div
//                     className={`border-2 border-dashed rounded-lg p-8 text-center cursor-pointer transition-colors ${isDragOver
//                       ? 'border-primary bg-primary/5'
//                       : 'border-muted-foreground/25 hover:border-muted-foreground/50'
//                       }`}
//                     onDrop={handleDrop}
//                     onDragOver={handleDragOver}
//                     onDragLeave={handleDragLeave}
//                     onClick={() => document.getElementById('file-upload')?.click()}
//                   >
//                     <Upload className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
//                     <div className="space-y-2">
//                       <p className="font-medium">Drag and drop files here or click to browse</p>
//                       <p className="text-sm text-muted-foreground">
//                         Supports images (JPG, PNG) and documents (PDF, DOC)
//                       </p>
//                     </div>
//                     <Input
//                       id="file-upload"
//                       type="file"
//                       multiple
//                       accept="image/*,.pdf,.doc,.docx"
//                       className="hidden"
//                       onChange={(e) => e.target.files && handleFileUpload(e.target.files)}
//                     />
//                   </div>

//                   {/* Uploaded files preview */}
//                   {uploadedFiles.length > 0 && (
//                     <div className="mt-6">
//                       <Label>Uploaded Files ({uploadedFiles.length})</Label>
//                       <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mt-2">
//                         {uploadedFiles.map((file) => (
//                           <div key={file.id} className="flex items-center space-x-3 p-3 border rounded-lg">
//                             <div className="flex-shrink-0">
//                               {file.type === 'image' ? (
//                                 <ImageIcon className="w-8 h-8 text-blue-500" />
//                               ) : (
//                                 <FileText className="w-8 h-8 text-green-500" />
//                               )}
//                             </div>
//                             <div className="flex-1 min-w-0">
//                               <p className="text-sm font-medium truncate">{file.name}</p>
//                               <p className="text-xs text-muted-foreground">
//                                 {(file.size / 1024).toFixed(1)} KB
//                               </p>
//                             </div>
//                             <Button
//                               variant="ghost"
//                               size="sm"
//                               onClick={(e) => {
//                                 e.stopPropagation();
//                                 removeFile(file.id);
//                               }}
//                             >
//                               <X className="w-4 h-4" />
//                             </Button>
//                           </div>
//                         ))}
//                       </div>
//                     </div>
//                   )}
//                 </CardContent>
//               </Card>

//             </div>
//             <div className='row-span-2 space-y-6'>
//               {/* Categorization Card */}
//               <Card>
//                 <CardHeader>
//                   <CardTitle>Categorization</CardTitle>
//                   <CardDescription>
//                     Organize the product for better inventory management
//                   </CardDescription>
//                 </CardHeader>
//                 <CardContent>
//                   <div className="space-y-6 grid grid-cols-2 gap-10 ">
//                     <div className="flex flex-col gap-4 mt-6">
//                       <FormField
//                         control={form.control}
//                         name="categoryId"
//                         render={({ field }) => (
//                           <FormItem>
//                             <FormLabel>Category *</FormLabel>
//                             <Select onValueChange={field.onChange} defaultValue={field.value}>
//                               <FormControl>
//                                 <SelectTrigger>
//                                   <SelectValue placeholder="Select Category" />
//                                 </SelectTrigger>
//                               </FormControl>
//                               <SelectContent>
//                                 {categories.map((category) => (
//                                   <SelectItem key={category.id} value={category.id}>
//                                     {category.name}
//                                   </SelectItem>
//                                 ))}
//                               </SelectContent>
//                             </Select>
//                             <FormMessage />
//                           </FormItem>
//                         )}
//                       />

//                       <FormField
//                         control={form.control}
//                         name="supplierId"
//                         render={({ field }) => (
//                           <FormItem>
//                             <FormLabel>Supplier *</FormLabel>
//                             <Select onValueChange={field.onChange} defaultValue={field.value}>
//                               <FormControl>
//                                 <SelectTrigger>
//                                   <SelectValue placeholder="Select Supplier" />
//                                 </SelectTrigger>
//                               </FormControl>
//                               <SelectContent>
//                                 {suppliers.map((supplier) => (
//                                   <SelectItem key={supplier.id} value={supplier.id}>
//                                     {supplier.name}
//                                   </SelectItem>
//                                 ))}
//                               </SelectContent>
//                             </Select>
//                             <FormMessage />
//                           </FormItem>
//                         )}
//                       />
//                        <FormField
//                       control={form.control}
//                       name="expiryDate"
//                       render={({ field }) => (
//                         <FormItem>
//                           <FormLabel>Expiry Date *</FormLabel>
//                           <FormControl>
//                             <Input
//                               type="date"
//                               {...field}
//                             />
//                           </FormControl>
//                           <FormMessage />
//                         </FormItem>
//                       )}
//                     />
//                     </div>
//                     {/* Stock Details Card */}
//                     <div className="flex flex-col gap-4">
//                       <FormField
//                         control={form.control}
//                         name="initialQuantity"
//                         render={({ field }) => (
//                           <FormItem>
//                             <FormLabel>Initial Quantity *</FormLabel>
//                             <FormControl>
//                               <Input
//                                 type="number"
//                                 min="0"
//                                 placeholder="100"
//                                 {...field}
//                                 onChange={e => field.onChange(parseInt(e.target.value) || 0)}
//                               />
//                             </FormControl>
//                             <FormMessage />
//                           </FormItem>
//                         )}
//                       />

//                       <FormField
//                         control={form.control}
//                         name="unit"
//                         render={({ field }) => (
//                           <FormItem>
//                             <FormLabel>Unit *</FormLabel>
//                             <Select onValueChange={field.onChange} defaultValue={field.value}>
//                               <FormControl>
//                                 <SelectTrigger>
//                                   <SelectValue placeholder="Tablets" />
//                                 </SelectTrigger>
//                               </FormControl>
//                               <SelectContent>
//                                 {units.map((unit) => (
//                                   <SelectItem key={unit} value={unit}>
//                                     {unit}
//                                   </SelectItem>
//                                 ))}
//                               </SelectContent>
//                             </Select>
//                             <FormMessage />
//                           </FormItem>
//                         )}
//                       />

//                       <FormField
//                         control={form.control}
//                         name="minimumStockLevel"
//                         render={({ field }) => (
//                           <FormItem>
//                             <FormLabel>Minimum Stock Level *</FormLabel>
//                             <FormControl>
//                               <Input
//                                 type="number"
//                                 min="0"
//                                 placeholder="20"
//                                 {...field}
//                                 onChange={e => field.onChange(parseInt(e.target.value) || 0)}
//                               />
//                             </FormControl>
//                             <FormDescription>
//                               Alert when stock falls below this level
//                             </FormDescription>
//                             <FormMessage />
//                           </FormItem>
//                         )}
//                       />
//                     </div>
//                   </div>
//                 </CardContent>
//               </Card>
//             </div>

//           </div>





//           {/* Form Actions */}
//           <div className="flex justify-end space-x-4 pt-6">
//             <Button
//               type="button"
//               variant="outline"
//               onClick={() => navigate(-1)}
//               disabled={isSubmitting}
//             >
//               Cancel
//             </Button>
//             <Button type="submit" disabled={isSubmitting}>
//               <Save className="w-4 h-4 mr-2" />
//               {isSubmitting ? 'Saving...' : 'Save Product'}
//             </Button>
//           </div>
//         </form>
//       </Form>

//       {/* Success Dialog */}
//       <Dialog open={showSuccessDialog} onOpenChange={setShowSuccessDialog}>
//         <DialogContent>
//           <DialogHeader>
//             <DialogTitle className="flex items-center space-x-2 text-green-600">
//               <Package className="w-5 h-5" />
//               <span>Product Added Successfully!</span>
//             </DialogTitle>
//             <DialogDescription>
//               The new medication has been registered in the inventory system.
//             </DialogDescription>
//           </DialogHeader>
//           <div className="flex justify-end space-x-3 pt-4">
//             <Button variant="outline" onClick={handleAddAnother}>
//               <Plus className="w-4 h-4 mr-2" />
//               Add Another Product
//             </Button>
//             <Button onClick={handleGoToInventory}>
//               View Inventory
//             </Button>
//           </div>
//         </DialogContent>
//       </Dialog>
//     </div>
//   );
// }