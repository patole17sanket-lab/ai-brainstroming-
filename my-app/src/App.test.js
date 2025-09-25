import React, { useState } from 'react';

// The main App component containing all the logic and UI
export default function App() {
  const [topic, setTopic] = useState('');
  const [ideas, setIdeas] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  // --- API Configuration ---
  // Leave this as an empty string. The environment will provide the key.
  const apiKey = "";
  const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-05-20:generateContent?key=${apiKey}`;

  // Function to handle the brainstorming request
  const handleBrainstorm = async () => {
    // Clear previous state and set loading to true
    setIdeas([]);
    setError(null);
    setIsLoading(true);

    // Prompt for the AI model, asking for a structured JSON response
    const prompt = `Act as a creative brainstorming partner. Your task is to generate 5 unique and compelling ideas related to the following topic. Provide your response as a JSON array of objects. Each object should have two keys: "title" (a concise name for the idea) and "description" (a one-paragraph explanation of the idea). The topic is: "${topic}".`;

    // Construct the payload for the Gemini API call
    const payload = {
      contents: [{ parts: [{ text: prompt }] }],
      // Use Google Search to ground the response in up-to-date information
      tools: [{ "google_search": {} }],
      // Specify that the response should be a JSON object with a defined schema
      generationConfig: {
        responseMimeType: "application/json",
        responseSchema: {
          type: "ARRAY",
          items: {
            type: "OBJECT",
            properties: {
              "title": { "type": "STRING" },
              "description": { "type": "STRING" }
            },
            required: ["title", "description"]
          }
        }
      }
    };

    let attempts = 0;
    const maxAttempts = 3;
    const baseDelay = 1000; // 1 second

    while (attempts < maxAttempts) {
      try {
        // Fetch the data from the Gemini API
        const response = await fetch(apiUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload)
        });

        if (!response.ok) {
          throw new Error(`API error: ${response.statusText}`);
        }

        const result = await response.json();
        const generatedContent = result.candidates?.[0]?.content?.parts?.[0]?.text;

        if (generatedContent) {
          try {
            // Parse the JSON string from the API response
            const parsedIdeas = JSON.parse(generatedContent);
            setIdeas(parsedIdeas);
          } catch (jsonError) {
            console.error('Failed to parse JSON:', jsonError);
            setError('Could not parse the ideas. Please try again.');
          }
        } else {
          setError('No content was generated. Please try again with a different topic.');
        }

        break; // Exit the loop on success

      } catch (e) {
        console.error('Fetch error:', e);
        setError(`Failed to fetch ideas. ${e.message}. Retrying...`);
        attempts++;
        if (attempts < maxAttempts) {
          const delay = baseDelay * Math.pow(2, attempts - 1); // Exponential backoff
          await new Promise(res => setTimeout(res, delay));
        } else {
          setError(`Failed to fetch ideas after ${maxAttempts} attempts. Please try again later.`);
        }
      } finally {
        setIsLoading(false);
      }
    }
  };

  return (
    <div className="min-h-screen bg-gray-950 text-gray-200 flex items-center justify-center p-4 font-sans">
      <div className="w-full max-w-2xl bg-gray-900 shadow-xl rounded-2xl p-8 space-y-8 border-2 border-gray-800">
        <header className="text-center">
          <h1 className="text-4xl font-extrabold tracking-tight text-white mb-2">AI Brainstorming</h1>
          <p className="text-lg text-gray-400">Unlock your creativity with new ideas powered by AI.</p>
        </header>

        {/* Input and Button section */}
        <div className="flex flex-col space-y-4">
          <label htmlFor="topic" className="text-sm font-medium text-gray-300">Enter a topic or problem to brainstorm:</label>
          <input
            type="text"
            id="topic"
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') handleBrainstorm();
            }}
            placeholder="e.g., Ideas for a mobile app"
            className="w-full px-4 py-3 bg-gray-800 text-white placeholder-gray-500 rounded-lg border border-gray-700 focus:outline-none focus:ring-2 focus:ring-purple-500 transition-colors duration-200"
          />
          <button
            onClick={handleBrainstorm}
            disabled={isLoading || !topic.trim()}
            className="w-full py-3 px-6 rounded-lg font-bold text-lg transition-all duration-300 transform active:scale-95
              bg-gradient-to-r from-purple-600 to-pink-500 hover:from-purple-700 hover:to-pink-600 text-white
              disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isLoading ? 'Brainstorming...' : 'Get Ideas'}
          </button>
        </div>

        {/* Display section for ideas */}
        {isLoading && (
          <div className="flex justify-center items-center py-8">
            <svg className="animate-spin -ml-1 mr-3 h-8 w-8 text-purple-500" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            <p className="text-lg text-gray-400">Generating brilliant ideas...</p>
          </div>
        )}

        {error && (
          <div className="text-center p-4 bg-red-900 text-red-300 rounded-lg border border-red-700">
            <p>{error}</p>
          </div>
        )}

        {ideas.length > 0 && (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-white text-center">Your Ideas</h2>
            {ideas.map((idea, index) => (
              <div
                key={index}
                className="bg-gray-800 p-6 rounded-xl border border-gray-700 transition-all duration-300 transform hover:scale-[1.02] hover:bg-gray-700"
              >
                <h3 className="text-xl font-semibold text-purple-400 mb-2">{idea.title}</h3>
                <p className="text-gray-300 leading-relaxed">{idea.description}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
