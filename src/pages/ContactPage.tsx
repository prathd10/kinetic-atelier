import React, { useState } from 'react';
import { ArrowUpRight, CheckCircle2, Clock, Mail, MessageCircle, Phone, Plus, Minus } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { FAQS, STORE } from '../data/chatbotKnowledge';
import { formatPrice } from '../utils/currency';
import { BUILT_BY, openChat, photo } from '../navigation';
import { STUDIOS } from '../data/studios';

const TOPICS = ['Order & delivery', 'Returns & exchanges', 'Sizing advice', 'Press & partnerships', 'Something else'];

const FAQ_IDS = ['shipping-time', 'returns', 'exchange', 'size-tees', 'international', 'payment'];

const field =
  'w-full bg-white border border-[#D4D4D4] px-4 py-3.5 text-[15px] text-[#0A0A0A] placeholder:text-[#A3A3A3] focus:outline-none focus:border-[#0A0A0A] transition-colors';

export const ContactPage: React.FC = () => {
  const [sent, setSent] = useState(false);
  const [name, setName] = useState('');
  const [openFaq, setOpenFaq] = useState<string | null>(FAQ_IDS[0]);

  const faqs = FAQ_IDS.map((id) => FAQS.find((f) => f.id === id)).filter((f) => f !== undefined);

  return (
    <section className="font-body max-w-[1600px] mx-auto px-5 md:px-10 pt-28 pb-24">
      <PageHeader
        eyebrow="Contact"
        title="We’d love to hear from you"
        intro="Questions about an order, help with sizing, or just want to talk fabric? Our studio team answers every message within one business day."
      />

      <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
        {/* Form */}
        <div className="lg:col-span-7">
          {sent ? (
            <div className="h-full min-h-[420px] flex flex-col items-start justify-center bg-white border border-[#E5E5E5] p-8 md:p-12">
              <CheckCircle2 className="w-10 h-10" />
              <h2 className="mt-5 font-ui text-3xl font-extrabold tracking-[-0.02em]">
                Thanks{name ? `, ${name.split(' ')[0]}` : ''}. Message received.
              </h2>
              <p className="mt-3 max-w-md text-[#525252] leading-relaxed">
                This is the moment someone from our studio would reply within one business day.
              </p>
              <p className="mt-3 max-w-md text-[#525252] leading-relaxed">
                In the spirit of honesty: Kinetic Atelier is a concept store, so your message stayed safely in your
                browser. If you’d like a store where every message lands in your inbox,{' '}
                <a href={BUILT_BY.url} target="_blank" rel="noopener noreferrer" className="font-semibold text-[#0A0A0A] underline underline-offset-4">
                  {BUILT_BY.name}
                </a>{' '}
                builds exactly that.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <button type="button" onClick={openChat} className="inline-flex items-center gap-2 px-5 py-3 bg-[#0A0A0A] text-white text-sm font-semibold cursor-pointer">
                  <MessageCircle className="w-4 h-4" /> Chat with {STORE.assistantName}
                </button>
                <button type="button" onClick={() => { setSent(false); setName(''); }} className="px-5 py-3 border border-[#0A0A0A] text-sm font-semibold cursor-pointer">
                  Send another message
                </button>
              </div>
            </div>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                // Connect a form endpoint or helpdesk API here.
                setSent(true);
              }}
              className="grid grid-cols-1 sm:grid-cols-2 gap-5"
            >
              <label className="block">
                <span className="text-sm font-semibold">Full name</span>
                <input required value={name} onChange={(e) => setName(e.target.value)} placeholder="Jane Doe" className={`mt-2 ${field}`} />
              </label>
              <label className="block">
                <span className="text-sm font-semibold">Email</span>
                <input required type="email" placeholder="jane@example.com" className={`mt-2 ${field}`} />
              </label>
              <label className="block">
                <span className="text-sm font-semibold">
                  Order number <span className="font-normal text-[#A3A3A3]">(optional)</span>
                </span>
                <input placeholder="KA-100245" className={`mt-2 ${field}`} />
              </label>
              <label className="block">
                <span className="text-sm font-semibold">Topic</span>
                <select required defaultValue="" className={`mt-2 ${field} appearance-none cursor-pointer`}>
                  <option value="" disabled>Choose a topic</option>
                  {TOPICS.map((t) => (
                    <option key={t}>{t}</option>
                  ))}
                </select>
              </label>
              <label className="block sm:col-span-2">
                <span className="text-sm font-semibold">Message</span>
                <textarea required rows={6} placeholder="How can we help?" className={`mt-2 ${field} resize-y`} />
              </label>
              <div className="sm:col-span-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <p className="text-sm text-[#737373]">We’ll only use your details to reply to this message.</p>
                <button type="submit" className="px-8 py-4 bg-[#0A0A0A] text-white text-sm font-semibold hover:bg-[#262626] transition-colors cursor-pointer">
                  Send message
                </button>
              </div>
            </form>
          )}
        </div>

        {/* Direct contact */}
        <aside className="lg:col-span-5 space-y-4">
          <button
            type="button"
            onClick={openChat}
            className="w-full text-left p-6 bg-[#0A0A0A] text-white flex items-start gap-4 group cursor-pointer"
          >
            <MessageCircle className="w-6 h-6 mt-0.5 shrink-0" />
            <div>
              <p className="font-ui text-lg font-bold">Chat with {STORE.assistantName}</p>
              <p className="mt-1 text-sm text-white/65">Instant answers on sizing, delivery and returns, 24/7.</p>
              <p className="mt-3 text-sm font-semibold underline underline-offset-4 group-hover:no-underline">Start a chat</p>
            </div>
          </button>
          {[
            { icon: Mail, title: 'Email', lines: ['care@kineticatelier.studio', 'press@kineticatelier.studio'] },
            { icon: Phone, title: 'Phone', lines: ['+39 02 8734 1190 (Milan)', '+1 212 555 0148 (New York)'] },
            { icon: Clock, title: 'Support hours', lines: [STORE.supportHours, 'Replies within 1 business day'] },
          ].map(({ icon: Icon, title, lines }) => (
            <div key={title} className="p-6 bg-white border border-[#E5E5E5] flex items-start gap-4">
              <Icon className="w-5 h-5 mt-0.5 shrink-0 text-[#737373]" />
              <div>
                <p className="font-ui font-bold">{title}</p>
                {lines.map((l) => (
                  <p key={l} className="mt-1 text-sm text-[#525252]">{l}</p>
                ))}
              </div>
            </div>
          ))}
          <a
            href={BUILT_BY.url}
            target="_blank"
            rel="noopener noreferrer"
            className="block p-6 border border-dashed border-[#D4D4D4] hover:border-[#0A0A0A] transition-colors group"
          >
            <p className="font-ui font-bold">Building a brand of your own?</p>
            <p className="mt-1 text-sm leading-relaxed text-[#525252]">
              This store is a concept by {BUILT_BY.name}. If you enjoyed browsing it, your customers will too.
            </p>
            <p className="mt-3 inline-flex items-center gap-1 text-sm font-semibold underline underline-offset-4 group-hover:no-underline">
              Let’s talk about yours <ArrowUpRight className="w-3.5 h-3.5" />
            </p>
          </a>
        </aside>
      </div>

      {/* Studios */}
      <div className="mt-20 md:mt-28">
        <h2 className="font-ui text-3xl md:text-4xl font-extrabold tracking-[-0.02em]">Visit a studio</h2>
        <p className="mt-2 text-[#525252]">Try pieces on, get fitted, and meet the team. Open Tuesday to Sunday, 11:00–19:00.</p>
        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
          {STUDIOS.map((s) => (
            <div key={s.city} className="bg-white border border-[#E5E5E5]">
              <div className="aspect-[16/10] overflow-hidden bg-[#ECECEC]">
                <img src={photo(s.img, 800)} alt={s.city} loading="lazy" className="w-full h-full object-cover" />
              </div>
              <div className="p-5">
                <h3 className="font-ui text-lg font-bold">{s.city}</h3>
                <p className="mt-1 text-sm text-[#525252]">{s.address}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* FAQ */}
      <div className="mt-20 md:mt-28 grid grid-cols-1 lg:grid-cols-12 gap-10">
        <div className="lg:col-span-4">
          <h2 className="font-ui text-3xl md:text-4xl font-extrabold tracking-[-0.02em]">Frequently asked</h2>
          <p className="mt-3 text-[#525252]">Can’t find your answer? Our assistant knows a lot more.</p>
          <button type="button" onClick={openChat} className="mt-5 text-sm font-semibold underline underline-offset-4 cursor-pointer">
            Ask {STORE.assistantName}
          </button>
        </div>
        <div className="lg:col-span-8 border-t border-[#E5E5E5]">
          {faqs.map((f) => {
            const open = openFaq === f.id;
            return (
              <div key={f.id} className="border-b border-[#E5E5E5]">
                <button
                  type="button"
                  onClick={() => setOpenFaq(open ? null : f.id)}
                  className="w-full flex items-center justify-between gap-4 py-5 text-left cursor-pointer"
                  aria-expanded={open}
                >
                  <span className="font-ui text-lg font-bold">{f.question}</span>
                  {open ? <Minus className="w-5 h-5 shrink-0" /> : <Plus className="w-5 h-5 shrink-0" />}
                </button>
                {open && (
                  <p className="pb-6 pr-10 text-[15px] leading-relaxed text-[#525252] whitespace-pre-line">
                    {f.answer
                      .replace('{freeShip}', formatPrice(STORE.freeShippingUsd, 'USD'))
                      .replace('{flatRate}', formatPrice(STORE.flatShippingUsd, 'USD'))}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
