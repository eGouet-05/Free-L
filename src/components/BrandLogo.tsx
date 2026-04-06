import { Link } from "react-router-dom";
import logo from "@/assets/freel-logo.svg";

interface BrandLogoProps {
  compact?: boolean;
  className?: string;
}

const BrandLogo = ({ compact, className }: BrandLogoProps) => {
  return (
    <Link to="/" className={`inline-flex items-center ${className || ""}`}>
      <img
        src={logo}
        alt="Logo Free-L"
        className={compact ? "h-14 w-auto object-contain" : "h-16 w-auto object-contain"}
      />
      <span className="sr-only">Free-L</span>
    </Link>
  );
};

export default BrandLogo;
