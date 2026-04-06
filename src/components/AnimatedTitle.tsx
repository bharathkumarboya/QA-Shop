import React from 'react';
import { motion } from 'motion/react';
import { ShoppingCart } from 'lucide-react';

export const AnimatedTitle: React.FC = () => {
  return (
    <div className="relative flex flex-col items-center justify-center py-12">
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="flex items-center gap-4"
      >
        <motion.div
          animate={{ 
            rotateY: [0, 360],
            y: [0, -10, 0]
          }}
          transition={{ 
            rotateY: { duration: 4, repeat: Infinity, ease: "linear" },
            y: { duration: 2, repeat: Infinity, ease: "easeInOut" }
          }}
          className="p-4 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl shadow-[0_0_30px_rgba(59,130,246,0.5)]"
        >
          <ShoppingCart className="w-12 h-12 text-white" />
        </motion.div>
        
        <div className="flex flex-col">
          <motion.h1
            animate={{ 
              y: [0, -5, 0],
              textShadow: [
                "0 0 10px rgba(255,255,255,0.5)",
                "0 0 20px rgba(59,130,246,0.8)",
                "0 0 10px rgba(255,255,255,0.5)"
              ]
            }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            className="text-6xl md:text-8xl font-bold tracking-tighter text-white font-sans"
            style={{ perspective: "1000px" }}
          >
            QA <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500">Shop</span>
          </motion.h1>
        </div>
      </motion.div>
    </div>
  );
};
