import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import aminaImg from "@/assets/profile-amina.jpg";
import saraImg from "@/assets/profile-sara.jpg";
import melinaImg from "@/assets/profile-melina.jpg";
import isabelleImg from "@/assets/profile-isabelle.jpg";
import sarahKImg from "@/assets/profile-sarah-kouadio.jpg";
import heroWomanImg from "@/assets/hero-woman.jpg";
import facesGrid1 from "@/assets/Screenshot 2026-03-27 123705.png";
import facesGrid2 from "@/assets/Screenshot 2026-03-27 123747.png";
import facesGrid3 from "@/assets/Screenshot 2026-03-27 123832.png";
import { Link } from "react-router-dom";
import { ChevronLeft, ChevronRight, Search } from "lucide-react";
import { useMemo, useState } from "react";

const profileImages = [
  aminaImg,
  saraImg,
  melinaImg,
  isabelleImg,
  sarahKImg,
  heroWomanImg,
  facesGrid1,
  facesGrid2,
  facesGrid3,
];
const facePositions = [
  "center 20%",
  "center 28%",
  "center 35%",
  "center 42%",
  "center 50%",
  "center 58%",
  "center 65%",
];

const womenTalents = [
  { name: "Awa Bakayoko", role: "Senior UI/UX Designer", skill: "Design produit", rating: 5.0, status: "Disponible" },
  { name: "Fatou Diop", role: "Lead Developer", skill: "React & API", rating: 4.9, status: "Réservée" },
  { name: "Emani Kouadio", role: "Data Scientist", skill: "Data & IA", rating: 5.0, status: "Disponible" },
  { name: "Zainab Touré", role: "Growth Marketer", skill: "Acquisition", rating: 5.0, status: "Disponible" },
  { name: "Mariam Koné", role: "Product Manager", skill: "Produit digital", rating: 4.9, status: "Disponible" },
  { name: "Yara Diallo", role: "Fullstack Dev", skill: "Node & React", rating: 4.8, status: "Disponible" },
  { name: "Binta Keita", role: "Copywriter", skill: "Contenu tech", rating: 4.9, status: "Disponible" },
  { name: "Imane Traoré", role: "Content Strategist", skill: "Stratégie éditoriale", rating: 4.9, status: "Disponible" },
  { name: "Aminata Sow", role: "SEO Specialist", skill: "Référencement", rating: 4.8, status: "Disponible" },
  { name: "Grace Yao", role: "Brand Designer", skill: "Identité visuelle", rating: 5.0, status: "Disponible" },
  { name: "Nadine Sidibé", role: "UX Researcher", skill: "Recherche utilisateur", rating: 4.8, status: "Disponible" },
  { name: "Olivia Yao", role: "Project Lead", skill: "Pilotage projet", rating: 4.9, status: "Disponible" },
  { name: "Patience Kouamé", role: "Junior Architect", skill: "Architecture cloud", rating: 4.7, status: "Disponible" },
  { name: "Ouita Sanogo", role: "Fashion Consultant", skill: "E-commerce", rating: 4.7, status: "Disponible" },
  { name: "Rita Diarra", role: "E-commerce Manager", skill: "Ops & ventes", rating: 4.8, status: "Disponible" },
  { name: "Salimata Koné", role: "Mobile Developer", skill: "Flutter", rating: 4.9, status: "Disponible" },
  { name: "Tiana Koffi", role: "Cloud Architect", skill: "Infrastructure", rating: 4.8, status: "Disponible" },
  { name: "Mariame Konan", role: "DevOps Engineer", skill: "CI/CD", rating: 4.8, status: "Disponible" },
  { name: "Djeneba N'Guessan", role: "QA Engineer", skill: "Tests produit", rating: 4.9, status: "Disponible" },
  { name: "Cynthia Aka", role: "Frontend Developer", skill: "React", rating: 4.9, status: "Disponible" },
  { name: "Jessica Soro", role: "Backend Engineer", skill: "Node.js", rating: 4.8, status: "Disponible" },
  { name: "Lydia Assi", role: "Cybersecurity Analyst", skill: "Sécurité", rating: 4.8, status: "Disponible" },
  { name: "Prisca Bohui", role: "BI Analyst", skill: "Dashboards", rating: 4.7, status: "Disponible" },
  { name: "Sandrine Adou", role: "No-Code Builder", skill: "Automation", rating: 4.7, status: "Disponible" },
];

const filters = ["Toutes", "Design", "Développement", "Marketing", "Rédaction", "Data", "Produit"];

const getTalentCategory = (role: string, skill: string) => {
  const haystack = `${role} ${skill}`.toLowerCase();

  if (haystack.includes("design") || haystack.includes("ux") || haystack.includes("brand")) return "Design";
  if (haystack.includes("data") || haystack.includes("bi") || haystack.includes("analytics")) return "Data";
  if (haystack.includes("copywriter") || haystack.includes("contenu") || haystack.includes("éditoriale")) return "Rédaction";
  if (haystack.includes("growth") || haystack.includes("seo") || haystack.includes("marketing")) return "Marketing";
  if (
    haystack.includes("developer") ||
    haystack.includes("dev") ||
    haystack.includes("react") ||
    haystack.includes("node") ||
    haystack.includes("flutter") ||
    haystack.includes("cyber") ||
    haystack.includes("cloud")
  ) {
    return "Développement";
  }

  return "Produit";
};

