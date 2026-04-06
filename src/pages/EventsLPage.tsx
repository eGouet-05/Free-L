import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { CalendarDays, MapPin, Bell, Bookmark, ArrowRight, Star } from "lucide-react";
import heroImage from "@/assets/team-work.jpg";
import speakerImage from "@/assets/profile-sarah-kouadio.jpg";
import eventOne from "@/assets/portfolio-1.jpg";
import eventTwo from "@/assets/portfolio-2.jpg";
import eventThree from "@/assets/hero-woman.jpg";

const EventsLPage = () => {
  const eventCards = [
    {
      id: "1",
      title: "Atelier Cloud pour Femmes Leaders",
      date: "12 Nov • 14:00 GMT",
      host: "Awa Diop",
      domain: "TECH",
      status: "EN LIGNE",
      image: eventOne,
    },
    {
      id: "2",
      title: "Table ronde CEO : Passer a l'echelle en Afrique francophone",
      date: "28 Nov • 16:30 GMT",
      host: "Mariam Koné",
      domain: "RESEAUTAGE",
      status: "PRESENTIEL",
      image: eventTwo,
    },
    {
      id: "3",
      title: "Masterclass Pitch Deck : Lever des fonds",
      date: "06 Dec • 10:00 GMT",
      host: "Fatou Traoré",
      domain: "BUSINESS",
      status: "EN LIGNE",
      image: eventThree,
    },
  ];

  return (
    <div className="min-h-screen bg-[#F3F5FB]">
      <Navbar />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 md:py-8">
        <div className="grid lg:grid-cols-[210px,1fr] gap-6">
          <aside className="hidden lg:block rounded-2xl bg-white border border-[#E5EAF5] p-4 h-fit sticky top-24">
            <p className="text-sm font-bold text-[#1A2E52]">Hub Communautaire</p>
            <p className="text-[11px] text-[#94A3B8]">L'excellence feminine dans la tech</p>
            <div className="mt-6 space-y-1 text-sm">
              <div className="px-3 py-2 rounded-lg text-[#475569]">Tableau de bord</div>
              <div className="px-3 py-2 rounded-lg text-[#475569]">Mentorat</div>
              <div className="px-3 py-2 rounded-lg text-[#475569]">Net-F Hub</div>
              <div className="px-3 py-2 rounded-lg bg-[#EEF2FF] text-[#0F172A] font-semibold">Events-L</div>
              <div className="px-3 py-2 rounded-lg text-[#475569]">Parametres</div>
            </div>
            <button className="mt-6 w-full rounded-lg bg-[#0B67A5] text-white text-sm font-semibold py-2.5">
              Lancer une mission
            </button>
          </aside>

          <main className="space-y-6">
            <section className="rounded-2xl overflow-hidden relative border border-[#D9E4FB] bg-[linear-gradient(120deg,#0C67A6_0%,#2F77CA_50%,#bb479a_100%)]">

              <div className="absolute inset-0 opacity-15" style={{ backgroundImage: "repeating-linear-gradient(90deg, rgba(255,255,255,0.35) 0px, rgba(255,255,255,0.35) 2px, transparent 2px, transparent 16px)" }} />
              <div className="relative grid lg:grid-cols-[1.2fr,1fr] gap-6 p-6 md:p-8 text-white items-center">
                <div>
                  <span className="inline-flex items-center gap-2 rounded-full bg-white/20 px-3 py-1 text-[11px] font-bold tracking-wider uppercase">
                    Tendance <span className="h-1.5 w-1.5 rounded-full bg-[#FF4DA6]" /> Inscriptions ouvertes
                  </span>
                  <h1 className="mt-4 text-3xl sm:text-4xl md:text-5xl font-black leading-tight">
                    Sommet IA
                    <br />
                    au feminin 2026
                  </h1>
                  <p className="mt-4 text-sm sm:text-base text-white/90 max-w-xl">
                    Rejoignez des fondatrices, ingénieures et product leaders pour 3 jours de vision, d'innovation et d'impact à Abidjan.
                  </p>
                  <div className="mt-6 flex flex-col sm:flex-row gap-3">
                    <button className="rounded-xl bg-white text-[#0C67A6] px-5 py-3 text-sm font-bold">Reserver votre place</button>
                    <button className="rounded-xl border border-white/40 px-5 py-3 text-sm font-semibold">En savoir plus</button>
                  </div>
                </div>

                <div className="relative">
                  <img src={heroImage} alt="Conference femmes dans la tech" className="rounded-xl w-full h-[230px] sm:h-[280px] object-cover border border-white/20" />
                  <div className="absolute bottom-3 right-3 rounded-xl bg-white/95 text-[#0F172A] p-4 w-[220px] shadow-lg">
                    <p className="text-[10px] font-bold tracking-[0.15em] text-[#bb479a] uppercase">Details evenement</p>
                    <div className="mt-2 space-y-1.5 text-xs text-[#334155]">
                      <p className="flex items-center gap-2"><CalendarDays className="h-3.5 w-3.5 text-[#0B67A5]" /> Oct 24-26, 2026</p>
                      <p className="flex items-center gap-2"><MapPin className="h-3.5 w-3.5 text-[#0B67A5]" /> Sofitel Hotel, Abidjan</p>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            <section>
              <div className="flex items-end justify-between mb-4 gap-3">
                <div>
                  <h2 className="text-2xl font-black text-[#0F172A]">Decouvrir les evenements</h2>
                  <p className="text-sm text-[#64748B]">Trouvez votre prochaine opportunité pour apprendre, connecter et grandir.</p>
                </div>
                <div className="hidden sm:flex items-center gap-2 text-xs">
                  {[
                    "AI",
                    "En ligne",
                    "Presentiel",
                    "Tech",
                    "Business",
                    "Reseautage",
                  ].map((tag) => (
                    <span key={tag} className="px-2.5 py-1 rounded-md bg-[#EAF0FF] text-[#1A2E52] font-medium">{tag}</span>
                  ))}
                </div>
              </div>

              <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-4">
                {eventCards.map((event) => (
                  <article key={event.id} className="bg-white border border-[#E5EAF5] rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow">
                    <div className="relative">
                      <img src={event.image} alt={event.title} className="w-full h-36 object-cover" />
                      <div className="absolute top-2 left-2 flex gap-1">
                        <span className="text-[9px] font-bold px-2 py-0.5 rounded bg-white/90 text-[#0F172A]">{event.domain}</span>
                        <span className="text-[9px] font-bold px-2 py-0.5 rounded bg-[#00C9A7]/90 text-white">{event.status}</span>
                      </div>
                    </div>
                    <div className="p-4">
                      <h3 className="font-bold text-[#0F172A] leading-tight min-h-[44px]">{event.title}</h3>
                      <p className="mt-2 text-xs text-[#64748B] flex items-center gap-1.5"><CalendarDays className="h-3.5 w-3.5" /> {event.date}</p>
                      <p className="mt-2 text-xs text-[#475569]">Organise par {event.host}</p>
                      <div className="mt-4 flex gap-2">
                        <button className="flex-1 rounded-lg bg-[#0B67A5] text-white text-xs font-semibold py-2">S'inscrire</button>
                        <button className="w-9 h-9 rounded-lg border border-[#D6E0F5] flex items-center justify-center text-[#64748B]"><Bookmark className="h-4 w-4" /></button>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </section>

            <section className="grid lg:grid-cols-[1.2fr,1fr] gap-4">
              <div className="bg-white border border-[#E5EAF5] rounded-2xl overflow-hidden grid sm:grid-cols-2">
                <img src={speakerImage} alt="Speaker" className="w-full h-full min-h-[220px] object-cover" />
                <div className="p-5 flex flex-col justify-between">
                  <div>
                    <span className="inline-block text-[10px] font-bold tracking-[0.15em] uppercase text-[#bb479a]">A la une</span>
                    <h3 className="mt-2 text-2xl font-black text-[#0F172A]">EmpowerHER Leadership Retreat</h3>
                    <p className="mt-2 text-sm text-[#64748B]">Un week-end de connexion, mindset stratégique et mentoring pour les leaders tech féminines.</p>
                  </div>
                  <button className="mt-4 inline-flex items-center gap-2 rounded-lg bg-[#0B67A5] text-white px-4 py-2.5 text-sm font-semibold w-fit">
                    Candidater <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </div>

              <div className="rounded-2xl bg-[linear-gradient(180deg,#4B96D0_0%,#0C67A6_100%)] text-white p-6 flex flex-col justify-between border border-[#BFD6F4]">
                <div>
                  <Star className="h-6 w-6 mb-4" />
                  <h3 className="text-2xl font-black">Espace membre</h3>
                  <p className="mt-2 text-sm text-white/85">Accès prioritaire aux événements premium et au programme de mentorat 2026.</p>
                </div>
                <button className="mt-6 rounded-xl bg-white text-[#0B67A5] font-bold text-sm py-3">Rejoindre le programme</button>
              </div>
            </section>
          </main>
        </div>
      </div>

      <div className="fixed bottom-6 right-6 z-50">
        <button className="w-12 h-12 rounded-full bg-[#0B67A5] text-white flex items-center justify-center shadow-lg hover:brightness-110 transition">
          <Bell className="h-5 w-5" />
        </button>
      </div>

      <Footer />
    </div>
  );
};

export default EventsLPage;
