'use client';

import { useState } from 'react';

const ACCENT = 'hsl(195, 70%, 50%)';
const SYSTEM_PROMPT = `You are an expert impact investor and social enterprise pitch specialist. Generate a complete impact investor pitch deck narrative based on the user's social enterprise information.

Include ALL of the following in clean markdown:

# IMPACT INVESTOR PITCH DECK NARRATIVE

## Mission Statement
A compelling, investor-ready mission statement that clearly articulates the social impact.

## Problem Statement
Clear, data-backed description of the social problem being addressed with specific statistics and human impact.

## Solution & Product/Service
Description of the social enterprise's solution, how it works, and why it is uniquely positioned to solve this problem.

## Theory of Change
How the enterprise creates social impact, including:
- Key activities
- Who is reached
- How change happens
- Long-term social outcomes

## Market Analysis
- Total addressable market (TAM)
- Serviceable available market (SAM)
- Serviceable obtainable market (SOM)
- Competitive landscape and differentiation

## Social Impact Metrics
Key social metrics to track and report to investors:
- People reached / lives impacted
- Outcome metrics (jobs created, emissions reduced, etc.)
- Social return on investment (SROI) estimate
- Alignment with SDG goals

## Business Model & Revenue
How the enterprise makes money and achieves financial sustainability:
- Revenue streams
- Pricing model
- Unit economics
- Path to profitability

## Traction & Milestones
Current traction including:
- Revenue to date
- Customers/beneficiaries served
- Key partnerships
- Key achievements

## The Ask & Use of Funds
How much funding is being sought and exactly how it will be used:
| Use of Funds | Amount | % of Total |
- Expected milestones achievable with this capital

## Financial Sustainability Plan
3-5 year financial projections showing path to self-sufficiency.

## Team
Why this team is uniquely positioned to execute on this vision.

## Risk Analysis
Key risks and mitigation strategies.

Make this compelling, investor-quality content. Data-driven where possible.`;

export default function ImpactPitchPage() {
  const [orgName, setOrgName] = useState('');
  const [mission, setMission] = useState('');
  const [socialProblem, setSocialProblem] = useState('');
  const [solution, setSolution] = useState('');
  const [askAmount, setAskAmount] = useState('');
  const [output, setOutput] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setOutput('');
    try {
      const res = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prompt: `Social Enterprise: ${orgName}\nMission: ${mission}\nSocial Problem: ${socialProblem}\nSolution: ${solution}\nFunding Ask: ${askAmount}\n\nGenerate an impact investor pitch deck narrative.`,
          systemPrompt: SYSTEM_PROMPT,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      setOutput(data.output);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 via-gray-950 to-gray-900 text-white">
      <div className="border-b border-gray-800 bg-gray-900/80 backdrop-blur sticky top-0 z-10">
        <div className="max-w-5xl mx-auto px-6 py-4 flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg flex items-center justify-center text-lg font-bold" style={{ background: ACCENT }}>🚀</div>
          <div>
            <h1 className="font-bold text-lg">Impact Investor Pitch Deck Generator</h1>
            <p className="text-xs text-gray-400">Mission-Driven Pitch Deck with Social Metrics</p>
          </div>
        </div>
      </div>
      <div className="max-w-5xl mx-auto px-6 py-10">
        <div className="mb-8">
          <h2 className="text-3xl font-bold mb-2">Build Your Impact Pitch Deck</h2>
          <p className="text-gray-400">Describe your social enterprise — get an impact investor pitch deck with mission statement, theory of change, social metrics, and financial sustainability plan.</p>
        </div>
        <form onSubmit={handleGenerate} className="space-y-6 mb-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">Social Enterprise Name</label>
              <input type="text" value={orgName} onChange={(e) => setOrgName(e.target.value)} placeholder="e.g. AgRenable Energy Cooperative"
                className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2"
                style={{ '--tw-ring-color': ACCENT } as React.CSSProperties} required />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">Mission Statement</label>
              <input type="text" value={mission} onChange={(e) => setMission(e.target.value)} placeholder="e.g. To democratize renewable energy access for low-income communities..."
                className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2"
                style={{ '--tw-ring-color': ACCENT } as React.CSSProperties} required />
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">Social Problem Addressed</label>
              <input type="text" value={socialProblem} onChange={(e) => setSocialProblem(e.target.value)} placeholder="e.g. 40M Americans lack access to affordable clean energy..."
                className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2"
                style={{ '--tw-ring-color': ACCENT } as React.CSSProperties} required />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">Funding Amount Seeking</label>
              <input type="text" value={askAmount} onChange={(e) => setAskAmount(e.target.value)} placeholder="e.g. $1.5M Series A"
                className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2"
                style={{ '--tw-ring-color': ACCENT } as React.CSSProperties} />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1">Your Solution — How does your enterprise work?</label>
            <textarea value={solution} onChange={(e) => setSolution(e.target.value)} placeholder="Describe your product/service and how it works: e.g. Community-owned solar installations where low-income families pay $0 upfront and 20% less than their utility bill. We handle installation, maintenance, and billing. Revenue comes from energy savings and carbon credits..."
              rows={5} className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 resize-none"
              style={{ '--tw-ring-color': ACCENT } as React.CSSProperties} required />
          </div>
          <button type="submit" disabled={loading}
            className="w-full md:w-auto px-8 py-3 rounded-lg font-semibold text-white transition-opacity hover:opacity-90 disabled:opacity-50 cursor-pointer"
            style={{ background: ACCENT }}>
            {loading ? 'Generating Pitch Deck...' : 'Generate Impact Pitch Deck'}
          </button>
          {error && <div className="bg-red-900/30 border border-red-700 rounded-lg px-4 py-3 text-red-300 text-sm">{error}</div>}
        </form>
        {output && (
          <div className="bg-gray-900 border border-gray-700 rounded-xl overflow-hidden">
            <div className="px-6 py-4 border-b border-gray-700 flex items-center justify-between">
              <h3 className="font-semibold text-white">Generated Impact Pitch Deck</h3>
              <button onClick={() => navigator.clipboard.writeText(output)}
                className="text-xs px-3 py-1.5 rounded-md text-white" style={{ background: `${ACCENT}40` }}>Copy</button>
            </div>
            <div className="px-6 py-6">
              <pre className="whitespace-pre-wrap text-gray-300 text-sm font-mono leading-relaxed">{output}</pre>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
