import React, { useState } from 'react';

// --- SVG ICONS (self-contained components) ---
const ZapIcon = ({ className }) => (
  <svg className={className} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
  </svg>
);

const LightbulbIcon = ({ className }) => (
    <svg className={className} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5" /><path d="M9 18h6" /><path d="M10 22h4" />
    </svg>
);


// --- MOCK DATA & STYLING ---
const personaStyles = {
  innovator: { text: 'text-blue-400', bg: 'bg-blue-900/50', border: 'border-blue-400/30' },
  pragmatist: { text: 'text-green-400', bg: 'bg-green-900/50', border: 'border-green-400/30' },
  customer: { text: 'text-purple-400', bg: 'bg-purple-900/50', border: 'border-purple-400/30' },
  outlier: { text: 'text-red-400', bg: 'bg-red-900/50', border: 'border-red-400/30' },
};

const personas = [
  { id: 'innovator', name: 'The Innovator' },
  { id: 'pragmatist', name: 'The Pragmatist' },
  { id: 'customer', name: 'Customer Advocate' },
  { id: 'outlier', name: 'The Outlier' }
];

const mockIdeas = {
    innovator: [ "Gamified learning path with crypto rewards.", "AI-powered personalized curriculum generation.", "VR classrooms for immersive historical simulations." ],
    pragmatist: [ "Integrate with existing school management systems.", "Develop a tiered subscription model for affordability.", "Focus on a mobile-first design for accessibility." ],
    customer: [ "Simpler UI to reduce cognitive load on students.", "Parental progress tracking dashboard.", "Offline mode for areas with poor connectivity." ],
    outlier: [ "What if learning was a competitive e-sport?", "Teach subjects entirely through interpretive dance.", "Replace teachers with holographic AI mentors." ]
};

// --- SUB-COMPONENTS ---
const IdeaCard = ({ text, persona }) => {
    const styles = personaStyles[persona];
    return (
        <div className={`p-4 rounded-lg border ${styles.border} ${styles.bg} animate-fade-in-up`}>
            <p className="text-gray-200">{text}</p>
            <span className={`mt-3 inline-block text-xs font-semibold px-2 py-1 bg-gray-900/50 ${styles.text} rounded-full`}>
                {persona}
            </span>
        </div>
    );
};

// --- MAIN APP COMPONENT ---
export default function App() {
  const [selectedPersona, setSelectedPersona] = useState('innovator');
  const [topic, setTopic] = useState('');
  const [ideas, setIdeas] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  
  const handleGenerateIdeas = () => {
    if (!topic) return;
    setIsLoading(true);
    setIdeas([]);
    
    // Simulate API call
    setTimeout(() => {
      const personaIdeas = mockIdeas[selectedPersona];
      setIdeas(personaIdeas);
      setIsLoading(false);
    }, 1500);
  };

  return (
    <div className="bg-gray-900 min-h-screen text-white font-sans p-4 sm:p-6 lg:p-8">
      <div className="max-w-3xl mx-auto">
        
        {/* Header */}
        <header className="text-center mb-10">
            <h1 className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-500">IdeaSpark</h1>
            <p className="text-gray-400 mt-1">Your Intelligent Ideation Assistant</p>
        </header>

        <main>
          {/* Input Form */}
          <div className="bg-gray-800/50 border border-gray-700 p-6 rounded-xl shadow-lg mb-10">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                <div>
                    <label htmlFor="topic" className="block text-sm font-medium text-gray-400 mb-2">Topic</label>
                    <input
                        id="topic"
                        type="text"
                        value={topic}
                        onChange={(e) => setTopic(e.target.value)}
                        placeholder="e.g., 'Reinventing online education'"
                        className="w-full bg-gray-800 border-2 border-gray-600 rounded-lg px-4 py-2 text-white focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all"
                    />
                </div>
                 <div>
                    <label htmlFor="persona" className="block text-sm font-medium text-gray-400 mb-2">AI Persona</label>
                    <select
                        id="persona"
                        value={selectedPersona}
                        onChange={(e) => setSelectedPersona(e.target.value)}
                        className="w-full bg-gray-800 border-2 border-gray-600 rounded-lg px-4 py-2 text-white focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all"
                    >
                        {personas.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}
                    </select>
                </div>
            </div>
            
            <button
                onClick={handleGenerateIdeas}
                disabled={isLoading || !topic}
                className="w-full flex justify-center items-center gap-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white font-bold py-3 px-6 rounded-lg hover:from-purple-600 hover:to-pink-600 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed transform hover:scale-105 shadow-lg"
            >
                {isLoading ? (
                    <>
                     <div className="w-5 h-5 border-t-2 border-white rounded-full animate-spin"></div>
                     Generating...
                    </>
                ) : (
                    <>
                     <ZapIcon className="w-5 h-5"/>
                     Spark Ideas
                    </>
                )}
            </button>
          </div>

          {/* Ideas Display */}
          <div>
              <h2 className="text-xl font-semibold mb-4 text-gray-300 flex items-center gap-3"><LightbulbIcon className="w-6 h-6"/>Generated Ideas</h2>
              <div className="space-y-4">
                {isLoading && <p className="text-center text-gray-400">AI is thinking...</p>}
                
                {!isLoading && ideas.length > 0 && (
                    ideas.map((idea, index) => (
                        <IdeaCard key={index} text={idea} persona={selectedPersona} />
                    ))
                )}

                {!isLoading && ideas.length === 0 && (
                    <div className="text-center text-gray-500 p-8 bg-gray-800/30 rounded-lg">
                        <p>Your ideas will appear here.</p>
                        <p className="text-sm">Enter a topic and choose a persona to start brainstorming!</p>
                    </div>
                )}
              </div>
          </div>
        </main>
      </div>
       <style>{`
          @keyframes fade-in-up {
            0% {
              opacity: 0;
              transform: translateY(10px);
            }
            100% {
              opacity: 1;
              transform: translateY(0);
            }
          }
          .animate-fade-in-up {
            animation: fade-in-up 0.5s ease-out forwards;
          }
          select {
            -webkit-appearance: none;
            -moz-appearance: none;
            appearance: none;
            background-image: url('data:image/svg+xml;charset=UTF-8,<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"></polyline></svg>');
            background-repeat: no-repeat;
            background-position: right 0.75rem center;
            background-size: 1em;
            padding-right: 2.5rem;
          }
       `}</style>
    </div>
  );
}


