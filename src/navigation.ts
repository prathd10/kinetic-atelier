export type PageView =
  | 'HOME'
  | 'COLLECTION'
  | 'LOOKBOOK'
  | 'GALLERY'
  | 'JOURNAL'
  | 'ABOUT'
  | 'CONTACT'
  | 'PRIVACY'
  | 'TERMS';

/** Pages listed in the main menu, in order. */
export const MENU_PAGES: { page: PageView; label: string }[] = [
  { page: 'HOME', label: 'HOME' },
  { page: 'COLLECTION', label: 'COLLECTION' },
  { page: 'LOOKBOOK', label: 'LOOKBOOK' },
  { page: 'GALLERY', label: 'GALLERY' },
  { page: 'JOURNAL', label: 'JOURNAL' },
  { page: 'ABOUT', label: 'ABOUT US' },
  { page: 'CONTACT', label: 'CONTACT' },
];

/** The studio that actually built this site. */
export const BUILT_BY = { name: 'SynexAI', url: 'https://www.synexai.in/' };

/** Fired on window to open the chat assistant from anywhere. */
export const OPEN_CHAT_EVENT = 'ka:open-chat';

export const openChat = () => window.dispatchEvent(new Event(OPEN_CHAT_EVENT));

/** Unsplash photo URL at a given width. */
export const photo = (id: string, w = 1200) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`;

const SLUGS: Record<PageView, string> = {
  HOME: '',
  COLLECTION: 'collection',
  LOOKBOOK: 'lookbook',
  GALLERY: 'gallery',
  JOURNAL: 'journal',
  ABOUT: 'about',
  CONTACT: 'contact',
  PRIVACY: 'privacy',
  TERMS: 'terms',
};

/** Reads the page from the URL hash, e.g. "#about" → ABOUT, so every page has a shareable link. */
export const pageFromHash = (): PageView => {
  const slug = window.location.hash.replace(/^#\/?/, '');
  const match = (Object.keys(SLUGS) as PageView[]).find((p) => SLUGS[p] === slug);
  return match ?? 'HOME';
};

export const hashFor = (page: PageView) => `#${SLUGS[page]}`;
