import { Link, useLocation } from "react-router-dom";
import { Search, User, Bell, MessageSquare } from "lucide-react";
import { useState } from "react";
import BrandLogo from "@/components/BrandLogo";

const Navbar = () => {
  const location = useLocation();
  const [searchOpen, setSearchOpen] = useState(false);

  const navItems = [
    { label: "ACCUEIL", path: "/" },
    { label: "MISSIONS", path: "/missions" },
    { label: "NET-L", path: "/net-l" },
    { label: "EVENTS-L", path: "/events-l" },
  ];

  const isActive = (path: string) => location.pathname === path;
  const isLanding = location.pathname === "/";

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-\[#E0E7FF\]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <BrandLogo />

          {!isLanding && (
            <div className="hidden md:flex items-center flex-1 max-w-md mx-8">
              <div className="relative w-full">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-\[#94A3B8\]" />
                <input
                  type="text"
                  placeholder="Rechercher Compétences, Missions ou Talents..."
                  className="input-search pl-10 py-2 text-sm"
                />
              </div>
            </div>
          )}

          <nav className="hidden md:flex items-center gap-6">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`text-xs font-semibold tracking-wider transition-colors ${
                  isActive(item.path)
                    ? "text-\[#0F172A\] border-b-2 border-primary pb-1"
                    : "text-\[#94A3B8\] hover:text-\[#0F172A\]"
                }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-3 ml-4">
            <button
              className="md:hidden p-2 rounded-lg hover:bg-\[#F4F6FA\]"
              onClick={() => setSearchOpen(!searchOpen)}
            >
              <Search className="h-5 w-5 text-\[#94A3B8\]" />
            </button>
            <Link
              to="/notifications"
              aria-label="Ouvrir les alertes"
              className="p-2 rounded-lg hover:bg-\[#F4F6FA\] transition-colors"
            >
              <Bell className="h-5 w-5 text-\[#94A3B8\] hover:text-\[#0F172A\]" />
            </Link>
            <Link
              to="/messaging"
              aria-label="Ouvrir la messagerie"
              className="p-2 rounded-lg hover:bg-\[#F4F6FA\] transition-colors"
            >
              <MessageSquare className="h-5 w-5 text-\[#94A3B8\] hover:text-\[#0F172A\]" />
            </Link>
            <Link
              to="/profile/5"
              className="w-9 h-9 rounded-full flex items-center justify-center"
              style={{ backgroundColor: "#00C9A7" }}
            >
              <User className="h-5 w-5 text-white" />
            </Link>
          </div>
        </div>

        {searchOpen && (
          <div className="md:hidden pb-3">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-\[#94A3B8\]" />
              <input
                type="text"
                placeholder="Rechercher Compétences, Missions ou Talents..."
                className="input-search pl-10 py-2 text-sm"
              />
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Navbar;
