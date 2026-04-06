import React, { useState } from 'react';
import { motion } from 'motion/react';
import { User, Phone, Mail, MapPin, Plus, Trash2, Shield, ShoppingBag, TrendingUp, Users, DollarSign, Globe, Moon, Sun } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useNotify } from '../context/NotificationContext';

export const Profile: React.FC = () => {
  const { user, updateProfile, addAddress, removeAddress, theme, toggleTheme, language, setLanguage } = useAuth();
  const { notify } = useNotify();
  
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    name: user?.name || '',
    phone: user?.phone || '',
    email: user?.email || ''
  });

  const [newAddress, setNewAddress] = useState({
    type: 'Home',
    street: '',
    city: '',
    state: '',
    zip: ''
  });
  const [showAddAddress, setShowAddAddress] = useState(false);

  const handleUpdateProfile = (e: React.FormEvent) => {
    e.preventDefault();
    updateProfile(formData);
    setIsEditing(false);
    notify('Profile updated successfully', 'success');
  };

  const handleAddAddress = (e: React.FormEvent) => {
    e.preventDefault();
    addAddress(newAddress);
    setNewAddress({ type: 'Home', street: '', city: '', state: '', zip: '' });
    setShowAddAddress(false);
    notify('Address added successfully', 'success');
  };

  if (!user) return null;

  const isAdmin = (user.email === 'admin@qashop.com') || (user.name?.toLowerCase().includes('admin')) || (user.username?.toLowerCase().includes('admin'));

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Sidebar: Profile Info & Settings */}
        <div className="lg:col-span-1 space-y-8">
          <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-[2rem] p-8">
            <div className="flex flex-col items-center text-center mb-8">
              <div className="w-24 h-24 bg-blue-600 rounded-full flex items-center justify-center mb-4 shadow-lg shadow-blue-600/20">
                <User className="w-12 h-12 text-white" />
              </div>
              <h2 className="text-2xl font-bold text-white">{user.name}</h2>
              <p className="text-gray-400 text-sm">{user.email}</p>
              {isAdmin && (
                <span className="mt-2 px-3 py-1 bg-purple-500/10 text-purple-400 text-[10px] font-bold uppercase tracking-widest rounded-full border border-purple-500/20">
                  Administrator
                </span>
              )}
            </div>

            <div className="space-y-6">
              <div className="flex items-center justify-between p-4 bg-white/5 rounded-2xl border border-white/10">
                <div className="flex items-center gap-3">
                  <Globe className="w-5 h-5 text-blue-400" />
                  <span className="text-sm font-medium text-gray-300">Language</span>
                </div>
                <select 
                  value={language}
                  onChange={(e) => setLanguage(e.target.value as 'en' | 'hi')}
                  className="bg-transparent text-sm text-white focus:outline-none cursor-pointer"
                >
                  <option value="en" className="bg-[#1a1a1a]">English</option>
                  <option value="hi" className="bg-[#1a1a1a]">Hindi</option>
                </select>
              </div>

              <div className="flex items-center justify-between p-4 bg-white/5 rounded-2xl border border-white/10">
                <div className="flex items-center gap-3">
                  {theme === 'dark' ? <Moon className="w-5 h-5 text-purple-400" /> : <Sun className="w-5 h-5 text-yellow-400" />}
                  <span className="text-sm font-medium text-gray-300">Appearance</span>
                </div>
                <button 
                  onClick={toggleTheme}
                  className="relative w-12 h-6 bg-white/10 rounded-full transition-colors hover:bg-white/20"
                >
                  <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all ${theme === 'dark' ? 'right-1' : 'left-1'}`} />
                </button>
              </div>
            </div>
          </div>

          {isAdmin && (
            <div className="bg-gradient-to-br from-purple-600/20 to-blue-600/20 backdrop-blur-md border border-white/10 rounded-[2rem] p-8">
              <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
                <Shield className="w-5 h-5 text-purple-400" /> Admin Quick Stats
              </h3>
              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 bg-white/5 rounded-2xl border border-white/10">
                  <TrendingUp className="w-5 h-5 text-green-400 mb-2" />
                  <p className="text-xs text-gray-400">Revenue</p>
                  <p className="text-lg font-bold text-white">₹4.2L</p>
                </div>
                <div className="p-4 bg-white/5 rounded-2xl border border-white/10">
                  <ShoppingBag className="w-5 h-5 text-blue-400 mb-2" />
                  <p className="text-xs text-gray-400">Orders</p>
                  <p className="text-lg font-bold text-white">128</p>
                </div>
                <div className="p-4 bg-white/5 rounded-2xl border border-white/10">
                  <Users className="w-5 h-5 text-purple-400 mb-2" />
                  <p className="text-xs text-gray-400">Users</p>
                  <p className="text-lg font-bold text-white">850</p>
                </div>
                <div className="p-4 bg-white/5 rounded-2xl border border-white/10">
                  <DollarSign className="w-5 h-5 text-yellow-400 mb-2" />
                  <p className="text-xs text-gray-400">Avg. Order</p>
                  <p className="text-lg font-bold text-white">₹3.2K</p>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Main Content: Profile Edit & Addresses */}
        <div className="lg:col-span-2 space-y-8">
          {/* Profile Form */}
          <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-[2rem] p-8">
            <div className="flex items-center justify-between mb-8">
              <h3 className="text-2xl font-bold text-white">Personal Information</h3>
              <button 
                onClick={() => setIsEditing(!isEditing)}
                className="text-blue-400 hover:text-blue-300 font-bold transition-colors"
              >
                {isEditing ? 'Cancel' : 'Edit Profile'}
              </button>
            </div>

            <form onSubmit={handleUpdateProfile} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm text-gray-400 ml-1">Full Name</label>
                  <div className="relative">
                    <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
                    <input
                      type="text"
                      disabled={!isEditing}
                      value={formData.name}
                      onChange={(e) => setFormData({...formData, name: e.target.value})}
                      className="w-full pl-12 pr-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:border-blue-500 disabled:opacity-50 transition-all"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm text-gray-400 ml-1">Phone Number</label>
                  <div className="relative">
                    <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
                    <input
                      type="tel"
                      disabled={!isEditing}
                      value={formData.phone}
                      onChange={(e) => setFormData({...formData, phone: e.target.value})}
                      className="w-full pl-12 pr-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:border-blue-500 disabled:opacity-50 transition-all"
                    />
                  </div>
                </div>
                <div className="space-y-2 md:col-span-2">
                  <label className="text-sm text-gray-400 ml-1">Email Address</label>
                  <div className="relative">
                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
                    <input
                      type="email"
                      disabled={!isEditing}
                      value={formData.email}
                      onChange={(e) => setFormData({...formData, email: e.target.value})}
                      className="w-full pl-12 pr-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:border-blue-500 disabled:opacity-50 transition-all"
                    />
                  </div>
                </div>
              </div>
              {isEditing && (
                <motion.button
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  type="submit"
                  className="w-full py-4 bg-blue-600 hover:bg-blue-500 text-white rounded-xl font-bold transition-all shadow-lg shadow-blue-600/20"
                >
                  Save Changes
                </motion.button>
              )}
            </form>
          </div>

          {/* Address Management */}
          <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-[2rem] p-8">
            <div className="flex items-center justify-between mb-8">
              <h3 className="text-2xl font-bold text-white">Saved Addresses</h3>
              <button 
                onClick={() => setShowAddAddress(true)}
                className="flex items-center gap-2 px-4 py-2 bg-blue-600/10 text-blue-400 rounded-xl font-bold hover:bg-blue-600/20 transition-all"
              >
                <Plus className="w-4 h-4" /> Add New
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {user.addresses?.map(addr => (
                <div key={addr.id} className="p-6 bg-white/5 rounded-3xl border border-white/10 relative group">
                  <button 
                    onClick={() => removeAddress(addr.id)}
                    className="absolute top-4 right-4 p-2 text-gray-500 hover:text-red-400 transition-colors opacity-0 group-hover:opacity-100"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                  <div className="flex items-center gap-3 mb-4">
                    <div className="p-2 bg-blue-600/10 rounded-lg">
                      <MapPin className="w-5 h-5 text-blue-400" />
                    </div>
                    <span className="font-bold text-white">{addr.type}</span>
                  </div>
                  <p className="text-gray-400 text-sm leading-relaxed">
                    {addr.street}<br />
                    {addr.city}, {addr.state} - {addr.zip}
                  </p>
                </div>
              ))}
            </div>

            {showAddAddress && (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
              >
                <div className="bg-[#1a1a1a] border border-white/10 rounded-[2.5rem] p-8 w-full max-w-md shadow-2xl">
                  <h3 className="text-2xl font-bold text-white mb-6">Add New Address</h3>
                  <form onSubmit={handleAddAddress} className="space-y-4">
                    <select
                      value={newAddress.type}
                      onChange={(e) => setNewAddress({...newAddress, type: e.target.value})}
                      className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:border-blue-500"
                    >
                      <option value="Home" className="bg-[#1a1a1a]">Home</option>
                      <option value="Work" className="bg-[#1a1a1a]">Work</option>
                      <option value="Other" className="bg-[#1a1a1a]">Other</option>
                    </select>
                    <input
                      placeholder="Street Address"
                      required
                      value={newAddress.street}
                      onChange={(e) => setNewAddress({...newAddress, street: e.target.value})}
                      className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:border-blue-500"
                    />
                    <div className="grid grid-cols-2 gap-4">
                      <input
                        placeholder="City"
                        required
                        value={newAddress.city}
                        onChange={(e) => setNewAddress({...newAddress, city: e.target.value})}
                        className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:border-blue-500"
                      />
                      <input
                        placeholder="State"
                        required
                        value={newAddress.state}
                        onChange={(e) => setNewAddress({...newAddress, state: e.target.value})}
                        className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:border-blue-500"
                      />
                    </div>
                    <input
                      placeholder="ZIP Code"
                      required
                      value={newAddress.zip}
                      onChange={(e) => setNewAddress({...newAddress, zip: e.target.value})}
                      className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:border-blue-500"
                    />
                    <div className="flex gap-4 pt-4">
                      <button
                        type="button"
                        onClick={() => setShowAddAddress(false)}
                        className="flex-1 py-3 bg-white/5 text-white rounded-xl font-bold hover:bg-white/10 transition-all"
                      >
                        Cancel
                      </button>
                      <button
                        type="submit"
                        className="flex-1 py-3 bg-blue-600 text-white rounded-xl font-bold hover:bg-blue-500 transition-all"
                      >
                        Add Address
                      </button>
                    </div>
                  </form>
                </div>
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
