"use client";
import { useState } from "react";

function Page() {
  const [state, setState] = useState<Record<string, string>>({
          "game":"League of Legends",
          "role":"",
          "rank":"Bronze",
          "focusArea":"Mechanics",
        });
  const [output, setOutput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const accent = "cyan";

  const handleGenerate = async () => {
    setLoading(true);
    setError("");
    setOutput("");
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
        "game": state["game"],
        "role": state["role"],
        "rank": state["rank"],
        "focusArea": state["focusArea"],
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Generation failed");
      setOutput(data.output);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="max-w-5xl mx-auto px-4 py-12">
      <div className="text-center mb-10">
        <h1 className={"text-4xl font-bold mb-3 bg-gradient-to-r from-" + accent + "-400 to-" + accent + "-600 bg-clip-text text-transparent"}>
          AI Esports Coaching Assistant
        </h1>
        <p className="text-gray-400 text-sm">Personalized coaching plans and gameplay improvement strategies for esports athletes</p>
      </div>
      <div className="bg-gray-800/50 border border-gray-700 rounded-xl p-6 mb-6">
        <h2 className="text-lg font-semibold mb-4 text-gray-200">Parameters</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div><label className="block text-sm font-medium mb-1">Game</label>
            <select
              value={state["game"]}
              onChange={e => setState(s => ({...s, "game": e.target.value}))}
              className="w-full bg-gray-800 border border-gray-700 rounded px-3 py-2 text-sm focus:outline-none focus:border-cyan-500"
            >
<option>League of Legends</option><option>Valorant</option><option>CS2</option><option>Overwatch 2</option><option>Dota 2</option><option>Rocket League</option><option>Fighting Games</option>
            </select>
          </div>
          <div><label className="block text-sm font-medium mb-1">Role / Character</label>
            <input
              value={state["role"]}
              onChange={e => setState(s => ({...s, "role": e.target.value}))}
              className="w-full bg-gray-800 border border-gray-700 rounded px-3 py-2 text-sm focus:outline-none focus:border-cyan-500"
            />
          </div>
          <div><label className="block text-sm font-medium mb-1">Current Rank</label>
            <select
              value={state["rank"]}
              onChange={e => setState(s => ({...s, "rank": e.target.value}))}
              className="w-full bg-gray-800 border border-gray-700 rounded px-3 py-2 text-sm focus:outline-none focus:border-cyan-500"
            >
<option>Bronze</option><option>Silver</option><option>Gold</option><option>Platinum</option><option>Diamond</option><option>Master</option><option>Grandmaster</option><option>Professional</option>
            </select>
          </div>
          <div><label className="block text-sm font-medium mb-1">Focus Area</label>
            <select
              value={state["focusArea"]}
              onChange={e => setState(s => ({...s, "focusArea": e.target.value}))}
              className="w-full bg-gray-800 border border-gray-700 rounded px-3 py-2 text-sm focus:outline-none focus:border-cyan-500"
            >
<option>Mechanics</option><option>Game Sense</option><option>Strategy</option><option>Communication</option><option>Mental Game</option><option>Teamwork</option>
            </select>
          </div>
        </div>
        <button
          onClick={handleGenerate}
          disabled={loading}
          className={"mt-5 px-8 py-3 rounded-lg font-semibold text-white transition-all " + (loading ? "bg-" + accent + "-700 cursor-not-allowed" : "bg-" + accent + "-600 hover:bg-" + accent + "-500")}
        >
          {loading ? "Generating..." : "Generate"}
        </button>
        {error && <p className="mt-3 text-red-400 text-sm">{error}</p>}
      </div>
      {output && (
        <div className="bg-gray-800/50 border border-gray-700 rounded-xl p-6">
          <h2 className="text-lg font-semibold mb-4 text-gray-200">Result</h2>
          <pre className="text-gray-300 text-sm whitespace-pre-wrap font-mono">{output}</pre>
        </div>
      )}
    </main>
  );
}
export default Page;
