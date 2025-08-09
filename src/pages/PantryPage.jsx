import React, { useState } from 'react'
import { Plus, Search, Package, Calendar, Trash2, Edit3 } from 'lucide-react'

const PantryPage = () => {
  const [pantryItems, setPantryItems] = useState([
    { id: 1, itemName: 'Olive Oil', quantity: 1, unit: 'bottle', expiryDate: '2024-12-31', category: 'Oils' },
    { id: 2, itemName: 'Garlic', quantity: 6, unit: 'cloves', expiryDate: '2024-02-15', category: 'Vegetables' },
    { id: 3, itemName: 'Onion', quantity: 3, unit: 'pieces', expiryDate: '2024-02-20', category: 'Vegetables' },
    { id: 4, itemName: 'Rice', quantity: 2, unit: 'kg', expiryDate: '2025-01-15', category: 'Grains' },
    { id: 5, itemName: 'Chicken Breast', quantity: 800, unit: 'g', expiryDate: '2024-02-10', category: 'Protein' },
    { id: 6, itemName: 'Tomatoes', quantity: 6, unit: 'pieces', expiryDate: '2024-02-12', category: 'Vegetables' },
  ])
  
  const [searchTerm, setSearchTerm] = useState('')
  const [showAddForm, setShowAddForm] = useState(false)
  const [newItem, setNewItem] = useState({
    itemName: '',
    quantity: '',
    unit: '',
    expiryDate: '',
    category: 'Vegetables'
  })

  const categories = ['Vegetables', 'Fruits', 'Protein', 'Grains', 'Dairy', 'Oils', 'Spices', 'Other']
  const units = ['pieces', 'kg', 'g', 'ml', 'l', 'cups', 'tbsp', 'tsp', 'bottle', 'can', 'package']

  const filteredItems = pantryItems.filter(item =>
    item.itemName.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const categorizedItems = categories.reduce((acc, category) => {
    acc[category] = filteredItems.filter(item => item.category === category)
    return acc
  }, {})

  const handleAddItem = (e) => {
    e.preventDefault()
    if (!newItem.itemName || !newItem.quantity || !newItem.unit) return

    const item = {
      id: Date.now(),
      ...newItem,
      quantity: parseFloat(newItem.quantity)
    }

    setPantryItems(prev => [...prev, item])
    setNewItem({
      itemName: '',
      quantity: '',
      unit: '',
      expiryDate: '',
      category: 'Vegetables'
    })
    setShowAddForm(false)
  }

  const handleDeleteItem = (id) => {
    setPantryItems(prev => prev.filter(item => item.id !== id))
  }

  const getExpiryStatus = (expiryDate) => {
    if (!expiryDate) return 'no-date'
    
    const today = new Date()
    const expiry = new Date(expiryDate)
    const daysUntilExpiry = Math.ceil((expiry - today) / (1000 * 60 * 60 * 24))
    
    if (daysUntilExpiry < 0) return 'expired'
    if (daysUntilExpiry <= 3) return 'expiring-soon'
    if (daysUntilExpiry <= 7) return 'expiring-week'
    return 'fresh'
  }

  const getExpiryColor = (status) => {
    switch (status) {
      case 'expired': return 'text-red-600 bg-red-50 border-red-200'
      case 'expiring-soon': return 'text-orange-600 bg-orange-50 border-orange-200'
      case 'expiring-week': return 'text-yellow-600 bg-yellow-50 border-yellow-200'
      case 'fresh': return 'text-green-600 bg-green-50 border-green-200'
      default: return 'text-gray-600 bg-gray-50 border-gray-200'
    }
  }

  return (
    <div className="min-h-screen bg-bg py-8">
      <div className="max-w-container mx-auto px-6">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-4xl font-bold text-gray-900 mb-2">
              Smart Pantry
            </h1>
            <p className="text-gray-600">
              Track your ingredients and get recipe suggestions based on what you have
            </p>
          </div>
          <button
            onClick={() => setShowAddForm(true)}
            className="btn-primary inline-flex items-center"
          >
            <Plus className="h-5 w-5 mr-2" />
            Add Item
          </button>
        </div>

        {/* Search and Stats */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 mb-8">
          <div className="lg:col-span-3">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
              <input
                type="text"
                placeholder="Search pantry items..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="input w-full pl-10"
              />
            </div>
          </div>
          <div className="card">
            <div className="flex items-center">
              <Package className="h-8 w-8 text-primary mr-3" />
              <div>
                <p className="text-2xl font-bold text-gray-900">{pantryItems.length}</p>
                <p className="text-sm text-gray-600">Total Items</p>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {[
            { status: 'expired', label: 'Expired', count: pantryItems.filter(item => getExpiryStatus(item.expiryDate) === 'expired').length },
            { status: 'expiring-soon', label: 'Expiring Soon', count: pantryItems.filter(item => getExpiryStatus(item.expiryDate) === 'expiring-soon').length },
            { status: 'expiring-week', label: 'This Week', count: pantryItems.filter(item => getExpiryStatus(item.expiryDate) === 'expiring-week').length },
            { status: 'fresh', label: 'Fresh', count: pantryItems.filter(item => getExpiryStatus(item.expiryDate) === 'fresh').length },
          ].map((stat) => (
            <div key={stat.status} className={`p-4 rounded-lg border ${getExpiryColor(stat.status)}`}>
              <p className="text-lg font-semibold">{stat.count}</p>
              <p className="text-sm">{stat.label}</p>
            </div>
          ))}
        </div>

        {/* Pantry Items by Category */}
        <div className="space-y-8">
          {Object.entries(categorizedItems).map(([category, items]) => (
            items.length > 0 && (
              <div key={category}>
                <h2 className="text-2xl font-semibold text-gray-900 mb-4">{category}</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {items.map((item) => {
                    const expiryStatus = getExpiryStatus(item.expiryDate)
                    return (
                      <div key={item.id} className="card">
                        <div className="flex items-start justify-between mb-3">
                          <h3 className="font-semibold text-gray-900">{item.itemName}</h3>
                          <div className="flex space-x-2">
                            <button className="text-gray-400 hover:text-gray-600">
                              <Edit3 className="h-4 w-4" />
                            </button>
                            <button
                              onClick={() => handleDeleteItem(item.id)}
                              className="text-gray-400 hover:text-red-600"
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </div>
                        </div>
                        
                        <div className="space-y-2 text-sm">
                          <div className="flex justify-between">
                            <span className="text-gray-600">Quantity:</span>
                            <span className="font-medium">{item.quantity} {item.unit}</span>
                          </div>
                          
                          {item.expiryDate && (
                            <div className="flex justify-between items-center">
                              <span className="text-gray-600">Expires:</span>
                              <span className={`px-2 py-1 rounded-full text-xs font-medium border ${getExpiryColor(expiryStatus)}`}>
                                {new Date(item.expiryDate).toLocaleDateString()}
                              </span>
                            </div>
                          )}
                        </div>
                      </div>
                    )
                  })}
                </div>
              </div>
            )
          ))}
        </div>

        {/* Add Item Modal */}
        {showAddForm && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-lg max-w-md w-full p-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-semibold text-gray-900">Add Pantry Item</h3>
                <button
                  onClick={() => setShowAddForm(false)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  ×
                </button>
              </div>

              <form onSubmit={handleAddItem} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Item Name
                  </label>
                  <input
                    type="text"
                    required
                    value={newItem.itemName}
                    onChange={(e) => setNewItem(prev => ({ ...prev, itemName: e.target.value }))}
                    className="input w-full"
                    placeholder="e.g., Tomatoes"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Quantity
                    </label>
                    <input
                      type="number"
                      required
                      min="0"
                      step="0.1"
                      value={newItem.quantity}
                      onChange={(e) => setNewItem(prev => ({ ...prev, quantity: e.target.value }))}
                      className="input w-full"
                      placeholder="2"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Unit
                    </label>
                    <select
                      required
                      value={newItem.unit}
                      onChange={(e) => setNewItem(prev => ({ ...prev, unit: e.target.value }))}
                      className="input w-full"
                    >
                      <option value="">Select unit</option>
                      {units.map(unit => (
                        <option key={unit} value={unit}>{unit}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Category
                  </label>
                  <select
                    value={newItem.category}
                    onChange={(e) => setNewItem(prev => ({ ...prev, category: e.target.value }))}
                    className="input w-full"
                  >
                    {categories.map(category => (
                      <option key={category} value={category}>{category}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Expiry Date (Optional)
                  </label>
                  <input
                    type="date"
                    value={newItem.expiryDate}
                    onChange={(e) => setNewItem(prev => ({ ...prev, expiryDate: e.target.value }))}
                    className="input w-full"
                  />
                </div>

                <div className="flex space-x-3 pt-4">
                  <button type="submit" className="btn-primary flex-1">
                    Add Item
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowAddForm(false)}
                    className="btn-secondary flex-1"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default PantryPage