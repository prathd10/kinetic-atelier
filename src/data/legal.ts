export interface LegalSection {
  id: string;
  heading: string;
  /** Paragraphs. A paragraph starting with "• " renders as a bullet. */
  body: string[];
}

export interface LegalDoc {
  title: string;
  updated: string;
  intro: string;
  sections: LegalSection[];
}

const CONTACT = 'Kinetic Atelier S.r.l., Via Solferino 18, 20121 Milano, Italy · privacy@kineticatelier.studio';

export const PRIVACY: LegalDoc = {
  title: 'Privacy Policy',
  updated: '1 December 2026',
  intro:
    'Your privacy matters to us. This policy explains what personal data we collect when you visit our website or shop with us, why we collect it, and the choices you have.',
  sections: [
    {
      id: 'who-we-are',
      heading: 'Who we are',
      body: [
        `Kinetic Atelier S.r.l. (“Kinetic Atelier”, “we”, “us”) is the data controller responsible for your personal data. You can reach us at: ${CONTACT}.`,
      ],
    },
    {
      id: 'what-we-collect',
      heading: 'Information we collect',
      body: [
        'We collect information you give us directly, and some information automatically when you use our website:',
        '• Contact details, such as your name, email address, phone number and delivery address.',
        '• Order information, such as the products you buy, sizes, and order history.',
        '• Payment information, which is processed securely by our payment providers. We never store full card numbers.',
        '• Messages you send us through our contact form, email or chat assistant.',
        '• Device and usage data, such as browser type, pages visited and approximate location derived from your IP address.',
      ],
    },
    {
      id: 'how-we-use',
      heading: 'How we use your information',
      body: [
        '• To process and deliver your orders, including returns and exchanges.',
        '• To answer your questions and provide customer support.',
        '• To send you updates about new collections, but only if you have opted in. You can unsubscribe at any time.',
        '• To improve our website, products and services.',
        '• To prevent fraud and meet our legal obligations.',
        'We rely on the following legal bases: performance of a contract, your consent, our legitimate interests, and compliance with legal obligations.',
      ],
    },
    {
      id: 'cookies',
      heading: 'Cookies',
      body: [
        'We use essential cookies to keep the site working (for example, remembering your bag and currency). With your consent, we also use analytics cookies to understand how the site is used. You can change your cookie preferences in your browser at any time.',
      ],
    },
    {
      id: 'sharing',
      heading: 'Sharing your information',
      body: [
        'We never sell your personal data. We share it only with trusted partners who help us run our business, under strict data processing agreements:',
        '• Payment processors, to take payments securely.',
        '• Courier and logistics partners, to deliver your orders.',
        '• Hosting, email and customer-support providers.',
        '• Authorities, where required by law.',
      ],
    },
    {
      id: 'transfers',
      heading: 'International transfers',
      body: [
        'Because we operate studios in Italy, Japan and the United States, your data may be processed outside your country. Where data leaves the European Economic Area, we protect it with Standard Contractual Clauses or equivalent safeguards.',
      ],
    },
    {
      id: 'retention',
      heading: 'How long we keep it',
      body: [
        'We keep order records for as long as required by tax and accounting law (generally 10 years in Italy). Marketing preferences are kept until you unsubscribe. Support messages are deleted after 24 months.',
      ],
    },
    {
      id: 'rights',
      heading: 'Your rights',
      body: [
        'Depending on where you live, you have the right to:',
        '• Access the personal data we hold about you.',
        '• Correct inaccurate data, or ask us to delete it.',
        '• Object to or restrict certain processing.',
        '• Receive your data in a portable format.',
        '• Withdraw consent at any time.',
        '• Lodge a complaint with your local data protection authority (in Italy, the Garante per la protezione dei dati personali).',
        'To exercise any of these rights, email privacy@kineticatelier.studio. We respond within 30 days.',
      ],
    },
    {
      id: 'security',
      heading: 'Security',
      body: [
        'We use encryption in transit (TLS), access controls and regular reviews to protect your data. No system is completely secure, but we work hard to keep your information safe.',
      ],
    },
    {
      id: 'children',
      heading: 'Children',
      body: ['Our website is not intended for children under 16, and we do not knowingly collect their data.'],
    },
    {
      id: 'changes',
      heading: 'Changes to this policy',
      body: [
        'We may update this policy from time to time. When we make significant changes, we will notify you by email or with a notice on our website.',
      ],
    },
  ],
};

