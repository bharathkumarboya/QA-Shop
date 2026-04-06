import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { Star, ShoppingCart, Heart, ArrowLeft, ShieldCheck, Truck, RotateCcw, MessageSquare } from 'lucide-react';
import { PRODUCTS, Product } from '../data/products';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { useNotify } from '../context/NotificationContext';
import { formatPrice } from '../lib/utils';
import { ProductCard } from '../components/ProductCard';

export const ProductDetails: React.FC = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart, addToRecentlyViewed, recentlyViewed, recommendedProducts } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();
  const { notify } = useNotify();
  
  const [product, setProduct] = useState<Product | null>(null);
  const [zoomPos, setZoomPos] = useState({ x: 0, y: 0 });
  const [isZoomed, setIsZoomed] = useState(false);

  useEffect(() => {
    const found = PRODUCTS.find(p => p.id === id);
    if (found) {
      setProduct(found);
      addToRecentlyViewed(found);
      window.scrollTo(0, 0);
    } else {
      navigate('/products');
    }
  }, [id]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const { left, top, width, height } = e.currentTarget.getBoundingClientRect();
    const x = ((e.pageX - left - window.scrollX) / width) * 100;
    const y = ((e.pageY - top - window.scrollY) / height) * 100;
    setZoomPos({ x, y });
  };

  if (!product) return null;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <button onClick={() => navigate(-1)} className="flex items-center gap-2 text-gray-400 hover:text-white mb-8 transition-colors">
        <ArrowLeft className="w-5 h-5" /> Back to Products
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-20">
        {/* Image Section with Zoom */}
        <div 
          className="relative aspect-square rounded-[2.5rem] overflow-hidden bg-white/5 border border-white/10 cursor-zoom-in group"
          onMouseMove={handleMouseMove}
          onMouseEnter={() => setIsZoomed(true)}
          onMouseLeave={() => setIsZoomed(false)}
        >
          <img 
            src={product.image} 
            alt={product.name} 
            className={`w-full h-full object-cover transition-transform duration-200 ${isZoomed ? 'scale-150' : 'scale-100'}`}
            style={isZoomed ? { transformOrigin: `${zoomPos.x}% ${zoomPos.y}%` } : {}}
            referrerPolicy="no-referrer"
          />
          <div className="absolute top-6 right-6 flex flex-col gap-3">
            <button
              onClick={() => toggleWishlist(product)}
              className={`p-4 rounded-full backdrop-blur-md border transition-all ${
                isInWishlist(product.id) ? 'bg-red-500 border-red-500 text-white' : 'bg-black/20 border-white/20 text-white hover:bg-white/20'
              }`}
            >
              <Heart className={`w-6 h-6 ${isInWishlist(product.id) ? 'fill-current' : ''}`} />
            </button>
          </div>
        </div>

        {/* Content Section */}
        <div className="flex flex-col justify-center">
          <div className="flex items-center gap-4 mb-6">
            <span className="px-3 py-1 bg-blue-600/20 text-blue-400 rounded-full text-xs font-bold uppercase tracking-wider border border-blue-500/20">
              {product.category}
            </span>
            <div className="flex items-center gap-1 text-yellow-400">
              <Star className="w-5 h-5 fill-current" />
              <span className="font-bold">{product.rating}</span>
              <span className="text-gray-500 text-sm ml-1">({product.reviews.length} reviews)</span>
            </div>
          </div>

          <h1 className="text-5xl font-bold text-white mb-4 leading-tight">{product.name}</h1>
          <p className="text-xl text-gray-400 mb-8 leading-relaxed">{product.description}</p>

          <div className="flex items-center gap-6 mb-10">
            <span className="text-4xl font-bold text-blue-500">{formatPrice(product.price)}</span>
            <span className={`px-4 py-1.5 rounded-xl text-sm font-bold uppercase ${
              product.stock > 0 ? 'bg-green-500/10 text-green-400 border border-green-500/20' : 'bg-red-500/10 text-red-400 border border-red-500/20'
            }`}>
              {product.stock > 0 ? `In Stock (${product.stock})` : 'Out of Stock'}
            </span>
          </div>

          <div className="flex gap-4 mb-12">
            <button
              onClick={() => {
                addToCart(product);
                notify('Item added to cart', 'success');
              }}
              disabled={product.stock === 0}
              className="flex-1 py-5 bg-blue-600 hover:bg-blue-500 disabled:bg-gray-800 disabled:text-gray-600 text-white rounded-2xl font-bold text-lg transition-all flex items-center justify-center gap-3 shadow-lg shadow-blue-600/20"
            >
              <ShoppingCart className="w-6 h-6" /> Add to Cart
            </button>
          </div>

          <div className="grid grid-cols-3 gap-4 p-6 bg-white/5 rounded-3xl border border-white/10">
            <div className="flex flex-col items-center text-center gap-2">
              <ShieldCheck className="w-6 h-6 text-blue-400" />
              <span className="text-[10px] text-gray-400 font-bold uppercase">1 Year Warranty</span>
            </div>
            <div className="flex flex-col items-center text-center gap-2 border-x border-white/10">
              <Truck className="w-6 h-6 text-green-400" />
              <span className="text-[10px] text-gray-400 font-bold uppercase">Free Delivery</span>
            </div>
            <div className="flex flex-col items-center text-center gap-2">
              <RotateCcw className="w-6 h-6 text-red-400" />
              <span className="text-[10px] text-gray-400 font-bold uppercase">7 Day Return</span>
            </div>
          </div>
        </div>
      </div>

      {/* Reviews Section */}
      <section className="mb-24">
        <h2 className="text-3xl font-bold text-white mb-10 flex items-center gap-3">
          <MessageSquare className="w-8 h-8 text-blue-500" /> Customer Reviews
        </h2>
        {product.reviews.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {product.reviews.map(review => (
              <div key={review.id} className="p-6 bg-white/5 rounded-3xl border border-white/10">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <p className="text-white font-bold">{review.username}</p>
                    <p className="text-gray-500 text-xs">{review.date}</p>
                  </div>
                  <div className="flex text-yellow-400">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className={`w-4 h-4 ${i < review.rating ? 'fill-current' : 'opacity-20'}`} />
                    ))}
                  </div>
                </div>
                <p className="text-gray-300 italic">"{review.comment}"</p>
              </div>
            ))}
          </div>
        ) : (
          <div className="p-12 text-center bg-white/5 rounded-3xl border border-dashed border-white/10">
            <p className="text-gray-500">No reviews yet. Be the first to review!</p>
          </div>
        )}
      </section>

      {/* Recommended Products */}
      {recommendedProducts.length > 0 && (
        <section className="mb-24">
          <h2 className="text-3xl font-bold text-white mb-10">Recommended <span className="text-blue-500">For You</span></h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {recommendedProducts.map(p => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}

      {/* Recently Viewed */}
      {recentlyViewed.length > 1 && (
        <section>
          <h2 className="text-3xl font-bold text-white mb-10">Recently <span className="text-gray-500">Viewed</span></h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
            {recentlyViewed.filter(p => p.id !== product.id).map(p => (
              <Link key={p.id} to={`/product/${p.id}`} className="group block p-4 bg-white/5 rounded-2xl border border-white/10 hover:border-blue-500/50 transition-all">
                <img src={p.image} alt={p.name} className="aspect-square rounded-xl object-cover mb-4 group-hover:scale-105 transition-transform" referrerPolicy="no-referrer" />
                <h4 className="text-white font-bold text-sm line-clamp-1">{p.name}</h4>
                <p className="text-blue-400 font-bold text-xs mt-1">{formatPrice(p.price)}</p>
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  );
};
