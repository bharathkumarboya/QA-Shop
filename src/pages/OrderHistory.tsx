import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { History, Package, Calendar, ChevronRight, X, MapPin, Clock, CreditCard, Phone, Trash2, RotateCcw, FileText, CheckCircle2 } from 'lucide-react';
import { formatPrice } from '../lib/utils';
import { useNotify } from '../context/NotificationContext';

type OrderStatus = 'Placed' | 'Shipped' | 'Out for Delivery' | 'Delivered' | 'Cancelled' | 'Returned';

export const OrderHistory: React.FC = () => {
  const [orders, setOrders] = useState<any[]>([]);
  const [selectedOrder, setSelectedOrder] = useState<any | null>(null);
  const { notify } = useNotify();

  useEffect(() => {
    const savedOrders = localStorage.getItem('qa_shop_orders');
    if (savedOrders) {
      setOrders(JSON.parse(savedOrders));
    }
  }, []);

  const updateOrderStatus = (orderId: string, status: OrderStatus) => {
    const updatedOrders = orders.map(o => o.id === orderId ? { ...o, status } : o);
    setOrders(updatedOrders);
    localStorage.setItem('qa_shop_orders', JSON.stringify(updatedOrders));
    if (selectedOrder?.id === orderId) {
      setSelectedOrder({ ...selectedOrder, status });
    }
  };

  const handleCancelOrder = (orderId: string) => {
    // Intentional Bug: Cancels even after delivery (no check for status === 'Delivered')
    updateOrderStatus(orderId, 'Cancelled');
    notify('Order cancelled successfully!', 'success');
  };

  const handleReturnRequest = (orderId: string) => {
    updateOrderStatus(orderId, 'Returned');
    notify('Return request submitted!', 'info');
  };

  const downloadInvoice = (order: any) => {
    notify('Generating PDF invoice...', 'info');
    setTimeout(() => {
      notify(`Invoice for ${order.trackingId} downloaded!`, 'success');
    }, 1500);
  };

  const getStatusStep = (status: OrderStatus) => {
    const steps: OrderStatus[] = ['Placed', 'Shipped', 'Out for Delivery', 'Delivered'];
    return steps.indexOf(status);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <h1 className="text-4xl font-bold text-white mb-12">Order <span className="text-blue-500">History</span></h1>

      {orders.length > 0 ? (
        <div className="space-y-6">
          {orders.map((order) => (
            <motion.div
              key={order.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white/5 border border-white/10 rounded-3xl overflow-hidden"
            >
              <div className="p-6 bg-white/[0.02] border-b border-white/10 flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-blue-600/20 rounded-xl">
                    <Package className="w-6 h-6 text-blue-400" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 uppercase tracking-wider font-bold">Tracking ID</p>
                    <p className="text-blue-400 font-mono text-sm">{order.trackingId || 'N/A'}</p>
                  </div>
                </div>
                <div className="flex items-center gap-8">
                  <div>
                    <p className="text-xs text-gray-500 uppercase tracking-wider font-bold">Status</p>
                    <p className={`text-sm font-bold ${
                      order.status === 'Cancelled' ? 'text-red-400' : 
                      order.status === 'Delivered' ? 'text-green-400' : 'text-blue-400'
                    }`}>
                      {order.status || 'Placed'}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 uppercase tracking-wider font-bold">Total</p>
                    <p className="text-blue-400 font-bold">{formatPrice(order.total)}</p>
                  </div>
                  <button 
                    onClick={() => setSelectedOrder(order)}
                    className="px-4 py-2 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl text-sm font-bold transition-all flex items-center gap-2"
                  >
                    View Order <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      ) : (
        <div className="text-center py-24 bg-white/5 rounded-3xl border border-dashed border-white/10">
          <History className="w-16 h-16 text-gray-600 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-white mb-2">No orders found</h2>
          <p className="text-gray-400">You haven't placed any orders yet.</p>
        </div>
      )}

      {/* Order Details Modal */}
      <AnimatePresence>
        {selectedOrder && (
          <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedOrder(null)}
              className="absolute inset-0 bg-black/80 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-3xl bg-[#1a1a1a] border border-white/10 rounded-[2.5rem] overflow-hidden shadow-2xl"
            >
              <div className="p-8 border-b border-white/10 flex items-center justify-between">
                <div>
                  <h2 className="text-2xl font-bold text-white">Order Details</h2>
                  <p className="text-blue-400 font-mono text-sm mt-1">{selectedOrder.trackingId}</p>
                </div>
                <div className="flex items-center gap-4">
                  <button 
                    onClick={() => downloadInvoice(selectedOrder)}
                    className="p-2 hover:bg-white/5 rounded-full text-gray-400 transition-colors"
                    title="Download Invoice"
                  >
                    <FileText className="w-6 h-6" />
                  </button>
                  <button 
                    onClick={() => setSelectedOrder(null)}
                    className="p-2 hover:bg-white/5 rounded-full text-gray-400 transition-colors"
                  >
                    <X className="w-6 h-6" />
                  </button>
                </div>
              </div>

              <div className="p-8 max-h-[75vh] overflow-y-auto custom-scrollbar">
                {/* Tracking Progress */}
                {!['Cancelled', 'Returned'].includes(selectedOrder.status) && (
                  <div className="mb-12">
                    <p className="text-xs text-gray-500 uppercase font-bold mb-6">Tracking Status</p>
                    <div className="relative flex justify-between">
                      {['Placed', 'Shipped', 'Out for Delivery', 'Delivered'].map((step, i) => {
                        const currentStep = getStatusStep(selectedOrder.status || 'Placed');
                        const isCompleted = i <= currentStep;
                        return (
                          <div key={step} className="flex flex-col items-center relative z-10">
                            <div className={`w-10 h-10 rounded-full flex items-center justify-center border-2 transition-all ${
                              isCompleted ? 'bg-blue-600 border-blue-600 text-white' : 'bg-white/5 border-white/10 text-gray-600'
                            }`}>
                              {isCompleted ? <CheckCircle2 className="w-6 h-6" /> : <span>{i + 1}</span>}
                            </div>
                            <p className={`text-[10px] mt-2 font-bold uppercase tracking-tighter ${isCompleted ? 'text-blue-400' : 'text-gray-600'}`}>
                              {step}
                            </p>
                          </div>
                        );
                      })}
                      <div className="absolute top-5 left-0 w-full h-[2px] bg-white/10 -z-0" />
                      <div 
                        className="absolute top-5 left-0 h-[2px] bg-blue-600 transition-all duration-500 -z-0" 
                        style={{ width: `${(getStatusStep(selectedOrder.status || 'Placed') / 3) * 100}%` }}
                      />
                    </div>
                  </div>
                )}

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-10">
                  <div className="space-y-4">
                    <div className="flex items-start gap-3">
                      <Calendar className="w-5 h-5 text-gray-500 mt-0.5" />
                      <div>
                        <p className="text-xs text-gray-500 uppercase font-bold">Order Date</p>
                        <p className="text-white">{new Date(selectedOrder.date).toLocaleString()}</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <Clock className="w-5 h-5 text-green-500 mt-0.5" />
                      <div>
                        <p className="text-xs text-gray-500 uppercase font-bold">Estimated Delivery</p>
                        <p className="text-green-400 font-bold">{new Date(selectedOrder.deliveryDate).toLocaleDateString()}</p>
                      </div>
                    </div>
                  </div>
                  <div className="space-y-4">
                    <div className="flex items-start gap-3">
                      <MapPin className="w-5 h-5 text-red-500 mt-0.5" />
                      <div>
                        <p className="text-xs text-gray-500 uppercase font-bold">Shipping Address</p>
                        <p className="text-gray-300 text-sm leading-relaxed">{selectedOrder.address}</p>
                      </div>
                    </div>
                    {selectedOrder.phone && (
                      <div className="flex items-start gap-3">
                        <Phone className="w-5 h-5 text-blue-500 mt-0.5" />
                        <div>
                          <p className="text-xs text-gray-500 uppercase font-bold">Receiver Phone</p>
                          <p className="text-gray-300 text-sm">{selectedOrder.phone}</p>
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                <div className="space-y-4 mb-10">
                  <p className="text-xs text-gray-500 uppercase font-bold mb-4">Items Ordered</p>
                  {selectedOrder.items?.map((item: any, i: number) => (
                    <div key={i} className="flex items-center gap-4 p-4 bg-white/5 rounded-2xl border border-white/5">
                      <img src={item.image} alt={item.name} className="w-16 h-16 rounded-xl object-cover" referrerPolicy="no-referrer" />
                      <div className="flex-1">
                        <h4 className="text-white font-bold">{item.name}</h4>
                        <p className="text-gray-500 text-sm">{item.category}</p>
                      </div>
                      <p className="text-blue-400 font-bold">{formatPrice(item.price)}</p>
                    </div>
                  ))}
                </div>

                <div className="flex flex-wrap gap-4 pt-6 border-t border-white/10">
                  {selectedOrder.status !== 'Cancelled' && (
                    <button 
                      onClick={() => handleCancelOrder(selectedOrder.id)}
                      className="flex-1 py-3 bg-red-500/10 hover:bg-red-500/20 text-red-400 rounded-xl font-bold transition-all flex items-center justify-center gap-2"
                    >
                      <Trash2 className="w-4 h-4" /> Cancel Order
                    </button>
                  )}
                  {selectedOrder.status === 'Delivered' && (
                    <button 
                      onClick={() => handleReturnRequest(selectedOrder.id)}
                      className="flex-1 py-3 bg-yellow-500/10 hover:bg-yellow-500/20 text-yellow-400 rounded-xl font-bold transition-all flex items-center justify-center gap-2"
                    >
                      <RotateCcw className="w-4 h-4" /> Request Return
                    </button>
                  )}
                  <div className="text-right ml-auto">
                    <p className="text-xs text-gray-500 uppercase font-bold">Total Amount</p>
                    <p className="text-3xl font-bold text-blue-500">{formatPrice(selectedOrder.total)}</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
      
      <p className="text-center text-xs text-gray-500 mt-12">
        Intentional Bug: Orders can be cancelled even after delivery.
      </p>
    </div>
  );
};
