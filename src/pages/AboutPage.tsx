import React from 'react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { Eyebrow } from '../components/PageHeader';
import { BUILT_BY, photo, type PageView } from '../navigation';
import { STUDIOS } from '../data/studios';

const STATS = [
  { value: '2019', label: 'Founded in Milan' },
  { value: '3', label: 'Studios worldwide' },
  { value: '14', label: 'Partner ateliers' },
  { value: '100%', label: 'Organic cotton jersey' },
];

const VALUES = [
  {
    title: 'Craft over noise',
    text: 'No loud logos. Every piece is defined by proportion, fabric weight and seam placement, refined over dozens of fittings.',
    img: '1503387762-592deb58ef4e',
  },
  {
    title: 'Made in small runs',
    text: 'We produce in limited batches with family-run ateliers in Portugal and northern Italy, so nothing ends up as excess stock.',
    img: '1558769132-cb1aea458c5e',
  },
  {
    title: 'Built to last',
    text: 'Heavyweight fabrics, reinforced seams and timeless cuts. Pieces designed to be worn for years, not seasons.',
    img: '1556905055-8f358a7a47b2',
  },
];

const TIMELINE = [
  { year: '2019', text: 'Kinetic Atelier opens a two-person studio on Via Solferino, Milan.' },
  { year: '2021', text: 'A second studio opens in Minami-Aoyama, Tokyo. The heavyweight jersey program launches.' },
  { year: '2023', text: 'First footwear collection, hand-lasted in the Marche region of Italy.' },
  { year: '2025', text: 'The New York studio opens on Mercer Street in SoHo.' },
  { year: '2026', text: 'FW26 Winter Archive: our largest collection to date.' },
];

const TEAM = [
  { name: 'Elena Moretti', role: 'Founder & Creative Director', img: '1438761681033-6461ffad8d80' },
  { name: 'Kenji Watanabe', role: 'Head of Pattern Making', img: '1500648767791-00dcc994a43e' },
  { name: 'Sofia Lindqvist', role: 'Materials & Sourcing', img: '1573496359142-b8d87734a5a2' },
  { name: 'Marcus Reid', role: 'Studio Director, New York', img: '1507003211169-0a1dd7228f2d' },
];


