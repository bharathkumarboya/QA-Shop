import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Mail, MessageSquare, User, Send, CheckCircle2, AlertCircle, Phone, MapPin } from 'lucide-react';
import { useNotify } from '../context/NotificationContext';

export const Contact: React.FC = () => {
  const { notify } = useNotify();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.name.trim()) newErrors.name = 'Name is required';
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Email is invalid';
    }
    if (!formData.message.trim()) newErrors.message = 'Message is required';
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // QA Testing Scenario: Allow submission even with empty fields if user clicks fast or bypasses client-side checks
    // But we'll keep a basic check here that can be toggled or just shown as an example
    const isValid = validate();
    
    if (!isValid) {
      notify('Please fix the errors before submitting.', 'error');
      return;
    }

    setIsSubmitting(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    setIsSubmitting(false);
    setIsSubmitted(true);
    notify('Message sent successfully!', 'success');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
        {/* Contact Info */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="space-y-12"
        >
          <div>
            <h1 className="text-5xl font-bold text-white mb-6">
              Get in <span className="text-blue-500">Touch</span>
            </h1>
            <p className="text-gray-400 text-lg max-w-md leading-relaxed">
              Have a question, found a bug, or just want to say hi? 
              Our team (and Bharath) is here to help you master your QA journey.
            </p>
          </div>

          <div className="space-y-8">
            <div className="flex items-start gap-6 group">
              <div className="p-4 bg-blue-600/10 rounded-2xl group-hover:bg-blue-600/20 transition-colors">
                <User className="w-6 h-6 text-blue-400" />
              </div>
              <div>
                <p className="text-sm text-gray-500 font-bold uppercase tracking-wider mb-1">Contact Me</p>
                <p className="text-xl text-white font-medium">Bharath Kumar</p>
              </div>
            </div>

            <div className="flex items-start gap-6 group">
              <div className="p-4 bg-purple-600/10 rounded-2xl group-hover:bg-purple-600/20 transition-colors">
                <Mail className="w-6 h-6 text-purple-400" />
              </div>
              <div>
                <p className="text-sm text-gray-500 font-bold uppercase tracking-wider mb-1">Email Address</p>
                <a href="mailto:bharathkumarboya2005@gmail.com" className="text-xl text-white font-medium hover:text-blue-400 transition-colors">
                  bharathkumarboya2005@gmail.com
                </a>
              </div>
            </div>

            <div className="flex items-start gap-6 group">
              <div className="p-4 bg-green-600/10 rounded-2xl group-hover:bg-green-600/20 transition-colors">
                <MapPin className="w-6 h-6 text-green-400" />
              </div>
              <div>
                <p className="text-sm text-gray-500 font-bold uppercase tracking-wider mb-1">Location</p>
                <p className="text-xl text-white font-medium">Global / Remote</p>
              </div>
            </div>
          </div>

          <div className="p-8 bg-gradient-to-br from-blue-600/10 to-purple-600/10 rounded-[2.5rem] border border-white/10">
            <h3 className="text-white font-bold mb-4 flex items-center gap-2">
              <AlertCircle className="w-5 h-5 text-blue-400" /> QA Testing Note
            </h3>
            <p className="text-sm text-gray-400 leading-relaxed">
              This form is designed for testing. You can try submitting empty fields, 
              invalid emails, or long messages to see how the validation handles different scenarios.
            </p>
          </div>
        </motion.div>

        {/* Contact Form */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="relative"
        >
          <div className="absolute -inset-4 bg-gradient-to-br from-blue-600/20 to-purple-600/20 blur-3xl opacity-30 -z-10" />
          
          <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-[3rem] p-10 shadow-2xl">
            {isSubmitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-12"
              >
                <div className="w-20 h-20 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-6">
                  <CheckCircle2 className="w-10 h-10 text-green-400" />
                </div>
                <h2 className="text-3xl font-bold text-white mb-4">Message Sent!</h2>
                <p className="text-gray-400 mb-8">
                  Thank you for reaching out. We'll get back to you as soon as possible.
                </p>
                <button
                  onClick={() => setIsSubmitted(false)}
                  className="px-8 py-3 bg-white/5 hover:bg-white/10 border border-white/10 rounded-2xl text-white font-bold transition-all"
                >
                  Send Another Message
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-2">
                  <label className="text-sm text-gray-400 ml-1 font-medium">Full Name</label>
                  <div className="relative">
                    <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
                    <input
                      type="text"
                      placeholder="John Doe"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className={`w-full pl-12 pr-4 py-4 bg-white/5 border rounded-2xl text-white focus:outline-none transition-all ${
                        errors.name ? 'border-red-500/50 bg-red-500/5' : 'border-white/10 focus:border-blue-500'
                      }`}
                    />
                  </div>
                  {errors.name && <p className="text-xs text-red-400 ml-1">{errors.name}</p>}
                </div>

                <div className="space-y-2">
                  <label className="text-sm text-gray-400 ml-1 font-medium">Email Address</label>
                  <div className="relative">
                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
                    <input
                      type="text"
                      placeholder="john@example.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className={`w-full pl-12 pr-4 py-4 bg-white/5 border rounded-2xl text-white focus:outline-none transition-all ${
                        errors.email ? 'border-red-500/50 bg-red-500/5' : 'border-white/10 focus:border-blue-500'
                      }`}
                    />
                  </div>
                  {errors.email && <p className="text-xs text-red-400 ml-1">{errors.email}</p>}
                </div>

                <div className="space-y-2">
                  <label className="text-sm text-gray-400 ml-1 font-medium">Your Message</label>
                  <div className="relative">
                    <MessageSquare className="absolute left-4 top-4 w-5 h-5 text-gray-500" />
                    <textarea
                      placeholder="How can we help you?"
                      rows={5}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className={`w-full pl-12 pr-4 py-4 bg-white/5 border rounded-2xl text-white focus:outline-none transition-all resize-none ${
                        errors.message ? 'border-red-500/50 bg-red-500/5' : 'border-white/10 focus:border-blue-500'
                      }`}
                    />
                  </div>
                  {errors.message && <p className="text-xs text-red-400 ml-1">{errors.message}</p>}
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-4 bg-blue-600 hover:bg-blue-500 disabled:bg-blue-600/50 text-white rounded-2xl font-bold text-lg transition-all flex items-center justify-center gap-3 shadow-lg shadow-blue-600/20"
                >
                  {isSubmitting ? (
                    <div className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  ) : (
                    <>
                      <Send className="w-5 h-5" /> Send Message
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </motion.div>
      </div>
    </div>
  );
};
