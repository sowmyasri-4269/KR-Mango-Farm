import { motion } from 'motion/react';
import { ShoppingCart, Heart, Info, MapPin } from 'lucide-react';
import { Mango } from '@/src/constants';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { StarRating } from './StarRating';

interface MangoCardProps {
  mango: Mango;
  averageRating: number;
  reviewCount: number;
  onAddToCart: (mango: Mango) => void;
  onViewDetails: (mango: Mango) => void;
}

export function MangoCard({ mango, averageRating, reviewCount, onAddToCart, onViewDetails }: MangoCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
    >
      <Card className="group overflow-hidden border border-brand-border shadow-sm bg-white h-full flex flex-col rounded-3xl transition-all hover:shadow-xl hover:border-brand-accent">
        <div className="relative aspect-square overflow-hidden bg-[#fff8e1]">
          <img
            src={mango.image}
            alt={mango.name}
            className="object-cover w-full h-full transition-transform duration-500 group-hover:scale-110"
            referrerPolicy="no-referrer"
          />
          <div className="absolute top-3 left-3 flex flex-col gap-2">
            {mango.isAPVariety && (
              <Badge className="bg-brand-accent hover:bg-brand-accent text-white border-none px-2 py-1 flex gap-1 items-center">
                <MapPin size={12} />
                AP Original
              </Badge>
            )}
            <Badge variant="secondary" className="bg-white/90 backdrop-blur-sm text-brand-primary border-none">
              {mango.category}
            </Badge>
          </div>
          <button className="absolute top-3 right-3 p-2 rounded-full bg-white/80 backdrop-blur-sm text-gray-400 hover:text-red-500 transition-colors">
            <Heart size={18} />
          </button>
          <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
            <Button 
              className="w-full bg-brand-primary hover:bg-brand-primary/90 text-white rounded-full shadow-lg"
              onClick={() => onViewDetails(mango)}
            >
              <Info size={16} className="mr-2" />
              Quick View
            </Button>
          </div>
        </div>
        
        <CardHeader className="p-4 pb-2">
          <div className="flex justify-between items-start">
            <CardTitle className="text-xl text-brand-primary leading-tight">{mango.name}</CardTitle>
            <div className="text-lg font-bold text-brand-accent">₹{mango.pricePerKg}/kg</div>
          </div>
          <StarRating rating={averageRating} size={14} className="mt-1" />
          <span className="text-xs text-gray-400 font-medium">{reviewCount} reviews</span>
        </CardHeader>
        
        <CardContent className="px-4 py-0 flex-grow">
          <p className="text-sm text-gray-600 line-clamp-2 leading-relaxed">
            {mango.description}
          </p>
        </CardContent>
        
        <CardFooter className="p-4 pt-4">
          <Button 
            className="w-full bg-brand-soil hover:bg-brand-primary text-white rounded-full py-6 text-sm font-bold uppercase tracking-widest"
            disabled={mango.availability === 'Out of Stock' || mango.availability === 'Coming Soon'}
            onClick={() => onAddToCart(mango)}
          >
            <ShoppingCart size={18} className="mr-2" />
            {mango.availability === 'Available' ? 'Add to Basket' : mango.availability}
          </Button>
        </CardFooter>
      </Card>
    </motion.div>
  );
}
