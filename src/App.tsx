import { useState, createContext, useContext, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search, ShoppingCart, X, Plus, Minus, Trash2,
  Coffee, Star, MapPin, ArrowRight, Check,
  Package, CreditCard, Truck
} from 'lucide-react';
import { Product, CartItem, CheckoutForm } from './types';
import { products, categories } from './data';

// Cart Context
interface CartContextType {
  items: CartItem[];
  addToCart: (product: Product, quantity?: number) => void;
  removeFromCart: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  totalItems: number;
  totalPrice: number;
}

const CartContext = createContext<CartContextType | null>(null);

function useCart() {
  const context = useContext(CartContext);
  if (!context) throw new Error('useCart must be used within CartProvider');
  return context;
}

// Header Component
function Header({
  searchQuery,
  setSearchQuery,
  onCartClick,
}: {
  searchQuery: string;
  setSearchQuery: (q: string) => void;
  onCartClick: () => void;
}) {
  const { totalItems } = useCart();
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-cream-50/95 backdrop-blur-md border-b border-warm-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <Coffee className="w-7 h-7 text-espresso" />
            <div>
              <h1 className="text-xl sm:text-2xl font-bold text-espresso tracking-tight">
                Ember & Bloom
              </h1>
              <p className="text-[10px] sm:text-xs text-warm-400 tracking-widest uppercase font-sans hidden sm:block">
                Specialty Coffee Roasters
              </p>
            </div>
          </div>

          {/* Desktop Search */}
          <div className="hidden md:flex flex-1 max-w-md mx-8">
            <div className="relative w-full">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-warm-400" />
              <input
                type="text"
                placeholder="Search coffees..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 bg-cream-100 border border-warm-200 rounded-full text-sm font-sans text-espresso placeholder:text-warm-300 focus:outline-none focus:ring-2 focus:ring-copper/30 focus:border-copper transition-all"
              />
            </div>
          </div>

          {/* Right side */}
          <div className="flex items-center gap-3">
            {/* Mobile search toggle */}
            <button
              onClick={() => setMobileSearchOpen(!mobileSearchOpen)}
              className="md:hidden p-2 text-espresso hover:bg-cream-100 rounded-full transition-colors"
            >
              <Search className="w-5 h-5" />
            </button>

            {/* Cart button */}
            <button
              onClick={onCartClick}
              className="relative p-2.5 text-espresso hover:bg-cream-100 rounded-full transition-colors"
            >
              <ShoppingCart className="w-5 h-5" />
              {totalItems > 0 && (
                <motion.span
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="absolute -top-0.5 -right-0.5 w-5 h-5 bg-copper text-white text-xs font-sans font-bold rounded-full flex items-center justify-center"
                >
                  {totalItems}
                </motion.span>
              )}
            </button>
          </div>
        </div>

        {/* Mobile search bar */}
        <AnimatePresence>
          {mobileSearchOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="md:hidden overflow-hidden pb-3"
            >
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-warm-400" />
                <input
                  type="text"
                  placeholder="Search coffees..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  autoFocus
                  className="w-full pl-10 pr-4 py-2.5 bg-cream-100 border border-warm-200 rounded-full text-sm font-sans text-espresso placeholder:text-warm-300 focus:outline-none focus:ring-2 focus:ring-copper/30 focus:border-copper transition-all"
                />
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}

// Category Filter
function CategoryFilter({
  activeCategory,
  setActiveCategory,
}: {
  activeCategory: string;
  setActiveCategory: (cat: string) => void;
}) {
  return (
    <div className="flex flex-wrap gap-2 sm:gap-3">
      {categories.map((cat) => (
        <button
          key={cat.id}
          onClick={() => setActiveCategory(cat.id)}
          className={`px-4 py-2 rounded-full text-sm font-sans tracking-wide transition-all duration-300 ${
            activeCategory === cat.id
              ? 'bg-espresso text-cream-50 shadow-md'
              : 'bg-cream-100 text-warm-600 hover:bg-warm-200 border border-warm-200'
          }`}
        >
          {cat.label}
        </button>
      ))}
    </div>
  );
}

// Roast Level Indicator
function RoastLevel({ level }: { level: number }) {
  return (
    <div className="flex items-center gap-1">
      {[1, 2, 3, 4, 5].map((i) => (
        <div
          key={i}
          className={`w-2.5 h-2.5 rounded-full transition-colors ${
            i <= level ? 'bg-espresso' : 'bg-warm-200'
          }`}
        />
      ))}
    </div>
  );
}

// Product Card
function ProductCard({
  product,
  onSelect,
}: {
  product: Product;
  onSelect: (product: Product) => void;
}) {
  const { addToCart } = useCart();

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 20 }}
      transition={{ duration: 0.3 }}
      className="bg-white rounded-2xl overflow-hidden border border-warm-100 card-hover group cursor-pointer"
      onClick={() => onSelect(product)}
    >
      {/* Image */}
      <div className="relative aspect-square overflow-hidden bg-cream-100">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute top-3 left-3">
          <span className="px-2.5 py-1 bg-cream-50/90 backdrop-blur-sm rounded-full text-xs font-sans font-medium text-espresso">
            {product.category === 'light' ? 'Light' : product.category === 'medium' ? 'Medium' : 'Dark'} Roast
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="p-4 sm:p-5">
        <div className="flex items-start justify-between gap-2 mb-2">
          <div>
            <h3 className="font-bold text-espresso text-base sm:text-lg leading-tight">
              {product.name}
            </h3>
            <div className="flex items-center gap-1 mt-1 text-warm-400">
              <MapPin className="w-3 h-3" />
              <span className="text-xs font-sans">{product.origin}</span>
            </div>
          </div>
          <span className="text-lg font-bold text-copper font-sans">
            ${product.price.toFixed(2)}
          </span>
        </div>

        {/* Flavor Notes */}
        <div className="flex flex-wrap gap-1.5 mt-3 mb-4">
          {product.notes.slice(0, 3).map((note) => (
            <span
              key={note}
              className="px-2 py-0.5 bg-cream-100 rounded-full text-xs font-sans text-warm-600"
            >
              {note}
            </span>
          ))}
        </div>

        {/* Roast Level & Add to Cart */}
        <div className="flex items-center justify-between">
          <RoastLevel level={product.roastLevel} />
          <button
            onClick={(e) => {
              e.stopPropagation();
              addToCart(product);
            }}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-espresso text-cream-50 rounded-full text-xs font-sans font-medium tracking-wide hover:bg-mocha transition-colors active:scale-95"
          >
            <Plus className="w-3.5 h-3.5" />
            Add
          </button>
        </div>
      </div>
    </motion.div>
  );
}

