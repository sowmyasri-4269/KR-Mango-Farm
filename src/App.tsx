import { useState, useMemo, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ShoppingCart, 
  Leaf, 
  MapPin, 
  Truck, 
  ShieldCheck, 
  Menu, 
  X, 
  Trash2, 
  CreditCard, 
  Banknote,
  Search,
  Filter,
  ChevronRight,
  Plus,
  Minus
} from 'lucide-react';
import { MANGOS, Mango, Review } from './constants';
import { MangoCard } from './components/MangoCard';
import { ReviewSection } from './components/ReviewSection';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger, SheetFooter } from '@/components/ui/sheet';
import { Separator } from '@/components/ui/separator';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';

// Initial reviews to show something
const INITIAL_REVIEWS: Review[] = [
  { id: 'r1', mangoId: 'anganapalli', userName: 'Venkatesh K.', rating: 5, comment: 'Best Banganapalli I have ever tasted! Extremely sweet and fresh.', createdAt: Date.now() - 86400000 * 2 },
  { id: 'r2', mangoId: 'anganapalli', userName: 'Anjali D.', rating: 4.5, comment: 'Very juicy, but delivery took an extra day. Still worth it.', createdAt: Date.now() - 86400000 * 5 },
  { id: 'r3', mangoId: 'suvarnarekha', userName: 'Prakash R.', rating: 4, comment: 'Perfect balance of sweet and sour. My family loved it.', createdAt: Date.now() - 86400000 * 1 },
];

