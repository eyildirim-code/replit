import { Star } from "lucide-react";
import { useState } from "react";

interface StarRatingProps {
  rating: number;
  onRatingChange: (rating: number) => void;
  size?: "sm" | "md" | "lg";
}

export default function StarRating({ rating, onRatingChange, size = "lg" }: StarRatingProps) {
  const [hoverRating, setHoverRating] = useState(0);

  const sizeClasses = {
    sm: "w-8 h-8",
    md: "w-12 h-12",
    lg: "w-16 h-16",
  };

  const displayRating = hoverRating || rating;

  return (
    <div className="flex gap-3" data-testid="star-rating-container">
      {[1, 2, 3, 4, 5].map((star) => (
        <button
          key={star}
          type="button"
          onClick={() => onRatingChange(star)}
          onMouseEnter={() => setHoverRating(star)}
          onMouseLeave={() => setHoverRating(0)}
          className={`${sizeClasses[size]} transition-all duration-150 ease-out hover:scale-110 active:scale-115`}
          data-testid={`star-${star}`}
          aria-label={`Rate ${star} stars`}
        >
          <Star
            className={`w-full h-full transition-colors duration-150 ${
              star <= displayRating
                ? "fill-primary text-primary"
                : "fill-none text-muted-foreground"
            }`}
          />
        </button>
      ))}
    </div>
  );
}
