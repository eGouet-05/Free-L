import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import MissionCard from "@/components/MissionCard";
import { missions } from "@/data/mockData";
import { Search, X, ChevronRight } from "lucide-react";
import { useState } from "react";

const MissionsPage = () => {
  const [filters, setFilters] = useState<string[]>(["UI/UX", "Senior"]);

  return (
    <div className="min-h-screen bg-\[#F4F6FA\]">
      <Navbar />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="flex gap-6">
          <main className="flex-1 min-w-0">
            <div className="mb-8 rounded-2xl bg-[linear-gradient(135deg,#01155c_0%,#003d99_65%,#1a7acc_100%)] p-6 text-white shadow-lg">
              <h1 className="text-3xl md:text-4xl font-black mb-2">Trouvez votre prochaine mission.</h1>
              <p className="text-white/80">Opportunités sélectionnées pour les professionnelles tech de haut niveau en Côte d'Ivoire et au-delà.</p>
            </div>

            {/* Recherche & Filtres */}
            <div className="card-elevated p-4 mb-6 border-l-4 border-l-coral bg-gradient-to-r from-secondary/70 to-secondary/20">
              <div className="flex flex-col md:flex-row gap-3">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-\[#94A3B8\]" />
                  <input type="text" placeholder="Titre de mission, mots-clés ou entreprise" className="input-search pl-10" />
                </div>
                <select className="input-search md:w-40">
                  <option>Toutes les compétences</option>
                  <option>UI/UX</option>
                  <option>Développement</option>
                  <option>Data</option>
                </select>
                <select className="input-search md:w-44">
                  <option>Niveau d'expérience</option>
                  <option>Junior</option>
                  <option>Intermédiaire</option>
                  <option>Senior</option>
                </select>
              </div>
              <div className="flex items-center gap-2 mt-3">
                {filters.map((f) => (
                  <span key={f} className="flex items-center gap-1 px-3 py-1 bg-\[#E85D3D\]/15 border border-coral/40 rounded-full text-xs font-semibold text-\[#0F172A\]">
                    {f}
                    <button onClick={() => setFilters(filters.filter((x) => x !== f))}>
                      <X className="h-3 w-3" />
                    </button>
                  </span>
                ))}
                {filters.length > 0 && (
                  <button onClick={() => setFilters([])} className="text-xs font-bold text-\[#1DB88A\] ml-1">TOUT EFFACER</button>
                )}
              </div>
            </div>

            <div className="flex items-center justify-between mb-4">
              <p className="section-label">MISSIONS RECOMMANDÉES ({missions.length})</p>
              <select className="text-sm font-semibold text-\[#0F172A\] bg-transparent">
                <option>Plus récentes</option>
                <option>Meilleure correspondance</option>
                <option>Mieux rémunérées</option>
              </select>
            </div>

            <div className="space-y-4">
              {missions.map((m) => (
                <MissionCard key={m.id} {...m} compact accentBorder />
              ))}
            </div>
          </main>

          {/* AI Matchmaker */}
          <aside className="hidden xl:block w-72 shrink-0 space-y-4">
            <div className="rounded-2xl p-6 text-primary-foreground bg-[linear-gradient(155deg,#01155c_10%,#003d99_100%)]">
              <div className="flex items-center gap-2 mb-4">
                <span className="inline-block h-2.5 w-2.5 rounded-full bg-\[#E85D3D\]" />
                <div>
                  <p className="font-bold text-sm">AI MATCHMAKER</p>
                  <p className="text-xs opacity-70">Synchronisé avec votre profil</p>
                </div>
              </div>
              <p className="text-sm opacity-90 leading-relaxed mb-5">
                "Bon retour, Sarah. En me basant sur votre récent travail avec <strong>l'UI Gestion de Patrimoine</strong>, j'ai trouvé 3 missions qui correspondent à 98% de vos compétences."
              </p>
              {[
                { match: "98% MATCH", title: "Audit UX Mobile - Banque de Côte d'Ivoire" },
                { match: "94% MATCH", title: "Consultante Design Systems - AgriTech" },
              ].map((item) => (
                <div key={item.title} className="bg-navy-light rounded-xl p-4 mb-3 cursor-pointer hover:bg-navy-light/80 transition">
                  <p className="text-xs font-bold text-\[#1DB88A\] mb-1">{item.match}</p>
                  <div className="flex items-center justify-between">
                    <p className="text-sm font-semibold">{item.title}</p>
                    <ChevronRight className="h-4 w-4 opacity-60" />
                  </div>
                </div>
              ))}
              <button className="w-full mt-2 border border-primary-foreground/30 rounded-xl py-2.5 text-xs font-bold tracking-wider hover:bg-\[#1A2E52\]-foreground/10 transition">
                MODIFIER LES PRÉFÉRENCES
              </button>
            </div>

            <div className="card-elevated p-5">
              <p className="section-label mb-4">CONFIANCE PLATEFORME</p>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-\[#0F172A\]">Clients Vérifiés</span>
                  <span className="font-bold text-\[#0F172A\]">1.2k+</span>
                </div>
                <div className="w-full bg-\[#F4F6FA\] rounded-full h-1.5">
                  <div className="bg-\[#00C9A7\] h-1.5 rounded-full" style={{ width: "85%" }} />
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-\[#0F172A\]">Paiements Escrow Sécurisés</span>
                  <span className="font-bold text-\[#0F172A\]">100%</span>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </div>

      <div className="fixed bottom-6 left-6 z-50">
        <button className="flex items-center gap-2 px-4 py-3 rounded-xl shadow-lg hover:opacity-90 transition-colors" style={{ backgroundColor: "#bb479a" }}>
          <span className="inline-block h-2 w-2 rounded-full bg-white" />
          <div className="text-left">
            <p className="text-[10px] font-bold tracking-wider opacity-90 text-white">INTELLIGENCE FREE-L</p>
            <p className="text-sm font-semibold text-white">Demander à Free-L AI</p>
          </div>
        </button>
      </div>

      <Footer />
    </div>
  );
};

export default MissionsPage;
