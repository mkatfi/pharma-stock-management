import React, { useState } from 'react';
import { Edit2, Trash2, MoreHorizontal, Eye } from 'lucide-react';

const CategoriesManagement = () => {
  const [categories, setCategories] = useState([
    {
      id: 1,
      name: 'Antibiotics',
      description: 'Bacterial infection treatments',
      productCount: 156,
      status: 'Active',
      icon: '💊'
    },
    {
      id: 2,
      name: 'Pain Relief',
      description: 'Analgesics and anti-inflammatory medications',
      productCount: 89,
      status: 'Active',
      icon: '❤️'
    },
    {
      id: 3,
      name: 'Vitamins & Supplements',
      description: 'Nutritional supplements and vitamins',
      productCount: 234,
      status: 'Active',
      icon: '🌿'
    },
    {
      id: 4,
      name: 'Mental Health',
      description: 'Psychiatric and neurological medications',
      productCount: 67,
      status: 'Active',
      icon: '🧠'
    }
  ]);

  const [formData, setFormData] = useState({
    name: '',
    description: '',
    icon: '💊'
  });

  const [editingCategory, setEditingCategory] = useState(null);
  const [activeDropdown, setActiveDropdown] = useState(null);

  const iconOptions = [
    { value: '💊', label: '💊 Pills' },
    { value: '❤️', label: '❤️ Heart' },
    { value: '🌿', label: '🌿 Natural' },
    { value: '🧠', label: '🧠 Mental Health' },
    { value: '🩹', label: '🩹 First Aid' },
    { value: '💉', label: '💉 Injection' },
    { value: '🔬', label: '🔬 Lab' },
    { value: '⚕️', label: '⚕️ Medical' }
  ];

  const handleSubmit = () => {
    if (!formData.name.trim()) return;
    
    if (editingCategory) {
      setCategories(categories.map(cat => 
        cat.id === editingCategory.id 
          ? { ...cat, ...formData }
          : cat
      ));
      setEditingCategory(null);
    } else {
      const newCategory = {
        id: Date.now(),
        ...formData,
        productCount: 0,
        status: 'Active'
      };
      setCategories([...categories, newCategory]);
    }
    setFormData({ name: '', description: '', icon: '💊' });
  };

  const startEdit = (category) => {
    setEditingCategory(category);
    setFormData({
      name: category.name,
      description: category.description,
      icon: category.icon
    });
    setActiveDropdown(null);
  };

  const cancelEdit = () => {
    setEditingCategory(null);
    setFormData({ name: '', description: '', icon: '💊' });
  };

  const handleDelete = (categoryId) => {
    setCategories(categories.filter(c => c.id !== categoryId));
    setActiveDropdown(null);
  };

  return (
    <div className="p-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Category Management</h1>
          <p className="text-gray-600 mt-1">Organize products into logical groups for better inventory management</p>
        </div>
        <button className="bg-slate-600 hover:bg-slate-700 text-white px-4 py-2 rounded-lg flex items-center gap-2 transition-colors">
          + Add Category
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Categories List */}
        <div className="lg:col-span-2 space-y-4">
          {categories.map((category) => (
            <div key={category.id} className="bg-white border border-gray-200 rounded-lg p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="text-2xl">{category.icon}</div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-900">{category.name}</h3>
                    <p className="text-sm text-gray-600">{category.description}</p>
                    <div className="flex items-center gap-4 mt-1">
                      <span className="text-sm text-gray-500">{category.productCount} products</span>
                      <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
                        category.status === 'Active' 
                          ? 'bg-green-100 text-green-800' 
                          : 'bg-gray-100 text-gray-800'
                      }`}>
                        {category.status}
                      </span>
                    </div>
                  </div>
                </div>
                
                <div className="flex items-center gap-2">
                  <button className="p-1 text-gray-400 hover:text-blue-600 transition-colors">
                    <Edit2 className="w-4 h-4" />
                  </button>
                  <button className="p-1 text-gray-400 hover:text-gray-600 transition-colors">
                    <Eye className="w-4 h-4" />
                  </button>
                  <div className="relative">
                    <button 
                      onClick={() => setActiveDropdown(activeDropdown === category.id ? null : category.id)}
                      className="p-1 text-gray-400 hover:text-gray-600 transition-colors"
                    >
                      <MoreHorizontal className="w-4 h-4" />
                    </button>
                    
                    {activeDropdown === category.id && (
                      <div className="absolute right-0 top-8 bg-white border border-gray-200 rounded-md shadow-lg py-1 z-10 min-w-32">
                        <button 
                          onClick={() => startEdit(category)}
                          className="w-full text-left px-3 py-2 text-sm text-gray-700 hover:bg-gray-50 flex items-center gap-2"
                        >
                          <Edit2 className="w-3 h-3" />
                          Edit
                        </button>
                        <button 
                          onClick={() => handleDelete(category.id)}
                          className="w-full text-left px-3 py-2 text-sm text-red-600 hover:bg-gray-50 flex items-center gap-2"
                        >
                          <Trash2 className="w-3 h-3" />
                          Delete
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Add/Edit Form */}
        <div className="bg-gray-50 rounded-lg p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">
            {editingCategory ? 'Edit Category' : 'Add New Category'}
          </h2>
          
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Category Name *
              </label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="Enter category name"
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Description
              </label>
              <textarea
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                placeholder="Enter category description"
                rows="4"
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm resize-none"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Icon
              </label>
              <select
                value={formData.icon}
                onChange={(e) => setFormData({ ...formData, icon: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
              >
                {iconOptions.map(option => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="pt-2">
              <button
                onClick={handleSubmit}
                disabled={!formData.name.trim()}
                className="w-full bg-slate-600 hover:bg-slate-700 disabled:bg-gray-300 disabled:cursor-not-allowed text-white py-2 rounded-md transition-colors text-sm font-medium"
              >
                {editingCategory ? 'Update Category' : 'Create Category'}
              </button>
              
              {editingCategory && (
                <button
                  onClick={cancelEdit}
                  className="w-full mt-2 bg-gray-500 hover:bg-gray-600 text-white py-2 rounded-md transition-colors text-sm font-medium"
                >
                  Cancel
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Click outside to close dropdown */}
      {activeDropdown && (
        <div 
          className="fixed inset-0 z-0" 
          onClick={() => setActiveDropdown(null)}
        />
      )}
    </div>
  );
};

export default CategoriesManagement;