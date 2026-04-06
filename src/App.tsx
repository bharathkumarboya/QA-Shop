import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, Link } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { CartProvider } from './context/CartContext';
import { WishlistProvider } from './context/WishlistContext';
import { NotificationProvider } from './context/NotificationContext';
import { Navbar } from './components/Navbar';
import { BackgroundEffects } from './components/BackgroundEffects';
import { Home } from './pages/Home';
import { Products } from './pages/Products';
import { Categories } from './pages/Categories';
import { Cart } from './pages/Cart';
import { Wishlist } from './pages/Wishlist';
import { Login } from './pages/Login';
import { Signup } from './pages/Signup';
import { ForgotPassword } from './pages/ForgotPassword';
import { Checkout } from './pages/Checkout';
import { AdminPanel } from './pages/AdminPanel';
import { OrderHistory } from './pages/OrderHistory';
import { About } from './pages/About';
import { Contact } from './pages/Contact';

import { ProductDetails } from './pages/ProductDetails';
import { Profile } from './pages/Profile';

const App: React.FC = () => {
  return (
    <AuthProvider>
      <CartProvider>
        <WishlistProvider>
          <NotificationProvider>
            <Router>
              <div className="min-h-screen text-white font-sans selection:bg-blue-500 selection:text-white">
                <BackgroundEffects />
                <Navbar />
                
                <main className="relative z-10">
                  <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/products" element={<Products />} />
                    <Route path="/product/:id" element={<ProductDetails />} />
                    <Route path="/categories" element={<Categories />} />
                    <Route path="/cart" element={<Cart />} />
                    <Route path="/wishlist" element={<Wishlist />} />
                    <Route path="/login" element={<Login />} />
                    <Route path="/signup" element={<Signup />} />
                    <Route path="/forgot-password" element={<ForgotPassword />} />
                    <Route path="/checkout" element={<Checkout />} />
                    <Route path="/profile" element={<Profile />} />
                    <Route path="/admin" element={<AdminPanel />} />
                    <Route path="/orders" element={<OrderHistory />} />
                    <Route path="/about" element={<About />} />
                    <Route path="/contact" element={<Contact />} />
                    <Route path="*" element={<Navigate to="/" />} />
                  </Routes>
                </main>

                <footer className="relative z-10 py-12 border-t border-white/10 bg-black/20 backdrop-blur-md mt-20">
                  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
                      <div className="col-span-1 md:col-span-2">
                        <div className="flex items-center gap-2 mb-6">
                          <div className="p-2 bg-blue-600 rounded-lg">
                            <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"></path></svg>
                          </div>
                          <span className="text-2xl font-bold text-white">QA <span className="text-blue-500">Shop</span></span>
                        </div>
                        <p className="text-gray-400 max-w-sm">
                          The premium e-commerce practice platform for QA engineers. 
                          Master manual and automation testing with intentional real-world scenarios.
                        </p>
                      </div>
                      <div>
                        <h4 className="text-white font-bold mb-6">Quick Links</h4>
                        <ul className="space-y-4 text-gray-400">
                          <li><Link to="/products" className="hover:text-blue-400 transition-colors">All Products</Link></li>
                          <li><Link to="/categories" className="hover:text-blue-400 transition-colors">Categories</Link></li>
                          <li><Link to="/orders" className="hover:text-blue-400 transition-colors">Order History</Link></li>
                          <li><Link to="/contact" className="hover:text-blue-400 transition-colors">Contact Us</Link></li>
                          <li><Link to="/admin" className="hover:text-blue-400 transition-colors">Admin Panel</Link></li>
                        </ul>
                      </div>
                      <div>
                        <h4 className="text-white font-bold mb-6">Support</h4>
                        <ul className="space-y-4 text-gray-400">
                          <li><a href="#" className="hover:text-blue-400 transition-colors">Help Center</a></li>
                          <li><a href="#" className="hover:text-blue-400 transition-colors">QA Guide</a></li>
                          <li><a href="#" className="hover:text-blue-400 transition-colors">Report a Bug</a></li>
                          <li><a href="#" className="hover:text-blue-400 transition-colors">API Docs</a></li>
                        </ul>
                      </div>
                    </div>
                    <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-500">
                      <p>© 2026 QA Shop. Designed for Testing Practice.</p>
                      <div className="flex gap-8">
                        <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
                        <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
                      </div>
                    </div>
                  </div>
                </footer>
              </div>
            </Router>
          </NotificationProvider>
        </WishlistProvider>
      </CartProvider>
    </AuthProvider>
  );
};

export default App;
