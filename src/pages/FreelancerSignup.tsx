import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { ArrowRight, CheckCircle, AlertCircle } from "lucide-react";

interface FormData {
  name: string;
  email: string;
  title: string;
  bio: string;
  selectedSkills: string[];
  hourlyRate: number;
}

interface TestQuestion {
  skill: string;
  question: string;
  options: string[];
  correctAnswer: number;
}

const AVAILABLE_SKILLS = [
  "React",
  "TypeScript",
  "Node.js",
  "Python",
  "Design Systems",
  "Figma",
  "UI/UX Design",
  "Product Design",
  "SQL",
  "PostgreSQL",
  "AWS",
  "Docker",
  "Kubernetes",
  "Machine Learning",
  "Tableau",
];

const SKILL_TESTS: { [key: string]: TestQuestion } = {
  React: {
    skill: "React",
    question: "Quel hook permet de gérer l'état dans un composant fonctionnel?",
    options: ["useEffect", "useState", "useContext", "useReducer"],
    correctAnswer: 1,
  },
  TypeScript: {
    skill: "TypeScript",
    question: "Quel est le type pour une fonction qui retourne une Promise?",
    options: ["void", "Promise<T>", "async", "await"],
    correctAnswer: 1,
  },
  Design: {
    skill: "Figma",
    question: "Quel outil dans Figma permite de créer des composants réutilisables?",
    options: ["Frames", "Components", "Groups", "Layers"],
    correctAnswer: 1,
  },
  Python: {
    skill: "Python",
    question: "Comment définir une liste en Python?",
    options: ["list = {1, 2, 3}", "list = [1, 2, 3]", "list = (1, 2, 3)", "list = 1, 2, 3"],
    correctAnswer: 1,
  },
};

