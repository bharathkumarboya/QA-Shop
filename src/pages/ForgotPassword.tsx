import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Mail, Key, ArrowLeft, CheckCircle2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useNotify } from '../context/NotificationContext';

export const ForgotPassword: React.FC = () => {
  const [email, setEmail] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const { notify } = useNotify();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Intentional Bug: Allows reset without proper verification/email check
    setIsSubmitted(true);
    notify('Password reset link sent (QA Bug: No validation)', 'success');
  };

  if (isSubmitted) {
    return (
      <div className="max-w-md mx-auto px-4 py-24 text-center">
        <motion.div initial={{ scale: 0.5, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="w-20 h-20 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-8">
          <CheckCircle2 className="w-12 h-12 text-white" />
        </motion.div>
        <h1 className="text-3xl font-bold text-white mb-4">Check Your Email</h1>
        <p className="text-gray-400 mb-12">We've sent a password reset link to {email || 'your email'}.</p>
        <Link to="/login" className="text-blue-400 font-bold hover:underline">Back to Login</Link>
      </div>
    );
  }

  return (
    <div className="max-w-md mx-auto px-4 py-24">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="p-8 bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl shadow-2xl">
        <Link to="/login" className="flex items-center gap-2 text-gray-400 hover:text-white mb-8 transition-colors text-sm">
          <ArrowLeft className="w-4 h-4" /> Back to Login
        </Link>
        
        <h1 className="text-3xl font-bold text-white mb-2">Reset Password</h1>
        <p className="text-gray-400 mb-8">Enter your email to receive a reset link.</p>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-400">Email Address</label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
              <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="w-full pl-10 pr-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:border-blue-500 transition-all" placeholder="john@example.com" />
            </div>
          </div>

          <button type="submit" className="w-full py-4 bg-blue-600 hover:bg-blue-500 text-white rounded-2xl font-bold text-lg transition-all flex items-center justify-center gap-2">
            <Key className="w-5 h-5" /> Send Reset Link
          </button>
        </form>
        
        <p className="mt-6 text-center text-xs text-gray-500">
          Intentional Bug: Reset works even if email is empty or invalid.
        </p>
      </motion.div>
    </div>
  );
};
