import { Star, StarHalf } from "lucide-react";
import "./StarRating.css";

function StarRating({ rate }) {
  const fullStars = Math.floor(rate);
  const hasHalfStar = rate - fullStars >= 0.5;
  const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);

  return (
    <div className="star-rating">
      {Array.from({ length: fullStars }).map((_, i) => (
        <Star key={`full-${i}`} size={14} fill="#f5b301" color="#f5b301" />
      ))}

      {hasHalfStar && <StarHalf size={14} fill="#f5b301" color="#f5b301" />}

      {Array.from({ length: emptyStars }).map((_, i) => (
        <Star key={`empty-${i}`} size={14} color="#d1d5db" />
      ))}
    </div>
  );
}

export default StarRating;
