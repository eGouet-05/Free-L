import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Building, CheckCircle, MessageCircle, Star, Briefcase } from "lucide-react";

interface Notification {
  id: string;
  type: "mission" | "payment" | "message" | "review" | "completed";
  title: string;
  description: string;
  time: string;
  read: boolean;
  icon?: React.ReactNode;
}

const NotificationsPage = () => {
  const notifications: Notification[] = [
    {
      id: "1",
      type: "mission",
      title: "Nouvelle mission disponible",
      description: "Lead UI Designer chez FintechHorizons correspond à votre profil.",
      time: "Il y a 5 min",
      read: false,
      icon: <Building className="h-5 w-5 text-[#1A2E52]" />,
    },
    {
      id: "2",
      type: "payment",
      title: "Paiement reçu",
      description: "450 000 CFA ont été libérés pour le projet E-commerce UI.",
      time: "Il y a 1h",
      read: false,
      icon: <CheckCircle className="h-5 w-5 text-[#10B981]" />,
    },
    {
      id: "3",
      type: "message",
      title: "Nouveau message",
      description: "Jean-Marc Bakayoko vous a envoyé un message.",
      time: "Il y a 2h",
      read: true,
      icon: <MessageCircle className="h-5 w-5 text-[#3B82C4]" />,
    },
    {
      id: "4",
      type: "review",
      title: "Nouvel avis",
      description: "Koffi M. vous a attribué 5 étoiles pour votre mission.",
      time: "Hier",
      read: true,
      icon: <Star className="h-5 w-5 text-[#F4A836]" />,
    },
    {
      id: "5",
      type: "completed",
      title: "Mission terminée",
      description: "La mission 'Dashboard Fintech' a été marquée comme complétée.",
      time: "Il y a 2 jours",
      read: true,
      icon: <Briefcase className="h-5 w-5 text-[#00C9A7]" />,
    },
  ];

  return (
    <div className="min-h-screen bg-[#F4F6FA]">
      <Navbar />
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-[#0F172A]">Centre d'alertes</h1>
          <p className="text-sm text-[#94A3B8] mt-1">Restez à jour avec vos activités récentes</p>
        </div>

        <div className="space-y-3">
          {notifications.map((notif) => (
            <div
              key={notif.id}
              className={`p-4 rounded-xl transition ${
                notif.read
                  ? "bg-white border border-[#E0E7FF]"
                  : "bg-[#EEF2F8] border border-[#D4D8E8]"
              } hover:shadow-md`}
            >
              <div className="flex items-start gap-4">
                {/* Icon */}
                <div className={`p-3 rounded-lg shrink-0 ${
                  notif.read
                    ? "bg-[#F4F6FA]"
                    : "bg-white"
                }`}>
                  {notif.icon || <Building className="h-5 w-5 text-[#1A2E52]" />}
                </div>

                {/* Content */}
                <div className="flex-1 min-w-0">
                  <h3 className="font-semibold text-[#0F172A] text-sm">{notif.title}</h3>
                  <p className="text-sm text-[#475569] mt-1">{notif.description}</p>
                  <p className="text-xs text-[#94A3B8] mt-2">{notif.time}</p>
                </div>

                {/* Unread Indicator */}
                {!notif.read && (
                  <div className="w-2.5 h-2.5 rounded-full bg-[#00C9A7] shrink-0 mt-2" />
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Empty State (optional) */}
        {notifications.length === 0 && (
          <div className="text-center py-12">
            <div className="text-[#94A3B8] text-4xl mb-4">📭</div>
            <h3 className="text-lg font-semibold text-[#0F172A]">Aucune notification</h3>
            <p className="text-sm text-[#475569] mt-2">Vous êtes à jour avec tout</p>
          </div>
        )}
      </div>

      <Footer />
    </div>
  );
};

export default NotificationsPage;
