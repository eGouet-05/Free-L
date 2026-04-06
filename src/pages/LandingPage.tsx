import heroImage from "@/assets/team.jpeg";
import teamWork from "@/assets/team-work.jpg";
import { Link } from "react-router-dom";
import { ArrowRight, ShieldCheck, BadgeCheck, Users, Eye, Bell, MessageSquare, Globe, User } from "lucide-react";
import { freelancers } from "@/data/mockData";
import Footer from "@/components/Footer";
import BrandLogo from "@/components/BrandLogo";

const LandingPage = () => {
  return (
    <div className="min-h-screen bg-white">
      {/* Navbar */}
      <header className="sticky top-0 z-50 bg-white border-b border-\[#E0E7FF\]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-14">
          <div className="flex items-center gap-8">
            <BrandLogo compact />
            <nav className="hidden md:flex items-center gap-6">
              {[
                { label: "Accueil", to: "/", active: true },
                { label: "Missions", to: "/missions" },
                { label: "Net-L", to: "/net-l" },
                { label: "Events-L", to: "/events-l" },
              ].map((item) => (
                <Link
                  key={item.label}
                  to={item.to}
                  className={`text-sm font-medium transition-colors ${item.active ? "text-\[#0F172A\] border-b-2 border-foreground pb-0.5" : "text-\[#94A3B8\] hover:text-\[#0F172A\]"}`}
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>
          <div className="flex items-center gap-4">
            <Link to="/notifications" aria-label="Ouvrir les alertes" className="inline-flex">
              <Bell className="h-5 w-5 text-\[#94A3B8\] cursor-pointer hover:text-\[#0F172A\] transition-colors" />
            </Link>
            <Link to="/messaging" aria-label="Ouvrir la messagerie" className="inline-flex">
              <MessageSquare className="h-5 w-5 text-\[#94A3B8\] cursor-pointer hover:text-\[#0F172A\] transition-colors" />
            </Link>
            <Link
              to="/profile/5"
              className="w-9 h-9 rounded-full flex items-center justify-center"
              style={{ backgroundColor: "#00C9A7" }}
              aria-label="Ouvrir le profil"
            >
              <User className="h-5 w-5 text-white" />
            </Link>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="bg-white text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-10 lg:py-14">
          <div className="relative overflow-hidden rounded-2xl sm:rounded-3xl bg-[linear-gradient(135deg,#1A2E52_0%,#0D1F3C_56%,#1a7acc_100%)] px-5 sm:px-10 lg:px-12 py-10 sm:py-14 lg:py-18 shadow-2xl">
            <div className="absolute -top-16 -right-16 h-56 w-56 rounded-full bg-white/10 blur-3xl" />
            <div className="absolute -bottom-20 left-10 h-64 w-64 rounded-full bg-[#1A2E52]/40 blur-3xl" />
            <div className="relative grid lg:grid-cols-2 gap-8 sm:gap-12 items-center">
              <div>
              <span className="inline-block px-3 py-1 bg-\[#00C9A7\] text-white text-[10px] sm:text-xs font-bold tracking-widest rounded mb-5 sm:mb-6 uppercase">
                Connecter l'excellence ivoirienne
              </span>
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-[3.5rem] font-black leading-[1.08] mb-5 sm:mb-6">
                L'avenir de la{" "}
                <em className="not-italic" style={{ fontStyle: "italic", color: "#bb479a" }}>Tech</em>{" "}
                en Côte d'Ivoire.
              </h1>
              <p className="text-sm sm:text-base text-white/80 mb-7 sm:mb-8 max-w-md leading-relaxed">
                Connectez-vous avec des designers, développeuses et analystes d'élite qui façonnent le paysage numérique d'Abidjan et au-delà.
              </p>
              <div className="flex flex-col sm:flex-row sm:flex-wrap gap-3">
                <a href="#freelancers" className="bg-\[#00C9A7\] border border-white/30 text-white px-6 py-3 rounded-lg font-semibold text-sm text-center hover:opacity-90 transition-opacity">
                  Recruter un Talent
                </a>
                <Link to="/freelancer-signup" className="border border-white/30 text-white px-6 py-3 rounded-lg font-semibold text-sm text-center hover:bg-white/10 transition-colors">
                  Devenir Freelance
                </Link>
              </div>
              </div>
              <div className="relative">
                <img src={heroImage} alt="Femme professionnelle dans la tech" className="rounded-2xl w-full object-cover h-[280px] sm:h-auto sm:max-h-[480px] border border-white/20" width={800} height={600} />
                <div
                  className="absolute bottom-3 left-3 right-3 sm:left-auto sm:right-4 sm:bottom-4 backdrop-blur-sm rounded-xl p-3 sm:p-4 shadow-lg sm:max-w-[220px] border"
                  style={{ backgroundColor: "rgba(255, 255, 255, 0.96)", color: "#0F172A", borderColor: "rgba(148, 163, 184, 0.45)" }}
                >
                  <div className="flex items-center gap-2 mb-1">
                    <BadgeCheck className="h-4 w-4 text-\[#00C9A7\]" />
                    <span className="text-[10px] font-bold tracking-wider uppercase">Élite Vérifiée</span>
                  </div>
                  <p className="text-xs italic leading-snug" style={{ color: "#334155" }}>
                    "Trouver des talents Tech n'a jamais été aussi simple."
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Barre de confiance */}
      <section className="border-b border-\[#E0E7FF\]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { icon: ShieldCheck, title: "Profils Vérifiés", desc: "Vérification stricte d'identité et compétences" },
              { icon: BadgeCheck, title: "Paiements Escrow Sécurisés", desc: "Paiements libérés après validation" },
              { icon: Users, title: "Commission 2% Équitable", desc: "Modèle de tarification transparent" },
              { icon: Globe, title: "Communauté d'abord", desc: "Portée par les pionnières tech ivoiriennes" },
            ].map((item) => (
              <div key={item.title} className="flex items-start gap-3">
                <item.icon className="h-5 w-5 text-\[#1A2E52\] mt-0.5 shrink-0" />
                <div>
                  <p className="text-sm font-semibold text-\[#0F172A\]">{item.title}</p>
                  <p className="text-xs text-\[#94A3B8\]">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Freelancers */}
      <section id="freelancers" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 scroll-mt-20">
        <div className="flex items-end justify-between mb-10">
          <div>
            <h2 className="text-3xl font-black text-\[#0F172A\] mb-2">Freelancers</h2>
            <p className="text-\[#94A3B8\] text-sm max-w-md">
              Découvrez les spécialistes performantes qui mènent la transformation digitale en Afrique de l'Ouest.
            </p>
          </div>
          <Link to="/talents" className="hidden sm:flex items-center gap-1 text-\[#00C9A7\] font-semibold text-sm hover:text-\[#0C67A6\] transition-colors">
            Voir plus de talents <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid md:grid-cols-2 gap-4 max-w-5xl mx-auto">
          {freelancers.slice(0, 6).map((f) => (
            <Link key={f.id} to={`/profile/${f.id}`} className="card-elevated p-5 block group hover:shadow-lg transition-shadow">
              <div className="flex items-start gap-4">
                <div className="relative shrink-0">
                  <img src={f.image} alt={f.name} className="w-20 h-20 rounded-xl object-cover" loading="lazy" width={80} height={80} />
                  {f.verified && (
                    <span
                      className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 z-10 text-white text-[10px] font-bold px-2.5 py-1 rounded-full whitespace-nowrap shadow-sm"
                      style={{ backgroundColor: "#22C55E" }}
                    >
                      Vérifiée
                    </span>
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-[9px] font-bold tracking-widest text-\[#1A2E52\] uppercase mb-0.5">FREELANCE TOP</p>
                  <h3 className="text-lg font-black text-\[#0F172A\] group-hover:text-\[#00C9A7\] transition-colors leading-tight">{f.name}</h3>
                  <p className="text-xs text-\[#94A3B8\] mt-0.5">{f.title}</p>
                  <p className="text-xs text-\[#94A3B8\] mt-1.5 line-clamp-2 leading-relaxed">{f.bio}</p>
                  <div className="flex items-center gap-4 mt-2 text-xs">
                    <span className="flex items-center gap-1">
                      <span className="text-warning">★</span>
                      <strong className="text-\[#0F172A\]">{f.rating}</strong>
                      <span className="text-\[#94A3B8\]">({f.reviews})</span>
                    </span>
                    <span className="flex items-center gap-1 text-\[#94A3B8\]">
                      <span className="text-\[#00C9A7\]">✓</span>
                      <strong className="text-\[#0F172A\]">{f.missions}</strong> missions
                    </span>
                  </div>
                  <div className="flex items-center gap-2 mt-3">
                    <span className="bg-primary text-primary-foreground py-1.5 px-3.5 rounded-lg text-xs font-semibold">
                      Message
                    </span>
                    <span className="border border-\[#E0E7FF\] text-\[#0F172A\] py-1.5 px-3.5 rounded-lg text-xs font-semibold">
                      Voir le Profil
                    </span>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Pourquoi Free-L */}
      <section className="bg-\[#F4F6FA\]/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="relative rounded-2xl overflow-hidden h-[380px]">
              <img src={teamWork} alt="Collaboration d'équipe" className="w-full h-full object-cover" />
              <div className="absolute bottom-6 left-6 w-14 h-14 bg-\[#00C9A7\] rounded-full flex items-center justify-center shadow-lg">
                <span className="text-white text-xl">♥</span>
              </div>
            </div>
            <div>
              <h2 className="text-3xl font-black text-\[#0F172A\] mb-8">Pourquoi Free-L ?</h2>
              <div className="space-y-6">
                {[
                  {
                    icon: Eye,
                    title: "Visibilité Renforcée",
                    desc: "Nous brisons les barrières en plaçant les talents féminins d'élite au premier plan des plus grands projets tech en Afrique de l'Ouest.",
                  },
                  {
                    icon: ShieldCheck,
                    title: "Infrastructure Sûre & Sécurisée",
                    desc: "Bâtie sur la confiance. Notre système escrow et la résolution des litiges protègent votre propriété intellectuelle et financière.",
                  },
                  {
                    icon: Users,
                    title: "Communauté Engagée",
                    desc: "Plus qu'une marketplace ; un écosystème professionnel offrant mentorat entre pairs, événements tech locaux et centres de partage de compétences.",
                  },
                ].map((item) => (
                  <div key={item.title} className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-full bg-\[#1A2E52\]/10 flex items-center justify-center shrink-0">
                      <item.icon className="h-5 w-5 text-\[#1A2E52\]" />
                    </div>
                    <div>
                      <h3 className="font-bold text-\[#0F172A\] mb-1">{item.title}</h3>
                      <p className="text-sm text-\[#94A3B8\] leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-\[#F4F6FA\]/30 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-black text-\[#0F172A\] mb-8">
            Prête à définir la prochaine <span className="text-\[#00C9A7\]">frontière</span> ?
          </h2>
          <div className="flex flex-wrap justify-center gap-4">
            <Link to="/missions" className="btn-outline min-w-[200px] text-center">Missions</Link>
            <Link to="/freelancer-signup" className="btn-outline min-w-[200px] text-center">Créer votre Profil</Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default LandingPage;