const TalentsPage = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [activeFilter, setActiveFilter] = useState("Toutes");

  const filteredTalents = useMemo(() => {
    const query = searchTerm.trim().toLowerCase();

    return womenTalents.filter((talent) => {
      const category = getTalentCategory(talent.role, talent.skill);
      const matchesFilter = activeFilter === "Toutes" || category === activeFilter;
      const matchesSearch =
        !query || [talent.name, talent.role, talent.skill].some((value) => value.toLowerCase().includes(query));

      return matchesFilter && matchesSearch;
    });
  }, [activeFilter, searchTerm]);

  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
        <section className="mb-8">
          <p className="text-[11px] tracking-[0.15em] uppercase font-bold text-[#bb479a]">Curated Excellence</p>
          <div className="mt-2 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
            <div>
              <h1 className="text-3xl md:text-4xl font-black text-[#0F172A]">Découverte de Talents Féminins</h1>
              <p className="text-[#64748B] mt-2 max-w-3xl text-sm sm:text-base">
                Une sélection exclusive de professionnelles tech en Côte d'Ivoire. Cette page met en avant des profils féminins uniquement.
              </p>
            </div>
            <label className="inline-flex items-center gap-2 rounded-lg bg-white border border-[#DCE5F3] px-3 py-2 text-sm text-[#64748B] focus-within:border-[#bb479a] transition-colors">
              <Search className="h-4 w-4" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Rechercher un talent"
                className="bg-transparent outline-none w-52 sm:w-64 placeholder:text-[#94A3B8]"
              />
            </label>
          </div>
        </section>

        <section className="mb-6 flex flex-wrap items-center gap-2">
          {filters.map((filter) => (
            <button
              key={filter}
              className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-colors ${
                activeFilter === filter
                  ? "bg-[#0F2653] text-white"
                  : "bg-[#E4E8EF] text-[#334155] hover:bg-[#D5DCE8] hover:text-[#bb479a]"
              }`}
              onClick={() => setActiveFilter(filter)}
              type="button"
            >
              {filter}
            </button>
          ))}
        </section>

        <section className="grid md:grid-cols-2 gap-4 max-w-5xl mx-auto">
          {filteredTalents.map((talent, index) => {
            const image = profileImages[index % profileImages.length];
            const profileId = (index % 6) + 1;
            const missions = 18 + (index % 22);
            const reviews = 46 + (index % 50);

            return (
              <Link key={talent.name} to={`/profile/${profileId}`} className="card-elevated p-5 block group hover:shadow-lg transition-shadow">
                <div className="flex items-start gap-4">
                  <div className="relative shrink-0">
                    <img
                      src={image}
                      alt={talent.name}
                      className="w-20 h-20 rounded-xl object-cover"
                      style={{ objectPosition: facePositions[index % facePositions.length] }}
                      loading="lazy"
                      width={80}
                      height={80}
                    />
                    <span
                      className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 z-10 text-white text-[10px] font-bold px-2.5 py-1 rounded-full whitespace-nowrap shadow-sm"
                      style={{ backgroundColor: "#22C55E" }}
                    >
                      Vérifiée
                    </span>
                  </div>

                  <div className="flex-1 min-w-0">
                    <p className="text-[9px] font-bold tracking-widest text-[#1A2E52] uppercase mb-0.5">FREELANCE TOP</p>
                    <h3 className="text-lg font-black text-[#0F172A] group-hover:text-[#bb479a] transition-colors leading-tight">{talent.name}</h3>
                    <p className="text-xs text-[#94A3B8] mt-0.5">{talent.role}</p>
                    <p className="text-xs text-[#94A3B8] mt-1.5 line-clamp-2 leading-relaxed">{talent.skill}</p>

                    <div className="flex items-center gap-4 mt-2 text-xs">
                      <span className="flex items-center gap-1">
                        <span className="text-warning">★</span>
                        <strong className="text-[#0F172A]">{talent.rating.toFixed(1)}</strong>
                        <span className="text-[#94A3B8]">({reviews})</span>
                      </span>
                      <span className="flex items-center gap-1 text-[#94A3B8]">
                        <span className="text-[#00C9A7]">✓</span>
                        <strong className="text-[#0F172A]">{missions}</strong> missions
                      </span>
                    </div>

                    <div className="flex items-center gap-2 mt-3">
                      <span className="bg-primary text-primary-foreground py-1.5 px-3.5 rounded-lg text-xs font-semibold">
                        Message
                      </span>
                      <span className="border border-[#E0E7FF] text-[#0F172A] py-1.5 px-3.5 rounded-lg text-xs font-semibold">
                        Voir le Profil
                      </span>
                    </div>
                  </div>
                </div>
              </Link>
            );
          })}
        </section>

        {filteredTalents.length === 0 && (
          <section className="max-w-5xl mx-auto mt-6 rounded-xl border border-[#E2E8F0] bg-white px-4 py-8 text-center">
            <p className="text-sm text-[#64748B]">Aucun talent ne correspond à votre recherche pour le moment.</p>
          </section>
        )}

        <section className="mt-8 flex items-center justify-center gap-2 text-sm text-[#334155]">
          <button type="button" className="h-8 w-8 rounded-md border border-[#CBD5E1] bg-white grid place-items-center">
            <ChevronLeft className="h-4 w-4" />
          </button>
          <span>Page 1 sur 12</span>
          <button type="button" className="h-8 w-8 rounded-md bg-[#0F2653] text-white grid place-items-center">
            <ChevronRight className="h-4 w-4" />
          </button>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default TalentsPage;