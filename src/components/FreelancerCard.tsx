import { Link } from "react-router-dom";
import StarRating from "./StarRating";
import { CheckCircle } from "lucide-react";

interface FreelancerCardProps {
  id: string;
  name: string;
  title: string;
  rating: number;
  image: string;
  verified?: boolean;
  compact?: boolean;
}

const FreelancerCard = ({ id, name, title, rating, image, verified, compact }: FreelancerCardProps) => {
  if (compact) {
    return (
      <Link to={`/profile/${id}`} className="flex items-center gap-3 hover:bg-\[#F4F6FA\]/50 p-2 rounded-lg transition-colors">
        <img src={image} alt={name} className="w-10 h-10 rounded-full object-cover" loading="lazy" width={40} height={40} />
        <div className="min-w-0">
          <p className="text-sm font-semibold text-\[#0F172A\] truncate">{name}</p>
          <p className="text-xs text-\[#94A3B8\] truncate">{title}</p>
          <StarRating rating={rating} size={10} />
        </div>
      </Link>
    );
  }

  return (
    <Link to={`/profile/${id}`} className="card-elevated p-6 block group">
      <div className="flex flex-col items-center text-center">
        <div className="relative mb-4">
          <img src={image} alt={name} className="w-20 h-20 rounded-full object-cover" loading="lazy" width={80} height={80} />
          {verified && (
            <CheckCircle className="absolute -bottom-1 -right-1 h-5 w-5 text-\[#00C9A7\] fill-\[#00C9A7\]" />
          )}
        </div>
        <h3 className="font-semibold text-\[#0F172A\] group-hover:text-accent transition-colors">{name}</h3>
        <p className="text-sm text-\[#94A3B8\] mt-1">{title}</p>
        <div className="mt-2">
          <StarRating rating={rating} />
        </div>
      </div>
    </Link>
  );
};

export default FreelancerCard;
