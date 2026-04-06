import Navbar from "@/components/Navbar";
import DashboardSidebar from "@/components/DashboardSidebar";
import FreelancerCard from "@/components/FreelancerCard";
import MissionCard from "@/components/MissionCard";
import { freelancers, missions, teamWork, profileAmina } from "@/data/mockData";
import { Image, FileText, ThumbsUp, MessageSquare, Share2 } from "lucide-react";
import { Link } from "react-router-dom";

const HomeFeed = () => {
  const featured = freelancers.slice(0, 3);
  const trendingSkills = ["Machine Learning", "Flutter", "React Native", "Cybersecurity", "SwiftUI", "Solidity", "GraphQL"];

  return (
    <div className="min-h-screen bg-\[#F4F6FA\]">
      <Navbar />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="flex gap-6">
          {/* Sidebar with profile */}
          <aside className="hidden lg:block w-56 shrink-0">
            <div className="card-elevated overflow-hidden mb-4">
              <div className="h-16 bg-\[#1A2E52\]" />
              <div className="flex flex-col items-center -mt-8 pb-5 px-4">
                <img src={profileAmina} alt="Amina K." className="w-16 h-16 rounded-full border-4 border-card object-cover" width={64} height={64} />
                <h3 className="font-bold text-\[#0F172A\] mt-2">Amina K.</h3>
                <p className="text-xs text-\[#94A3B8\]">Développeuse Full-Stack Senior</p>
                <div className="flex gap-6 mt-4 text-center">
                  <div>
                    <p className="text-lg font-bold text-\[#0F172A\]">24</p>
                    <p className="text-[10px] text-\[#94A3B8\] uppercase tracking-wider">Missions</p>
                  </div>
                  <div>
                    <p className="text-lg font-bold text-\[#1DB88A\]">4.9</p>
                    <p className="text-[10px] text-\[#94A3B8\] uppercase tracking-wider">Note</p>
                  </div>
                </div>
              </div>
            </div>
            <DashboardSidebar />
          </aside>

          {/* Main Feed */}
          <main className="flex-1 min-w-0 space-y-4">
            <div className="card-elevated p-4 flex items-center gap-3">
              <img src={profileAmina} alt="" className="w-10 h-10 rounded-full object-cover" width={40} height={40} />
              <div className="flex-1 bg-\[#F4F6FA\] rounded-full px-4 py-2.5 text-sm text-\[#94A3B8\] cursor-pointer hover:bg-\[#F4F6FA\]/80 transition">
                Partager une mission ou une actualité...
              </div>
              <button className="p-2 hover:bg-\[#F4F6FA\] rounded-lg transition"><Image className="h-5 w-5 text-\[#94A3B8\]" /></button>
              <button className="p-2 hover:bg-\[#F4F6FA\] rounded-lg transition"><FileText className="h-5 w-5 text-\[#94A3B8\]" /></button>
            </div>

            <MissionCard {...missions[0]} />

            {/* Social post */}
            <div className="card-elevated p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-\[#1A2E52\] flex items-center justify-center text-\[#1A2E52\]-foreground text-xs font-bold">FD</div>
                  <div>
                    <p className="font-semibold text-\[#0F172A\] text-sm">Fatou Diop</p>
                    <p className="text-xs text-\[#94A3B8\]">CTO @ TECHSUD • IL Y A 5H</p>
                  </div>
                </div>
                <button className="text-xs font-semibold text-\[#1DB88A\]">+ Suivre</button>
              </div>
              <p className="text-sm text-\[#0F172A\] leading-relaxed mb-4">
                Ravie d'annoncer que nous venons d'atteindre le cap des 100 missions réussies accompagnées via Free-L ce trimestre ! Le talent venant de Côte d'Ivoire est vraiment de classe mondiale.
              </p>
              <img src={teamWork} alt="Travail d'équipe" className="w-full rounded-xl mb-4" loading="lazy" width={768} height={512} />
              <div className="flex items-center gap-6 text-\[#94A3B8\]">
                {[
                  { icon: ThumbsUp, label: "J'aime" },
                  { icon: MessageSquare, label: "Commenter" },
                  { icon: Share2, label: "Partager" },
                ].map((action) => (
                  <button key={action.label} className="flex items-center gap-1.5 text-sm hover:text-\[#0F172A\] transition-colors">
                    <action.icon className="h-4 w-4" /> {action.label}
                  </button>
                ))}
              </div>
            </div>

            <MissionCard {...missions[1]} />
          </main>

          {/* Right Sidebar */}
          <aside className="hidden xl:block w-64 shrink-0 space-y-4">
            <div className="card-elevated p-5">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-bold text-\[#0F172A\]">En vedette</h3>
                <span className="text-xs font-bold text-\[#00C9A7\] uppercase">VÉRIFIÉES</span>
              </div>
              <div className="space-y-1">
                {featured.map((f) => (
                  <FreelancerCard key={f.id} id={f.id} name={f.name} title={f.title} rating={f.rating} image={f.image} compact />
                ))}
              </div>
              <Link to="/missions" className="block mt-4 text-center text-sm font-semibold text-\[#94A3B8\] border border-\[#E0E7FF\] rounded-lg py-2 hover:bg-\[#F4F6FA\] transition">
                Voir tous les talents
              </Link>
            </div>

            <div className="card-elevated p-5">
              <h3 className="font-bold text-\[#0F172A\] mb-4">Compétences tendance</h3>
              <div className="flex flex-wrap gap-2">
                {trendingSkills.map((skill) => (
                  <span key={skill} className="badge-skill text-[10px]">{skill}</span>
                ))}
              </div>
            </div>

            <div className="text-[10px] text-\[#94A3B8\] space-y-1 px-1">
              <div className="flex flex-wrap gap-2">
                {["À PROPOS", "ACCESSIBILITÉ", "CENTRE D'AIDE", "CONFIDENTIALITÉ & CGU"].map((l) => (
                  <Link key={l} to="#" className="hover:underline">{l}</Link>
                ))}
              </div>
              <p>© 2024 Free-L Côte d'Ivoire. Autonomiser les femmes dans la tech.</p>
            </div>
          </aside>
        </div>
      </div>

      {/* AI Chatbot FAB */}
      <div className="fixed bottom-6 right-6 z-50">
        <div className="bg-white shadow-lg rounded-xl px-4 py-2 mb-2 text-sm text-\[#0F172A\] border border-\[#E0E7FF\]">
          Besoin d'aide pour trouver votre prochaine mission, Amina ?
        </div>
        <button className="ml-auto flex w-12 h-12 rounded-full bg-\[#1A2E52\] text-\[#1A2E52\]-foreground items-center justify-center shadow-lg hover:bg-navy-light transition-colors">
          <span className="text-xs font-bold tracking-wider">AI</span>
        </button>
      </div>
    </div>
  );
};

export default HomeFeed;
