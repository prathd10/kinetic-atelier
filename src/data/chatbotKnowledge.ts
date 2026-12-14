/**
 * Everything the chat assistant "knows" lives here, so the bot can be re-skinned
 * for another brand by editing this one file.
 *
 * Answers may use these placeholders, filled in at runtime in the shopper's currency:
 *   {freeShip}  free-shipping threshold
 *   {flatRate}  express rate below the threshold
 */

export const STORE = {
  name: 'Kinetic Atelier',
  assistantName: 'Atelier Assist',
  freeShippingUsd: 300,
  flatShippingUsd: 18,
  returnDays: 14,
  supportHours: 'Mon–Sat, 9:00–19:00 CET',
};

export interface Faq {
  id: string;
  /** Shown as a suggestion chip; also what the shopper "asks" when they tap it. */
  question: string;
  /** Lowercase words or phrases. Phrases (with spaces) count double when matched. */
  keywords: string[];
  answer: string;
  /** Ids of FAQs offered as next questions after this answer. */
  followUps: string[];
}

export const FAQS: Faq[] = [
  {
    id: 'shipping-time',
    question: 'How long does delivery take?',
    keywords: ['ship', 'deliver', 'arrive', 'how long', 'dispatch', 'courier', 'when will', 'eta'],
    answer:
      'Orders are packed in our studio and dispatched within 1–2 business days.\n\nExpress delivery then takes 2–3 business days in Europe and the US, and 3–5 business days everywhere else. You get a tracking link by email the moment your parcel leaves us.',
    followUps: ['free-shipping', 'international', 'track-order'],
  },
  {
    id: 'free-shipping',
    question: 'Is shipping free?',
    keywords: ['free shipping', 'shipping cost', 'delivery charge', 'shipping fee', 'how much is shipping', 'postage'],
    answer:
      'Express shipping is complimentary on every order over {freeShip}. Below that, a flat express rate of {flatRate} applies at checkout. Your bag shows how close you are to free shipping.',
    followUps: ['shipping-time', 'returns', 'payment'],
  },
  {
    id: 'international',
    question: 'Do you ship internationally?',
    keywords: ['ship to', 'deliver to', 'international', 'worldwide', 'abroad', 'india', 'uk', 'canada', 'australia', 'customs', 'duties', 'import', 'tax'],
    answer:
      'Yes, we ship to over 60 countries. For the EU, UK and US, duties and taxes are already included in the price you see. For other destinations, any local import duties are calculated and shown at checkout, so there are no surprises on delivery.',
    followUps: ['shipping-time', 'currency', 'returns'],
  },
  {
    id: 'track-order',
    question: 'Where is my order?',
    keywords: ['track', 'tracking', 'where is my order', 'order status', 'my order', 'not arrived', 'late'],
    answer:
      'Your tracking link is in the dispatch email we sent you. If it hasn’t moved in 48 hours, or the parcel is late, our team can chase the courier for you.',
    followUps: ['human', 'cancel', 'shipping-time'],
  },
  {
    id: 'cancel',
    question: 'Can I change or cancel my order?',
    keywords: ['cancel', 'change my order', 'modify', 'wrong address', 'edit order', 'change address'],
    answer:
      'You can change or cancel an order within 1 hour of placing it. After that it’s usually already being packed. Reach out quickly and we’ll do our best, or you can return it once it arrives.',
    followUps: ['human', 'returns'],
  },
  {
    id: 'returns',
    question: 'What is your return policy?',
    keywords: ['return', 'send back', 'refund', 'money back', 'return policy'],
    answer:
      'You have 14 days from delivery to return anything that’s unworn, unwashed and has its tags on. Returns are free for exchanges.\n\nRefunds go back to your original payment method within 5–7 business days of the return reaching us.',
    followUps: ['exchange', 'sale-items', 'human'],
  },
  {
    id: 'exchange',
    question: 'Can I exchange for a different size?',
    keywords: ['exchange', 'swap', 'different size', 'wrong size', 'too big', 'too small', 'doesnt fit', "doesn't fit"],
    answer:
      'Absolutely. Size exchanges are free. Start an exchange from your order email and we’ll ship the new size as soon as the courier scans your return, so you aren’t waiting on us to receive it.',
    followUps: ['size-tees', 'returns'],
  },
  {
    id: 'sale-items',
    question: 'Can I return limited or archive pieces?',
    keywords: ['limited', 'archive', 'final sale', 'sale item', 'discounted'],
    answer:
      'Limited and archive pieces follow the same 14-day return policy. The only exceptions are items marked FINAL SALE on the product page.',
    followUps: ['returns', 'restock'],
  },
  {
    id: 'size-tees',
    question: 'How do your tees fit?',
    keywords: ['fit', 'size', 'sizing', 'oversized', 'boxy', 'what size', 'true to size', 'size guide', 'measurement'],
    answer:
      'Our tees are cut oversized and boxy, with dropped shoulders.\n\n• Want the intended relaxed look? Take your usual size.\n• Prefer a closer fit? Size down one.\n\nEvery product has a SIZE GUIDE with exact garment measurements in cm.',
    followUps: ['size-bottoms', 'size-shoes', 'exchange'],
  },
  {
    id: 'size-bottoms',
    question: 'How do trousers and pants fit?',
    keywords: ['waist', 'trouser size', 'pant size', 'inseam', 'length', 'bottoms fit', 'jeans size', 'denim size'],
    answer:
      'Bottoms are sized by waist in inches (28–36) with a full-length, wide-leg cut. They fit true to your usual jeans size. If you’re between sizes, size up: the waistbands are designed to sit relaxed.',
    followUps: ['size-tees', 'size-shoes', 'exchange'],
  },
  {
    id: 'size-shoes',
    question: 'Do your shoes run true to size?',
    keywords: ['shoe size', 'shoes fit', 'sneaker size', 'eu size', 'us size', 'uk size', 'half size', 'wide feet', 'footwear size'],
    answer:
      'Footwear is in EU sizes (39–45) and runs true to size. If you’re a half size, or have wide feet, go up to the next whole size. As a rough guide, EU 42 ≈ US 9 ≈ UK 8.',
    followUps: ['size-tees', 'exchange', 'care'],
  },
  {
    id: 'materials',
    question: 'What are your clothes made of?',
    keywords: ['material', 'fabric', 'cotton', 'gsm', 'made of', 'quality', 'wool', 'leather', 'where are they made', 'manufactur'],
    answer:
      'We work with custom-milled 300–340 GSM organic cotton jersey, Italian wool blends and full-grain leather. Everything is produced in small batches by family-run ateliers in Portugal and northern Italy.',
    followUps: ['care', 'sustainability', 'size-tees'],
  },
  {
    id: 'care',
    question: 'How do I care for my pieces?',
    keywords: ['wash', 'care', 'dry', 'iron', 'shrink', 'clean', 'laundry', 'fade'],
    answer:
      'To keep your pieces at their best:\n\n• Wash cold (30°C), inside out, with similar colours.\n• Don’t tumble dry; dry flat to keep the shape.\n• Iron on the reverse, and never over prints.\n\nOur jersey is pre-shrunk, so expect less than 2% change.',
    followUps: ['materials', 'returns'],
  },
  {
    id: 'sustainability',
    question: 'Is the brand sustainable?',
    keywords: ['sustainab', 'organic', 'eco', 'ethical', 'environment', 'planet', 'green'],
    answer:
      'We make fewer, better things. That means organic cotton, small runs to avoid overproduction, plastic-free packaging, and makers we know personally in Portugal and Italy.',
    followUps: ['materials', 'care'],
  },
  {
    id: 'payment',
    question: 'What payment methods do you accept?',
    keywords: ['pay', 'payment', 'card', 'visa', 'mastercard', 'amex', 'paypal', 'apple pay', 'google pay', 'upi', 'klarna', 'installment', 'cod', 'cash on delivery'],
    answer:
      'We accept Visa, Mastercard, Amex, PayPal, Apple Pay and Google Pay. Klarna lets you split eligible orders into 3 interest-free payments. All payments are encrypted and processed securely.',
    followUps: ['currency', 'discount', 'free-shipping'],
  },
  {
    id: 'currency',
    question: 'Can I shop in my currency?',
    keywords: ['currency', 'inr', 'usd', 'eur', 'gbp', 'rupee', 'dollar', 'euro', 'pound', 'convert'],
    answer:
      'Yes. Switch between USD, EUR, GBP and INR using the currency selector in the menu, and prices across the site update instantly.',
    followUps: ['international', 'payment'],
  },
  {
    id: 'discount',
    question: 'Do you have any discount codes?',
    keywords: ['discount', 'coupon', 'promo', 'code', 'offer', 'sale', 'deal', 'cheaper'],
    answer:
      'We don’t run constant sales, but members get early access to every drop. Join PRIVATE ACCESS with your email at the bottom of the page to hear first.',
    followUps: ['restock', 'gift'],
  },
  {
    id: 'restock',
    question: 'Will sold-out items be restocked?',
    keywords: ['restock', 'sold out', 'out of stock', 'back in stock', 'come back', 'notify'],
    answer:
      'Core pieces are restocked every season. Limited and archive runs usually aren’t, so when they’re gone, they’re gone. Members of PRIVATE ACCESS hear first when anything returns.',
    followUps: ['discount', 'sale-items'],
  },
  {
    id: 'gift',
    question: 'Do you offer gift wrapping or gift cards?',
    keywords: ['gift', 'wrap', 'present', 'gift card', 'voucher', 'birthday'],
    answer:
      'Every order arrives in our signature box, which is gift-ready by default. Add a gift note at checkout and we’ll leave prices off the packing slip. Digital gift cards are available from $50 to $1,000.',
    followUps: ['shipping-time', 'exchange'],
  },
  {
    id: 'stores',
    question: 'Do you have physical stores?',
    keywords: ['store', 'shop location', 'physical', 'visit', 'address', 'studio', 'showroom', 'milan', 'tokyo', 'new york', 'near me', 'try on'],
    answer:
      'You can visit our studios:\n\n• MILAN: Via Solferino 18, 20121 Milano\n• TOKYO: 5-7-21 Minami-Aoyama, Minato-ku\n• NEW YORK: 112 Mercer St, SoHo, NY 10012\n\nAll three are open Tuesday to Sunday, 11:00–19:00.',
    followUps: ['about', 'human'],
  },
  {
    id: 'about',
    question: 'Tell me about the brand',
    keywords: ['about', 'brand', 'who are you', 'founded', 'story', 'kinetic atelier'],
    answer:
      'Kinetic Atelier was founded between Milan and Tokyo. We approach streetwear like architecture: heavyweight fabrics, precise proportions and silhouettes designed to hold their shape for years.',
    followUps: ['materials', 'stores', 'sustainability'],
  },
  {
    // Not offered as a suggestion: only found by visitors curious enough to ask.
    id: 'is-this-real',
    question: 'Is this a real store?',
    keywords: ['real store', 'is this real', 'are you real', 'fake', 'demo', 'legit', 'scam', 'who built', 'who made this', 'who designed', 'built this', 'made this site'],
    answer:
      'Good eye. Kinetic Atelier is a concept store, designed and built by SynexAI to show what a modern online store can do. The clothes are imaginary, but everything you’re using (including me) is real and ready for a real brand.\n\nIf you’d like one like it, visit synexai.in.',
    followUps: ['about', 'size-tees'],
  },
  {
    id: 'human',
    question: 'Talk to a person',
    keywords: ['human', 'person', 'agent', 'contact', 'support', 'speak', 'talk to', 'call', 'phone', 'email you', 'customer service', 'help me'],
    answer: '',
    followUps: [],
  },
];

/** Shown when the chat first opens. */
export const STARTER_QUESTIONS = ['size-tees', 'shipping-time', 'returns', 'international'];

/** Shopping prompts offered alongside FAQs. */
export const SHOPPING_PROMPTS = ['Show me new drops', 'Tees under $130', 'What’s selling fast?'];
