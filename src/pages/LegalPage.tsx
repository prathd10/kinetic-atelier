import React from 'react';
import { PageHeader } from '../components/PageHeader';
import type { LegalDoc } from '../data/legal';
import type { PageView } from '../navigation';

interface LegalPageProps {
  doc: LegalDoc;
  onNavigate: (page: PageView) => void;
}

const scrollTo = (id: string) =>
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });

export const LegalPage: React.FC<LegalPageProps> = ({ doc, onNavigate }) => (
  <section className="font-body max-w-[1600px] mx-auto px-5 md:px-10 pt-28 pb-24">
    <PageHeader eyebrow={`Legal · Last updated ${doc.updated}`} title={doc.title} intro={doc.intro} />

    <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-12">
      <nav className="hidden lg:block lg:col-span-3" aria-label="On this page">
        <div className="sticky top-28">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#737373]">On this page</p>
          <ol className="mt-4 space-y-1 border-l border-[#E5E5E5]">
            {doc.sections.map((s, i) => (
              <li key={s.id}>
                <button
                  type="button"
                  onClick={() => scrollTo(s.id)}
                  className="block w-full text-left -ml-px pl-4 py-1.5 border-l border-transparent text-sm text-[#525252] hover:text-[#0A0A0A] hover:border-[#0A0A0A] transition-colors cursor-pointer"
                >
                  {i + 1}. {s.heading}
                </button>
              </li>
            ))}
          </ol>
        </div>
      </nav>

      <article className="lg:col-span-8 lg:col-start-5 max-w-3xl">
        {doc.sections.map((s, i) => (
          <section key={s.id} id={s.id} className="scroll-mt-28 py-8 first:pt-0 border-b border-[#E5E5E5] last:border-0">
            <h2 className="font-ui text-2xl font-extrabold tracking-[-0.01em]">
              <span className="text-[#A3A3A3] mr-2">{i + 1}.</span>
              {s.heading}
            </h2>
            <div className="mt-4 space-y-3 text-[16px] leading-relaxed text-[#404040]">
              {s.body.map((p) =>
                p.startsWith('• ') ? (
                  <p key={p} className="pl-5 relative before:content-[''] before:absolute before:left-0 before:top-[0.7em] before:w-1.5 before:h-1.5 before:bg-[#0A0A0A]">
                    {p.slice(2)}
                  </p>
                ) : (
                  <p key={p}>{p}</p>
                ),
              )}
            </div>
          </section>
        ))}

        <div className="mt-10 p-6 bg-[#F2F2F0] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <p className="font-ui font-bold">Questions about this policy?</p>
          <button
            type="button"
            onClick={() => onNavigate('CONTACT')}
            className="px-5 py-3 bg-[#0A0A0A] text-white text-sm font-semibold cursor-pointer"
          >
            Contact us
          </button>
        </div>
        <p className="mt-6 text-xs leading-relaxed text-[#A3A3A3]">
          Kinetic Atelier is a concept store. This document is sample text and isn’t legal advice.
        </p>
      </article>
    </div>
  </section>
);
