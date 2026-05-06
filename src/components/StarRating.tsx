import { Star } from 'lucide-react';
import { cn } from '@/lib/utils';

interface StarRatingProps {
  rating: number;
  maxRating?: number;
  size?: number;
  className?: string;
  onRatingChange?: (rating: number) => void;
  interactive?: boolean;
}

export function StarRating({ 
  rating, 
  maxRating = 5, 
  size = 16, 
  className,
  onRatingChange,
  interactive = false
}: StarRatingProps) {
  return (
    <div className={cn("flex items-center gap-0.5", className)}>
      {Array.from({ length: maxRating }).map((_, i) => {
        const starValue = i + 1;
        const isFilled = starValue <= Math.floor(rating);
        const isHalf = !isFilled && starValue - 0.5 <= rating;

        return (
          <button
            key={i}
            type="button"
            disabled={!interactive}
            onClick={() => onRatingChange?.(starValue)}
            className={cn(
              "transition-transform active:scale-90",
              interactive ? "cursor-pointer hover:scale-110" : "cursor-default"
            )}
          >
            <Star
              size={size}
              className={cn(
                "transition-colors",
                isFilled || isHalf 
                  ? "fill-brand-accent text-brand-accent" 
                  : "text-gray-200 fill-transparent"
              )}
            />
          </button>
        );
      })}
      {rating > 0 && !onRatingChange && (
        <span className="ml-2 text-sm font-medium text-gray-600">{rating.toFixed(1)}</span>
      )}
    </div>
  );
}
