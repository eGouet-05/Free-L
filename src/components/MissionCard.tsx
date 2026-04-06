import { CheckCircle, MapPin, Clock, Briefcase } from "lucide-react";

interface MissionCardProps {
  id: string;
  title: string;
  company: string;
  companyVerified: boolean;
  postedAgo: string;
  status: string;
  description: string;
  skills: string[];
  budget: string;
  duration?: string;
  location?: string;
  compact?: boolean;
  accentBorder?: boolean;
}

const MissionCard = ({
  title,
  company,
  companyVerified,
  postedAgo,
  status,
  description,
  skills,
  budget,
  duration,
  location,
  compact,
  accentBorder,
}: MissionCardProps) => (
  <div className={`card-elevated ${compact ? "p-4" : "p-6"} ${accentBorder ? "border-l-4 border-l-[#01155c]" : ""}`}>
    <div className="flex items-start justify-between gap-4">
      <div className="flex items-start gap-3">
        <div className={`rounded-lg bg-\[#F4F6FA\] flex items-center justify-center shrink-0 ${compact ? "w-8 h-8" : "w-10 h-10"}`}>
          <Briefcase className={`${compact ? "h-4 w-4" : "h-5 w-5"} text-\[#94A3B8\]`} />
        </div>
        <div>
          <div className="flex items-center gap-2 mb-0.5">
            <span className="text-xs font-semibold text-\[#94A3B8\]">{company} • {postedAgo}</span>
            {companyVerified && <CheckCircle className="h-3.5 w-3.5 text-accent" />}
          </div>
          <h3 className={`font-semibold text-\[#0F172A\] ${compact ? "text-base" : "text-lg"}`}>{title}</h3>
        </div>
      </div>
      <span className={status === "DISPONIBLE" ? "badge-available" : "badge-active"}>
        {status}
      </span>
    </div>

    <p className={`${compact ? "text-xs mt-3" : "text-sm mt-4"} text-\[#94A3B8\] leading-relaxed`}>{description}</p>

    {(duration || location) && (
      <div className="flex items-center gap-4 mt-3 text-xs text-\[#94A3B8\]">
        {duration && (
          <span className="flex items-center gap-1">
            <Clock className="h-3.5 w-3.5" /> {duration}
          </span>
        )}
        {location && (
          <span className="flex items-center gap-1">
            <MapPin className="h-3.5 w-3.5" /> {location}
          </span>
        )}
      </div>
    )}

    <div className={`flex flex-wrap gap-2 ${compact ? "mt-3" : "mt-4"}`}>
      {skills.map((skill) => (
        <span key={skill} className={`badge-skill ${compact ? "text-[10px] px-2.5 py-1" : ""}`}>{skill}</span>
      ))}
    </div>

    <div className={`flex items-center justify-between ${compact ? "mt-4 pt-3" : "mt-5 pt-4"} border-t border-\[#E0E7FF\]`}>
      <span className={`font-bold ${accentBorder ? "text-\[#E85D3D\]" : "text-\[#0F172A\]"} ${compact ? "text-sm" : ""}`}>{budget}</span>
      <button className={`btn-primary ${compact ? "py-1.5 px-4 text-xs" : "py-2 px-5 text-sm"}`}>Postuler</button>
    </div>
  </div>
);

export default MissionCard;