export const TERMS: LegalDoc = {
  title: 'Terms & Conditions',
  updated: '1 December 2026',
  intro:
    'These terms apply to your use of our website and to any purchase you make from us. Please read them carefully. By placing an order, you agree to them.',
  sections: [
    {
      id: 'about',
      heading: 'About us',
      body: [`This website is operated by Kinetic Atelier S.r.l., registered in Italy. Contact: ${CONTACT.replace('privacy@', 'care@')}.`],
    },
    {
      id: 'orders',
      heading: 'Placing an order',
      body: [
        'When you place an order, you will receive an email confirming that we have received it. This is not yet an acceptance. A contract is formed when we send a second email confirming that your order has been dispatched.',
        'We may decline an order, for example if an item is out of stock, if there is a pricing error, or if we suspect fraud. If this happens, you will be refunded in full.',
      ],
    },
    {
      id: 'pricing',
      heading: 'Prices & currency',
      body: [
        'Prices are shown in your selected currency and include VAT where applicable. For orders to the EU, UK and US, duties are included. For other destinations, any import duties are shown at checkout.',
        'Currency conversions are indicative. Your card issuer may apply its own exchange rate.',
      ],
    },
    {
      id: 'payment',
      heading: 'Payment',
      body: [
        'We accept major credit and debit cards, PayPal, Apple Pay, Google Pay and Klarna. Payment is taken when you place your order.',
      ],
    },
    {
      id: 'delivery',
      heading: 'Shipping & delivery',
      body: [
        'We aim to dispatch orders within 1–2 business days. Delivery times are estimates and are not guaranteed. Risk in the goods passes to you on delivery.',
        'Express shipping is complimentary on orders over $300 (or the equivalent in your currency).',
      ],
    },
    {
      id: 'returns',
      heading: 'Returns, refunds & exchanges',
      body: [
        'You may return unworn, unwashed items with their original tags within 14 days of delivery. Items marked FINAL SALE cannot be returned unless faulty.',
        'Refunds are issued to your original payment method within 5–7 business days of us receiving your return. This does not affect your statutory rights, including your right to withdraw from a distance contract under EU consumer law.',
      ],
    },
    {
      id: 'products',
      heading: 'Product information',
      body: [
        'We do our best to show our products accurately. Colours may vary slightly depending on your screen, and small variations are a natural part of garment-dyed and handmade pieces.',
      ],
    },
    {
      id: 'ip',
      heading: 'Intellectual property',
      body: [
        'All content on this website, including designs, photography, text and logos, belongs to Kinetic Atelier or its licensors. You may not reproduce it without our written permission.',
      ],
    },
    {
      id: 'use',
      heading: 'Acceptable use',
      body: [
        'You agree not to misuse the website, including by attempting to gain unauthorised access, introducing malicious code, or scraping content for commercial purposes.',
      ],
    },
    {
      id: 'liability',
      heading: 'Limitation of liability',
      body: [
        'Nothing in these terms limits our liability for death or personal injury caused by negligence, for fraud, or for anything that cannot be limited by law. Otherwise, our total liability to you is limited to the price of the products you ordered.',
      ],
    },
    {
      id: 'law',
      heading: 'Governing law',
      body: [
        'These terms are governed by Italian law. If you are a consumer, you also benefit from the mandatory protections of the law of the country where you live, and you may bring proceedings in your local courts.',
      ],
    },
    {
      id: 'changes',
      heading: 'Changes to these terms',
      body: ['We may update these terms from time to time. The version in force when you place your order applies to that order.'],
    },
  ],
};