export const AboutPage: React.FC<{ onNavigate: (page: PageView) => void }> = ({ onNavigate }) => (
  <div className="font-body pt-20">
    {/* Hero */}
    <section className="relative h-[70vh] min-h-[460px] overflow-hidden bg-[#0A0A0A]">
      <img src={photo('1558769132-cb1aea458c5e', 2000)} alt="Garments hanging in the studio" className="absolute inset-0 w-full h-full object-cover opacity-70" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
      <div className="relative h-full max-w-[1600px] mx-auto px-5 md:px-10 flex flex-col justify-end pb-12 md:pb-16">
        <Eyebrow light>About us</Eyebrow>
        <h1 className="mt-4 max-w-4xl font-ui text-[clamp(2.4rem,6.5vw,5.5rem)] font-extrabold tracking-[-0.035em] leading-[0.98] text-white">
          Built like architecture. Worn like a second skin.
        </h1>
      </div>
    </section>

    {/* Story */}
    <section className="max-w-[1600px] mx-auto px-5 md:px-10 py-16 md:py-24 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
      <div className="lg:col-span-5">
        <Eyebrow>Our story</Eyebrow>
        <h2 className="mt-3 font-ui text-3xl md:text-4xl font-extrabold tracking-[-0.02em] leading-tight">
          Streetwear, approached the way an architect approaches a building.
        </h2>
      </div>
      <div className="lg:col-span-7 space-y-5 text-[17px] leading-relaxed text-[#404040]">
        <p>
          Kinetic Atelier began in 2019 with a simple frustration: great-looking basics that lost their shape after a
          month. Our founder, Elena Moretti, trained as an architect before moving into fashion, and she brought the
          same thinking with her: structure first, decoration last.
        </p>
        <p>
          Today our jersey is custom-knitted in northern Portugal from 100% organic combed cotton, while trousers and
          footwear are made in small batches in Italy. Every silhouette is developed across our Milan, Tokyo and New
          York studios and goes through at least a dozen fittings before it reaches you.
        </p>
        <p>
          We make fewer things, and we make them properly. That’s the whole idea.
        </p>
      </div>
    </section>

    {/* Stats */}
    <section className="border-y border-[#E5E5E5] bg-[#E5E5E5]">
      <div className="max-w-[1600px] mx-auto grid grid-cols-2 lg:grid-cols-4 gap-px">
        {STATS.map((s) => (
          <div key={s.label} className="bg-white py-10 md:py-14 px-5 md:px-10">
            <p className="font-ui text-4xl md:text-6xl font-extrabold tracking-[-0.03em]">{s.value}</p>
            <p className="mt-2 text-sm text-[#737373]">{s.label}</p>
          </div>
        ))}
      </div>
    </section>

    {/* Values */}
    <section className="max-w-[1600px] mx-auto px-5 md:px-10 py-16 md:py-24">
      <Eyebrow>What we believe</Eyebrow>
      <h2 className="mt-3 font-ui text-3xl md:text-4xl font-extrabold tracking-[-0.02em]">Three principles behind every piece</h2>
      <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-8">
        {VALUES.map((v, i) => (
          <article key={v.title} className="group">
            <div className="aspect-[4/3] overflow-hidden bg-[#ECECEC]">
              <img src={photo(v.img, 900)} alt={v.title} loading="lazy" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
            </div>
            <p className="mt-5 text-sm font-semibold text-[#A3A3A3]">0{i + 1}</p>
            <h3 className="mt-1 font-ui text-xl font-bold">{v.title}</h3>
            <p className="mt-2 text-[15px] leading-relaxed text-[#525252]">{v.text}</p>
          </article>
        ))}
      </div>
    </section>

    {/* Timeline */}
    <section className="bg-[#0A0A0A] text-white">
      <div className="max-w-[1600px] mx-auto px-5 md:px-10 py-16 md:py-24 grid grid-cols-1 lg:grid-cols-12 gap-10">
        <div className="lg:col-span-4">
          <Eyebrow light>Milestones</Eyebrow>
          <h2 className="mt-3 font-ui text-3xl md:text-4xl font-extrabold tracking-[-0.02em]">From one room to three cities</h2>
        </div>
        <ol className="lg:col-span-8 divide-y divide-white/15 border-y border-white/15">
          {TIMELINE.map((t) => (
            <li key={t.year} className="py-6 grid grid-cols-[80px_1fr] md:grid-cols-[140px_1fr] gap-4 items-baseline">
              <span className="font-ui text-2xl md:text-3xl font-extrabold">{t.year}</span>
              <span className="text-[16px] leading-relaxed text-white/75">{t.text}</span>
            </li>
          ))}
          {/* A small reward for anyone who reads this far. */}
          <li className="py-6 grid grid-cols-[80px_1fr] md:grid-cols-[140px_1fr] gap-4 items-baseline">
            <span className="font-ui text-2xl md:text-3xl font-extrabold text-white/35">Now</span>
            <span className="text-[16px] leading-relaxed text-white/50">
              You’re reading the full history of a brand that, strictly speaking, doesn’t exist. Kinetic Atelier is a
              concept store designed by{' '}
              <a href={BUILT_BY.url} target="_blank" rel="noopener noreferrer" className="text-white/80 underline underline-offset-4 hover:text-white">
                {BUILT_BY.name}
              </a>
              . We appreciate the thoroughness, and we’d bring the same care to yours.
            </span>
          </li>
        </ol>
      </div>
    </section>

    {/* Team */}
    <section className="max-w-[1600px] mx-auto px-5 md:px-10 py-16 md:py-24">
      <Eyebrow>The people</Eyebrow>
      <h2 className="mt-3 font-ui text-3xl md:text-4xl font-extrabold tracking-[-0.02em]">Meet the studio</h2>
      <div className="mt-10 grid grid-cols-2 lg:grid-cols-4 gap-5 md:gap-8">
        {TEAM.map((m) => (
          <div key={m.name} className="group">
            <div className="aspect-[3/4] overflow-hidden bg-[#ECECEC]">
              <img src={photo(m.img, 700)} alt={m.name} loading="lazy" className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500" />
            </div>
            <h3 className="mt-4 font-ui text-base md:text-lg font-bold">{m.name}</h3>
            <p className="text-sm text-[#737373]">{m.role}</p>
          </div>
        ))}
      </div>
      <p className="mt-10 max-w-2xl text-sm leading-relaxed text-[#8A8A8A]">
        A small confession: our team is courtesy of stock photography. The people who actually designed and built this
        store are very real, and happy to do the same for your brand.{' '}
        <a href={BUILT_BY.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-0.5 font-medium text-[#0A0A0A] underline underline-offset-4">
          Meet {BUILT_BY.name} <ArrowUpRight className="w-3.5 h-3.5" />
        </a>
      </p>
    </section>

    {/* Studios */}
    <section className="border-t border-[#E5E5E5] max-w-[1600px] mx-auto px-5 md:px-10 py-16 md:py-24">
      <Eyebrow>Visit us</Eyebrow>
      <h2 className="mt-3 font-ui text-3xl md:text-4xl font-extrabold tracking-[-0.02em]">Our studios</h2>
      <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
        {STUDIOS.map((s) => (
          <div key={s.city} className="relative aspect-[4/5] overflow-hidden group bg-[#0A0A0A]">
            <img src={photo(s.img, 900)} alt={s.city} loading="lazy" className="absolute inset-0 w-full h-full object-cover opacity-80 group-hover:scale-105 transition-transform duration-700" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-transparent" />
            <div className="absolute bottom-0 p-6 text-white">
              <h3 className="font-ui text-2xl font-extrabold">{s.city}</h3>
              <p className="mt-1 text-sm text-white/75">{s.address}</p>
              <p className="mt-1 text-sm text-white/55">Tue–Sun, 11:00–19:00</p>
            </div>
          </div>
        ))}
      </div>
    </section>

    {/* CTA */}
    <section className="bg-[#F2F2F0]">
      <div className="max-w-[1600px] mx-auto px-5 md:px-10 py-16 md:py-20 flex flex-col md:flex-row md:items-center justify-between gap-8">
        <h2 className="font-ui text-3xl md:text-5xl font-extrabold tracking-[-0.03em] max-w-2xl">
          See the craft up close.
        </h2>
        <div className="flex flex-wrap gap-3">
          <button type="button" onClick={() => onNavigate('COLLECTION')} className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#0A0A0A] text-white text-sm font-semibold hover:bg-[#262626] transition-colors cursor-pointer">
            Shop the collection <ArrowRight className="w-4 h-4" />
          </button>
          <button type="button" onClick={() => onNavigate('CONTACT')} className="px-6 py-3.5 border border-[#0A0A0A] text-sm font-semibold hover:bg-[#0A0A0A] hover:text-white transition-colors cursor-pointer">
            Contact us
          </button>
        </div>
      </div>
    </section>
  </div>
);
