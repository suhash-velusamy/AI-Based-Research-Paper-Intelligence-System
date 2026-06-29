import React, { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Send, Sparkles, X, Bot, User, HelpCircle, Loader2 } from 'lucide-react';

export default function ResearchAssistant({ onClose, analysisData }) {
  const [messages, setMessages] = useState([
    {
      id: 'welcome',
      role: 'assistant',
      text: "Hi! I'm AuraScan Assistant. I have fully indexed this paper. Ask me anything about its model, dataset, mathematical derivations, or gaps.",
      timestamp: new Date()
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  const suggestedQuestions = [
    "What is the novelty?",
    "What dataset was used?",
    "What are future research directions?",
    "Summarize this paper."
  ];

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const handleSend = async (text) => {
    if (!text.trim()) return;

    // Add user message
    const userMsg = {
      id: `user-${Date.now()}`,
      role: 'user',
      text,
      timestamp: new Date()
    };
    setMessages(prev => [...prev, userMsg]);
    setInputValue('');
    setIsTyping(true);

    // Simulate AI response delay
    await new Promise(resolve => setTimeout(resolve, 1500));

    let reply = "I apologize, I couldn't locate specific details on that topic in my index. Let me know if you would like me to summarize the core methodology.";
    
    // Custom responses mapping back to mock analysisData
    const query = text.toLowerCase();
    if (analysisData) {
      if (query.includes('novelty') || query.includes('unique') || query.includes('breakthrough')) {
        reply = `The novelty quotient is evaluated at ${analysisData.novelty_score}/100. Key advancements include: ${analysisData.contributions.map(c => c.title).join(', ')}. The engine computed this score using dynamic semantic parsing.`;
      } else if (query.includes('dataset') || query.includes('data') || query.includes('corpus')) {
        const datasetNodes = analysisData.knowledge_graph?.nodes.filter(n => n.data.category === 'Dataset') || [];
        const datasetNames = datasetNodes.map(n => n.data.label).join(', ') || 'the training corpus referenced in Section 3';
        reply = `This research is validated on: "${datasetNames}". Specifically, the model leverages this data as baseline parameters to optimize spatiotemporal and context routing loops.`;
      } else if (query.includes('future') || query.includes('direction') || query.includes('gap') || query.includes('work')) {
        const gapsList = analysisData.research_gap.map(g => `• ${g.title}: ${g.suggested_work}`).join('\n');
        reply = `Based on our structural gap analysis, here are the recommended future research pathways:\n\n${gapsList}`;
      } else if (query.includes('summarize') || query.includes('summary') || query.includes('overview')) {
        reply = `SUMMARY REPORT:\n\n1. Highlights: ${analysisData.highlights[0]}\n\n2. Primary Contributions: ${analysisData.contributions[0].title} (${analysisData.contributions[0].description}).\n\n3. Critical Gaps: ${analysisData.research_gap[0].title} has been identified as a ${analysisData.research_gap[0].severity}-severity issue requiring future validation work.`;
      }
    }

    const aiMsg = {
      id: `ai-${Date.now()}`,
      role: 'assistant',
      text: reply,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, aiMsg]);
    setIsTyping(false);
  };

  return (
    <motion.div 
      initial={{ x: 400, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      exit={{ x: 400, opacity: 0 }}
      transition={{ type: 'spring', damping: 20, stiffness: 100 }}
      className="w-full lg:w-96 border-l border-slate-200/40 dark:border-slate-800/40 bg-slate-900/95 backdrop-blur-2xl h-full flex flex-col z-40 relative shadow-2xl"
    >
      {/* Header */}
      <div className="p-4 border-b border-slate-200/40 dark:border-slate-800/40 flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <div className="p-1.5 rounded-lg bg-indigo-500/10 text-indigo-400">
            <Sparkles className="w-4 h-4" />
          </div>
          <span className="font-bold text-sm text-slate-100">Ask About This Paper</span>
        </div>
        <button 
          onClick={onClose}
          className="p-1.5 rounded-lg hover:bg-slate-800 text-slate-400 hover:text-slate-200 transition-colors"
        >
          <X className="w-4.5 h-4.5" />
        </button>
      </div>

      {/* Message List */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((msg) => (
          <div 
            key={msg.id}
            className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div className={`flex items-start space-x-2 max-w-[85%] ${msg.role === 'user' ? 'flex-row-reverse space-x-reverse' : ''}`}>
              <div className={`p-1.5 rounded-lg shrink-0 ${msg.role === 'user' ? 'bg-indigo-500 text-white' : 'bg-slate-800 text-teal-400'}`}>
                {msg.role === 'user' ? <User className="w-3.5 h-3.5" /> : <Bot className="w-3.5 h-3.5" />}
              </div>
              <div className={`p-3 rounded-2xl text-xs md:text-sm leading-relaxed whitespace-pre-line ${
                msg.role === 'user' 
                  ? 'bg-indigo-500 text-white rounded-tr-none' 
                  : 'bg-slate-800/70 border border-slate-700/30 text-slate-200 rounded-tl-none'
              }`}>
                {msg.text}
              </div>
            </div>
          </div>
        ))}
        {isTyping && (
          <div className="flex justify-start">
            <div className="flex items-center space-x-2 bg-slate-800/40 border border-slate-700/20 p-3 rounded-2xl rounded-tl-none">
              <Loader2 className="w-3.5 h-3.5 text-indigo-400 animate-spin" />
              <span className="text-xs text-slate-400">Assistant is indexing inputs...</span>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Suggested Prompts Grid */}
      <div className="p-4 border-t border-slate-200/40 dark:border-slate-800/40 bg-slate-950/20 space-y-2">
        <span className="text-[10px] uppercase font-bold text-slate-500 tracking-wider flex items-center space-x-1">
          <HelpCircle className="w-3 h-3" />
          <span>Quick queries</span>
        </span>
        <div className="grid grid-cols-2 gap-2">
          {suggestedQuestions.map((q) => (
            <button
              key={q}
              onClick={() => handleSend(q)}
              className="p-2 rounded-xl text-left border border-slate-800/60 bg-slate-900/50 hover:bg-slate-800 hover:border-slate-700/60 text-[10px] text-slate-400 hover:text-slate-200 font-medium transition-all truncate"
            >
              {q}
            </button>
          ))}
        </div>
      </div>

      {/* Chat Input */}
      <div className="p-4 border-t border-slate-200/40 dark:border-slate-800/40 bg-slate-900/80">
        <form 
          onSubmit={(e) => {
            e.preventDefault();
            handleSend(inputValue);
          }}
          className="flex items-center space-x-2"
        >
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder="Query details, data parameters..."
            className="flex-1 bg-slate-950 border border-slate-800/80 hover:border-slate-700 focus:border-indigo-500 rounded-xl px-3.5 py-2.5 text-xs text-slate-200 focus:outline-none transition-colors"
          />
          <button 
            type="submit"
            className="p-2.5 rounded-xl bg-indigo-500 hover:bg-indigo-600 text-white shadow-lg shadow-indigo-500/20 transition-all cursor-pointer"
          >
            <Send className="w-4 h-4" />
          </button>
        </form>
      </div>
    </motion.div>
  );
}
