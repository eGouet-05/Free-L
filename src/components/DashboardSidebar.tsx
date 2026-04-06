import { Link, useLocation } from "react-router-dom";
import { Briefcase, DollarSign, HelpCircle, User } from "lucide-react";

const DashboardSidebar = () => {
  const location = useLocation();

  const navItems = [
    { icon: Briefcase, label: "Mes Missions", path: "/missions" },
    { icon: DollarSign, label: "Revenus", path: "#" },
    { icon: HelpCircle, label: "Support", path: "#" },
    { icon: User, label: "Profil", path: "/profile/5" },
  ];

  return (
    <aside className="hidden lg:block w-56 shrink-0">
      <div className="sticky top-20">
        <div className="mb-6">
          <p className="section-label">TABLEAU DE BORD</p>
          <p className="text-xs text-\[#94A3B8\] mt-1">Professionnelle Tech</p>
        </div>

        <nav className="space-y-1 mb-6">
          <p className="section-label mb-3">NAVIGATION</p>
          {navItems.map((item) => (
            <Link
              key={item.label}
              to={item.path}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                location.pathname === item.path
                  ? "bg-\[#F4F6FA\] text-\[#0F172A\]"
                  : "text-\[#94A3B8\] hover:text-\[#0F172A\] hover:bg-\[#F4F6FA\]/50"
              }`}
            >
              <item.icon className="h-4 w-4" />
              {item.label}
            </Link>
          ))}
        </nav>

        <button className="w-full btn-primary flex items-center justify-center gap-2 text-sm">
          <span className="inline-block h-2 w-2 rounded-full bg-coral" />
          Demander à Free-L AI
        </button>
      </div>
    </aside>
  );
};

export default DashboardSidebar;
