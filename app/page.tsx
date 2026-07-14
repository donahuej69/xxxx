'use client';

import React, { useState } from 'react';
import { 
  BarChart3, Users, TrendingUp, AlertTriangle, CheckCircle, 
  MessageSquare, ArrowUp, ArrowDown, Target, Award 
} from 'lucide-react';
import { 
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, 
  ResponsiveContainer, BarChart, Bar 
} from 'recharts';

// Mock Data
const depositData = [
  { month: 'Jun', deposits: 1180, nim: 3.25 },
  { month: 'Jul', deposits: 1220, nim: 3.31 },
  { month: 'Aug', deposits: 1195, nim: 3.28 },
  { month: 'Sep', deposits: 1240, nim: 3.42 },
];

const officerData = [
  { name: 'Sarah Chen', portfolio: 245, nim: 3.81, score: 94, change: 2.1 },
  { name: 'Michael Torres', portfolio: 189, nim: 3.12, score: 87, change: -0.8 },
  { name: 'Priya Patel', portfolio: 312, nim: 3.65, score: 91, change: 1.4 },
];

export default function SmarterFICeoApp() {
  const [activeTab, setActiveTab] = useState('brief');
  const [chatMessages, setChatMessages] = useState([
    { role: 'assistant' as const, content: 'Good morning, James. Ready for your daily intelligence briefing?' }
  ]);
  const [chatInput, setChatInput] = useState('');

  const handleSendMessage = () => {
    if (!chatInput.trim()) return;

    const userMessage = { role: 'user' as const, content: chatInput };
    const newMessages = [...chatMessages, userMessage];
    setChatMessages(newMessages);
    setChatInput('');

    setTimeout(() => {
      let reply = "I've analyzed the data. Here's the key insight:";

      const lower = chatInput.toLowerCase();

      if (lower.includes('deposit')) {
        reply = "Commercial deposit leakage risk is elevated. Top 7 clients identified. Would you like me to create outreach tasks for the relationship managers?";
      } else if (lower.includes('nim') || lower.includes('margin')) {
        reply = "Dynamic pricing on the $180M floating-rate portfolio could deliver +14bp NIM improvement. Should I run the full scenario model?";
      } else if (lower.includes('officer') || lower.includes('performance')) {
        reply = "Sarah Chen is leading in NIM contribution (+3.81%). I recommend recognizing her performance this quarter.";
      } else if (lower.includes('risk') || lower.includes('leakage')) {
        reply = "Highest risk is in the $5M–$15M commercial segment. Action: Rate-match campaign recommended.";
      } else {
        reply = "Based on current data, the top priority is deposit defense. Would you like me to activate the Deposit Defense Agent?";
      }

      setChatMessages([...newMessages, { role: 'assistant' as const, content: reply }]);
    }, 900);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      {/* Top Navigation */}
      <nav className="bg-white border-b border-slate-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-8 py-5 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-600 via-teal-500 to-cyan-500 rounded-2xl flex items-center justify-center text-white font-bold text-2xl shadow-inner">
              S
            </div>
            <div>
              <div className="font-semibold text-2xl tracking-tighter">SmarterFI</div>
              <div className="text-xs text-teal-600 font-medium -mt-1">CEO Co-Pilot</div>
            </div>
          </div>

          <div className="flex items-center gap-8 text-sm font-medium">
            {[
              { id: 'brief', label: 'Daily Brief' },
              { id: 'dashboard', label: 'Dashboard' },
              { id: 'officer', label: 'Officers' },
              { id: 'tasks', label: 'Tasks' },
              { id: 'chat', label: 'AI Chat' },
              { id: 'peers', label: 'Peers' },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`pb-1 transition-all ${activeTab === tab.id 
                  ? 'text-blue-600 border-b-2 border-blue-600' 
                  : 'text-slate-500 hover:text-slate-900'}`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2 text-sm text-slate-500">
            <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></div>
            Live • July 14, 2026
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-8 py-10">
        {/* === DAILY BRIEF === */}
        {activeTab === 'brief' && (
          <div className="space-y-10">
            <div className="flex items-end justify-between">
              <div>
                <h1 className="text-5xl font-semibold tracking-tighter">Daily Executive Brief</h1>
                <p className="text-xl text-slate-500 mt-2">Tuesday, July 14, 2026 • AI-Powered Insights</p>
              </div>
              <div>
                <div className="inline-flex items-center gap-2 bg-emerald-100 text-emerald-700 px-6 py-2 rounded-2xl text-sm font-medium">
                  <TrendingUp size={18} /> +18bp NIM Opportunity
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2 bg-white rounded-3xl p-10 shadow-sm">
                <h2 className="text-2xl font-semibold mb-8 flex items-center gap-3">
                  <AlertTriangle className="text-amber-500" /> Prioritized Intelligence
                </h2>
                <div className="space-y-6">
                  {[
                    { title: "Deposit Defense", desc: "7 commercial clients showing elevated churn risk", action: "Launch targeted campaign" },
                    { title: "Margin Expansion", desc: "Floating-rate book repricing window open", action: "Run pricing scenarios" },
                  ].map((item, index) => (
                    <div key={index} className="flex gap-6 items-start bg-slate-50 p-6 rounded-2xl">
                      <div className="flex-1">
                        <div className="font-semibold text-xl">{item.title}</div>
                        <div className="text-slate-600 mt-1">{item.desc}</div>
                      </div>
                      <button className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-2xl text-sm font-medium transition">
                        {item.action}
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-white rounded-3xl p-8 shadow-sm">
                <h3 className="font-semibold mb-6 text-xl">Key Metrics</h3>
                <div className="space-y-6">
                  {[
                    { label: "Total Deposits", value: "$1.24B", change: "+2.3%" },
                    { label: "NIM", value: "3.42%", change: "+11bp" },
                    { label: "Liquidity Ratio", value: "28.4%", change: "-0.6%" },
                  ].map((metric, i) => (
                    <div key={i} className="flex justify-between items-center border-b pb-5 last:border-0 last:pb-0">
                      <span className="text-slate-600">{metric.label}</span>
                      <div className="text-right">
                        <div className="font-mono text-2xl font-semibold">{metric.value}</div>
                        <div className="text-emerald-600 text-sm">{metric.change}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* === DASHBOARD === */}
        {activeTab === 'dashboard' && (
          <div>
            <h1 className="text-5xl font-semibold tracking-tighter mb-10">Financial Overview</h1>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div className="bg-white rounded-3xl p-8 shadow-sm">
                <h3 className="font-semibold text-xl mb-6">Deposit Trends</h3>
                <ResponsiveContainer width="100%" height={320}>
                  <LineChart data={depositData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip />
                    <Line type="monotone" dataKey="deposits" stroke="#0ea5e9" strokeWidth={4} dot={{ r: 6 }} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
              <div className="bg-white rounded-3xl p-8 shadow-sm">
                <h3 className="font-semibold text-xl mb-6">NIM Trend</h3>
                <ResponsiveContainer width="100%" height={320}>
                  <BarChart data={depositData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="nim" fill="#14b8a6" radius={8} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        )}

        {/* === OFFICER SCORECARDS === */}
        {activeTab === 'officer' && (
          <div>
            <h1 className="text-5xl font-semibold tracking-tighter mb-10">Officer Performance</h1>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {officerData.map((officer, index) => (
                <div key={index} className="bg-white rounded-3xl p-8 shadow-sm hover:shadow-xl transition-all">
                  <div className="flex justify-between items-start">
                    <div>
                      <div className="font-semibold text-2xl">{officer.name}</div>
                      <div className="text-slate-500">Commercial Lending</div>
                    </div>
                    <div className={`text-4xl font-mono font-bold ${officer.change > 0 ? 'text-emerald-600' : 'text-rose-600'}`}>
                      {officer.score}
                    </div>
                  </div>
                  <div className="mt-10 space-y-5 text-sm">
                    <div className="flex justify-between"><span>Portfolio</span> <span className="font-medium">${officer.portfolio}M</span></div>
                    <div className="flex justify-between"><span>NIM Contribution</span> <span className="font-medium">{officer.nim}%</span></div>
                    <div className="flex justify-between pt-4 border-t"><span>MoM Change</span> <span className={officer.change > 0 ? 'text-emerald-600' : 'text-rose-600'}>{officer.change > 0 ? '↑' : '↓'} {Math.abs(officer.change)}%</span></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* === TASKS === */}
        {activeTab === 'tasks' && (
          <div className="bg-white rounded-3xl p-12">
            <h1 className="text-4xl font-semibold mb-8 flex items-center gap-3">Active Workflows <CheckCircle className="text-emerald-500" /></h1>
            <div className="space-y-4">
              {[
                "Initiate outreach to top 7 deposit-at-risk clients",
                "Run Q3 NIM repricing scenarios",
                "Prepare Forum peer benchmarking report for board"
              ].map((task, i) => (
                <div key={i} className="flex items-center gap-6 p-6 bg-slate-50 rounded-2xl">
                  <input type="checkbox" className="w-6 h-6 accent-blue-600" />
                  <div className="flex-1 text-lg">{task}</div>
                  <button className="text-blue-600 font-medium hover:underline">Delegate →</button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* === AI CHAT === */}
        {activeTab === 'chat' && (
          <div className="max-w-3xl mx-auto">
            <h1 className="text-4xl font-semibold tracking-tighter mb-8 flex items-center gap-3">
              <MessageSquare /> AI Executive Co-Pilot
            </h1>
            <div className="bg-white rounded-3xl shadow-sm p-8 h-[620px] flex flex-col">
              <div className="flex-1 overflow-y-auto space-y-8 pr-4">
                {chatMessages.map((msg, index) => (
                  <div key={index} className={`flex ${msg.role === 'user' ? 'justify-end' : ''}`}>
                    <div className={`max-w-[80%] px-6 py-4 rounded-3xl ${msg.role === 'user' ? 'bg-blue-600 text-white' : 'bg-slate-100'}`}>
                      {msg.content}
                    </div>
                  </div>
                ))}
              </div>
              <div className="flex gap-3 pt-6">
                <input
                  type="text"
                  value={chatInput}
                  onChange={(e) => setChatInput(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
                  placeholder="Ask about deposits, NIM, officers, or risks..."
                  className="flex-1 bg-slate-100 rounded-full px-7 py-5 focus:outline-none text-lg"
                />
                <button 
                  onClick={handleSendMessage}
                  className="bg-blue-600 hover:bg-blue-700 text-white px-10 rounded-full font-semibold"
                >
                  Send
                </button>
              </div>
            </div>
          </div>
        )}

        {/* === PEERS === */}
        {activeTab === 'peers' && (
          <div className="bg-white rounded-3xl p-12 text-center">
            <h1 className="text-4xl font-semibold mb-4">Forum Peer Benchmarking</h1>
            <p className="text-slate-500 max-w-md mx-auto">
              Anonymous benchmarking against similar-sized community banks in the Forum for Excellence in Community Banking.
            </p>
            <div className="mt-10 text-sm text-slate-400">Feature coming in next release</div>
          </div>
        )}
      </div>
    </div>
  );
}

            Deploy Now
          </a>
          <a
            className="flex h-12 w-full items-center justify-center rounded-full border border-solid border-black/[.08] px-5 transition-colors hover:border-transparent hover:bg-black/[.04] dark:border-white/[.145] dark:hover:bg-[#1a1a1a] md:w-[158px]"
            href="https://nextjs.org/docs?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
            target="_blank"
            rel="noopener noreferrer"
          >
            Documentation
          </a>
        </div>
      </main>
    </div>
  );
}
