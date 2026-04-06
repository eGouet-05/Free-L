import { Star } from "lucide-react";

interface StarRatingProps {
  rating: number;
  size?: number;
}

const StarRating = ({ rating, size = 14 }: StarRatingProps) => (
  <div className="flex items-center gap-0.5">
    {[1, 2, 3, 4, 5].map((star) => (
      <Star
        key={star}
        className={`${star <= Math.round(rating) ? "fill-warning text-warning" : "text-border"}`}
        style={{ width: size, height: size }}
      />
    ))}
  </div>
);

export default StarRating;
