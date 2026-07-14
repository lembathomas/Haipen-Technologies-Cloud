import React, { useState } from 'react';
import { Search, ShoppingCart, CreditCard, Banknote, Trash2, Plus, Minus, Tag, Coffee, Package, Grid, CupSoda, Monitor } from 'lucide-react';

export default function PosTerminal() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [cart, setCart] = useState<{ id: number; name: string; price: number; qty: number; category: string }[]>([
    { id: 1, name: 'Premium Coffee Roast', price: 14.99, qty: 1, category: 'Coffee' },
  ]);

  const categories = [
    { name: 'All', icon: Grid },
    { name: 'Coffee', icon: Coffee },
    { name: 'Accessories', icon: Package },
    { name: 'Equipment', icon: Monitor },
    { name: 'Extras', icon: CupSoda },
  ];

  const products = [
    { id: 1, name: 'Premium Coffee Roast', price: 14.99, category: 'Coffee', color: 'bg-amber-100 text-amber-700' },
    { id: 2, name: 'Ceramic Mug', price: 9.50, category: 'Accessories', color: 'bg-blue-100 text-blue-700' },
    { id: 3, name: 'Espresso Maker', price: 199.99, category: 'Equipment', color: 'bg-gray-100 text-gray-700' },
    { id: 4, name: 'Filter Paper (100x)', price: 4.99, category: 'Accessories', color: 'bg-blue-100 text-blue-700' },
    { id: 5, name: 'Vanilla Syrup', price: 8.50, category: 'Extras', color: 'bg-yellow-100 text-yellow-700' },
    { id: 6, name: 'Caramel Syrup', price: 8.50, category: 'Extras', color: 'bg-orange-100 text-orange-700' },
    { id: 7, name: 'Cold Brew Blend', price: 16.99, category: 'Coffee', color: 'bg-amber-100 text-amber-700' },
    { id: 8, name: 'Digital Scale', price: 29.99, category: 'Equipment', color: 'bg-gray-100 text-gray-700' },
    { id: 9, name: 'Travel Tumbler', price: 24.00, category: 'Accessories', color: 'bg-blue-100 text-blue-700' },
  ];

  const filteredProducts = activeCategory === 'All' 
    ? products 
    : products.filter(p => p.category === activeCategory);

  const subtotal = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
  const tax = subtotal * 0.08; // 8% tax
  const total = subtotal + tax;

  const addToCart = (product: any) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => item.id === product.id ? { ...item, qty: item.qty + 1 } : item);
      }
      return [...prev, { ...product, qty: 1 }];
    });
  };

  const updateQty = (id: number, delta: number) => {
    setCart(prev => prev.map(item => {
      if (item.id === id) {
        const newQty = Math.max(0, item.qty + delta);
        return { ...item, qty: newQty };
      }
      return item;
    }).filter(item => item.qty > 0));
  };

  const clearCart = () => {
    if(window.confirm('Are you sure you want to clear the cart?')) {
      setCart([]);
    }
  };

  return (
    <div className="h-[calc(100vh-8rem)] flex flex-col md:flex-row gap-6 bg-gray-50/50 p-2 rounded-2xl">
      {/* Product Catalog */}
      <div className="flex-1 flex flex-col h-full overflow-hidden bg-white border border-gray-200 rounded-2xl shadow-sm">
        {/* Search Header */}
        <div className="p-4 border-b border-gray-200 bg-white flex flex-col sm:flex-row gap-4 items-center justify-between">
          <div className="relative flex-1 w-full max-w-lg">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search className="h-5 w-5 text-gray-400" />
            </div>
            <input
              type="text"
              className="block w-full pl-10 pr-3 py-3 border border-gray-200 rounded-xl leading-5 bg-gray-50 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent focus:bg-white transition-all sm:text-sm"
              placeholder="Search products or scan barcode..."
            />
          </div>
          <div className="flex items-center text-sm font-medium text-gray-500">
            {filteredProducts.length} Products Found
          </div>
        </div>

        {/* Categories row */}
        <div className="flex overflow-x-auto p-4 gap-3 bg-gray-50/50 border-b border-gray-100 no-scrollbar">
          {categories.map(cat => (
            <button
              key={cat.name}
              onClick={() => setActiveCategory(cat.name)}
              className={`flex items-center flex-shrink-0 px-4 py-2.5 rounded-xl text-sm font-medium transition-all ${
                activeCategory === cat.name 
                ? 'bg-blue-600 text-white shadow-md' 
                : 'bg-white text-gray-600 border border-gray-200 hover:border-gray-300 hover:bg-gray-50'
              }`}
            >
              <cat.icon className={`h-4 w-4 mr-2 ${activeCategory === cat.name ? 'text-blue-100' : 'text-gray-400'}`} />
              {cat.name}
            </button>
          ))}
        </div>

        {/* Products Grid */}
        <div className="flex-1 overflow-y-auto p-4 bg-gray-50/30">
          <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4">
            {filteredProducts.map((product) => (
              <button 
                key={product.id} 
                onClick={() => addToCart(product)}
                className="flex flex-col text-left border border-gray-200 rounded-2xl p-4 hover:border-blue-500 hover:shadow-lg hover:-translate-y-0.5 transition-all bg-white group active:scale-95"
              >
                <div className={`w-full aspect-square rounded-xl mb-4 flex items-center justify-center ${product.color}`}>
                  <span className="font-bold text-2xl opacity-50">{product.name.charAt(0)}</span>
                </div>
                <h4 className="text-sm font-semibold text-gray-900 line-clamp-2 leading-tight flex-1">{product.name}</h4>
                <div className="flex items-center justify-between mt-3 w-full">
                  <p className="text-base font-bold text-blue-600">${product.price.toFixed(2)}</p>
                  <div className="h-8 w-8 rounded-full bg-gray-50 flex items-center justify-center group-hover:bg-blue-50 group-hover:text-blue-600 text-gray-400 transition-colors">
                    <Plus className="h-4 w-4" />
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Cart & Payment Pane */}
      <div className="w-full md:w-[400px] flex flex-col h-full bg-white border border-gray-200 rounded-2xl shadow-sm">
        <div className="px-5 py-4 border-b border-gray-200 flex justify-between items-center">
          <h2 className="text-lg font-bold text-gray-900 flex items-center">
            <ShoppingCart className="h-5 w-5 mr-2 text-blue-600" />
            Current Order
          </h2>
          <div className="flex items-center space-x-2">
            <span className="text-xs font-bold bg-blue-100 text-blue-800 px-2.5 py-1 rounded-full">
              {cart.reduce((sum, item) => sum + item.qty, 0)} Items
            </span>
            <button 
              onClick={clearCart}
              disabled={cart.length === 0}
              className="p-1.5 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors disabled:opacity-50"
            >
              <Trash2 className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-2">
          {cart.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-gray-400">
              <div className="w-24 h-24 mb-4 rounded-full bg-gray-50 flex items-center justify-center">
                <ShoppingCart className="h-10 w-10 text-gray-300" />
              </div>
              <p className="text-sm font-medium">Your cart is empty</p>
              <p className="text-xs mt-1">Add products to start an order</p>
            </div>
          ) : (
            <div className="space-y-2">
              {cart.map((item) => (
                <div key={item.id} className="flex flex-col p-3 hover:bg-gray-50 rounded-xl transition-colors border border-transparent hover:border-gray-100">
                  <div className="flex items-start justify-between">
                    <div className="flex-1 pr-4">
                      <h4 className="text-sm font-bold text-gray-900">{item.name}</h4>
                      <p className="text-xs text-gray-500 mt-1">${item.price.toFixed(2)} each</p>
                    </div>
                    <p className="text-sm font-bold text-gray-900">${(item.price * item.qty).toFixed(2)}</p>
                  </div>
                  <div className="flex items-center justify-between mt-3">
                    <button className="text-xs font-medium text-blue-600 hover:text-blue-800 flex items-center">
                      <Tag className="h-3 w-3 mr-1" /> Add Discount
                    </button>
                    <div className="flex items-center space-x-1 bg-gray-100 p-1 rounded-lg">
                      <button 
                        onClick={() => updateQty(item.id, -1)}
                        className="p-1.5 bg-white hover:bg-gray-50 text-gray-600 rounded-md shadow-sm transition-colors"
                      >
                        <Minus className="h-3 w-3" />
                      </button>
                      <span className="text-sm font-bold w-8 text-center text-gray-900">{item.qty}</span>
                      <button 
                        onClick={() => updateQty(item.id, 1)}
                        className="p-1.5 bg-white hover:bg-gray-50 text-gray-600 rounded-md shadow-sm transition-colors"
                      >
                        <Plus className="h-3 w-3" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="border-t border-gray-200 bg-white p-5 rounded-b-2xl">
          <div className="space-y-3 mb-5">
            <div className="flex justify-between text-sm text-gray-500 font-medium">
              <span>Subtotal</span>
              <span className="text-gray-900">${subtotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-sm text-gray-500 font-medium">
              <span>Tax (8%)</span>
              <span className="text-gray-900">${tax.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-xl font-black text-gray-900 pt-3 border-t border-dashed border-gray-200">
              <span>Total</span>
              <span>${total.toFixed(2)}</span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 mb-3">
            <button className="flex flex-col items-center justify-center py-4 px-2 border-2 border-gray-200 rounded-xl hover:border-blue-500 hover:bg-blue-50 text-gray-600 hover:text-blue-700 transition-all group">
              <CreditCard className="h-6 w-6 mb-2 group-hover:scale-110 transition-transform" />
              <span className="text-sm font-bold">Card</span>
            </button>
            <button className="flex flex-col items-center justify-center py-4 px-2 border-2 border-gray-200 rounded-xl hover:border-blue-500 hover:bg-blue-50 text-gray-600 hover:text-blue-700 transition-all group">
              <Banknote className="h-6 w-6 mb-2 group-hover:scale-110 transition-transform" />
              <span className="text-sm font-bold">Cash</span>
            </button>
          </div>
          <button 
            disabled={cart.length === 0}
            className="w-full flex items-center justify-center py-4 px-4 rounded-xl shadow-lg shadow-blue-500/30 text-base font-bold text-white bg-blue-600 hover:bg-blue-700 hover:shadow-xl hover:shadow-blue-500/40 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50 disabled:shadow-none transition-all active:scale-95"
          >
            Charge ${total.toFixed(2)}
          </button>
        </div>
      </div>
    </div>
  );
}
