import React, { useEffect, useRef, useState } from 'react';
import { MessageCircle, X, Send, RotateCcw } from 'lucide-react';
import { PRODUCTS, type Product } from '../data/products';
import { formatPrice, toUsd, type CurrencyCode } from '../utils/currency';
import { OPEN_CHAT_EVENT } from '../navigation';
import { FAQS, STARTER_QUESTIONS, SHOPPING_PROMPTS, STORE, type Faq } from '../data/chatbotKnowledge';

interface ChatBotProps {
  currency: CurrencyCode;
  onSelectProduct: (product: Product) => void;
}

interface Message {
  id: number;
  from: 'bot' | 'user';
  text: string;
  products?: Product[];
  suggestions?: string[];
}

type BotReply = Omit<Message, 'id' | 'from'> & { mode?: Mode };
type Mode = 'chat' | 'email';

const TEASER_KEY = 'ka-chat-teaser-dismissed';
const MAX_CARDS = 4;

/* ---------- text helpers ---------- */

const normalize = (s: string) =>
  s
    .toLowerCase()
    .replace(/[’‘]/g, "'")
    .replace(/[^a-z0-9$€£₹'\s-]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

const titleCase = (s: string) =>
  s.toLowerCase().replace(/(^|[\s-])([a-z])/g, (_, sep: string, c: string) => sep + c.toUpperCase());

/** Phrases match on a word boundary; single words match as a word prefix ("ship" → "shipping"). */
const matches = (q: string, tokens: string[], keyword: string) =>
  keyword.includes(' ') ? ` ${q} `.includes(` ${keyword}`) : tokens.some((t) => t.startsWith(keyword));

const faqById = (id: string) => FAQS.find((f) => f.id === id);
const questionsFor = (ids: string[]) =>
  ids.map((id) => faqById(id)?.question).filter((q): q is string => Boolean(q));

/* ---------- understanding the question ---------- */

function bestFaq(q: string, tokens: string[]): { faq: Faq; score: number } | null {
  let best: { faq: Faq; score: number } | null = null;
  for (const faq of FAQS) {
    // Tapping a suggestion sends the exact question text: always a direct hit.
    if (normalize(faq.question) === q) return { faq, score: 99 };
    const score = faq.keywords.reduce(
      (sum, k) => sum + (matches(q, tokens, k) ? (k.includes(' ') ? 2 : 1) : 0),
      0,
    );
    if (score > 0 && (!best || score > best.score)) best = { faq, score };
  }
  return best;
}

type Category = Product['category'];

interface ShoppingQuery {
  category?: Category;
  colors: string[];
  maxUsd?: number;
  minUsd?: number;
  sort?: 'asc' | 'desc';
  tag?: string;
  lowStock?: boolean;
  size?: string;
  filtered: boolean; // has a price, colour, sort or tag filter
  strong: boolean; // clearly a shopping request rather than a policy question
}

/** Everyday colour words → fragments of the catalogue's colour names. */
const COLOR_FAMILIES: Record<string, string[]> = {
  black: ['black', 'onyx', 'obsidian', 'pitch'],
  white: ['chalk', 'bone', 'cream'],
  cream: ['cream', 'bone', 'buttercream'],
  grey: ['grey', 'ash', 'concrete', 'slate', 'graphite', 'charcoal'],
  gray: ['grey', 'ash', 'concrete', 'slate', 'graphite', 'charcoal'],
  charcoal: ['charcoal', 'graphite'],
  blue: ['blue', 'indigo', 'cobalt'],
  navy: ['indigo', 'slate blue'],
  green: ['sage', 'olive'],
  olive: ['olive'],
  pink: ['rose'],
  rose: ['rose'],
  purple: ['lilac'],
  lilac: ['lilac'],
  yellow: ['buttercream'],
  beige: ['taupe', 'sandstone', 'bone'],
  brown: ['taupe', 'sandstone'],
  tan: ['taupe', 'sandstone'],
};

const SYMBOL_CURRENCY: Record<string, CurrencyCode> = { $: 'USD', '€': 'EUR', '£': 'GBP', '₹': 'INR' };

function parseShopping(q: string, tokens: string[], currency: CurrencyCode): ShoppingQuery {
  const has = (words: string[]) => words.some((w) => matches(q, tokens, w));
  const query: ShoppingQuery = { colors: [], filtered: false, strong: false };

  if (has(['tee', 'tees', 't-shirt', 'tshirt', 'shirt', 'top'])) query.category = 'T-SHIRTS';
  else if (has(['pant', 'trouser', 'bottom', 'cargo', 'jean', 'denim', 'short'])) query.category = 'BOTTOMS';
  else if (has(['shoe', 'sneaker', 'trainer', 'runner', 'footwear', 'boot', 'kicks'])) query.category = 'FOOTWEAR';

  query.colors = Object.keys(COLOR_FAMILIES).filter((c) => tokens.includes(c));

  const price = (re: RegExp) => {
    const m = q.match(re);
    if (!m) return undefined;
    const amount = Number(m[2].replace(/,/g, ''));
    return toUsd(amount, m[1] ? SYMBOL_CURRENCY[m[1]] : currency);
  };
  query.maxUsd = price(/(?:under|below|less than|max|up to|upto|within|cheaper than)\s*([$€£₹])?\s*(\d[\d,]*)/);
  query.minUsd = price(/(?:over|above|more than|at least)\s*([$€£₹])?\s*(\d[\d,]*)/);

  if (has(['cheap', 'cheapest', 'lowest', 'budget', 'affordable', 'inexpensive'])) query.sort = 'asc';
  if (has(['expensive', 'priciest', 'premium', 'luxury'])) query.sort = 'desc';

  if (has(['new drop', 'new in', 'newest', 'latest', 'just landed', 'new arrivals']) || (tokens.includes('new') && !q.includes('new york')))
    query.tag = 'NEW DROP';
  else if (has(['bestseller', 'best seller', 'best selling', 'popular', 'most loved'])) query.tag = 'BESTSELLER';
  else if (has(['limited'])) query.tag = 'LIMITED';

  query.lowStock = has(['selling fast', 'low stock', 'almost gone', 'running low', 'last few', 'hurry']);

  const size =
    q.match(/\bsize\s+(xs|s|m|l|xl|\d{2})\b/) ?? q.match(/\b(xs|xl)\b/) ?? q.match(/\bin\s+(s|m|l)$/);
  if (size) query.size = size[1].toUpperCase();

  const verb =
    ['show', 'find', 'browse', 'recommend', 'suggest', 'buy', 'want', 'options', 'something'].some((w) => tokens.includes(w)) ||
    has(['looking for', 'have any', 'got any']);
  query.filtered =
    query.maxUsd !== undefined ||
    query.minUsd !== undefined ||
    query.sort !== undefined ||
    query.colors.length > 0 ||
    query.lowStock ||
    query.size !== undefined ||
    query.tag === 'NEW DROP' ||
    query.tag === 'BESTSELLER';
  query.strong = verb || query.filtered;

  return query;
}

// Words in product names that people also use in general questions ("are tees oversized?").
const GENERIC_NAME_WORDS = new Set([
  'tee', 'pant', 'trouser', 'sneaker', 'trainer', 'runner', 'oversized', 'heavyweight',
  'relaxed', 'wide', 'studio', 'archive', 'foot',
]);

/**
 * Finds products the shopper named directly, by code ("KA-11") or by distinctive name words.
 * `confident` is true when it's clearly about one specific piece.
 */
function namedProducts(q: string, tokens: string[], category?: Category): { hits: Product[]; confident: boolean } {
  const byCode = PRODUCTS.filter((p) => q.includes(p.code.toLowerCase()));
  if (byCode.length) return { hits: byCode, confident: byCode.length === 1 };

  let top = 0;
  let longest = 0;
  let hits: Product[] = [];
  for (const p of PRODUCTS) {
    const words = p.name.toLowerCase().split(/[\s-]+/).filter((w) => w.length > 3 && !GENERIC_NAME_WORDS.has(w));
    const found = words.filter((w) => tokens.includes(w));
    if (!found.length) continue;
    if (found.length > top) {
      top = found.length;
      longest = Math.max(...found.map((w) => w.length));
      hits = [p];
    } else if (found.length === top) {
      hits.push(p);
    }
  }
  const confident =
    hits.length === 1 && (top >= 2 || longest >= 6 || (category !== undefined && hits[0].category === category));
  return { hits, confident };
}

/* ---------- answering ---------- */

const CATEGORY_LABEL: Record<Category, string> = { 'T-SHIRTS': 'tees', BOTTOMS: 'bottoms', FOOTWEAR: 'shoes' };

const SIZE_FAQ: Record<Category, string> = { 'T-SHIRTS': 'size-tees', BOTTOMS: 'size-bottoms', FOOTWEAR: 'size-shoes' };

const FIT_NOTE: Record<Category, string> = {
  'T-SHIRTS': 'It’s cut oversized: take your usual size for the relaxed look, or size down for a closer fit.',
  BOTTOMS: 'Sized by waist in inches, it fits true to your usual jeans size.',
  FOOTWEAR: 'EU sizing that runs true to size. Go up one if you’re a half size.',
};

function fillPlaceholders(text: string, currency: CurrencyCode) {
  return text
    .replace('{freeShip}', formatPrice(STORE.freeShippingUsd, currency))
    .replace('{flatRate}', formatPrice(STORE.flatShippingUsd, currency));
}

function answerAboutProduct(p: Product, q: string, tokens: string[], faq: Faq | undefined, currency: CurrencyCode): BotReply {
  const name = titleCase(p.name);
  const price = formatPrice(p.price, currency);
  const has = (words: string[]) => words.some((w) => matches(q, tokens, w));
  const sizeFollowUp = SIZE_FAQ[p.category];

  if (faq?.id.startsWith('size') || has(['size', 'fit'])) {
    return {
      text: `The ${name} comes in ${p.sizes.join(', ')}.\n\n${FIT_NOTE[p.category]}`,
      products: [p],
      suggestions: ['exchange', 'care'].flatMap((id) => questionsFor([id])),
    };
  }
  if (has(['stock', 'available', 'left', 'sold out', 'restock'])) {
    const text =
      p.stockCount <= 5
        ? `Only ${p.stockCount} left of the ${name}. It’s one of our faster-moving pieces, so I wouldn’t wait too long.`
        : `Yes, the ${name} is in stock in ${p.sizes.join(', ')}.`;
    return { text, products: [p], suggestions: questionsFor([sizeFollowUp, 'shipping-time']) };
  }
  if (faq?.id === 'materials' || faq?.id === 'care' || has(['made', 'material', 'fabric', 'spec', 'detail'])) {
    return {
      text: `Here are the details of the ${name}:\n\n${p.specs.map((s) => `• ${s}`).join('\n')}`,
      products: [p],
      suggestions: questionsFor(['care', sizeFollowUp]),
    };
  }
  if (has(['price', 'cost', 'how much'])) {
    return { text: `The ${name} is ${price}.`, products: [p], suggestions: questionsFor(['free-shipping', sizeFollowUp]) };
  }
  return {
    text: `${p.description}\n\nIt’s ${price}, available in ${p.sizes.join(', ')}.`,
    products: [p],
    suggestions: questionsFor([sizeFollowUp, 'materials', 'shipping-time']),
  };
}

function answerShopping(s: ShoppingQuery, currency: CurrencyCode): BotReply {
  let results = PRODUCTS.filter(
    (p) =>
      (!s.category || p.category === s.category) &&
      (!s.tag || p.tag === s.tag) &&
      (!s.lowStock || p.stockCount <= 5) &&
      (!s.size || p.sizes.includes(s.size)) &&
      (s.maxUsd === undefined || p.price <= s.maxUsd) &&
      (s.minUsd === undefined || p.price >= s.minUsd) &&
      (!s.colors.length ||
        p.colors.some((c) => s.colors.some((w) => COLOR_FAMILIES[w].some((f) => c.name.toLowerCase().includes(f))))),
  );
  if (s.sort === 'asc') results = [...results].sort((a, b) => a.price - b.price);
  if (s.sort === 'desc') results = [...results].sort((a, b) => b.price - a.price);
  if (s.lowStock) results = [...results].sort((a, b) => a.stockCount - b.stockCount);

  const label = s.category ? CATEGORY_LABEL[s.category] : 'pieces';

  if (!results.length) {
    const fallback = PRODUCTS.filter((p) => !s.category || p.category === s.category)
      .sort((a, b) => a.price - b.price)
      .slice(0, 3);
    return {
      text: `Nothing matches that exactly right now. Here are the closest ${label} we have:`,
      products: fallback,
      suggestions: [...SHOPPING_PROMPTS.slice(0, 2), questionsFor(['restock'])[0]],
    };
  }

  const parts: string[] = [];
  if (s.tag === 'NEW DROP') parts.push('new');
  if (s.tag === 'BESTSELLER') parts.push('best-selling');
  if (s.tag === 'LIMITED') parts.push('limited');
  if (s.colors.length) parts.push(s.colors.join('/'));
  let text = `${s.lowStock ? 'These are selling fast' : `Here ${results.length === 1 ? 'is' : 'are'} ${results.length} ${[...parts, label].join(' ')}`}`;
  if (s.maxUsd !== undefined) text += ` under ${formatPrice(s.maxUsd, currency)}`;
  if (s.minUsd !== undefined) text += ` over ${formatPrice(s.minUsd, currency)}`;
  if (s.size) text += ` in size ${s.size}`;
  if (s.sort) text += s.sort === 'asc' ? ', lowest price first' : ', highest price first';
  text += ':';
  if (results.length > MAX_CARDS) text += `\n\nShowing ${MAX_CARDS} of ${results.length}. Tap any piece for details.`;

  const sizeFaq = s.category ? SIZE_FAQ[s.category] : 'size-tees';
  return {
    text,
    products: results.slice(0, MAX_CARDS),
    suggestions: questionsFor([sizeFaq, 'free-shipping']).concat(SHOPPING_PROMPTS.filter((p) => !p.toLowerCase().includes(label)).slice(0, 1)),
  };
}

const HUMAN_REPLY: BotReply = {
  text: `Happy to connect you with our studio team (${STORE.supportHours}).\n\nWhat’s the best email address to reach you on?`,
  mode: 'email',
};

const FALLBACK: BotReply = {
  text: 'I didn’t quite catch that. I can help with sizing, delivery, returns, or finding a piece, like “black tees under $150”. Here are some popular questions:',
  suggestions: [...questionsFor(STARTER_QUESTIONS.slice(0, 3)), 'Talk to a person'],
};

function reply(input: string, currency: CurrencyCode): BotReply {
  const q = normalize(input);
  const tokens = q.split(' ');

  if (/^(hi|hello|hey|hiya|yo|sup|good (morning|afternoon|evening)|namaste)\b/.test(q) && tokens.length <= 4) {
    return {
      text: `Hello! I’m ${STORE.assistantName}. I can help you find the right size, track an order, or discover pieces from the collection. What can I do for you?`,
      suggestions: [...questionsFor(STARTER_QUESTIONS.slice(0, 2)), SHOPPING_PROMPTS[0]],
    };
  }
  if (/^(thanks|thank you|thx|ty|cheers|great|perfect|awesome|cool|ok|okay)\b/.test(q) && tokens.length <= 4) {
    return { text: 'My pleasure. Anything else I can help with?', suggestions: [SHOPPING_PROMPTS[0], 'Talk to a person'] };
  }
  if (/^(bye|goodbye|see you|that'?s all)\b/.test(q)) {
    return { text: `Thanks for stopping by ${STORE.name}. Enjoy the collection!` };
  }

  const faqHit = bestFaq(q, tokens);
  if (faqHit?.score === 99) {
    return faqHit.faq.id === 'human' ? HUMAN_REPLY : faqAnswer(faqHit.faq, currency);
  }

  const shopping = parseShopping(q, tokens, currency);
  const named = namedProducts(q, tokens, shopping.category);
  if (named.confident && !shopping.filtered) {
    return answerAboutProduct(named.hits[0], q, tokens, faqHit?.faq, currency);
  }
  if (shopping.strong && (shopping.filtered || !faqHit)) return answerShopping(shopping, currency);

  if (faqHit) {
    if (faqHit.faq.id === 'human') return HUMAN_REPLY;
    // "what size should I get for pants" → the bottoms guide, not the tee guide.
    if (faqHit.faq.id.startsWith('size') && shopping.category) {
      return faqAnswer(faqById(SIZE_FAQ[shopping.category]) ?? faqHit.faq, currency);
    }
    return faqAnswer(faqHit.faq, currency);
  }

  if (named.hits.length > 0) {
    return { text: 'A few pieces match that:', products: named.hits.slice(0, MAX_CARDS), suggestions: questionsFor(['size-tees']) };
  }
  if (shopping.category || shopping.tag) return answerShopping(shopping, currency);

  return FALLBACK;
}

function faqAnswer(faq: Faq, currency: CurrencyCode): BotReply {
  return { text: fillPlaceholders(faq.answer, currency), suggestions: questionsFor(faq.followUps) };
}

/* ---------- UI ---------- */

const welcome = (): Message => ({
  id: 0,
  from: 'bot',
  text: `Hi there! I’m ${STORE.assistantName}, your personal shopping assistant.\n\nAsk me about sizing, delivery and returns, or tell me what you’re looking for.`,
  suggestions: [...questionsFor(STARTER_QUESTIONS), ...SHOPPING_PROMPTS.slice(0, 1)],
});

export const ChatBot: React.FC<ChatBotProps> = ({ currency, onSelectProduct }) => {
  const [open, setOpen] = useState(false);
  const [teaser, setTeaser] = useState(false);
  const [input, setInput] = useState('');
  const [typing, setTyping] = useState(false);
  const [mode, setMode] = useState<Mode>('chat');
  const [messages, setMessages] = useState<Message[]>(() => [welcome()]);
  const nextId = useRef(1);
  const listRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // A gentle nudge a few seconds after the page loads, once per session.
  useEffect(() => {
    if (sessionStorage.getItem(TEASER_KEY)) return;
    const t = setTimeout(() => setTeaser(true), 6000);
    return () => clearTimeout(t);
  }, []);

  // Other pages can open the chat (e.g. the Contact page's "Chat with us").
  useEffect(() => {
    const onOpen = () => {
      setTeaser(false);
      sessionStorage.setItem(TEASER_KEY, '1');
      setOpen(true);
    };
    window.addEventListener(OPEN_CHAT_EVENT, onOpen);
    return () => window.removeEventListener(OPEN_CHAT_EVENT, onOpen);
  }, []);

  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: 'smooth' });
  }, [messages, typing, open]);

  useEffect(() => {
    if (!open) return;
    inputRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  const dismissTeaser = () => {
    setTeaser(false);
    sessionStorage.setItem(TEASER_KEY, '1');
  };

  const openChat = () => {
    dismissTeaser();
    setOpen(true);
  };

  const respond = (botReply: BotReply) => {
    const delay = 450 + Math.min(botReply.text.length * 3, 700);
    setTyping(true);
    setTimeout(() => {
      const { mode: nextMode, ...msg } = botReply;
      setMessages((m) => [...m, { id: nextId.current++, from: 'bot', ...msg }]);
      if (nextMode) setMode(nextMode);
      setTyping(false);
    }, delay);
  };

  const send = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed || typing) return;
    setMessages((m) => [...m, { id: nextId.current++, from: 'user', text: trimmed }]);
    setInput('');

    if (mode === 'email') {
      if (/^(cancel|never ?mind|stop|no)\b/i.test(trimmed)) {
        respond({ text: 'No problem. What else can I help with?', suggestions: questionsFor(STARTER_QUESTIONS.slice(0, 3)), mode: 'chat' });
      } else if (/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(trimmed)) {
        // Hook a real inbox or CRM in here (e.g. a form endpoint or helpdesk API).
        respond({
          text: `Thank you! A member of our studio team will email you at ${trimmed} within 24 hours.\n\nIn the meantime, is there anything else I can help with?`,
          suggestions: [SHOPPING_PROMPTS[0], ...questionsFor(['shipping-time'])],
          mode: 'chat',
        });
      } else {
        respond({ text: 'That doesn’t look like a valid email address. Could you check it? Or type “cancel” to go back.' });
      }
      return;
    }

    respond(reply(trimmed, currency));
  };

  const restart = () => {
    setMessages([welcome()]);
    setMode('chat');
    setInput('');
  };

  const lastBotIndex = messages.map((m) => m.from).lastIndexOf('bot');

  return (
    <div className="font-body">
      {open && (
        <div
          role="dialog"
          aria-label={`${STORE.assistantName} chat`}
          className="fixed z-40 bottom-20 right-3 left-3 sm:left-auto sm:right-5 sm:w-[380px] h-[min(600px,calc(100dvh-7rem))] bg-white border border-[#0A0A0A] flex flex-col shadow-[0_24px_60px_-12px_rgba(0,0,0,0.35)] animate-[revealUp_0.25s_ease-out]"
        >
          {/* Header */}
          <div className="flex items-center gap-3 px-4 py-3.5 bg-[#0A0A0A] text-white">
            <div className="w-9 h-9 bg-white text-[#0A0A0A] flex items-center justify-center font-ui text-xs font-extrabold tracking-wide">
              KA
            </div>
            <div className="flex-1 min-w-0">
              <p className="font-ui text-[15px] font-bold leading-tight">{STORE.assistantName}</p>
              <p className="flex items-center gap-1.5 text-xs text-[#A3A3A3]">
                <span className="w-1.5 h-1.5 bg-[#22C55E] rounded-full!" />
                Online · replies instantly
              </p>
            </div>
            <button
              type="button"
              onClick={restart}
              className="p-2 text-[#A3A3A3] hover:text-white hover:bg-[#262626] transition-colors cursor-pointer"
              aria-label="Restart conversation"
              title="Restart conversation"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="p-2 text-[#A3A3A3] hover:text-white hover:bg-[#262626] transition-colors cursor-pointer"
              aria-label="Close chat"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Messages */}
          <div ref={listRef} className="flex-1 overflow-y-auto px-4 py-5 space-y-4 bg-[#FAFAFA]">
            {messages.map((msg, i) => (
              <div key={msg.id} className={msg.from === 'user' ? 'flex justify-end' : 'flex justify-start'}>
                <div className={msg.from === 'user' ? 'max-w-[80%]' : 'max-w-[90%] w-full'}>
                  <div
                    className={`inline-block px-3.5 py-2.5 text-[14px] leading-relaxed whitespace-pre-line ${
                      msg.from === 'user'
                        ? 'bg-[#0A0A0A] text-white'
                        : 'bg-white text-[#1A1A1A] border border-[#E5E5E5]'
                    }`}
                  >
                    {msg.text}
                  </div>

                  {msg.products && (
                    <div className="mt-2 space-y-2">
                      {msg.products.map((p) => (
                        <button
                          key={p.id}
                          type="button"
                          onClick={() => onSelectProduct(p)}
                          className="w-full flex items-center gap-3 p-2 border border-[#E5E5E5] bg-white hover:border-[#0A0A0A] transition-colors text-left cursor-pointer group"
                        >
                          <img src={p.image} alt={p.name} className="w-14 h-16 object-cover bg-[#F2F2F0] shrink-0" />
                          <div className="min-w-0 flex-1">
                            <p className="font-ui text-[13px] font-bold leading-snug group-hover:underline">
                              {titleCase(p.name)}
                            </p>
                            <p className="mt-0.5 text-[13px] font-semibold tabular-nums">
                              {formatPrice(p.price, currency)}
                            </p>
                            <div className="mt-1 flex items-center gap-2">
                              {p.colors.slice(0, 4).map((c) => (
                                <span
                                  key={c.name}
                                  title={c.name}
                                  className="w-2.5 h-2.5 border border-[#D4D4D4]"
                                  style={{ backgroundColor: c.hex }}
                                />
                              ))}
                              {p.stockCount <= 5 ? (
                                <span className="text-[11px] font-medium text-[#B45309]">Only {p.stockCount} left</span>
                              ) : p.tag ? (
                                <span className="text-[11px] font-medium text-[#666666]">{titleCase(p.tag)}</span>
                              ) : null}
                            </div>
                          </div>
                        </button>
                      ))}
                    </div>
                  )}

                  {/* Suggested next questions: only under the latest bot message */}
                  {msg.suggestions && i === lastBotIndex && !typing && (
                    <div className="mt-3 flex flex-wrap gap-2">
                      {msg.suggestions.map((s) => (
                        <button
                          key={s}
                          type="button"
                          onClick={() => send(s)}
                          className="px-3 py-1.5 bg-white border border-[#D4D4D4] text-[13px] text-[#1A1A1A] hover:border-[#0A0A0A] hover:bg-[#0A0A0A] hover:text-white transition-colors text-left cursor-pointer"
                        >
                          {s}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ))}

            {typing && (
              <div className="flex justify-start">
                <div className="px-4 py-3 bg-white border border-[#E5E5E5] flex gap-1">
                  {[0, 150, 300].map((d) => (
                    <span
                      key={d}
                      className="w-1.5 h-1.5 bg-[#A3A3A3] rounded-full! animate-bounce"
                      style={{ animationDelay: `${d}ms` }}
                    />
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Input */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              send(input);
            }}
            className="flex items-center border-t border-[#E5E5E5] bg-white"
          >
            <input
              ref={inputRef}
              type={mode === 'email' ? 'email' : 'text'}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={mode === 'email' ? 'you@example.com' : 'Ask about sizing, delivery, products…'}
              className="flex-1 px-4 py-3.5 bg-transparent text-[14px] outline-none placeholder:text-[#A3A3A3]"
              aria-label="Chat message"
            />
            <button
              type="submit"
              className="m-1.5 w-10 h-10 flex items-center justify-center bg-[#0A0A0A] text-white cursor-pointer disabled:opacity-30 disabled:cursor-default transition-opacity"
              disabled={!input.trim() || typing}
              aria-label="Send message"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      )}

      {/* Teaser bubble */}
      {teaser && !open && (
        <div className="fixed z-40 bottom-20 right-5 max-w-[260px] bg-white border border-[#0A0A0A] shadow-lg p-3.5 pr-8 animate-[revealUp_0.3s_ease-out]">
          <button
            type="button"
            onClick={dismissTeaser}
            className="absolute top-2 right-2 p-1 text-[#737373] hover:text-[#0A0A0A] cursor-pointer"
            aria-label="Dismiss"
          >
            <X className="w-3.5 h-3.5" />
          </button>
          <button type="button" onClick={openChat} className="text-left cursor-pointer">
            <p className="font-ui text-sm font-bold">Need a hand?</p>
            <p className="mt-0.5 text-[13px] text-[#555555] leading-snug">
              I can help with sizing, delivery or finding the right piece.
            </p>
          </button>
        </div>
      )}

      {/* Launcher */}
      <button
        type="button"
        onClick={() => (open ? setOpen(false) : openChat())}
        className="fixed z-40 bottom-4 right-3 sm:right-5 w-14 h-14 bg-[#0A0A0A] text-white flex items-center justify-center shadow-[0_10px_30px_-8px_rgba(0,0,0,0.5)] hover:scale-105 transition-transform cursor-pointer"
        aria-label={open ? 'Close chat' : 'Open chat'}
      >
        {open ? <X className="w-5 h-5" /> : <MessageCircle className="w-6 h-6" />}
        {teaser && !open && (
          <span className="absolute -top-1 -right-1 w-3.5 h-3.5 bg-[#EF4444] border-2 border-white rounded-full!" />
        )}
      </button>
    </div>
  );
};