// Product Detail Modal
function ProductDetail({
  product,
  onClose,
}: {
  product: Product;
  onClose: () => void;
}) {
  const { addToCart } = useCart();
  const [quantity, setQuantity] = useState(1);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-espresso/60 backdrop-blur-sm"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0, y: 20 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.9, opacity: 0, y: 20 }}
        transition={{ type: 'spring', damping: 25 }}
        className="bg-cream-50 rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 z-10 p-2 bg-cream-50/90 backdrop-blur-sm rounded-full hover:bg-cream-200 transition-colors"
          >
            <X className="w-5 h-5 text-espresso" />
          </button>

          <div className="aspect-video sm:aspect-[16/10] overflow-hidden rounded-t-2xl">
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        <div className="p-6 sm:p-8">
          <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold text-espresso">
                {product.name}
              </h2>
              <div className="flex items-center gap-2 mt-2 text-warm-400">
                <MapPin className="w-4 h-4" />
                <span className="font-sans text-sm">{product.origin}</span>
                <span className="text-warm-200">•</span>
                <span className="font-sans text-sm">{product.weight}</span>
              </div>
            </div>
            <span className="text-3xl font-bold text-copper font-sans">
              ${product.price.toFixed(2)}
            </span>
          </div>

          <p className="text-warm-600 leading-relaxed mb-6 font-sans text-sm sm:text-base">
            {product.description}
          </p>

          {/* Details Grid */}
          <div className="grid grid-cols-2 gap-4 mb-6">
            <div className="bg-cream-100 rounded-xl p-4">
              <p className="text-xs font-sans text-warm-400 uppercase tracking-wider mb-1">Roast Level</p>
              <RoastLevel level={product.roastLevel} />
            </div>
            <div className="bg-cream-100 rounded-xl p-4">
              <p className="text-xs font-sans text-warm-400 uppercase tracking-wider mb-1">Category</p>
              <p className="font-sans text-sm font-medium text-espresso capitalize">{product.category} Roast</p>
            </div>
          </div>

          {/* Flavor Notes */}
          <div className="mb-6">
            <p className="text-xs font-sans text-warm-400 uppercase tracking-wider mb-2">Tasting Notes</p>
            <div className="flex flex-wrap gap-2">
              {product.notes.map((note) => (
                <span
                  key={note}
                  className="px-3 py-1.5 bg-warm-100 rounded-full text-sm font-sans text-espresso"
                >
                  {note}
                </span>
              ))}
            </div>
          </div>

          {/* Add to Cart */}
          <div className="flex items-center gap-4 pt-4 border-t border-warm-200">
            <div className="flex items-center border border-warm-200 rounded-full">
              <button
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="p-2.5 hover:bg-cream-100 rounded-l-full transition-colors"
              >
                <Minus className="w-4 h-4 text-espresso" />
              </button>
              <span className="px-4 font-sans font-medium text-espresso min-w-[2rem] text-center">
                {quantity}
              </span>
              <button
                onClick={() => setQuantity(quantity + 1)}
                className="p-2.5 hover:bg-cream-100 rounded-r-full transition-colors"
              >
                <Plus className="w-4 h-4 text-espresso" />
              </button>
            </div>
            <button
              onClick={() => {
                addToCart(product, quantity);
                onClose();
              }}
              className="flex-1 btn-primary flex items-center justify-center gap-2"
            >
              <ShoppingCart className="w-4 h-4" />
              Add to Cart — ${(product.price * quantity).toFixed(2)}
            </button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

// Cart Sidebar
function CartSidebar({
  isOpen,
  onClose,
  onCheckout,
}: {
  isOpen: boolean;
  onClose: () => void;
  onCheckout: () => void;
}) {
  const { items, removeFromCart, updateQuantity, totalPrice, totalItems } = useCart();

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-espresso/50 backdrop-blur-sm"
            onClick={onClose}
          />

          {/* Sidebar */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 30, stiffness: 300 }}
            className="fixed right-0 top-0 bottom-0 z-50 w-full max-w-md bg-cream-50 shadow-2xl flex flex-col"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b border-warm-200">
              <div className="flex items-center gap-2">
                <ShoppingCart className="w-5 h-5 text-espresso" />
                <h2 className="text-xl font-bold text-espresso">Your Cart</h2>
                <span className="px-2 py-0.5 bg-espresso text-cream-50 rounded-full text-xs font-sans">
                  {totalItems}
                </span>
              </div>
              <button
                onClick={onClose}
                className="p-2 hover:bg-cream-100 rounded-full transition-colors"
              >
                <X className="w-5 h-5 text-espresso" />
              </button>
            </div>

            {/* Cart Items */}
            <div className="flex-1 overflow-y-auto p-6">
              {items.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full text-center">
                  <Coffee className="w-16 h-16 text-warm-200 mb-4" />
                  <p className="text-warm-400 font-sans">Your cart is empty</p>
                  <p className="text-sm text-warm-300 font-sans mt-1">
                    Add some exceptional coffee to get started
                  </p>
                </div>
              ) : (
                <div className="space-y-4">
                  <AnimatePresence>
                    {items.map((item) => (
                      <motion.div
                        key={item.product.id}
                        layout
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20, height: 0 }}
                        className="flex gap-4 bg-white rounded-xl p-3 border border-warm-100"
                      >
                        <img
                          src={item.product.image}
                          alt={item.product.name}
                          className="w-16 h-16 rounded-lg object-cover flex-shrink-0"
                        />
                        <div className="flex-1 min-w-0">
                          <h4 className="font-bold text-espresso text-sm truncate">
                            {item.product.name}
                          </h4>
                          <p className="text-xs text-warm-400 font-sans">
                            {item.product.weight}
                          </p>
                          <div className="flex items-center justify-between mt-2">
                            <div className="flex items-center border border-warm-200 rounded-full">
                              <button
                                onClick={() =>
                                  updateQuantity(item.product.id, item.quantity - 1)
                                }
                                className="p-1 hover:bg-cream-100 rounded-l-full transition-colors"
                              >
                                <Minus className="w-3 h-3" />
                              </button>
                              <span className="px-2 text-xs font-sans font-medium">
                                {item.quantity}
                              </span>
                              <button
                                onClick={() =>
                                  updateQuantity(item.product.id, item.quantity + 1)
                                }
                                className="p-1 hover:bg-cream-100 rounded-r-full transition-colors"
                              >
                                <Plus className="w-3 h-3" />
                              </button>
                            </div>
                            <span className="font-sans font-bold text-copper text-sm">
                              ${(item.product.price * item.quantity).toFixed(2)}
                            </span>
                          </div>
                        </div>
                        <button
                          onClick={() => removeFromCart(item.product.id)}
                          className="self-start p-1.5 text-warm-300 hover:text-red-500 hover:bg-red-50 rounded-full transition-colors"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </motion.div>
                    ))}
                  </AnimatePresence>
                </div>
              )}
            </div>

            {/* Footer */}
            {items.length > 0 && (
              <div className="p-6 border-t border-warm-200 bg-white">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-sans text-warm-400 text-sm">Subtotal</span>
                  <span className="font-sans font-bold text-espresso">
                    ${totalPrice.toFixed(2)}
                  </span>
                </div>
                <div className="flex items-center justify-between mb-4">
                  <span className="font-sans text-warm-400 text-sm">Shipping</span>
                  <span className="font-sans text-sage text-sm font-medium">
                    {totalPrice >= 50 ? 'Free' : '$5.95'}
                  </span>
                </div>
                <div className="flex items-center justify-between pt-3 border-t border-warm-100 mb-4">
                  <span className="font-bold text-espresso">Total</span>
                  <span className="text-xl font-bold text-copper font-sans">
                    ${(totalPrice + (totalPrice >= 50 ? 0 : 5.95)).toFixed(2)}
                  </span>
                </div>
                {totalPrice < 50 && (
                  <p className="text-xs text-warm-400 font-sans text-center mb-3">
                    Add ${(50 - totalPrice).toFixed(2)} more for free shipping!
                  </p>
                )}
                <button onClick={onCheckout} className="w-full btn-primary flex items-center justify-center gap-2">
                  <CreditCard className="w-4 h-4" />
                  Proceed to Checkout
                </button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

// Checkout Component
function Checkout({
  onClose,
  onComplete,
}: {
  onClose: () => void;
  onComplete: () => void;
}) {
  const { items, totalPrice, clearCart } = useCart();
  const [form, setForm] = useState<CheckoutForm>({
    name: '',
    email: '',
    address: '',
    city: '',
    zip: '',
    cardNumber: '',
    expiry: '',
    cvv: '',
  });
  const [step, setStep] = useState<'details' | 'payment' | 'success'>('details');

  const shipping = totalPrice >= 50 ? 0 : 5.95;
  const total = totalPrice + shipping;

  const updateField = (field: keyof CheckoutForm, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = () => {
    if (step === 'details') {
      setStep('payment');
    } else {
      setStep('success');
      clearCart();
    }
  };

  if (step === 'success') {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-espresso/60 backdrop-blur-sm"
      >
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: 'spring', damping: 20 }}
          className="bg-cream-50 rounded-2xl p-8 sm:p-12 max-w-md w-full text-center shadow-2xl"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: 'spring' }}
            className="w-20 h-20 bg-sage/20 rounded-full flex items-center justify-center mx-auto mb-6"
          >
            <Check className="w-10 h-10 text-sage" />
          </motion.div>
          <h2 className="text-2xl font-bold text-espresso mb-2">Order Confirmed!</h2>
          <p className="text-warm-400 font-sans text-sm mb-2">
            Thank you for your order. Your exceptional coffee is being prepared.
          </p>
          <p className="text-warm-400 font-sans text-sm mb-6">
            Order #EB-{Math.random().toString(36).substring(2, 8).toUpperCase()}
          </p>
          <div className="flex items-center justify-center gap-4 mb-8 text-warm-400">
            <div className="flex items-center gap-1.5">
              <Package className="w-4 h-4" />
              <span className="text-xs font-sans">Processing</span>
            </div>
            <ArrowRight className="w-4 h-4" />
            <div className="flex items-center gap-1.5">
              <Truck className="w-4 h-4" />
              <span className="text-xs font-sans">Shipping</span>
            </div>
            <ArrowRight className="w-4 h-4" />
            <div className="flex items-center gap-1.5">
              <Coffee className="w-4 h-4" />
              <span className="text-xs font-sans">Enjoy!</span>
            </div>
          </div>
          <button onClick={onComplete} className="btn-primary w-full">
            Continue Shopping
          </button>
        </motion.div>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-espresso/60 backdrop-blur-sm"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0, y: 20 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.9, opacity: 0, y: 20 }}
        className="bg-cream-50 rounded-2xl max-w-lg w-full max-h-[90vh] overflow-y-auto shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-warm-200">
          <h2 className="text-xl font-bold text-espresso">
            {step === 'details' ? 'Shipping Details' : 'Payment'}
          </h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-cream-100 rounded-full transition-colors"
          >
            <X className="w-5 h-5 text-espresso" />
          </button>
        </div>

        {/* Progress Steps */}
        <div className="px-6 pt-4">
          <div className="flex items-center gap-2">
            <div className={`flex-1 h-1 rounded-full ${step === 'details' ? 'bg-copper' : 'bg-sage'}`} />
            <div className={`flex-1 h-1 rounded-full ${step === 'payment' ? 'bg-copper' : 'bg-warm-200'}`} />
          </div>
          <div className="flex justify-between mt-1">
            <span className="text-xs font-sans text-warm-400">Details</span>
            <span className="text-xs font-sans text-warm-400">Payment</span>
          </div>
        </div>

        {/* Form */}
        <div className="p-6 space-y-4">
          {step === 'details' ? (
            <>
              <div>
                <label className="block text-xs font-sans text-warm-400 uppercase tracking-wider mb-1.5">Full Name</label>
                <input
                  type="text"
                  value={form.name}
                  onChange={(e) => updateField('name', e.target.value)}
                  placeholder="John Doe"
                  className="w-full px-4 py-2.5 bg-white border border-warm-200 rounded-lg text-sm font-sans text-espresso placeholder:text-warm-300 focus:outline-none focus:ring-2 focus:ring-copper/30 focus:border-copper"
                />
              </div>
              <div>
                <label className="block text-xs font-sans text-warm-400 uppercase tracking-wider mb-1.5">Email</label>
                <input
                  type="email"
                  value={form.email}
                  onChange={(e) => updateField('email', e.target.value)}
                  placeholder="john@example.com"
                  className="w-full px-4 py-2.5 bg-white border border-warm-200 rounded-lg text-sm font-sans text-espresso placeholder:text-warm-300 focus:outline-none focus:ring-2 focus:ring-copper/30 focus:border-copper"
                />
              </div>
              <div>
                <label className="block text-xs font-sans text-warm-400 uppercase tracking-wider mb-1.5">Address</label>
                <input
                  type="text"
                  value={form.address}
                  onChange={(e) => updateField('address', e.target.value)}
                  placeholder="123 Coffee Lane"
                  className="w-full px-4 py-2.5 bg-white border border-warm-200 rounded-lg text-sm font-sans text-espresso placeholder:text-warm-300 focus:outline-none focus:ring-2 focus:ring-copper/30 focus:border-copper"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-sans text-warm-400 uppercase tracking-wider mb-1.5">City</label>
                  <input
                    type="text"
                    value={form.city}
                    onChange={(e) => updateField('city', e.target.value)}
                    placeholder="Portland"
                    className="w-full px-4 py-2.5 bg-white border border-warm-200 rounded-lg text-sm font-sans text-espresso placeholder:text-warm-300 focus:outline-none focus:ring-2 focus:ring-copper/30 focus:border-copper"
                  />
                </div>
                <div>
                  <label className="block text-xs font-sans text-warm-400 uppercase tracking-wider mb-1.5">ZIP Code</label>
                  <input
                    type="text"
                    value={form.zip}
                    onChange={(e) => updateField('zip', e.target.value)}
                    placeholder="97201"
                    className="w-full px-4 py-2.5 bg-white border border-warm-200 rounded-lg text-sm font-sans text-espresso placeholder:text-warm-300 focus:outline-none focus:ring-2 focus:ring-copper/30 focus:border-copper"
                  />
                </div>
              </div>
            </>
          ) : (
            <>
              <div>
                <label className="block text-xs font-sans text-warm-400 uppercase tracking-wider mb-1.5">Card Number</label>
                <input
                  type="text"
                  value={form.cardNumber}
                  onChange={(e) => updateField('cardNumber', e.target.value)}
                  placeholder="4242 4242 4242 4242"
                  maxLength={19}
                  className="w-full px-4 py-2.5 bg-white border border-warm-200 rounded-lg text-sm font-sans text-espresso placeholder:text-warm-300 focus:outline-none focus:ring-2 focus:ring-copper/30 focus:border-copper"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-sans text-warm-400 uppercase tracking-wider mb-1.5">Expiry</label>
                  <input
                    type="text"
                    value={form.expiry}
                    onChange={(e) => updateField('expiry', e.target.value)}
                    placeholder="MM/YY"
                    maxLength={5}
                    className="w-full px-4 py-2.5 bg-white border border-warm-200 rounded-lg text-sm font-sans text-espresso placeholder:text-warm-300 focus:outline-none focus:ring-2 focus:ring-copper/30 focus:border-copper"
                  />
                </div>
                <div>
                  <label className="block text-xs font-sans text-warm-400 uppercase tracking-wider mb-1.5">CVV</label>
                  <input
                    type="text"
                    value={form.cvv}
                    onChange={(e) => updateField('cvv', e.target.value)}
                    placeholder="123"
                    maxLength={4}
                    className="w-full px-4 py-2.5 bg-white border border-warm-200 rounded-lg text-sm font-sans text-espresso placeholder:text-warm-300 focus:outline-none focus:ring-2 focus:ring-copper/30 focus:border-copper"
                  />
                </div>
              </div>

              {/* Order Summary */}
              <div className="bg-cream-100 rounded-xl p-4 mt-4">
                <p className="text-xs font-sans text-warm-400 uppercase tracking-wider mb-3">Order Summary</p>
                {items.map((item) => (
                  <div key={item.product.id} className="flex justify-between py-1">
                    <span className="text-sm font-sans text-espresso">
                      {item.product.name} × {item.quantity}
                    </span>
                    <span className="text-sm font-sans font-medium text-espresso">
                      ${(item.product.price * item.quantity).toFixed(2)}
                    </span>
                  </div>
                ))}
                <div className="border-t border-warm-200 mt-2 pt-2">
                  <div className="flex justify-between">
                    <span className="text-sm font-sans text-warm-400">Shipping</span>
                    <span className="text-sm font-sans text-sage">{shipping === 0 ? 'Free' : `$${shipping.toFixed(2)}`}</span>
                  </div>
                  <div className="flex justify-between mt-1">
                    <span className="font-bold text-espresso">Total</span>
                    <span className="font-bold text-copper font-sans">${total.toFixed(2)}</span>
                  </div>
                </div>
              </div>
            </>
          )}
        </div>

        {/* Footer */}
        <div className="p-6 border-t border-warm-200 flex gap-3">
          {step === 'payment' && (
            <button
              onClick={() => setStep('details')}
              className="btn-secondary flex-1"
            >
              Back
            </button>
          )}
          <button onClick={handleSubmit} className="btn-primary flex-1 flex items-center justify-center gap-2">
            {step === 'details' ? (
              <>
                Continue <ArrowRight className="w-4 h-4" />
              </>
            ) : (
              <>
                <CreditCard className="w-4 h-4" /> Place Order — ${total.toFixed(2)}
              </>
            )}
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
}

