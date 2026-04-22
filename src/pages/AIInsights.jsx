import React, { useState, useEffect, useRef } from 'react';
import {
  Send,
  Bot,
  User,
  Sparkles,
  Waves,
  Thermometer,
  Droplets,
  CloudRain,
  AlertCircle,
  Loader2,
  Trash2
} from 'lucide-react';

const AIInsights = ({ damData, weather, selectedDam }) => {
  const [messages, setMessages] = useState(() => {
    const saved = localStorage.getItem('smart_dam_ai_chat');
    return saved ? JSON.parse(saved) : [
      {
        role: 'assistant',
        content: `Hello! I'm your Smart Dam AI assistant. I have access to real-time data for ${selectedDam?.name || 'the dam'}. How can I help you today?`
      }
    ];
  });
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
    localStorage.setItem('smart_dam_ai_chat', JSON.stringify(messages));
  }, [messages]);

  const clearChat = () => {
    const initialMessage = [
      {
        role: 'assistant',
        content: `Hello! I'm your Smart Dam AI assistant. I have access to real-time data for ${selectedDam?.name || 'the dam'}. How can I help you today?`
      }
    ];
    setMessages(initialMessage);
    localStorage.removeItem('smart_dam_ai_chat');
  };

  const generateContextPrompt = () => {
    return `
      Current System Status for ${selectedDam?.name}:
      - Dam Water Level: ${damData.water}%
      - Soil Moisture 1: ${damData.soil1}%
      - Soil Moisture 2: ${damData.soil2}%
      - Gate Open Percentage: ${damData.gate}%
      - Downstream River Level (10KM): ${damData.riverWater}%
      
      Weather Conditions:
      - Temperature: ${weather.temp}°C
      - Humidity: ${weather.humidity}%
      - Condition: ${weather.condition}
      - Precipitation: ${weather.precip}
      - Rain Probability: ${weather.rainProbability}%
      
      Strategic Plan Mode: ${selectedDam?.plan || 'Stable'}
      
      Instructions: Use the above real-time data to provide precise, data-driven insights. If water levels are high (>80%), advise caution. If levels exceed 95%, emphasize emergency protocols.
    `;
  };

  const handleSendMessage = async (e) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMessage = { role: 'user', content: input };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    try {
      const apiKey = import.meta.env.VITE_GROQ_API_KEY;
      if (!apiKey || apiKey === 'your_groq_api_key_here') {
        throw new Error("GROQ API Key is missing or invalid. Please check your .env file.");
      }

      const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${apiKey}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          model: 'llama-3.1-8b-instant',
          messages: [
            { role: 'system', content: `You are an expert Dam Management AI assistant. ${generateContextPrompt()}` },
            ...messages.map(m => ({ role: m.role, content: m.content })),
            userMessage
          ],
          temperature: 0.7,
          max_tokens: 1024
        })
      });

      const data = await response.json();

      if (data.error) {
        throw new Error(data.error.message || "Failed to get AI response");
      }

      const aiResponse = {
        role: 'assistant',
        content: data.choices[0].message.content
      };

      setMessages(prev => [...prev, aiResponse]);
    } catch (error) {
      console.error("AI Error:", error);
      setMessages(prev => [...prev, {
        role: 'assistant',
        content: `Error: ${error.message}. Please ensure your Groq API key is correctly set in the .env file.`
      }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="p-6 md:p-10 h-[calc(100vh-80px)] flex flex-col gap-6 animate-in fade-in duration-500">
      {/* Header Info Bar */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        <div className="glass-panel p-3 flex items-center gap-3 border-l-4 border-blue-500">
          <div className="w-8 h-8 rounded-lg bg-blue-500/20 flex items-center justify-center">
            <Waves className="text-blue-400 w-4 h-4" />
          </div>
          <div>
            <p className="text-[9px] text-slate-400 uppercase font-bold tracking-wider">Dam Level</p>
            <p className="text-sm font-bold text-white">{damData.water}%</p>
          </div>
        </div>
        
        <div className="glass-panel p-3 flex items-center gap-3 border-l-4 border-emerald-500">
          <div className="w-8 h-8 rounded-lg bg-emerald-500/20 flex items-center justify-center">
            <Droplets className="text-emerald-400 w-4 h-4" />
          </div>
          <div>
            <p className="text-[9px] text-slate-400 uppercase font-bold tracking-wider">Soil 1</p>
            <p className="text-sm font-bold text-white">{damData.soil1}%</p>
          </div>
        </div>

        <div className="glass-panel p-3 flex items-center gap-3 border-l-4 border-amber-500">
          <div className="w-8 h-8 rounded-lg bg-amber-500/20 flex items-center justify-center">
            <Droplets className="text-amber-400 w-4 h-4" />
          </div>
          <div>
            <p className="text-[9px] text-slate-400 uppercase font-bold tracking-wider">Soil 2</p>
            <p className="text-sm font-bold text-white">{damData.soil2}%</p>
          </div>
        </div>

        <div className="glass-panel p-3 flex items-center gap-3 border-l-4 border-orange-500">
          <div className="w-8 h-8 rounded-lg bg-orange-500/20 flex items-center justify-center">
            <Thermometer className="text-orange-400 w-4 h-4" />
          </div>
          <div>
            <p className="text-[9px] text-slate-400 uppercase font-bold tracking-wider">Temp</p>
            <p className="text-sm font-bold text-white">{weather.temp}°C</p>
          </div>
        </div>

        <div className="glass-panel p-3 flex items-center gap-3 border-l-4 border-purple-500">
          <div className="w-8 h-8 rounded-lg bg-purple-500/20 flex items-center justify-center">
            <CloudRain className="text-purple-400 w-4 h-4" />
          </div>
          <div>
            <p className="text-[9px] text-slate-400 uppercase font-bold tracking-wider">Rain Prob.</p>
            <p className="text-sm font-bold text-white">{weather.rainProbability}%</p>
          </div>
        </div>

        <div className="glass-panel p-3 flex items-center gap-3 border-l-4 border-indigo-500">
          <div className="w-8 h-8 rounded-lg bg-indigo-500/20 flex items-center justify-center">
            <Waves className="text-indigo-400 w-4 h-4" />
          </div>
          <div>
            <p className="text-[9px] text-slate-400 uppercase font-bold tracking-wider">River</p>
            <p className="text-sm font-bold text-white">{damData.riverWater}%</p>
          </div>
        </div>
      </div>

      {/* Chat Area */}
      <div className="flex-1 glass-panel relative flex flex-col min-h-0 overflow-hidden border border-slate-800/50">
        <div className="absolute inset-0 bg-slate-900/40 pointer-events-none" />

        <div className="p-4 border-b border-slate-800/50 flex items-center justify-between bg-slate-900/60 backdrop-blur-md">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center shadow-lg shadow-blue-900/20">
              <Sparkles className="text-white w-4 h-4" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-white">AI Insights Engine</h3>
              <p className="text-[10px] text-slate-400 uppercase tracking-widest font-bold">Powered by Groq Llama 3</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <button
              onClick={clearChat}
              className="text-[10px] text-slate-500 hover:text-red-400 font-bold uppercase tracking-widest flex items-center gap-1 transition-colors"
              title="Clear Chat History"
            >
              <Trash2 className="w-3 h-3" />
              Clear
            </button>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-[10px] text-emerald-500 font-bold uppercase tracking-widest">System Online</span>
            </div>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-6 scrollbar-thin scrollbar-thumb-slate-800 scrollbar-track-transparent">
          {messages.map((message, i) => (
            <div
              key={i}
              className={`flex items-start gap-4 ${message.role === 'user' ? 'flex-row-reverse' : ''} animate-in slide-in-from-bottom-2 duration-300`}
            >
              <div className={`w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0 ${message.role === 'user' ? 'bg-slate-800' : 'bg-blue-600 shadow-lg shadow-blue-900/40'
                }`}>
                {message.role === 'user' ? <User className="w-4 h-4 text-slate-300" /> : <Bot className="w-4 h-4 text-white" />}
              </div>
              <div className={`max-w-[80%] p-4 rounded-2xl text-sm leading-relaxed ${message.role === 'user'
                  ? 'bg-slate-800 text-slate-100 rounded-tr-none border border-slate-700'
                  : 'bg-slate-900 text-slate-200 rounded-tl-none border border-slate-800'
                }`}>
                {message.content.split('\n').map((line, idx) => (
                  <p key={idx} className={line.trim() === '' ? 'h-2' : 'mb-1 last:mb-0'}>
                    {line}
                  </p>
                ))}
              </div>
            </div>
          ))}
          {isLoading && (
            <div className="flex items-start gap-4 animate-pulse">
              <div className="w-8 h-8 rounded-xl bg-blue-600 flex items-center justify-center">
                <Loader2 className="w-4 h-4 text-white animate-spin" />
              </div>
              <div className="bg-slate-900 border border-slate-800 p-4 rounded-2xl rounded-tl-none">
                <div className="flex gap-1">
                  <div className="w-1.5 h-1.5 bg-slate-600 rounded-full animate-bounce [animation-delay:-0.3s]" />
                  <div className="w-1.5 h-1.5 bg-slate-600 rounded-full animate-bounce [animation-delay:-0.15s]" />
                  <div className="w-1.5 h-1.5 bg-slate-600 rounded-full animate-bounce" />
                </div>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Input Bar */}
        <div className="p-4 bg-slate-900/60 backdrop-blur-md border-t border-slate-800/50">
          <form onSubmit={handleSendMessage} className="flex gap-3">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask anything about dam safety or weather..."
              className="flex-1 bg-slate-950/50 border border-slate-800 text-slate-200 text-sm py-3 px-5 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-600/50 focus:border-blue-600 transition-all placeholder:text-slate-600"
            />
            <button
              type="submit"
              disabled={isLoading || !input.trim()}
              className="bg-blue-600 hover:bg-blue-500 disabled:opacity-50 disabled:hover:bg-blue-600 text-white p-3 rounded-xl transition-all shadow-lg shadow-blue-900/40"
            >
              <Send className="w-5 h-5" />
            </button>
          </form>
          <p className="text-[9px] text-slate-500 mt-3 uppercase tracking-widest text-center font-semibold">
            AI can make mistakes. Verify critical safety data with localized sensors.
          </p>
        </div>
      </div>
    </div>
  );
};

export default AIInsights;
