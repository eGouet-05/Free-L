import { Link } from "react-router-dom";
import { Globe, Share2 } from "lucide-react";
import BrandLogo from "@/components/BrandLogo";

const Footer = () => (
  <footer className="bg-[#1A2E52] border-t border-[#0D1F3C]">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="flex flex-col md:flex-row items-center justify-between gap-4">
        <div>
          <BrandLogo compact />
          <p className="text-xs text-white/60 mt-1">© 2026 FREE-L. EXCELLENCE TECH ÉDITORIALE.</p>
        </div>
        <nav className="flex flex-wrap items-center gap-6 text-xs text-white/70 uppercase tracking-wider font-medium">
          {["À propos", "Contact", "Mentions légales", "Politique de confidentialité", "Conditions Escrow"].map((item) => (
            <Link key={item} to="#" className="hover:text-white transition-colors underline">{item}</Link>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <Globe className="h-4 w-4 text-white/60 hover:text-white cursor-pointer transition-colors" />
          <Share2 className="h-4 w-4 text-white/60 hover:text-white cursor-pointer transition-colors" />
        </div>
      </div>
    </div>
  </footer>
);

export default Footer;
