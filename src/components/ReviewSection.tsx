import { useState } from 'react';
import { motion } from 'motion/react';
import { Star, MessageSquare, Send, User } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Input } from '@/components/ui/input';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { StarRating } from './StarRating';
import { Review } from '@/src/constants';

interface ReviewSectionProps {
  mangoId: string;
  reviews: Review[];
  onAddReview: (mangoId: string, review: Omit<Review, 'id' | 'createdAt'>) => void;
}

export function ReviewSection({ mangoId, reviews, onAddReview }: ReviewSectionProps) {
  const [userName, setUserName] = useState('');
  const [comment, setComment] = useState('');
  const [rating, setRating] = useState(5);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!userName || !comment) return;
    
    setIsSubmitting(true);
    // Simulate API call
    setTimeout(() => {
      onAddReview(mangoId, { userName, comment, rating, mangoId });
      setUserName('');
      setComment('');
      setRating(5);
      setIsSubmitting(false);
    }, 500);
  };

  const avgRating = reviews.length > 0 
    ? reviews.reduce((acc, r) => acc + r.rating, 0) / reviews.length 
    : 0;

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row gap-8 items-start">
        {/* Left: Stats */}
        <div className="w-full md:w-1/3 bg-white p-8 rounded-[40px] border border-brand-border shadow-sm">
          <h3 className="text-2xl font-serif text-brand-primary mb-2">Orchard Reviews</h3>
          <div className="flex items-center gap-4 mb-6">
            <div className="text-5xl font-bold text-brand-soil">{avgRating.toFixed(1)}</div>
            <div>
              <StarRating rating={avgRating} size={20} />
              <div className="text-xs text-gray-400 font-medium mt-1 uppercase tracking-wider">From {reviews.length} harvests</div>
            </div>
          </div>
          
          <div className="space-y-2">
            {[5, 4, 3, 2, 1].map(star => {
              const count = reviews.filter(r => Math.round(r.rating) === star).length;
              const percentage = reviews.length > 0 ? (count / reviews.length) * 100 : 0;
              return (
                <div key={star} className="flex items-center gap-3">
                  <div className="text-sm font-medium w-3">{star}</div>
                  <div className="flex-grow h-2 bg-gray-100 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-brand-accent transition-all duration-500" 
                      style={{ width: `${percentage}%` }}
                    />
                  </div>
                  <div className="text-xs text-gray-400 w-8">{count}</div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right: Form */}
        <div className="w-full md:w-2/3 bg-[#f5f5f0] p-8 rounded-[40px] border border-brand-border">
          <h4 className="text-xl font-serif text-brand-primary mb-6 flex items-center gap-2">
            <MessageSquare size={20} className="text-brand-accent" />
            Share your Harvest Tale
          </h4>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-[10px] uppercase font-bold text-brand-soil/60 tracking-widest pl-1">Name</label>
                <Input 
                  placeholder="e.g. Rahul Sharma" 
                  value={userName}
                  onChange={(e) => setUserName(e.target.value)}
                  className="bg-white rounded-2xl border-brand-border focus-visible:ring-brand-accent h-12"
                  required
                />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] uppercase font-bold text-brand-soil/60 tracking-widest pl-1">Experience</label>
                <div className="h-12 flex items-center bg-white px-4 rounded-2xl border border-brand-border">
                  <StarRating 
                    rating={rating} 
                    interactive 
                    onRatingChange={setRating} 
                    size={20}
                  />
                </div>
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-[10px] uppercase font-bold text-brand-soil/60 tracking-widest pl-1">Detailed Review</label>
              <Textarea 
                placeholder="How were the mangoes? Tell us about the taste and freshness..."
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                className="bg-white rounded-2xl border-brand-border min-h-[120px] focus-visible:ring-brand-accent p-4"
                required
              />
            </div>
            <Button 
              type="submit" 
              className="bg-brand-soil hover:bg-brand-primary text-white rounded-full px-10 py-6 font-bold uppercase tracking-widest text-xs"
              disabled={isSubmitting}
            >
              {isSubmitting ? 'Sending...' : 'Post Story'}
              <Send size={14} className="ml-2" />
            </Button>
          </form>
        </div>
      </div>

      {/* Review List */}
      <div className="space-y-6">
        <h4 className="text-xl font-serif text-brand-primary border-b border-gray-100 pb-2">Recent Reviews</h4>
        {reviews.length === 0 ? (
          <div className="text-center py-12 text-gray-400 bg-white rounded-3xl border border-dashed">
            No reviews yet. Be the first to review these delicious mangoes!
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {reviews.map((review) => (
              <motion.div 
                key={review.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-white p-6 rounded-3xl shadow-sm border border-gray-50 flex gap-4"
              >
                <Avatar className="h-12 w-12 border-2 border-brand-secondary">
                  <AvatarFallback className="bg-brand-primary text-white">
                    {review.userName.charAt(0).toUpperCase()}
                  </AvatarFallback>
                </Avatar>
                <div className="flex-grow space-y-1">
                  <div className="flex justify-between items-center">
                    <h5 className="font-semibold text-gray-900">{review.userName}</h5>
                    <span className="text-xs text-gray-400">
                      {new Date(review.createdAt).toLocaleDateString()}
                    </span>
                  </div>
                  <StarRating rating={review.rating} size={14} />
                  <p className="text-sm text-gray-600 mt-2 italic">"{review.comment}"</p>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
