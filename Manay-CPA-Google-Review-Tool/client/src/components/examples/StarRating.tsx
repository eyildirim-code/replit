import StarRating from '../StarRating';
import { useState } from 'react';

export default function StarRatingExample() {
  const [rating, setRating] = useState(0);
  
  return (
    <div className="flex items-center justify-center min-h-screen bg-background p-8">
      <StarRating rating={rating} onRatingChange={setRating} />
    </div>
  );
}