// Hero Section
function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-espresso via-mocha to-espresso text-cream-50">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 25% 25%, rgba(184, 115, 51, 0.3) 0%, transparent 50%),
                           radial-gradient(circle at 75% 75%, rgba(212, 168, 83, 0.2) 0%, transparent 50%)`
        }} />
      </div>
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-2xl"
        >
          <p className="text-copper font-sans text-sm tracking-widest uppercase mb-3">
            ✦ Freshly Roasted, Delivered to You
          </p>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight mb-4">
            Exceptional Coffee,{' '}
            <span className="text-amber">Thoughtfully</span>{' '}
            Sourced
          </h2>
          <p className="text-cream-300 font-sans text-base sm:text-lg leading-relaxed mb-8 max-w-lg">
            We partner with farmers across the globe to bring you single-origin coffees
            roasted to perfection. Every bean tells a story.
          </p>
          <div className="flex flex-wrap gap-6 text-sm font-sans">
            <div className="flex items-center gap-2">
              <Coffee className="w-5 h-5 text-copper" />
              <span className="text-cream-200">Single Origin</span>
            </div>
            <div className="flex items-center gap-2">
              <Star className="w-5 h-5 text-copper" />
              <span className="text-cream-200">Small Batch</span>
            </div>
            <div className="flex items-center gap-2">
              <Truck className="w-5 h-5 text-copper" />
              <span className="text-cream-200">Free Shipping $50+</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

// Main App
export default function App() {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('all');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [cartOpen, setCartOpen] = useState(false);
  const [checkoutOpen, setCheckoutOpen] = useState(false);

  // Cart functions
  const addToCart = useCallback((product: Product, quantity = 1) => {
    setCartItems((prev) => {
      const existing = prev.find((item) => item.product.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [...prev, { product, quantity }];
    });
  }, []);

  const removeFromCart = useCallback((productId: string) => {
    setCartItems((prev) => prev.filter((item) => item.product.id !== productId));
  }, []);

  const updateQuantity = useCallback((productId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }
    setCartItems((prev) =>
      prev.map((item) =>
        item.product.id === productId ? { ...item, quantity } : item
      )
    );
  }, [removeFromCart]);

  const clearCart = useCallback(() => setCartItems([]), []);

  const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = cartItems.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );

  // Filter products
  const filteredProducts = products.filter((product) => {
    const matchesSearch =
      product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.origin.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.notes.some((note) =>
        note.toLowerCase().includes(searchQuery.toLowerCase())
      );
    const matchesCategory =
      activeCategory === 'all' || product.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <CartContext.Provider
      value={{
        items: cartItems,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        totalItems,
        totalPrice,
      }}
    >
      <div className="min-h-screen bg-cream-50">
        <Header
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          onCartClick={() => setCartOpen(true)}
        />

        <Hero />

        {/* Products Section */}
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
            <div>
              <h3 className="text-2xl sm:text-3xl font-bold text-espresso">
                Our Collection
              </h3>
              <p className="text-warm-400 font-sans text-sm mt-1">
                {filteredProducts.length} coffee{filteredProducts.length !== 1 ? 's' : ''} available
              </p>
            </div>
            <CategoryFilter
              activeCategory={activeCategory}
              setActiveCategory={setActiveCategory}
            />
          </div>

          {/* Product Grid */}
          {filteredProducts.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
              <AnimatePresence mode="popLayout">
                {filteredProducts.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    onSelect={setSelectedProduct}
                  />
                ))}
              </AnimatePresence>
            </div>
          ) : (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-16"
            >
              <Coffee className="w-16 h-16 text-warm-200 mx-auto mb-4" />
              <p className="text-warm-400 font-sans text-lg">No coffees found</p>
              <p className="text-warm-300 font-sans text-sm mt-1">
                Try adjusting your search or filters
              </p>
              <button
                onClick={() => {
                  setSearchQuery('');
                  setActiveCategory('all');
                }}
                className="mt-4 btn-secondary text-xs"
              >
                Clear Filters
              </button>
            </motion.div>
          )}
        </main>

        {/* Footer */}
        <footer className="bg-espresso text-cream-300 py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <Coffee className="w-5 h-5 text-copper" />
                  <span className="font-bold text-cream-50 text-lg">Ember & Bloom</span>
                </div>
                <p className="text-sm font-sans text-cream-400 leading-relaxed">
                  Specialty coffee roasters dedicated to bringing you the world's finest single-origin beans.
                </p>
              </div>
              <div>
                <h4 className="font-sans text-xs uppercase tracking-widest text-copper mb-3">Quick Links</h4>
                <ul className="space-y-2 font-sans text-sm">
                  <li><button className="hover:text-cream-50 transition-colors">Our Story</button></li>
                  <li><button className="hover:text-cream-50 transition-colors">Brewing Guides</button></li>
                  <li><button className="hover:text-cream-50 transition-colors">Subscription</button></li>
                  <li><button className="hover:text-cream-50 transition-colors">Wholesale</button></li>
                </ul>
              </div>
              <div>
                <h4 className="font-sans text-xs uppercase tracking-widest text-copper mb-3">Support</h4>
                <ul className="space-y-2 font-sans text-sm">
                  <li><button className="hover:text-cream-50 transition-colors">Shipping Info</button></li>
                  <li><button className="hover:text-cream-50 transition-colors">Returns</button></li>
                  <li><button className="hover:text-cream-50 transition-colors">FAQ</button></li>
                  <li><button className="hover:text-cream-50 transition-colors">Contact Us</button></li>
                </ul>
              </div>
            </div>
            <div className="border-t border-mocha mt-8 pt-8 text-center">
              <p className="text-xs font-sans text-cream-500">
                © 2026 Ember & Bloom Coffee Roasters. All rights reserved.
              </p>
            </div>
          </div>
        </footer>

        {/* Modals & Overlays */}
        <AnimatePresence>
          {selectedProduct && (
            <ProductDetail
              product={selectedProduct}
              onClose={() => setSelectedProduct(null)}
            />
          )}
        </AnimatePresence>

        <CartSidebar
          isOpen={cartOpen}
          onClose={() => setCartOpen(false)}
          onCheckout={() => {
            setCartOpen(false);
            setCheckoutOpen(true);
          }}
        />

        <AnimatePresence>
          {checkoutOpen && (
            <Checkout
              onClose={() => setCheckoutOpen(false)}
              onComplete={() => setCheckoutOpen(false)}
            />
          )}
        </AnimatePresence>
      </div>
    </CartContext.Provider>
  );
}
