import { useState, useRef, useEffect } from 'react';
import { MessageCircle, X, Send, ArrowUpRight } from 'lucide-react';
import { WATCH_PRODUCTS, WatchProduct } from '../data/watches';

interface ChatMessage {
  id: string;
  sender: 'assistant' | 'user';
  text: string;
  recommendations?: WatchProduct[];
}

interface ProductFinderChatProps {
  onSelectWatch: (watch: WatchProduct) => void;
  onAddToCart: (watch: WatchProduct) => void;
}

const QUICK_PROMPTS = ['Under $450', 'Automatic', 'Sport watches', 'Classic gold'];

function findMatchingWatches(query: string): { reply: string; matches: WatchProduct[] } {
  const normalized = query.toLowerCase().trim();

  const underMatch = normalized.match(/(?:under|below|less than|max|budget)\s*\$?(\d+)/i);
  const overMatch = normalized.match(/(?:over|above|min)\s*\$?(\d+)/i);
  const standalonePrice = !underMatch && !overMatch ? normalized.match(/\$?(\d{3,4})/) : null;

  const maxBudget = underMatch
    ? Number(underMatch[1])
    : standalonePrice
      ? Number(standalonePrice[1])
      : null;
  const minBudget = overMatch ? Number(overMatch[1]) : null;

  const categoryKeywords: Record<string, string> = {
    automatic: 'Automatic',
    mechanical: 'Automatic',
    'self-winding': 'Automatic',
    luxury: 'Luxury',
    chrono: 'Luxury',
    chronograph: 'Luxury',
    classic: 'Classic',
    dress: 'Classic',
    minimal: 'Classic',
    minimalist: 'Classic',
    sport: 'Sport',
    dive: 'Sport',
    ocean: 'Sport',
    water: 'Sport',
  };

  let matchedCategory: string | null = null;
  for (const [keyword, cat] of Object.entries(categoryKeywords)) {
    if (normalized.includes(keyword)) {
      matchedCategory = cat;
      break;
    }
  }

  const matches = WATCH_PRODUCTS.filter((watch) => {
    if (maxBudget !== null && watch.price > maxBudget) return false;
    if (minBudget !== null && watch.price < minBudget) return false;
    if (matchedCategory && watch.category !== matchedCategory) return false;

    if (!maxBudget && !minBudget && !matchedCategory) {
      const searchable = `${watch.name} ${watch.category} ${watch.strap} ${watch.description}`.toLowerCase();
      const terms = normalized.split(/\s+/).filter((t) => t.length > 2);
      return terms.some((term) => searchable.includes(term));
    }

    return true;
  });

  if (matches.length > 0) {
    const topMatches = matches.slice(0, 3);
    const summaryPrefix = maxBudget
      ? `Found ${matches.length} ${matches.length === 1 ? 'timepiece' : 'timepieces'} under $${maxBudget}:`
      : matchedCategory
        ? `Here are our top ${matchedCategory} recommendations:`
        : 'Based on your note, consider these references:';
    return { reply: summaryPrefix, matches: topMatches };
  }

  return {
    reply:
      'No exact match found. Try a budget like "under $500" or a style such as Automatic, Classic, Sport, or Luxury.',
    matches: [],
  };
}

