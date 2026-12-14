import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { photo } from '../navigation';

type Tag = 'Street' | 'Campaign' | 'Studio' | 'Details';

const SHOTS: { id: string; tag: Tag; caption: string; tall?: boolean }[] = [
  { id: '1488161628813-04466f872be2', tag: 'Street', caption: 'Off-duty, Lisbon', tall: true },
  { id: '1552374196-1ab2a1c593e8', tag: 'Campaign', caption: 'Tailored camel, FW26' },
  { id: '1558769132-cb1aea458c5e', tag: 'Studio', caption: 'Knit rail, Milan studio', tall: true },
  { id: '1544441893-675973e31985', tag: 'Details', caption: 'The essentials, laid flat' },
  { id: '1503342217505-b0a15ec3261c', tag: 'Street', caption: 'Graphic jersey on pink', tall: true },
  { id: '1503387762-592deb58ef4e', tag: 'Studio', caption: 'Pattern drafting by hand' },
  { id: '1524504388940-b1c1722653e1', tag: 'Campaign', caption: 'Sheer layers, studio portrait', tall: true },
  { id: '1520975954732-35dd22299614', tag: 'Street', caption: 'Leather & brick, New York' },
  { id: '1556905055-8f358a7a47b2', tag: 'Details', caption: 'Winter knits, flat lay' },
  { id: '1551232864-3f0890e580d9', tag: 'Studio', caption: 'The core rail', tall: true },
  { id: '1517841905240-472988babdf9', tag: 'Street', caption: 'Denim over hood' },
  { id: '1521572163474-6864f9cf17ab', tag: 'Campaign', caption: 'The perfect white tee', tall: true },
  { id: '1506629082955-511b1aa562c8', tag: 'Details', caption: 'Pocket detail, relaxed trouser' },
  { id: '1485968579580-b6d095142e6e', tag: 'Street', caption: 'Check coat, morning light', tall: true },
  { id: '1441984904996-e0b6ba687e04', tag: 'Studio', caption: 'Inside the showroom' },
  { id: '1525507119028-ed4c629a60a3', tag: 'Details', caption: 'Weekend uniform' },
  { id: '1617114919297-3c8ddb01f599', tag: 'Street', caption: 'Suede jacket, golden hour', tall: true },
  { id: '1475180098004-ca77a66827be', tag: 'Campaign', caption: 'Coastal knit story' },
  { id: '1523381210434-271e8be1f52b', tag: 'Details', caption: 'Garment-dyed sage' },
  { id: '1516826957135-700dedea698c', tag: 'Street', caption: 'Pastel & distressed denim', tall: true },
  { id: '1490481651871-ab68de25d43d', tag: 'Studio', caption: 'Fitting-day rail' },
];

const FILTERS: ('All' | Tag)[] = ['All', 'Campaign', 'Street', 'Studio', 'Details'];

export const GalleryPage: React.FC = () => {
  const [filter, setFilter] = useState<'All' | Tag>('All');
  const [active, setActive] = useState<number | null>(null);

  const shots = useMemo(() => (filter === 'All' ? SHOTS : SHOTS.filter((s) => s.tag === filter)), [filter]);

  const step = useCallback(
    (dir: 1 | -1) => setActive((i) => (i === null ? i : (i + dir + shots.length) % shots.length)),
    [shots.length],
  );

  useEffect(() => {
    if (active === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActive(null);
      if (e.key === 'ArrowRight') step(1);
      if (e.key === 'ArrowLeft') step(-1);
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [active, step]);

  const current = active !== null ? shots[active] : null;

  return (
    <section className="font-body max-w-[1600px] mx-auto px-5 md:px-10 pt-28 pb-24">
      <PageHeader
        eyebrow="Gallery"
        title="Seen in the wild"
        intro="Campaign imagery, street-style moments, and a look inside our studios. Tap any image to view it full screen."
      >
        <div className="mt-8 flex flex-wrap gap-2">
          {FILTERS.map((f) => (
            <button
              key={f}
              type="button"
              onClick={() => setFilter(f)}
              className={`px-4 py-2 text-sm font-medium border transition-colors cursor-pointer ${
                filter === f
                  ? 'bg-[#0A0A0A] text-white border-[#0A0A0A]'
                  : 'bg-white text-[#404040] border-[#D4D4D4] hover:border-[#0A0A0A]'
              }`}
            >
              {f}
              <span className={`ml-2 text-xs ${filter === f ? 'text-white/60' : 'text-[#A3A3A3]'}`}>
                {f === 'All' ? SHOTS.length : SHOTS.filter((s) => s.tag === f).length}
              </span>
            </button>
          ))}
        </div>
      </PageHeader>

      <div className="mt-10 columns-1 sm:columns-2 lg:columns-3 gap-5 [&>*]:mb-5">
        {shots.map((s, i) => (
          <button
            key={s.id}
            type="button"
            onClick={() => setActive(i)}
            className="group relative block w-full overflow-hidden bg-[#ECECEC] break-inside-avoid cursor-zoom-in"
          >
            <img
              src={photo(s.id, 900)}
              alt={s.caption}
              loading="lazy"
              className={`w-full object-cover transition-transform duration-700 group-hover:scale-[1.04] ${
                s.tall ? 'aspect-[3/4]' : 'aspect-[4/3]'
              }`}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <div className="absolute left-0 bottom-0 p-4 text-left text-white translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-white/70">{s.tag}</p>
              <p className="font-ui text-base font-bold">{s.caption}</p>
            </div>
          </button>
        ))}
      </div>

      {current && active !== null && (
        <div
          className="fixed inset-0 z-50 bg-black/95 flex flex-col"
          onClick={() => setActive(null)}
          role="dialog"
          aria-label="Image viewer"
        >
          <div className="flex items-center justify-between px-5 py-4 text-white">
            <span className="text-sm text-white/60 tabular-nums">
              {active + 1} / {shots.length}
            </span>
            <button type="button" onClick={() => setActive(null)} className="p-2 hover:bg-white/10 cursor-pointer" aria-label="Close">
              <X className="w-6 h-6" />
            </button>
          </div>
          <div className="flex-1 min-h-0 flex items-center justify-center px-14 md:px-24">
            <img
              src={photo(current.id, 2000)}
              alt={current.caption}
              className="max-h-full max-w-full object-contain"
              onClick={(e) => e.stopPropagation()}
            />
          </div>
          <div className="px-5 py-5 text-center text-white" onClick={(e) => e.stopPropagation()}>
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-white/50">{current.tag}</p>
            <p className="mt-1 font-ui text-lg font-bold">{current.caption}</p>
          </div>
          {[-1, 1].map((dir) => (
            <button
              key={dir}
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                step(dir as 1 | -1);
              }}
              className={`absolute top-1/2 -translate-y-1/2 ${dir < 0 ? 'left-2 md:left-6' : 'right-2 md:right-6'} p-3 text-white hover:bg-white/10 cursor-pointer`}
              aria-label={dir < 0 ? 'Previous image' : 'Next image'}
            >
              {dir < 0 ? <ChevronLeft className="w-7 h-7" /> : <ChevronRight className="w-7 h-7" />}
            </button>
          ))}
        </div>
      )}
    </section>
  );
};
