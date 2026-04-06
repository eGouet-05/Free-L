import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import {
  Calendar,
  Layers,
  Plus,
  Shield,
  TrendingUp,
  Users,
} from "lucide-react";
import leaderImage from "@/assets/profile-amina.jpg";
import mentorOne from "@/assets/profile-sara.jpg";
import mentorTwo from "@/assets/profile-melina.jpg";
import mentorThree from "@/assets/profile-isabelle.jpg";

const NetLPage = () => {
  return (
    <div className="min-h-screen bg-[#F4F4FB]">
      <Navbar />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 md:py-8">
        <div className="grid lg:grid-cols-[210px,1fr] gap-6">
          <aside className="hidden lg:block rounded-2xl bg-[#EFF3FF] border border-[#DEE7F8] p-4 h-fit sticky top-24">
            <div className="bg-white rounded-lg p-3 border border-[#E0E7FF]">
              <p className="font-bold text-[#1A2E52]">TechWomen</p>
              <p className="text-[10px] tracking-wider uppercase text-[#64748B]">Hub d'autonomisation</p>
            </div>
            <div className="mt-5 space-y-1 text-sm">
              <div className="px-3 py-2 rounded-lg text-[#475569]">Reseau</div>
              <div className="px-3 py-2 rounded-lg bg-white border border-[#E7EAF6] text-[#bb479a] font-semibold">Leadership</div>
              <div className="px-3 py-2 rounded-lg text-[#475569]">Evenements</div>
              <div className="px-3 py-2 rounded-lg text-[#475569]">Ressources</div>
            </div>
            <button className="mt-6 w-full rounded-lg bg-[#0B67A5] text-white text-sm font-semibold py-2.5 inline-flex items-center justify-center gap-2">
              <Plus className="h-4 w-4" /> Nouvelle initiative
            </button>
          </aside>

          <main className="space-y-8">
            <section className="rounded-2xl bg-white border border-[#E4E8F4] p-6 md:p-8">
              <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                <div>
                  <span className="inline-block rounded-full bg-[#FCE7F3] text-[#bb479a] px-3 py-1 text-[10px] font-bold tracking-[0.15em] uppercase">
                    Le bureau digital
                  </span>
                  <h1 className="mt-3 text-3xl md:text-5xl font-black text-[#0F172A] leading-tight">
                    Leadership & <span className="text-[#bb479a]">Gouvernance</span>
                  </h1>
                  <p className="mt-3 max-w-2xl text-[#64748B] text-sm md:text-base">
                    Le socle de notre communauté professionnelle. Découvrez les leaders visionnaires et mentors qui guident la prochaine génération de talents tech féminins en Afrique.
                  </p>
                </div>
                <button className="rounded-xl bg-[#0B67A5] text-white px-5 py-3 text-sm font-bold h-fit shadow-md">
                  Rejoindre la communaute
                </button>
              </div>
            </section>

            <section className="relative">
              <div className="max-w-md mx-auto rounded-2xl bg-white border border-[#E4E8F4] p-6 text-center shadow-sm">
                <img src={leaderImage} alt="Amina Chenzira" className="mx-auto w-24 h-24 rounded-full object-cover border-4 border-[#F4F4FB]" />
                <span className="inline-block mt-3 px-3 py-1 rounded-full bg-[#bb479a] text-white text-[10px] font-bold">Presidente du reseau</span>
                <h2 className="mt-3 text-3xl font-black text-[#0F172A]">Dr. Amina Chenzira</h2>
                <p className="text-sm text-[#0B67A5] font-semibold">Architecte systemes principale</p>
                <p className="mt-3 text-sm text-[#64748B]">
                  Elle pilote une vision de réseau inclusif et à fort impact pour les femmes technologues africaines.
                </p>
                <button className="mt-4 text-sm font-bold text-[#bb479a]">Voir le profil complet</button>
              </div>

              <div className="mt-6 grid md:grid-cols-2 gap-4">
                {[
                  { name: "Zainab Diallo", role: "Directrice croissance communaute" },
                  { name: "Nia Okoro", role: "Ingenieure DevOps senior" },
                ].map((member) => (
                  <div key={member.name} className="rounded-xl bg-white border border-[#E4E8F4] p-4 flex items-center gap-3">
                    <div className="w-12 h-12 rounded-lg bg-[#EAF0FF] flex items-center justify-center text-[#0B67A5] font-black">NL</div>
                    <div>
                      <p className="text-[#0F172A] font-bold">{member.name}</p>
                      <p className="text-sm text-[#64748B]">{member.role}</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <section className="rounded-3xl bg-[#F8F9FF] border border-[#E4E8F4] p-6 md:p-8">
              <div className="flex items-start justify-between gap-4 flex-wrap">
                <div>
                  <p className="text-[11px] font-bold tracking-[0.2em] uppercase text-[#bb479a]">Le cercle sagesse</p>
                  <h3 className="mt-2 text-3xl font-black text-[#0F172A]">Conseil des mentors</h3>
                </div>
                <p className="max-w-md text-sm text-[#64748B]">
                  Des expertes seniors avec 10+ années d'expérience qui élèvent les standards professionnels de notre réseau.
                </p>
              </div>

              <div className="mt-5 grid md:grid-cols-3 gap-4">
                {[
                  { name: "Elena Mbeki", title: "Strategie UI/UX senior", image: mentorOne },
                  { name: "Fatima Sow", title: "Lead data scientist", image: mentorTwo },
                  { name: "Chidi Okafor", title: "Lead full-stack", image: mentorThree },
                ].map((mentor) => (
                  <article key={mentor.name} className="bg-white rounded-xl border border-[#E4E8F4] p-4">
                    <div className="flex items-center gap-3">
                      <img src={mentor.image} alt={mentor.name} className="w-11 h-11 rounded-full object-cover" />
                      <div>
                        <p className="font-bold text-[#0F172A] text-sm">{mentor.name}</p>
                        <p className="text-[10px] uppercase tracking-wider text-[#bb479a] font-semibold">{mentor.title}</p>
                      </div>
                    </div>
                    <p className="mt-3 text-sm text-[#64748B] italic">
                      "Mentorship transforme le potentiel en leadership durable."
                    </p>
                    <p className="mt-3 text-xs text-[#94A3B8]">Voir profil</p>
                  </article>
                ))}
              </div>
            </section>

            <section className="rounded-3xl bg-white border border-[#DDE6F7] p-8 md:p-10 text-center shadow-sm">
              <span className="inline-block rounded-full bg-[#CCFBF1] text-[#0F766E] px-3 py-1 text-[10px] font-bold tracking-[0.15em] uppercase">
                Inscriptions limitees ouvertes
              </span>
              <h3 className="mt-4 text-3xl md:text-5xl font-black text-[#0F172A]">
                Pretes a rejoindre le <span className="text-[#bb479a]">reseau TechWomen</span>?
              </h3>
              <p className="mt-3 max-w-2xl mx-auto text-sm md:text-base text-[#64748B]">
                Accédez à un environnement sûr, des programmes de mentorat et des opportunités à haute valeur pour développer votre carrière.
              </p>
              <div className="mt-6 flex flex-col sm:flex-row justify-center gap-3">
                <button className="rounded-xl bg-[#0B67A5] text-white px-6 py-3 font-bold text-sm">Demander l'acces</button>
                <button className="rounded-xl border border-[#CBD5E1] text-[#0F172A] px-6 py-3 font-semibold text-sm">Voir l'eligibilite</button>
              </div>
              <div className="mt-6 flex justify-center flex-wrap gap-4 text-xs text-[#64748B]">
                <span className="inline-flex items-center gap-1.5"><Shield className="h-3.5 w-3.5" /> Espace securise</span>
                <span className="inline-flex items-center gap-1.5"><TrendingUp className="h-3.5 w-3.5" /> Croissance de carriere</span>
                <span className="inline-flex items-center gap-1.5"><Users className="h-3.5 w-3.5" /> Communaute d'elite</span>
                <span className="inline-flex items-center gap-1.5"><Calendar className="h-3.5 w-3.5" /> Sessions mensuelles</span>
                <span className="inline-flex items-center gap-1.5"><Layers className="h-3.5 w-3.5" /> Parcours d'apprentissage</span>
              </div>
            </section>
          </main>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default NetLPage;
