import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { conversations } from "@/data/mockData";
import { useState } from "react";
import { Send, Plus, Video, Info, Shield, CheckCircle, Building, Smartphone } from "lucide-react";

const MessagingPage = () => {
  const [activeConvo, setActiveConvo] = useState(conversations[0]);
  const [message, setMessage] = useState("");

  return (
    <div className="min-h-screen bg-[#F4F6FA]">
      <Navbar />
      <div className="flex h-[calc(100vh-64px)]">
        {/* Left Sidebar - Conversations */}
        <aside className="w-72 border-r border-[#E0E7FF] bg-white overflow-y-auto hidden lg:flex flex-col">
          <div className="p-4 border-b border-[#E0E7FF] sticky top-0 bg-white">
            <h2 className="font-bold text-lg text-[#0F172A]">Messages</h2>
          </div>
          <div className="flex-1 space-y-2 p-3">
            {conversations.map((c) => (
              <button
                key={c.id}
                onClick={() => setActiveConvo(c)}
                className={`w-full p-3 text-left rounded-lg transition ${
                  activeConvo.id === c.id
                    ? "bg-[#EEF2F8] border-l-4 border-[#00C9A7]"
                    : "hover:bg-[#F4F6FA] border-l-4 border-transparent"
                }`}
              >
                <div className="flex items-start gap-3">
                  <div className="relative shrink-0">
                    <div className="w-10 h-10 rounded-full bg-[#1A2E52]/10 flex items-center justify-center text-xs font-bold text-[#1A2E52]">
                      {c.name.split(" ").map((n) => n[0]).join("")}
                    </div>
                    {c.online && <div className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-[#10B981] rounded-full border-2 border-white" />}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-1">
                      <p className="font-semibold text-sm text-[#0F172A] truncate">{c.name}</p>
                      <span className="text-[10px] text-[#94A3B8] shrink-0">{c.time}</span>
                    </div>
                    <p className="text-xs text-[#475569] truncate">Projet : {c.project}</p>
                    <p className="text-xs text-[#94A3B8] truncate mt-0.5">{c.lastMessage}</p>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </aside>

        {/* Main Content */}
        <div className="flex-1 flex flex-col">
          <div className="flex-1 flex overflow-hidden">
            {/* Chat Area */}
            <div className="flex-1 flex flex-col bg-white">
              <div className="p-4 border-b border-[#E0E7FF] flex items-center justify-between bg-white">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-[#00C9A7]/20 flex items-center justify-center">
                    <span className="text-xs font-bold text-[#1DB88A]">{activeConvo.name.split(" ").map((n) => n[0]).join("")}</span>
                  </div>
                  <div>
                    <h3 className="font-semibold text-[#0F172A]">{activeConvo.name}</h3>
                    <span className="text-xs text-[#94A3B8]">{activeConvo.role}</span>
                  </div>
                </div>
                <div className="flex gap-2">
                  <button className="p-2 hover:bg-[#F4F6FA] rounded-lg text-[#475569]"><Video className="h-4 w-4" /></button>
                  <button className="p-2 hover:bg-[#F4F6FA] rounded-lg text-[#475569]"><Info className="h-4 w-4" /></button>
                </div>
              </div>

              <div className="flex-1 overflow-y-auto p-6 space-y-4 bg-[#F8FAFC]">
                <div className="text-center">
                  <span className="text-xs font-semibold bg-[#E0E7FF] text-[#475569] px-3 py-1 rounded-full">AUJOURD'HUI</span>
                </div>
                {activeConvo.messages.map((msg) => (
                  <div key={msg.id} className={`flex ${msg.sender === "me" ? "justify-end" : "justify-start"}`}>
                    <div className={`max-w-xs px-4 py-3 rounded-2xl text-sm leading-relaxed ${
                      msg.sender === "me"
                        ? "bg-[#1A2E52] text-white rounded-br-none"
                        : "bg-white border border-[#E0E7FF] text-[#0F172A] rounded-bl-none"
                    }`}>
                      {msg.text}
                      <p className={`text-[10px] mt-1 ${msg.sender === "me" ? "text-white/60" : "text-[#94A3B8]"}`}>
                        {msg.time}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="p-4 border-t border-[#E0E7FF] bg-white">
                <div className="flex items-center gap-2">
                  <button className="p-2 hover:bg-[#F4F6FA] rounded-full text-[#475569]"><Plus className="h-5 w-5" /></button>
                  <input
                    type="text"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tapez votre message ici..."
                    className="flex-1 bg-[#F4F6FA] border border-[#E0E7FF] rounded-lg px-4 py-2 text-sm text-[#0F172A] placeholder-[#94A3B8] focus:outline-none focus:ring-2 focus:ring-[#00C9A7]"
                  />
                  <button className="w-10 h-10 rounded-full bg-[#1A2E52] text-white flex items-center justify-center hover:bg-[#0D1F3C] transition">
                    <Send className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>

            {/* Escrow Panel */}
            {activeConvo.escrow && (
              <aside className="w-80 bg-[#1A2E52] text-white overflow-y-auto border-l border-[#E0E7FF]">
                <div className="p-6 space-y-4">
                  <div>
                    <p className="text-xs text-white/60 font-semibold mb-1">SUITE FINANCIERE SECURISEE</p>
                    <h3 className="text-lg font-bold">Panneau Escrow</h3>
                  </div>

                  <div className="bg-white text-[#0F172A] rounded-xl p-4 space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-[#475569]">Statut</span>
                      <span className="flex items-center gap-1 text-xs font-bold text-[#10B981]">
                        <CheckCircle className="h-3.5 w-3.5" /> SECURISE
                      </span>
                    </div>
                    <p className="text-3xl font-black">{activeConvo.escrow.amount.toLocaleString()} <span className="text-base">CFA</span></p>
                    <p className="text-xs text-[#00C9A7] font-semibold">Montant en Escrow : 100%</p>
                  </div>

                  <div className="bg-white/10 rounded-xl p-4">
                    <div className="flex items-center justify-between text-xs mb-2">
                      <span className="text-white/70">PROGRESSION</span>
                      <span className="font-bold">{activeConvo.escrow.progress}%</span>
                    </div>
                    <div className="w-full bg-white/20 rounded-full h-2">
                      <div className="bg-[#00C9A7] h-2 rounded-full" style={{ width: `${activeConvo.escrow.progress}%` }} />
                    </div>
                  </div>

                  <button className="w-full bg-[#3B82C4] text-white font-semibold py-2 rounded-lg hover:bg-[#2563EB] transition">
                    Liberer le Paiement
                  </button>

                  <div className="bg-white text-[#0F172A] rounded-xl p-4 text-sm space-y-2">
                    <div className="flex justify-between"><span className="text-[#475569]">Total Projet</span><span className="font-bold">{activeConvo.escrow.projectTotal.toLocaleString()} CFA</span></div>
                    <div className="flex justify-between"><span className="text-[#475569]">Commission (2%)</span><span className="font-bold text-[#E85D3D]">- {activeConvo.escrow.commission.toLocaleString()} CFA</span></div>
                    <div className="border-t border-[#E0E7FF] pt-2 flex justify-between"><span className="font-semibold">Votre Gain Net</span><span className="font-bold">{activeConvo.escrow.netEarning.toLocaleString()} CFA</span></div>
                  </div>

                  <div>
                    <p className="text-xs text-white/70 font-semibold mb-3">OPTIONS DE RETRAIT</p>
                    <div className="space-y-2">
                      {[
                        { icon: Building, title: "Compte Bancaire", sub: "SWIFT" },
                      ].map((opt) => (
                        <button key={opt.title} className="w-full bg-white text-[#0F172A] rounded-lg p-3 flex items-center gap-3 hover:bg-[#EEF2F8] transition text-left">
                          <div className="w-9 h-9 rounded-lg bg-[#F4F6FA] flex items-center justify-center shrink-0">
                            <opt.icon className="h-4 w-4 text-[#1A2E52]" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="font-semibold text-sm">{opt.title}</p>
                            <p className="text-xs text-[#94A3B8]">{opt.sub}</p>
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="flex justify-center gap-4 text-white/70 text-[10px]">
                    <div className="flex flex-col items-center gap-1"><Shield className="h-4 w-4" /><span>PCI DSS</span></div>
                    <div className="flex flex-col items-center gap-1"><Shield className="h-4 w-4" /><span>SSL</span></div>
                    <div className="flex flex-col items-center gap-1"><Shield className="h-4 w-4" /><span>FRAUDE</span></div>
                  </div>
                </div>
              </aside>
            )}
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default MessagingPage;