export default function App() {
  const [cart, setCart] = useState<{ mango: Mango; quantity: number }[]>([]);
  const [reviews, setReviews] = useState<Review[]>(INITIAL_REVIEWS);
  const [filter, setFilter] = useState<'All' | 'AP Varieties' | 'Premium'>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedMango, setSelectedMango] = useState<Mango | null>(null);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState<'COD' | 'Online'>('Online');

  // Filter logic
  const filteredMangos = useMemo(() => {
    return MANGOS.filter(m => {
      const matchesSearch = m.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                             m.description.toLowerCase().includes(searchQuery.toLowerCase());
      if (filter === 'All') return matchesSearch;
      if (filter === 'AP Varieties') return matchesSearch && m.isAPVariety;
      if (filter === 'Premium') return matchesSearch && m.category === 'Premium';
      return matchesSearch;
    });
  }, [filter, searchQuery]);

  // Cart logic
  const addToCart = (mango: Mango) => {
    setCart(prev => {
      const existing = prev.find(item => item.mango.id === mango.id);
      if (existing) {
        return prev.map(item => item.mango.id === mango.id ? { ...item, quantity: item.quantity + 1 } : item);
      }
      return [...prev, { mango, quantity: 1 }];
    });
  };

  const removeFromCart = (id: string) => {
    setCart(prev => prev.filter(item => item.mango.id !== id));
  };

  const updateQuantity = (id: string, delta: number) => {
    setCart(prev => prev.map(item => {
      if (item.mango.id === id) {
        const newQty = Math.max(1, item.quantity + delta);
        return { ...item, quantity: newQty };
      }
      return item;
    }));
  };

  const cartTotal = cart.reduce((acc, item) => acc + item.mango.pricePerKg * item.quantity, 0);

  // Review logic
  const addReview = (mangoId: string, reviewData: Omit<Review, 'id' | 'createdAt'>) => {
    const newReview: Review = {
      ...reviewData,
      id: Math.random().toString(36).substr(2, 9),
      createdAt: Date.now()
    };
    setReviews(prev => [newReview, ...prev]);
  };

  const getMangoReviews = (id: string) => reviews.filter(r => r.mangoId === id);
  const getAvgRating = (id: string) => {
    const mangoReviews = getMangoReviews(id);
    if (mangoReviews.length === 0) return 4.5; // Default for display
    return mangoReviews.reduce((acc, r) => acc + r.rating, 0) / mangoReviews.length;
  };

  return (
    <div className="min-h-screen bg-brand-secondary selection:bg-brand-accent selection:text-white">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/50 backdrop-blur-md border-b border-brand-border px-6 py-4 flex items-center justify-between h-20">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-brand-accent rounded-full flex items-center justify-center text-white">
            <Leaf size={22} />
          </div>
          <div>
            <h1 className="text-2xl font-serif font-bold text-brand-soil tracking-tight">KR Mango Farm</h1>
            <p className="text-[10px] uppercase tracking-[0.2em] text-brand-soil/60 font-bold">Andhra's Finest Soil</p>
          </div>
        </div>

        <div className="hidden md:flex items-center gap-10 text-xs font-bold uppercase tracking-widest text-brand-soil/80">
          <a href="#catalog" className="hover:text-brand-accent transition-colors border-b-2 border-transparent hover:border-brand-accent pb-1">The Orchard</a>
          <a href="#reviews" className="hover:text-brand-accent transition-colors border-b-2 border-transparent hover:border-brand-accent pb-1">Harvest Tales</a>
          <a href="#about" className="hover:text-brand-accent transition-colors border-b-2 border-transparent hover:border-brand-accent pb-1">Our Story</a>
        </div>

        <div className="flex items-center gap-4">
          <div className="relative group hidden sm:block">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-brand-accent transition-colors" size={16} />
            <Input 
              placeholder="Search mangoes..." 
              className="pl-10 h-10 w-64 rounded-full bg-brand-secondary/50 border-none focus-visible:ring-brand-accent"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          <Sheet>
            <SheetTrigger
              render={
                <Button variant="outline" className="relative rounded-full border-brand-primary/20 hover:border-brand-accent px-4 group">
                  <ShoppingCart size={20} className="text-brand-primary group-hover:text-brand-accent transition-colors" />
                  {cart.length > 0 && (
                    <span className="absolute -top-1 -right-1 w-5 h-5 bg-brand-accent text-white text-[10px] flex items-center justify-center rounded-full border-2 border-white">
                      {cart.reduce((acc, i) => acc + i.quantity, 0)}
                    </span>
                  )}
                  <span className="ml-2 font-medium hidden sm:inline">Cart</span>
                </Button>
              }
            />
            <SheetContent className="w-full sm:max-w-md flex flex-col p-6 bg-brand-secondary/30 backdrop-blur-3xl border-l-brand-primary/10">
              <SheetHeader className="pb-6">
                <SheetTitle className="text-2xl font-serif text-brand-primary">Your Harvest Basket</SheetTitle>
              </SheetHeader>
              <ScrollArea className="flex-grow pr-4 -mr-4">
                {cart.length === 0 ? (
                  <div className="flex flex-col items-center justify-center h-64 text-gray-400">
                    <ShoppingCart size={48} className="mb-4 opacity-20" />
                    <p className="text-lg">Your basket is empty</p>
                    <p className="text-sm">Add some fresh mangoes to get started!</p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {cart.map((item) => (
                      <motion.div 
                        key={item.mango.id}
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100 flex gap-4"
                      >
                        <img 
                          src={item.mango.image} 
                          alt={item.mango.name} 
                          className="w-20 h-20 rounded-xl object-cover"
                          referrerPolicy="no-referrer"
                        />
                        <div className="flex-grow">
                          <div className="flex justify-between">
                            <h4 className="font-semibold text-brand-primary">{item.mango.name}</h4>
                            <button onClick={() => removeFromCart(item.mango.id)} className="text-gray-300 hover:text-red-500 transition-colors">
                              <X size={16} />
                            </button>
                          </div>
                          <p className="text-sm text-gray-500 italic">₹{item.mango.pricePerKg}/kg</p>
                          <div className="flex items-center justify-between mt-3">
                            <div className="flex items-center bg-brand-secondary rounded-lg px-2 py-1 gap-3">
                              <button onClick={() => updateQuantity(item.mango.id, -1)} className="hover:text-brand-accent"><Minus size={14} /></button>
                              <span className="text-sm font-bold w-4 text-center">{item.quantity}</span>
                              <button onClick={() => updateQuantity(item.mango.id, 1)} className="hover:text-brand-accent"><Plus size={14} /></button>
                            </div>
                            <span className="font-bold text-brand-accent">₹{item.mango.pricePerKg * item.quantity}</span>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                )}
              </ScrollArea>
              {cart.length > 0 && (
                <div className="mt-auto space-y-4 pt-6 border-t border-brand-primary/10">
                  <div className="space-y-2">
                    <div className="flex justify-between text-gray-600">
                      <span>Subtotal</span>
                      <span>₹{cartTotal}</span>
                    </div>
                    <div className="flex justify-between text-gray-600">
                      <span>Eco-Delivery</span>
                      <span className="text-brand-primary font-medium">FREE</span>
                    </div>
                    <Separator className="bg-brand-primary/5" />
                    <div className="flex justify-between text-xl font-bold text-brand-primary">
                      <span>Total Amount</span>
                      <span>₹{cartTotal}</span>
                    </div>
                  </div>
                  <Button 
                    className="w-full bg-brand-accent hover:bg-brand-accent/90 text-white py-8 text-xl font-serif rounded-2xl shadow-xl shadow-brand-accent/20"
                    onClick={() => setIsCheckoutOpen(true)}
                  >
                    Proceed to Delivery
                  </Button>
                </div>
              )}
            </SheetContent>
          </Sheet>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 px-6 overflow-hidden">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-12">
          <div className="flex-1 space-y-8 text-center lg:text-left">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="inline-flex items-center gap-2 text-brand-accent text-xs font-bold tracking-[0.3em] uppercase mb-2"
            >
              Sun-Ripened in Nuzvid
            </motion.div>
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-6xl md:text-7xl font-serif leading-[1.1] text-brand-primary"
            >
              Premium Andhra <br /> <span className="text-brand-accent">Direct from Soil</span>
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-sm text-brand-soil leading-relaxed max-w-lg"
            >
              Hand-picked, naturally ripened, and shipped within 24 hours of harvest. Experience the legendary sweetness of South India's finest orchards.
            </motion.p>
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="flex flex-wrap items-center justify-center lg:justify-start gap-4"
            >
              <Button size="lg" className="bg-brand-soil hover:bg-brand-primary text-white rounded-full px-10 py-7 text-xs font-bold uppercase tracking-widest shadow-xl">
                The Harvest
                <ChevronRight size={14} className="ml-2" />
              </Button>
            </motion.div>
              <div className="flex -space-x-3 items-center ml-4">
                {[1,2,3,4].map(i => (
                  <div key={i} className="w-10 h-10 rounded-full border-2 border-white bg-brand-primary overflow-hidden flex items-center justify-center text-white text-[10px] font-bold">
                    USER
                  </div>
                ))}
                <span className="ml-6 text-sm text-gray-500 font-medium">Joined by 2k+ mango lovers</span>
              </div>
            </div>
          <div className="flex-1 relative">
            <div className="absolute right-[-100px] top-[-100px] w-[500px] h-[500px] bg-brand-warm rounded-full opacity-30 blur-[100px] -z-0" />
            <div className="absolute right-20 top-1/2 -translate-y-1/2 flex gap-4 rotate-3">
               <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="w-48 h-64 bg-brand-warm rounded-[60px] border-8 border-white/50 rotate-3 shadow-2xl relative overflow-hidden"
               >
                 <img src="https://images.unsplash.com/photo-1553279768-865429fa0078" className="w-full h-full object-cover opacity-50" />
               </motion.div>
               <motion.div 
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="w-48 h-64 bg-brand-soil rounded-[60px] border-8 border-white/50 -rotate-6 shadow-2xl overflow-hidden"
               >
                 <img src="https://images.unsplash.com/photo-1601493700631-2b16ec4b4716" className="w-full h-full object-cover opacity-80" />
               </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Bar */}
      <div className="bg-brand-primary text-brand-secondary py-8">
        <div className="max-w-7xl mx-auto px-6 flex flex-wrap justify-center md:justify-between gap-8 items-center">
          <div className="flex items-center gap-3">
            <ShieldCheck size={32} className="text-brand-accent" />
            <div>
              <p className="font-bold">Organic Certified</p>
              <p className="text-xs opacity-70">No Carbide Ripening</p>
            </div>
          </div>
          <div className="h-8 w-px bg-white/10 hidden md:block" />
          <div className="flex items-center gap-3">
            <Truck size={32} className="text-brand-accent" />
            <div>
              <p className="font-bold">Fast Metro Delivery</p>
              <p className="text-xs opacity-70">Same Day in AP/Telangana</p>
            </div>
          </div>
          <div className="h-8 w-px bg-white/10 hidden md:block" />
          <div className="flex items-center gap-3">
            <Banknote size={32} className="text-brand-accent" />
            <div>
              <p className="font-bold">COD Available</p>
              <p className="text-xs opacity-70">Pay when you receive</p>
            </div>
          </div>
          <div className="h-8 w-px bg-white/10 hidden md:block" />
          <div className="flex items-center gap-3">
            <Leaf size={32} className="text-brand-accent" />
            <div>
              <p className="font-bold">Eco-Friendly Pack</p>
              <p className="text-xs opacity-70">Recyclable Cardboard</p>
            </div>
          </div>
        </div>
      </div>

      {/* Catalog Section */}
      <section id="catalog" className="py-24 px-6 max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row items-end justify-between gap-6 mb-12">
          <div className="space-y-2">
            <p className="text-brand-accent font-bold uppercase tracking-widest text-sm text-center md:text-left">Summer Collection</p>
            <h3 className="text-5xl font-serif text-brand-primary text-center md:text-left">Explore Our Mango Orchard</h3>
          </div>
          <Tabs defaultValue="All" className="w-full md:w-auto" onValueChange={(val: any) => setFilter(val)}>
            <TabsList className="bg-white border border-gray-100 p-1 rounded-full h-12 shadow-sm w-full md:w-auto">
              <TabsTrigger value="All" className="rounded-full px-6 data-[state=active]:bg-brand-primary data-[state=active]:text-white">All</TabsTrigger>
              <TabsTrigger value="AP Varieties" className="rounded-full px-6 data-[state=active]:bg-brand-primary data-[state=active]:text-white">AP Varieties</TabsTrigger>
              <TabsTrigger value="Premium" className="rounded-full px-6 data-[state=active]:bg-brand-primary data-[state=active]:text-white">Premium</TabsTrigger>
            </TabsList>
          </Tabs>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
          <AnimatePresence mode="popLayout">
            {filteredMangos.map((mango) => (
              <MangoCard 
                key={mango.id} 
                mango={mango} 
                averageRating={getAvgRating(mango.id)}
                reviewCount={getMangoReviews(mango.id).length}
                onAddToCart={addToCart}
                onViewDetails={setSelectedMango}
              />
            ))}
          </AnimatePresence>
        </div>
        {filteredMangos.length === 0 && (
          <div className="py-32 text-center text-gray-400">
            <Search size={48} className="mx-auto mb-4 opacity-10" />
            <p className="text-xl">No mangoes found matching "{searchQuery}"</p>
            <Button variant="link" className="text-brand-accent" onClick={() => setSearchQuery('')}>Clear search</Button>
          </div>
        )}
      </section>

      {/* Reviews Section */}
      <section id="reviews" className="py-24 bg-white border-y border-gray-100 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16 space-y-2">
            <p className="text-brand-accent font-bold uppercase tracking-widest text-sm">Community Voices</p>
            <h3 className="text-5xl font-serif text-brand-primary">What Mango Lovers Say</h3>
          </div>
          
          <ReviewSection 
            mangoId="anganapalli" 
            reviews={reviews} 
            onAddReview={addReview} 
          />
        </div>
      </section>

      {/* Detailed Modal */}
      <Dialog open={!!selectedMango} onOpenChange={() => setSelectedMango(null)}>
        <DialogContent className="max-w-4xl p-0 overflow-hidden bg-white rounded-3xl border-none">
          {selectedMango && (
            <div className="flex flex-col md:flex-row h-full">
              <div className="md:w-1/2 h-64 md:h-auto relative">
                <img 
                  src={selectedMango.image} 
                  alt={selectedMango.name} 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-4 left-4">
                  {selectedMango.isAPVariety && (
                    <Badge className="bg-brand-accent text-white border-none">AP Special</Badge>
                  )}
                </div>
              </div>
              <div className="md:w-1/2 p-8 flex flex-col justify-center">
                <DialogHeader>
                  <div className="flex items-center gap-2 mb-2">
                    <StarRating rating={getAvgRating(selectedMango.id)} size={16} />
                    <span className="text-sm text-gray-400">({getMangoReviews(selectedMango.id).length} reviews)</span>
                  </div>
                  <DialogTitle className="text-4xl font-serif text-brand-primary mb-2">
                    {selectedMango.name}
                  </DialogTitle>
                  <DialogDescription className="text-gray-500 italic mb-4">
                    {selectedMango.category} Variety • Heritage Grade
                  </DialogDescription>
                </DialogHeader>
                <div className="space-y-6">
                  <p className="text-gray-600 leading-relaxed">
                    {selectedMango.description}
                  </p>
                  <div className="flex items-baseline gap-2">
                    <span className="text-3xl font-bold text-brand-accent">₹{selectedMango.pricePerKg}</span>
                    <span className="text-gray-400">per kilogram</span>
                  </div>
                  <div className="grid grid-cols-2 gap-4 bg-brand-secondary/50 p-4 rounded-2xl">
                    <div>
                      <p className="text-[10px] uppercase font-bold text-gray-400 mb-1">Availability</p>
                      <p className={selectedMango.availability === 'Available' ? "text-green-600 font-bold" : "text-amber-600 font-bold"}>
                        {selectedMango.availability}
                      </p>
                    </div>
                    <div>
                      <p className="text-[10px] uppercase font-bold text-gray-400 mb-1">Sweetness</p>
                      <p className="text-brand-primary font-bold">Excellent</p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <Button 
                      className="flex-grow py-7 bg-brand-accent hover:bg-brand-accent/90 text-white rounded-xl text-lg font-bold"
                      disabled={selectedMango.availability !== 'Available'}
                      onClick={() => {
                        addToCart(selectedMango);
                        setSelectedMango(null);
                      }}
                    >
                      Add to Harvest Basket
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Checkout Dialog */}
      <Dialog open={isCheckoutOpen} onOpenChange={setIsCheckoutOpen}>
        <DialogContent className="max-w-md p-8 rounded-3xl bg-white border-none">
          <DialogHeader className="mb-6">
            <DialogTitle className="text-3xl font-serif text-brand-primary">CheckoutHarvest</DialogTitle>
            <DialogDescription>Choose your preferred payment and delivery method.</DialogDescription>
          </DialogHeader>
          <div className="space-y-6">
            <div className="space-y-3">
              <label className="text-sm font-bold text-gray-700 uppercase tracking-wide">Payment Method</label>
              <div className="grid grid-cols-2 gap-4">
                <button 
                  onClick={() => setPaymentMethod('Online')}
                  className={`p-4 rounded-2xl border-2 transition-all flex flex-col items-center gap-2 ${paymentMethod === 'Online' ? 'border-brand-accent bg-brand-accent/5 text-brand-accent' : 'border-gray-100 bg-gray-50 text-gray-400'}`}
                >
                  <CreditCard size={24} />
                  <span className="font-bold">Online Pay</span>
                </button>
                <button 
                  onClick={() => setPaymentMethod('COD')}
                  className={`p-4 rounded-2xl border-2 transition-all flex flex-col items-center gap-2 ${paymentMethod === 'COD' ? 'border-brand-accent bg-brand-accent/5 text-brand-accent' : 'border-gray-100 bg-gray-50 text-gray-400'}`}
                >
                  <Banknote size={24} />
                  <span className="font-bold">Cash on Delivery</span>
                </button>
              </div>
            </div>

            <div className="space-y-4">
               <div className="space-y-2">
                <label className="text-xs font-bold text-gray-400 uppercase">Delivery Address</label>
                <div className="flex gap-2">
                  <div className="w-10 h-10 rounded-full bg-brand-primary/10 flex items-center justify-center text-brand-primary shrink-0">
                    <MapPin size={20} />
                  </div>
                  <Input placeholder="Enter your full address..." className="bg-gray-50 border-none rounded-xl h-10" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-gray-400 uppercase">Contact Number</label>
                <Input placeholder="+91 XXXXX XXXXX" className="bg-gray-50 border-none rounded-xl h-10" />
              </div>
            </div>

            <div className="bg-brand-primary p-6 rounded-2xl text-white">
              <div className="flex justify-between items-center mb-2">
                <span className="opacity-70">Total Harvest</span>
                <span className="text-xl font-bold">₹{cartTotal}</span>
              </div>
              <p className="text-[10px] opacity-50 uppercase tracking-widest text-center border-t border-white/10 pt-4">Sustainable Packaging Included</p>
            </div>

            <Button 
              className="w-full bg-brand-accent hover:bg-brand-accent/90 text-white py-8 text-xl font-serif rounded-2xl shadow-xl shadow-brand-accent/20"
              onClick={() => {
                alert(`Order placed successfully via ${paymentMethod}! Total: ₹${cartTotal}`);
                setCart([]);
                setIsCheckoutOpen(false);
              }}
            >
              Confirm Order
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Footer */}
      <footer id="about" className="bg-[#f5f5f0] border-t border-brand-border py-12 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-12">
          <div className="flex flex-col gap-2 shrink-0">
            <span className="text-[10px] uppercase font-bold tracking-[0.2em] text-brand-accent">Payment Options</span>
            <div className="flex gap-6">
              <div className="flex items-center gap-2 opacity-70">
                <div className="w-6 h-6 rounded-full bg-white border border-brand-border flex items-center justify-center text-[10px] text-brand-accent font-bold">✓</div>
                <span className="text-xs font-bold text-brand-soil">Cash on Delivery</span>
              </div>
              <div className="flex items-center gap-2 opacity-70">
                <div className="w-6 h-6 rounded-full bg-white border border-brand-border flex items-center justify-center text-[10px] text-brand-accent font-bold">✓</div>
                <span className="text-xs font-bold text-brand-soil">Online (UPI / Card)</span>
              </div>
            </div>
          </div>
          
          <div className="flex-1 flex flex-col items-center justify-center md:border-x md:border-brand-border px-12 text-center">
             <div className="flex items-center gap-2 mb-3">
              <Leaf size={16} className="text-brand-accent" />
              <span className="font-serif font-bold text-brand-soil">KR Mango Farm</span>
            </div>
            <p className="text-[10px] uppercase tracking-widest text-brand-soil/60 leading-relaxed max-w-xs">
              Kurnool, Andhra Pradesh.<br />
              FSSAI Licensed • Organic Certified • 100% Natural
            </p>
          </div>

          <div className="flex flex-col items-end shrink-0">
            <span className="text-[10px] uppercase font-bold tracking-[0.2em] text-brand-accent mb-2">Customer Care</span>
            <span className="text-xl font-serif font-bold text-brand-soil tracking-tight">+91 99887 76655</span>
          </div>
        </div>
        
        <div className="max-w-7xl mx-auto mt-12 pt-8 border-t border-brand-border flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] text-brand-soil/40 font-bold uppercase tracking-widest">
          <p>© 2026 KR Mango Farm. All Rights Reserved.</p>
          <p>Hand-reared in Andhra Pradesh</p>
        </div>
      </footer>
    </div>
  );
}
