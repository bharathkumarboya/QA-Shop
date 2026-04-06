import React, { useState } from 'react';
import { motion } from 'motion/react';
import { CreditCard, Lock, ArrowLeft, CheckCircle2, Ticket, MapPin, Plus, Trash2, X } from 'lucide-react';
import { useNavigate, Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useNotify } from '../context/NotificationContext';
import { useAuth } from '../context/AuthContext';
import { formatPrice } from '../lib/utils';

export const Checkout: React.FC = () => {
  const { cart, totalPrice, subtotal, tax, discount, clearCart, applyCoupon, appliedCoupons, removeCoupon } = useCart();
  const { notify } = useNotify();
  const { user, addAddress } = useAuth();
  const navigate = useNavigate();
  
  const [selectedAddressId, setSelectedAddressId] = useState(user?.addresses?.[0]?.id || '');
  const [newAddress, setNewAddress] = useState('');
  const [isAddingAddress, setIsAddingAddress] = useState(false);
  const [couponCode, setCouponCode] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handlePayment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedAddressId && !newAddress) {
      notify('Please select or enter an address', 'error');
      return;
    }

    setIsProcessing(true);
    setTimeout(() => {
      setIsProcessing(false);
      setIsSuccess(true);
      
      const finalAddress = user?.addresses.find(a => a.id === selectedAddressId)?.fullAddress || newAddress;
      
      // Simulate Email/SMS Notification
      notify('Order confirmation sent to your email and SMS!', 'info');
      
      clearCart();
      notify('Order placed successfully!', 'success');
      
      const orders = JSON.parse(localStorage.getItem('qa_shop_orders') || '[]');
      const trackingId = `TRK-${Math.random().toString(36).substring(2, 8).toUpperCase()}`;
      
      const deliveryDate = new Date();
      const addrLower = (finalAddress || '').toLowerCase();
      if (addrLower.includes('city')) {
        deliveryDate.setDate(deliveryDate.getDate() + 1);
      } else if (addrLower.includes('village')) {
        deliveryDate.setDate(deliveryDate.getDate() + 3);
      } else {
        deliveryDate.setDate(deliveryDate.getDate() + 5);
      }

      orders.push({
        id: Math.random().toString(36).substring(7),
        trackingId,
        date: new Date().toISOString(),
        deliveryDate: deliveryDate.toISOString(),
        address: finalAddress,
        phone: user?.phone || 'N/A',
        items: cart,
        total: totalPrice,
        status: 'Placed'
      });
      localStorage.setItem('qa_shop_orders', JSON.stringify(orders));
    }, 2000);
  };

  const handleApplyCoupon = () => {
    if (applyCoupon(couponCode)) {
      notify('Coupon applied!', 'success');
      setCouponCode('');
    } else {
      notify('Invalid coupon code', 'error');
    }
  };

  const handleAddAddress = () => {
    if (newAddress.trim()) {
      addAddress({ label: 'New Address', fullAddress: newAddress });
      setNewAddress('');
      setIsAddingAddress(false);
      notify('Address added!', 'success');
    }
  };

  if (isSuccess) {
    return (
      <div className="max-w-md mx-auto px-4 py-24 text-center">
        <motion.div initial={{ scale: 0.5, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="w-20 h-20 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-8">
          <CheckCircle2 className="w-12 h-12 text-white" />
        </motion.div>
        <h1 className="text-4xl font-bold text-white mb-4">Thank You!</h1>
        <p className="text-gray-400 mb-12">Your order has been placed successfully. A confirmation has been sent to your registered contact.</p>
        <Link to="/products" className="inline-block px-8 py-4 bg-blue-600 hover:bg-blue-500 text-white rounded-2xl font-bold transition-all">Continue Shopping</Link>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-12">
      <button onClick={() => navigate(-1)} className="flex items-center gap-2 text-gray-400 hover:text-white mb-8 transition-colors">
        <ArrowLeft className="w-5 h-5" /> Back to Cart
      </button>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        <div className="lg:col-span-2 space-y-8">
          {/* Address Selection */}
          <section className="bg-white/5 p-8 rounded-3xl border border-white/10">
            <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
              <MapPin className="w-6 h-6 text-blue-500" /> Shipping Address
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
              {user?.addresses?.map((addr) => (
                <button
                  key={addr.id}
                  onClick={() => setSelectedAddressId(addr.id)}
                  className={`p-4 rounded-2xl border text-left transition-all ${
                    selectedAddressId === addr.id 
                      ? 'bg-blue-600/20 border-blue-500 ring-1 ring-blue-500' 
                      : 'bg-white/5 border-white/10 hover:border-white/20'
                  }`}
                >
                  <p className="text-white font-bold mb-1">{addr.label}</p>
                  <p className="text-gray-400 text-sm line-clamp-2">{addr.fullAddress}</p>
                </button>
              ))}
              <button
                onClick={() => setIsAddingAddress(true)}
                className="p-4 rounded-2xl border border-dashed border-white/10 hover:border-white/30 flex flex-col items-center justify-center gap-2 text-gray-400 hover:text-white transition-all"
              >
                <Plus className="w-6 h-6" />
                <span className="text-sm font-bold">Add New Address</span>
              </button>
            </div>

            {isAddingAddress && (
              <div className="space-y-4 p-4 bg-white/5 rounded-2xl border border-white/10">
                <textarea
                  value={newAddress}
                  onChange={(e) => setNewAddress(e.target.value)}
                  className="w-full px-4 py-3 bg-black/20 border border-white/10 rounded-xl text-white focus:outline-none focus:border-blue-500 transition-all min-h-[100px]"
                  placeholder="Enter full address details..."
                />
                <div className="flex gap-3">
                  <button onClick={handleAddAddress} className="px-6 py-2 bg-blue-600 text-white rounded-lg font-bold text-sm">Save</button>
                  <button onClick={() => setIsAddingAddress(false)} className="px-6 py-2 bg-white/5 text-gray-400 rounded-lg font-bold text-sm">Cancel</button>
                </div>
              </div>
            )}
          </section>

          {/* Payment Details */}
          <section className="bg-white/5 p-8 rounded-3xl border border-white/10">
            <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
              <CreditCard className="w-6 h-6 text-blue-500" /> Payment Details
            </h2>
            <form onSubmit={handlePayment} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-400">Cardholder Name</label>
                  <input type="text" required className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:border-blue-500 transition-all" placeholder="John Doe" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-400">Card Number</label>
                  <div className="relative">
                    <CreditCard className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
                    <input type="text" required className="w-full pl-10 pr-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:border-blue-500 transition-all" placeholder="0000 0000 0000 0000" />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-400">Expiry</label>
                  <input type="text" required className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:border-blue-500 transition-all" placeholder="MM/YY" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-400">CVV</label>
                  <input type="text" required className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:border-blue-500 transition-all" placeholder="123" />
                </div>
              </div>
              <button type="submit" disabled={isProcessing} className="w-full py-4 bg-blue-600 hover:bg-blue-500 disabled:bg-blue-800 text-white rounded-2xl font-bold text-lg transition-all flex items-center justify-center gap-3">
                {isProcessing ? <motion.div animate={{ rotate: 360 }} transition={{ duration: 1, repeat: Infinity, ease: "linear" }} className="w-6 h-6 border-2 border-white border-t-transparent rounded-full" /> : <><Lock className="w-5 h-5" /> Pay {formatPrice(totalPrice)}</>}
              </button>
            </form>
          </section>
        </div>

        {/* Sidebar Summary */}
        <div className="space-y-8">
          <section className="p-8 bg-white/5 rounded-3xl border border-white/10">
            <h2 className="text-xl font-bold text-white mb-6">Order Summary</h2>
            <div className="space-y-4 max-h-60 overflow-y-auto mb-6 pr-2 custom-scrollbar">
              {cart.map((item, i) => (
                <div key={i} className="flex justify-between text-sm">
                  <span className="text-gray-400 line-clamp-1 flex-1 mr-4">{item.name}</span>
                  <span className="text-white font-medium">{formatPrice(item.price)}</span>
                </div>
              ))}
            </div>
            
            <div className="space-y-3 pt-4 border-t border-white/10">
              <div className="flex justify-between text-sm">
                <span className="text-gray-400">Subtotal</span>
                <span className="text-white">{formatPrice(subtotal)}</span>
              </div>
              {discount > 0 && (
                <div className="flex justify-between text-sm text-green-400">
                  <span>Discount</span>
                  <span>-{formatPrice(discount)}</span>
                </div>
              )}
              <div className="flex justify-between text-sm">
                <span className="text-gray-400">Tax (8%)</span>
                <span className="text-white">{formatPrice(tax)}</span>
              </div>
              <div className="flex justify-between pt-3 border-t border-white/10">
                <span className="text-lg font-bold text-white">Total</span>
                <span className="text-lg font-bold text-blue-500">{formatPrice(totalPrice)}</span>
              </div>
            </div>
          </section>

          {/* Coupon Section */}
          <section className="p-8 bg-white/5 rounded-3xl border border-white/10">
            <h2 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
              <Ticket className="w-5 h-5 text-blue-500" /> Discount Code
            </h2>
            <div className="flex gap-2">
              <input
                type="text"
                value={couponCode}
                onChange={(e) => setCouponCode(e.target.value.toUpperCase())}
                placeholder="Enter code"
                className="flex-1 px-4 py-2 bg-black/20 border border-white/10 rounded-xl text-white text-sm focus:outline-none focus:border-blue-500"
              />
              <button 
                onClick={handleApplyCoupon}
                className="px-4 py-2 bg-blue-600 text-white rounded-xl font-bold text-sm hover:bg-blue-500 transition-all"
              >
                Apply
              </button>
            </div>
            {appliedCoupons.length > 0 && (
              <div className="mt-4 flex flex-wrap gap-2">
                {appliedCoupons.map((c, i) => (
                  <div key={i} className="flex items-center gap-2 px-3 py-1 bg-green-500/10 text-green-400 rounded-full text-xs font-bold border border-green-500/20">
                    {c.code}
                    <button onClick={() => removeCoupon(c.code)}><X className="w-3 h-3" /></button>
                  </div>
                ))}
              </div>
            )}
            <p className="mt-4 text-[10px] text-gray-500 italic">Bug: Coupons can be applied multiple times.</p>
          </section>
        </div>
      </div>
    </div>
  );
};
