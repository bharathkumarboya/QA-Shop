import React from 'react';
import { motion } from 'motion/react';
import { AnimatedTitle } from '../components/AnimatedTitle';
import { ProductCard } from '../components/ProductCard';
import { PRODUCTS } from '../data/products';
import { Link } from 'react-router-dom';
import { ArrowRight, Shield, Zap, Globe, Truck } from 'lucide-react';

export const Home: React.FC = () => {
  const featuredProducts = PRODUCTS.slice(0, 4);

  const features = [
    { icon: Shield, title: 'Secure Practice', desc: 'Test your QA skills safely.' },
    { icon: Zap, title: 'Fast Performance', desc: 'Optimized for automation.' },
    { icon: Globe, title: 'Cross-Browser', desc: 'Works everywhere (mostly).' },
    { icon: Truck, title: 'Fast Delivery', desc: 'Simulated shipping flows.' },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative pt-20 pb-32 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <AnimatedTitle />
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="max-w-2xl mx-auto text-gray-400 text-lg md:text-xl mb-10"
          >
            Step into a world-class e-commerce environment tailored for QA excellence. 
            Master your testing skills with a fully functional shop designed for manual and automated verification.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
            className="flex flex-wrap justify-center gap-4"
          >
            <Link
              to="/products"
              className="px-8 py-4 bg-blue-600 hover:bg-blue-500 text-white rounded-2xl font-bold text-lg transition-all shadow-[0_0_20px_rgba(59,130,246,0.4)] flex items-center gap-2"
            >
              Explore Products <ArrowRight className="w-5 h-5" />
            </Link>
            <Link
              to="/signup"
              className="px-8 py-4 bg-white/5 hover:bg-white/10 text-white border border-white/10 rounded-2xl font-bold text-lg transition-all"
            >
              Join the Lab
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 bg-white/[0.02] border-y border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((f, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                viewport={{ once: true }}
                className="p-6 bg-white/5 rounded-2xl border border-white/10 hover:border-blue-500/50 transition-colors"
              >
                <div className="w-12 h-12 bg-blue-600/20 rounded-xl flex items-center justify-center mb-4">
                  <f.icon className="w-6 h-6 text-blue-400" />
                </div>
                <h3 className="text-xl font-bold text-white mb-2">{f.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{f.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between mb-12">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Featured <span className="text-blue-500">Items</span></h2>
              <p className="text-gray-400">Handpicked premium products for your testing pleasure.</p>
            </div>
            <Link to="/products" className="hidden md:flex items-center gap-2 text-blue-400 hover:text-blue-300 font-bold transition-colors">
              View All <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {featuredProducts.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
