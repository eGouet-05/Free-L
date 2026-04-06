import { useParams } from "react-router-dom";
import Navbar from "@/components/Navbar";
import DashboardSidebar from "@/components/DashboardSidebar";
import Footer from "@/components/Footer";
import StarRating from "@/components/StarRating";
import { freelancers } from "@/data/mockData";
import { Star, CheckCircle, Link as LinkIcon, Image, Mail, Phone } from "lucide-react";
import { formatCfa } from "@/lib/utils";

const ProfilePage = () => {
  const { id } = useParams();
  const freelancer = freelancers.find((f) => f.id === id) || freelancers[4];

  return (
    <div className="min-h-screen bg-\[#F4F6FA\]">
      <Navbar />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="flex gap-6">
          <DashboardSidebar />

          <main className="flex-1 min-w-0 space-y-6">
            {/* Hero */}
            <div className="card-elevated overflow-hidden">
              <div className="flex flex-col md:flex-row items-start md:items-center gap-6 p-8">
                <div className="relative">
                  <img src={freelancer.image} alt={freelancer.name} className="w-28 h-28 rounded-2xl object-cover" width={112} height={112} />
                  {freelancer.verified && (
                    <span className="absolute -bottom-2 left-1/2 -translate-x-1/2 bg-accent text-accent-foreground text-[10px] font-bold px-2 py-0.5 rounded-full">Vérifiée</span>
                  )}
                </div>
                <div className="flex-1">
                  <p className="section-label text-accent mb-1">FREELANCE TOP</p>
                  <h1 className="text-3xl md:text-4xl font-black text-\[#0F172A\]">{freelancer.name}</h1>
                  <p className="text-\[#94A3B8\] mt-1">{freelancer.title}</p>
                  <div className="flex items-center gap-6 mt-3 text-sm">
                    <span className="flex items-center gap-1">
                      <Star className="h-4 w-4 fill-warning text-warning" />
                      <strong>{freelancer.rating}</strong>
                      <span className="text-\[#94A3B8\]">({freelancer.reviews} avis)</span>
                    </span>
                    <span className="flex items-center gap-1">
                      <CheckCircle className="h-4 w-4 text-accent" />
                      <strong>{freelancer.missions}</strong>
                      <span className="text-\[#94A3B8\]">Missions complétées</span>
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-3 mt-5">
                    <button className="btn-primary flex items-center gap-2">
                      <Mail className="h-4 w-4" /> Envoyer un message
                    </button>
                    <button className="btn-outline flex items-center gap-2">
                      <Phone className="h-4 w-4" /> Planifier un appel
                    </button>
                    <button className="p-2.5 border border-\[#E0E7FF\] rounded-lg hover:bg-\[#F4F6FA\] transition"><LinkIcon className="h-4 w-4" /></button>
                    <button className="p-2.5 border border-\[#E0E7FF\] rounded-lg hover:bg-\[#F4F6FA\] transition"><Image className="h-4 w-4" /></button>
                  </div>
                </div>
              </div>
            </div>

            <div className="grid lg:grid-cols-3 gap-6">
              {/* Left: Bio + Experience */}
              <div className="lg:col-span-2 space-y-6">
                <div className="card-elevated p-8">
                  <p className="section-label mb-4">BIO PROFESSIONNELLE</p>
                  <p className="text-\[#0F172A\] leading-relaxed">{freelancer.bio}</p>
                  <div className="flex flex-wrap gap-2 mt-6">
                    {freelancer.skills.map((s) => (
                      <span key={s} className="badge-skill">{s}</span>
                    ))}
                  </div>
                </div>

                <div className="card-elevated p-8">
                  <p className="section-label mb-6">EXPÉRIENCE PROFESSIONNELLE</p>
                  <div className="space-y-6">
                    {freelancer.experience.map((exp, i) => (
                      <div key={i} className="flex gap-4">
                        <div className="flex flex-col items-center">
                          <div className={`w-3 h-3 rounded-full ${i === 0 ? "bg-\[#1A2E52\]" : "bg-border"}`} />
                          {i < freelancer.experience.length - 1 && <div className="w-0.5 flex-1 bg-border mt-1" />}
                        </div>
                        <div className="pb-6">
                          <span className={`text-xs font-bold px-2 py-0.5 rounded ${i === 0 ? "bg-accent/10 text-accent" : "bg-\[#F4F6FA\] text-\[#94A3B8\]"}`}>
                            {exp.period}
                          </span>
                          <h4 className="font-bold text-\[#0F172A\] mt-2">{exp.role}</h4>
                          <p className="text-sm text-\[#94A3B8\]">{exp.company}</p>
                          <p className="text-sm text-\[#94A3B8\] mt-2 leading-relaxed">{exp.description}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {freelancer.portfolioImages.length > 0 && (
                  <div>
                    <p className="section-label mb-4">MISSIONS RÉALISÉES</p>
                    <div className="grid grid-cols-2 gap-4">
                      {freelancer.portfolioImages.map((img, i) => (
                        <img key={i} src={img} alt={`Portfolio ${i + 1}`} className="rounded-xl w-full h-48 object-cover" loading="lazy" />
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Right column */}
              <div className="space-y-6">
                <div className="bg-\[#1A2E52\] rounded-2xl p-6 text-primary-foreground">
                  <p className="section-label text-primary-foreground/60 mb-3">DISPONIBILITÉ</p>
                  <div className="flex items-center gap-2 mb-4">
                    <div className="w-2.5 h-2.5 rounded-full bg-success animate-pulse" />
                    <span className="font-bold">Disponible</span>
                  </div>
                  <div className="flex justify-between items-end mb-2">
                    <span className="text-sm opacity-70">Tarif Horaire</span>
                    <span className="text-2xl font-black">{formatCfa(freelancer.hourlyRate)} FCFA/heure</span>
                  </div>
                  <div className="flex justify-between items-end mb-5">
                    <span className="text-sm opacity-70">Temps de Réponse</span>
                    <span className="font-bold">{freelancer.responseTime}</span>
                  </div>
                  <button className="w-full bg-white text-\[#0F172A\] font-bold py-3 rounded-xl hover:bg-white/90 transition text-sm tracking-wider">
                    RECRUTER {freelancer.name.split(" ")[0].toUpperCase()}
                  </button>
                </div>

                <div className="card-elevated p-6">
                  <p className="section-label mb-4">AVIS RÉCENTS</p>
                  <div className="space-y-5">
                    {freelancer.reviewsList.map((review, i) => (
                      <div key={i}>
                        <StarRating rating={review.rating} />
                        <p className="text-sm text-\[#0F172A\] italic mt-2 leading-relaxed">"{review.text}"</p>
                        <p className="text-xs text-\[#94A3B8\] mt-2 font-semibold">— {review.author}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </main>
        </div>
      </div>

      <div className="fixed bottom-6 left-6 z-50">
        <button className="flex items-center gap-2 bg-\[#1A2E52\] text-primary-foreground px-4 py-3 rounded-xl shadow-lg hover:bg-navy-light transition-colors">
          <span className="inline-block h-2 w-2 rounded-full bg-coral" />
          Demander à Free-L AI
        </button>
      </div>

      <Footer />
    </div>
  );
};

export default ProfilePage;
