import React from 'react';
import { motion } from 'motion/react';
import { ShieldAlert, Users, Package, TrendingUp, Trash2, Plus } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { Navigate } from 'react-router-dom';

export const AdminPanel: React.FC = () => {
  const { user } = useAuth();

  // Intentional Bug: Normal user can access admin panel if they know the URL
  // We'll add a "soft" check but allow it for testing
  const isActuallyAdmin = user?.role === 'admin';

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="flex items-center justify-between mb-12">
        <div>
          <h1 className="text-4xl font-bold text-white mb-2 flex items-center gap-3">
            <ShieldAlert className="w-10 h-10 text-yellow-500" /> Admin <span className="text-blue-500">Dashboard</span>
          </h1>
          <p className="text-gray-400">Manage products, users, and site settings.</p>
        </div>
        {!isActuallyAdmin && (
          <div className="px-4 py-2 bg-red-500/20 border border-red-500/50 rounded-lg text-red-400 text-sm font-bold">
            QA Alert: Unauthorized Access (User is not Admin)
          </div>
        )}
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
        {[
          { label: 'Total Users', value: '1,284', icon: Users, color: 'text-blue-400' },
          { label: 'Active Products', value: '32', icon: Package, color: 'text-purple-400' },
          { label: 'Revenue', value: '$12,482', icon: TrendingUp, color: 'text-green-400' },
          { label: 'Pending Orders', value: '14', icon: ShieldAlert, color: 'text-yellow-400' },
        ].map((stat, i) => (
          <div key={i} className="p-6 bg-white/5 rounded-2xl border border-white/10">
            <div className="flex items-center justify-between mb-4">
              <stat.icon className={`w-6 h-6 ${stat.color}`} />
              <span className="text-xs text-gray-500">+12% this week</span>
            </div>
            <p className="text-gray-400 text-sm mb-1">{stat.label}</p>
            <p className="text-2xl font-bold text-white">{stat.value}</p>
          </div>
        ))}
      </div>

      {/* Product Management */}
      <div className="bg-white/5 rounded-3xl border border-white/10 overflow-hidden">
        <div className="p-6 border-b border-white/10 flex items-center justify-between">
          <h2 className="text-xl font-bold text-white">Product Inventory</h2>
          <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-lg transition-all text-sm font-bold">
            <Plus className="w-4 h-4" /> Add Product
          </button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-white/5 text-gray-400 text-xs uppercase tracking-wider">
                <th className="px-6 py-4">Product</th>
                <th className="px-6 py-4">Category</th>
                <th className="px-6 py-4">Price</th>
                <th className="px-6 py-4">Stock</th>
                <th className="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {[
                { name: 'Quantum Pro', cat: 'Electronics', price: '$299.99', stock: 12 },
                { name: 'Nebula Watch', cat: 'Electronics', price: '$199.99', stock: 8 },
                { name: 'Zenith Bag', cat: 'Lifestyle', price: '$89.99', stock: 24 },
              ].map((p, i) => (
                <tr key={i} className="text-gray-300 hover:bg-white/[0.02] transition-colors">
                  <td className="px-6 py-4 font-medium text-white">{p.name}</td>
                  <td className="px-6 py-4 text-sm">{p.cat}</td>
                  <td className="px-6 py-4 text-sm">{p.price}</td>
                  <td className="px-6 py-4 text-sm">{p.stock}</td>
                  <td className="px-6 py-4 text-right">
                    <button className="p-2 text-gray-500 hover:text-red-500 transition-colors">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
