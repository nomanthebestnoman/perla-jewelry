import { useState, useRef, useEffect, type FormEvent } from 'react';
import { MessageCircle, X, Send } from 'lucide-react';
import { useStore } from './StoreContext';

interface ChatMessage {
  id: number;
  sender: 'bot' | 'user';
  text: string;
}

const QUICK_REPLIES = [
  'Promo codes',
  'Ring sizing',
  'Shipping & returns',
  'Warranty info',
];

function getReply(input: string): string {
  const lower = input.toLowerCase();
  if (lower.includes('promo') || lower.includes('code') || lower.includes('discount') || lower.includes('sale')) {
    return 'During our New Year Sale, use code NY10 for 10% off any order, or code NY50 for 50% off every second item (Buy 1 Get 1). Apply either right inside your shopping bag!';
  }
  if (lower.includes('size') || lower.includes('sizing') || lower.includes('fit')) {
    return 'Most PERLA rings run true to standard US sizes 5–13. If you are between sizes, we recommend sizing up for wider multi-row bands. Free exchanges are included for 60 days.';
  }
  if (lower.includes('ship') || lower.includes('return') || lower.includes('delivery')) {
    return 'Every order ships free with our signature burgundy velvet box! Returns and exchanges are completely hassle-free within 60 days of delivery.';
  }
  if (lower.includes('warranty') || lower.includes('tarnish') || lower.includes('care')) {
    return 'All PERLA pieces include a One-Year Warranty protecting stone settings and rhodium/vermeil finish. Avoid harsh chemicals and store pieces in your velvet pouch.';
  }
  if (lower.includes('currency') || lower.includes('pkr') || lower.includes('eur')) {
    return 'You can switch between USD ($), EUR (€), and PKR (Rs) anytime using the menu drawer or footer selector.';
  }
  return 'Thank you for messaging PERLA Jewelry! A stylist can help with sizing, gift suites, or promo codes (try NY10 or NY50). You can also reach us via the Contact Us form for order-specific help.';
}

export function LiveChatWidget() {
  const { setContactModalOpen } = useStore();
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 1,
      sender: 'bot',
      text: 'Welcome to PERLA Jewelry. How can we help you find the perfect piece today?',
    },
  ]);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, open]);

  const sendMessage = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;
    const userMsg: ChatMessage = { id: Date.now(), sender: 'user', text: trimmed };
    const botMsg: ChatMessage = {
      id: Date.now() + 1,
      sender: 'bot',
      text: getReply(trimmed),
    };
    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    window.setTimeout(() => {
      setMessages((prev) => [...prev, botMsg]);
    }, 320);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    sendMessage(input);
  };

  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end">
      {open && (
        <div
          className="mb-3 w-[320px] sm:w-[340px] max-h-[460px] bg-white border border-neutral-200 shadow-2xl flex flex-col overflow-hidden animate-modal-up"
          role="dialog"
          aria-label="PERLA Live Chat"
        >
          {/* Chat Header */}
          <div className="bg-[#6B0F1A] text-white px-4 py-3.5 flex items-center justify-between">
            <div>
              <p className="font-serif text-[17px] leading-tight">PERLA Concierge</p>
              <p className="text-[11px] text-white/80">Styling, sizing &amp; order assistance</p>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close chat"
              className="p-1 text-white/85 hover:text-white cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-[#F8F8F8] max-h-[260px]">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[85%] px-3.5 py-2.5 text-[12.5px] leading-relaxed ${
                    msg.sender === 'user'
                      ? 'bg-[#6B0F1A] text-white'
                      : 'bg-white text-[#1A1A1A] border border-neutral-200'
                  }`}
                >
                  {msg.text}
                </div>
              </div>
            ))}
            <div ref={endRef} />
          </div>

          {/* Quick Replies */}
          <div className="px-3 py-2 bg-white border-t border-neutral-100 flex flex-wrap gap-1.5">
            {QUICK_REPLIES.map((q) => (
              <button
                key={q}
                type="button"
                onClick={() => sendMessage(q)}
                className="text-[10.5px] px-2.5 py-1 border border-[#6B0F1A]/35 text-[#6B0F1A] hover:bg-[#6B0F1A] hover:text-white transition-colors cursor-pointer"
              >
                {q}
              </button>
            ))}
            <button
              type="button"
              onClick={() => {
                setOpen(false);
                setContactModalOpen(true);
              }}
              className="text-[10.5px] px-2.5 py-1 border border-neutral-300 text-[#555555] hover:border-[#6B0F1A] hover:text-[#6B0F1A] transition-colors cursor-pointer"
            >
              Email us
            </button>
          </div>

          {/* Input */}
          <form onSubmit={handleSubmit} className="p-2.5 border-t border-neutral-200 bg-white flex gap-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about sizes, promos..."
              className="flex-1 text-[13px] px-3 py-2 border border-neutral-300 outline-none focus:border-[#6B0F1A]"
            />
            <button
              type="submit"
              aria-label="Send message"
              className="w-10 bg-[#6B0F1A] hover:bg-[#530912] text-white flex items-center justify-center transition-colors cursor-pointer shrink-0"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      )}

      {/* Floating round teal/blue chat button */}
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-label={open ? 'Close live chat' : 'Open live chat'}
        className="w-14 h-14 rounded-full bg-[#6B0F1A] hover:bg-[#530912] text-white shadow-lg flex items-center justify-center transition-transform duration-200 hover:scale-105 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#6B0F1A]"
      >
        {open ? <X className="w-6 h-6" /> : <MessageCircle className="w-6 h-6 stroke-[1.8]" />}
      </button>
    </div>
  );
}