const FreelancerSignup = () => {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState<FormData>({
    name: "",
    email: "",
    title: "",
    bio: "",
    selectedSkills: [],
    hourlyRate: 50,
  });
  const [testAnswers, setTestAnswers] = useState<{ [key: string]: number }>({});
  const [testScore, setTestScore] = useState<number | null>(null);
  const [showResults, setShowResults] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: name === "hourlyRate" ? Number(value) : value,
    }));
  };

  const handleSkillSelect = (skill: string) => {
    setFormData((prev) => ({
      ...prev,
      selectedSkills: prev.selectedSkills.includes(skill)
        ? prev.selectedSkills.filter((s) => s !== skill)
        : [...prev.selectedSkills, skill],
    }));
  };

  const handleTestAnswer = (skillIndex: number, answer: number) => {
    setTestAnswers((prev) => ({
      ...prev,
      [String(skillIndex)]: answer,
    }));
  };

  const calculateTestScore = () => {
    if (formData.selectedSkills.length === 0) {
      setTestScore(100);
      return;
    }

    let correctCount = 0;
    formData.selectedSkills.forEach((skill, index) => {
      const test = SKILL_TESTS[skill] || SKILL_TESTS.Design;
      if (testAnswers[String(index)] === test.correctAnswer) {
        correctCount++;
      }
    });

    const score = Math.round((correctCount / formData.selectedSkills.length) * 100);
    setTestScore(score);
    setShowResults(true);
  };

  const handleCreateProfile = async () => {
    if (!testScore || testScore < 60) {
      alert("Vous devez obtenir au moins 60% au test pour créer votre profil.");
      return;
    }

    // Créer le profil
    const newFreelancer = {
      id: String(Date.now()),
      name: formData.name,
      title: formData.title,
      rating: 4.8,
      reviews: 0,
      missions: 0,
      bio: formData.bio,
      skills: formData.selectedSkills,
      hourlyRate: formData.hourlyRate,
      responseTime: "< 2 heures",
      available: true,
      verified: false,
      image: "https://via.placeholder.com/150",
      experience: [],
      reviewsList: [],
      portfolioImages: [],
    };

    // Sauvegarder dans localStorage pour la démo
    const existingFreelancers = JSON.parse(localStorage.getItem("freelancers") || "[]");
    existingFreelancers.push(newFreelancer);
    localStorage.setItem("freelancers", JSON.stringify(existingFreelancers));

    alert(`Profil créé avec succès, ${formData.name}! Bienvenue sur Free-L.`);
    navigate(`/profile/${newFreelancer.id}`);
  };

  return (
    <div className="min-h-screen bg-white flex flex-col">
      <Navbar />

      <main className="flex-1 max-w-3xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-12">
        {/* Progress Indicator */}
        <div className="mb-10">
          <div className="flex justify-between mb-4">
            {[1, 2, 3, 4].map((s) => (
              <div
                key={s}
                className={`h-12 w-12 rounded-full flex items-center justify-center font-bold ${
                  s <= step
                    ? "bg-[#01155c] text-white"
                    : "bg-\[#F4F6FA\] text-\[#94A3B8\] border border-\[#E0E7FF\]"
                }`}
              >
                {s < step ? <CheckCircle className="h-6 w-6" /> : s}
              </div>
            ))}
          </div>
          <div className="flex justify-between text-xs text-\[#94A3B8\]">
            <span>Informations</span>
            <span>Compétences</span>
            <span>Test</span>
            <span>Confirmation</span>
          </div>
        </div>

        {/* Step 1: Information */}
        {step === 1 && (
          <div className="card-elevated p-8 space-y-6">
            <h2 className="text-2xl font-black text-\[#0F172A\]">Créer votre profil</h2>

            <div>
              <label className="block text-sm font-semibold text-\[#0F172A\] mb-2">Nom complet</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                placeholder="Ex: Sara Kouadio"
                className="w-full px-4 py-3 border border-\[#E0E7FF\] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#01155c]/30"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-\[#0F172A\] mb-2">Email</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                placeholder="vous@exemple.com"
                className="w-full px-4 py-3 border border-\[#E0E7FF\] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#01155c]/30"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-\[#0F172A\] mb-2">Titre professionnel</label>
              <input
                type="text"
                name="title"
                value={formData.title}
                onChange={handleInputChange}
                placeholder="Ex: Développeuse Frontend Senior"
                className="w-full px-4 py-3 border border-\[#E0E7FF\] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#01155c]/30"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-\[#0F172A\] mb-2">Bio professionnelle</label>
              <textarea
                name="bio"
                value={formData.bio}
                onChange={handleInputChange}
                placeholder="Décrivez votre expertise..."
                rows={4}
                className="w-full px-4 py-3 border border-\[#E0E7FF\] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#01155c]/30"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-\[#0F172A\] mb-2">Tarif horaire (FCFA)</label>
              <input
                type="number"
                name="hourlyRate"
                value={formData.hourlyRate}
                onChange={handleInputChange}
                min="10"
                max="500"
                className="w-full px-4 py-3 border border-\[#E0E7FF\] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#01155c]/30"
              />
            </div>

            <button
              onClick={() => setStep(2)}
              disabled={!formData.name || !formData.email || !formData.title}
              className="w-full bg-[#01155c] text-white font-semibold py-3 rounded-lg hover:bg-[#000d44] transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              Continuer <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        )}

        {/* Step 2: Skills Select */}
        {step === 2 && (
          <div className="card-elevated p-8 space-y-6">
            <h2 className="text-2xl font-black text-\[#0F172A\]">Sélectionnez vos compétences</h2>
            <p className="text-\[#94A3B8\]">Choisissez au moins 3 compétences dans lesquelles vous excellez.</p>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {AVAILABLE_SKILLS.map((skill) => (
                <button
                  key={skill}
                  onClick={() => handleSkillSelect(skill)}
                  className={`p-3 rounded-lg font-semibold transition-colors border-2 ${
                    formData.selectedSkills.includes(skill)
                      ? "bg-[#01155c] text-white border-[#01155c]"
                      : "bg-\[#F4F6FA\] text-\[#0F172A\] border-\[#E0E7FF\] hover:border-[#01155c]"
                  }`}
                >
                  {skill}
                </button>
              ))}
            </div>

            <div className="flex gap-3">
              <button
                onClick={() => setStep(1)}
                className="flex-1 border-2 border-[#01155c] text-[#01155c] font-semibold py-3 rounded-lg hover:bg-[#01155c]/10 transition-colors"
              >
                Retour
              </button>
              <button
                onClick={() => setStep(3)}
                disabled={formData.selectedSkills.length < 3}
                className="flex-1 bg-[#01155c] text-white font-semibold py-3 rounded-lg hover:bg-[#000d44] transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                Continuer <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        )}

        {/* Step 3: Skills Test */}
        {step === 3 && !showResults && (
          <div className="card-elevated p-8 space-y-6">
            <h2 className="text-2xl font-black text-\[#0F172A\]">Test de compétences</h2>
            <p className="text-\[#94A3B8\]">Répondez aux questions pour valider vos compétences.</p>

            <div className="space-y-6">
              {formData.selectedSkills.map((skill, index) => {
                const test = SKILL_TESTS[skill] || SKILL_TESTS.Design;
                return (
                  <div key={skill} className="border border-\[#E0E7FF\] rounded-lg p-5 bg-\[#F4F6FA\]/30">
                    <h3 className="font-semibold text-\[#0F172A\] mb-3">{test.question}</h3>
                    <div className="space-y-2">
                      {test.options.map((option, optIndex) => (
                        <label key={optIndex} className="flex items-center gap-3 cursor-pointer p-2 rounded hover:bg-\[#F4F6FA\]/50">
                          <input
                            type="radio"
                            name={`q-${index}`}
                            checked={testAnswers[String(index)] === optIndex}
                            onChange={() => handleTestAnswer(index, optIndex)}
                            className="w-4 h-4 text-[#01155c]"
                          />
                          <span className="text-\[#0F172A\]">{option}</span>
                        </label>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="flex gap-3">
              <button
                onClick={() => setStep(2)}
                className="flex-1 border-2 border-[#01155c] text-[#01155c] font-semibold py-3 rounded-lg hover:bg-[#01155c]/10 transition-colors"
              >
                Retour
              </button>
              <button
                onClick={calculateTestScore}
                disabled={Object.keys(testAnswers).length < formData.selectedSkills.length}
                className="flex-1 bg-[#01155c] text-white font-semibold py-3 rounded-lg hover:bg-[#000d44] transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                Soumettre le test <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        )}

        {/* Step 4: Results & Confirmation */}
        {(step === 4 || (step === 3 && showResults)) && (
          <div className="card-elevated p-8 space-y-6 text-center">
            {testScore && testScore >= 60 ? (
              <>
                <div className="flex justify-center">
                  <CheckCircle className="h-16 w-16 text-green-500" />
                </div>
                <h2 className="text-3xl font-black text-\[#0F172A\]">Félicitations!</h2>
                <p className="text-lg text-\[#94A3B8\]">Vous avez obtenu {testScore}% au test.</p>
                <p className="text-\[#0F172A\]">Votre profil va être créé et vous pourrez commencer à recevoir des missions immédiatement.</p>
                <button
                  onClick={handleCreateProfile}
                  className="w-full bg-green-500 text-white font-semibold py-3 rounded-lg hover:bg-green-600 transition-colors flex items-center justify-center gap-2"
                >
                  <CheckCircle className="h-5 w-5" /> Créer mon profil
                </button>
              </>
            ) : (
              <>
                <div className="flex justify-center">
                  <AlertCircle className="h-16 w-16 text-red-500" />
                </div>
                <h2 className="text-3xl font-black text-\[#0F172A\]">Résultat insuffisant</h2>
                <p className="text-lg text-\[#94A3B8\]">Vous avez obtenu {testScore}%.</p>
                <p className="text-\[#0F172A\]">Vous devez obtenir au moins 60% pour créer votre profil. Réessayez!</p>
                <button
                  onClick={() => {
                    setShowResults(false);
                    setTestAnswers({});
                    setTestScore(null);
                    setStep(3);
                  }}
                  className="w-full bg-[#01155c] text-white font-semibold py-3 rounded-lg hover:bg-[#000d44] transition-colors"
                >
                  Retenter le test
                </button>
                <button
                  onClick={() => setStep(2)}
                  className="w-full border-2 border-[#01155c] text-[#01155c] font-semibold py-3 rounded-lg hover:bg-[#01155c]/10 transition-colors"
                >
                  Changer mes compétences
                </button>
              </>
            )}
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
};

export default FreelancerSignup;