export function ProductFinderChat({ onSelectWatch, onAddToCart }: ProductFinderChatProps) {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      sender: 'assistant',
      text: 'Welcome to Chrono Luxe. Share your budget or preferred style (Automatic, Classic, Sport, or Luxury) for tailored timepiece suggestions.',
    },
  ]);

  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (open && scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, open]);

  function handleSend(textOverride?: string) {
    const query = (textOverride ?? input).trim();
    if (!query) return;

    const { reply, matches } = findMatchingWatches(query);
    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      sender: 'user',
      text: query,
    };
    const assistantMsg: ChatMessage = {
      id: `assistant-${Date.now() + 1}`,
      sender: 'assistant',
      text: reply,
      recommendations: matches,
    };

    setMessages((prev) => [...prev, userMsg, assistantMsg]);
    if (!textOverride) setInput('');
  }

  return (
    <>
      <button
        onClick={() => setOpen((prev) => !prev)}
        className="fixed bottom-5 right-5 z-40 w-12 h-12 rounded-full bg-[#171715] text-[#C8A96A] border border-[#2F2D28] shadow-xl flex items-center justify-center hover:bg-[#C8A96A] hover:text-[#141413] transition-colors cursor-pointer"
        aria-label={open ? 'Close product finder' : 'Open product finder'}
      >
        {open ? <X className="w-5 h-5" /> : <MessageCircle className="w-5 h-5" />}
      </button>

      {open && (
        <section
          aria-label="Chrono Luxe Product Finder"
          className="fixed bottom-20 right-5 z-40 w-[350px] max-w-[calc(100vw-40px)] bg-white border border-[#DED8CE] shadow-2xl flex flex-col overflow-hidden"
        >
          <div className="bg-[#171715] text-[#F6F4EF] px-4 py-3.5 flex items-center justify-between">
            <div>
              <h3 className="font-display text-lg font-medium tracking-wide leading-tight">
                Chrono Luxe Assistant
              </h3>
              <p className="text-[11px] text-[#A9A396]">Automated product finder</p>
            </div>
            <button
              onClick={() => setOpen(false)}
              className="p-1.5 text-[#A9A396] hover:text-white transition-colors cursor-pointer"
              aria-label="Close chat"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div ref={scrollRef} className="p-4 h-72 overflow-y-auto space-y-3 bg-[#FAF9F6]">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}
              >
                <div
                  className={`max-w-[88%] px-3.5 py-2.5 text-xs leading-5 ${
                    msg.sender === 'user'
                      ? 'bg-[#171715] text-[#F6F4EF]'
                      : 'bg-white border border-[#E6E1D8] text-[#171715]'
                  }`}
                >
                  {msg.text}
                </div>

                {msg.recommendations && msg.recommendations.length > 0 && (
                  <div className="mt-2 w-full space-y-1.5">
                    {msg.recommendations.map((watch) => (
                      <div
                        key={watch.id}
                        className="bg-white border border-[#E6E1D8] p-2.5 flex items-center justify-between gap-2"
                      >
                        <button
                          onClick={() => onSelectWatch(watch)}
                          className="text-left min-w-0 flex-1 group cursor-pointer"
                        >
                          <p className="text-xs font-medium text-[#171715] group-hover:text-[#8A6929] truncate flex items-center gap-1">
                            {watch.name}
                            <ArrowUpRight className="w-3 h-3 shrink-0 opacity-60" />
                          </p>
                          <p className="text-[11px] text-[#5C5850] tabular-nums">
                            {watch.category} · ${watch.price}
                          </p>
                        </button>

                        <button
                          onClick={() => onAddToCart(watch)}
                          className="px-2.5 py-1.5 bg-[#171715] text-[#F6F4EF] text-[11px] font-medium hover:bg-[#C8A96A] hover:text-[#141413] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                        >
                          Add
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="px-3 py-2 bg-[#F4F1EA] border-t border-[#E6E1D8] flex flex-wrap gap-1.5">
            {QUICK_PROMPTS.map((prompt) => (
              <button
                key={prompt}
                onClick={() => handleSend(prompt)}
                className="px-2.5 py-1 bg-white border border-[#DCD6CB] text-[11px] text-[#3F3D38] hover:border-[#171715] hover:text-[#171715] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                {prompt}
              </button>
            ))}
          </div>

          <div className="flex border-t border-[#E2DDD3] bg-white">
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              placeholder="Ask by budget or style..."
              className="px-3.5 py-3 flex-1 min-w-0 text-xs outline-none text-[#171715] placeholder:text-[#858077]"
            />
            <button
              onClick={() => handleSend()}
              className="bg-[#C8A96A] text-[#141413] px-4 hover:bg-[#B89858] transition-colors flex items-center justify-center cursor-pointer"
              aria-label="Send message"
            >
              <Send className="w-4 h-4" />
            </button>
          </div>
        </section>
      )}
    </>
  );
}
