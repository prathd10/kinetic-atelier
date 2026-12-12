export type ProductCategory = 'ALL' | 'T-SHIRTS' | 'BOTTOMS' | 'FOOTWEAR';

export type Model3DType = 'tshirt' | 'bottoms' | 'shoe';

export interface ProductColor {
  name: string;
  hex: string;
}

export interface Product {
  id: string;
  code: string;
  name: string;
  category: Exclude<ProductCategory, 'ALL'>;
  price: number;
  tag?: string;
  description: string;
  specs: string[];
  colors: ProductColor[];
  sizes: string[];
  image: string;
  hoverImage: string;
  modelType: Model3DType;
  stockCount: number;
}

export const PRODUCTS: Product[] = [
  // FEATURED GRAPHIC TEE
  {
    id: 'ka-11',
    code: 'KA-11',
    name: 'FOOT-DRAWN ARCHIVE TEE',
    category: 'T-SHIRTS',
    price: 145,
    tag: 'NEW DROP',
    description:
      'Limited-edition heavyweight cobalt blue tee featuring original puff-printed front & back artwork.',
    specs: ['340 GSM Heavy Jersey', '100% Organic Cotton', 'Front & Back Puff Print', 'Oversized Boxy Fit'],
    colors: [
      { name: 'Cobalt Blue', hex: '#1245A8' },
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    image: '/models/tshirt-front.jpg',
    hoverImage: '/models/tshirt-back.jpg',
    modelType: 'tshirt',
    stockCount: 4,
  },

  // 5 T-SHIRTS
  {
    id: 'ka-01',
    code: 'KA-01',
    name: 'HEAVYWEIGHT BOXY TEE',
    category: 'T-SHIRTS',
    price: 115,
    tag: 'NEW DROP',
    description:
      '320GSM combed organic cotton jersey with dropped shoulders and a structured raw-edge collar.',
    specs: ['320 GSM Heavy Jersey', '100% Organic Cotton', 'Dropped Shoulder Fit', 'Garment Dyed'],
    colors: [
      { name: 'Obsidian', hex: '#141414' },
      { name: 'Chalk', hex: '#ECEBE6' },
      { name: 'Sage Mist', hex: '#B8C4B8' },
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    image: 'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?auto=format&fit=crop&w=1000&q=85',
    hoverImage: 'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?auto=format&fit=crop&w=1000&q=85',
    modelType: 'tshirt',
    stockCount: 7,
  },
  {
    id: 'ka-02',
    code: 'KA-02',
    name: 'MONOGRAPH OVERSIZED TEE',
    category: 'T-SHIRTS',
    price: 125,
    tag: 'BESTSELLER',
    description:
      'Architectural boxy silhouette featuring tonal puff-print typography on the back yoke.',
    specs: ['300 GSM Loopback', 'Puff-Print Back Graphic', 'Ribbed Mock Neck', 'Pre-Shrunk'],
    colors: [
      { name: 'Chalk', hex: '#F2F0EB' },
      { name: 'Dusty Lilac', hex: '#C8BFE7' },
      { name: 'Graphite', hex: '#2D2D30' },
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    image: 'https://images.unsplash.com/photo-1576566588028-4147f3842f27?auto=format&fit=crop&w=1000&q=85',
    hoverImage: 'https://images.unsplash.com/photo-1576566588028-4147f3842f27?auto=format&fit=crop&w=1000&q=85',
    modelType: 'tshirt',
    stockCount: 4,
  },
  {
    id: 'ka-03',
    code: 'KA-03',
    name: 'ACID WASH STUDIO TEE',
    category: 'T-SHIRTS',
    price: 135,
    tag: 'LIMITED',
    description:
      'Enzyme-washed vintage finish with reinforced twin-needle seams and a relaxed drape.',
    specs: ['340 GSM Vintage Wash', 'Enzyme Treated', 'Reinforced Collar', 'Relaxed Drape'],
    colors: [
      { name: 'Concrete', hex: '#7A7D80' },
      { name: 'Washed Rose', hex: '#D8B4B8' },
      { name: 'Charcoal', hex: '#1E1E1E' },
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    image: 'https://images.unsplash.com/photo-1562157873-818bc0726f68?auto=format&fit=crop&w=1000&q=85',
    hoverImage: 'https://images.unsplash.com/photo-1562157873-818bc0726f68?auto=format&fit=crop&w=1000&q=85',
    modelType: 'tshirt',
    stockCount: 3,
  },
  {
    id: 'ka-04',
    code: 'KA-04',
    name: 'MINIMALIST SEAM TEE',
    category: 'T-SHIRTS',
    price: 110,
    description:
      'Clean-cut torso with exposed overlock shoulder seams and zero external branding.',
    specs: ['280 GSM Compact Knit', 'Exposed Overlock Seams', 'Boxy Cropped Length', 'Made in Portugal'],
    colors: [
      { name: 'Bone', hex: '#E5E0D8' },
      { name: 'Slate Blue', hex: '#94A3B8' },
      { name: 'Pitch', hex: '#0D0D0D' },
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=1000&q=85',
    hoverImage: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=1000&q=85',
    modelType: 'tshirt',
    stockCount: 12,
  },
  {
    id: 'ka-05',
    code: 'KA-05',
    name: 'PASTEL ARCHIVE TEE',
    category: 'T-SHIRTS',
    price: 120,
    tag: 'NEW DROP',
    description:
      'Soft-touch pigment-dyed jersey in seasonal pastel tones with a structured 1-inch collar.',
    specs: ['310 GSM Pigment Dyed', '1-Inch Rib Collar', 'Breathable Weave', 'Unisex Cut'],
    colors: [
      { name: 'Buttercream', hex: '#F3E5AB' },
      { name: 'Powder Blue', hex: '#B4C8DC' },
      { name: 'Onyx', hex: '#161616' },
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    image: 'https://images.unsplash.com/photo-1503341504253-dff4815485f1?auto=format&fit=crop&w=1000&q=85',
    hoverImage: 'https://images.unsplash.com/photo-1503341504253-dff4815485f1?auto=format&fit=crop&w=1000&q=85',
    modelType: 'tshirt',
    stockCount: 9,
  },

  // 3 BOTTOMS
  {
    id: 'ka-06',
    code: 'KA-06',
    name: 'WIDE-LEG PLEATED TROUSER',
    category: 'BOTTOMS',
    price: 240,
    tag: 'BESTSELLER',
    description:
      'Double-pleated tailored wool-blend trouser with a fluid wide-leg drape and concealed hook closure.',
    specs: ['Italian Wool Blend', 'Double Front Pleats', 'Full-Length Wide Cut', 'Cupro Half-Lining'],
    colors: [
      { name: 'Obsidian', hex: '#121212' },
      { name: 'Taupe', hex: '#B8ADA1' },
      { name: 'Ash', hex: '#52525B' },
    ],
    sizes: ['28', '30', '32', '34', '36'],
    image: 'https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?auto=format&fit=crop&w=1000&q=85',
    hoverImage: 'https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?auto=format&fit=crop&w=1000&q=85',
    modelType: 'bottoms',
    stockCount: 5,
  },
  {
    id: 'ka-07',
    code: 'KA-07',
    name: 'TECHNICAL CARGO PANT',
    category: 'BOTTOMS',
    price: 265,
    tag: 'LIMITED',
    description:
      'Water-repellent Japanese nylon twill with articulated knees, gusseted pockets, and hem toggles.',
    specs: ['Japanese Nylon Twill', 'DWR Water-Repellent', 'Articulated Knee Darts', 'Adjustable Hem'],
    colors: [
      { name: 'Olive Drab', hex: '#4B5340' },
      { name: 'Stealth Black', hex: '#141414' },
      { name: 'Sandstone', hex: '#D6CFC2' },
    ],
    sizes: ['28', '30', '32', '34'],
    image: 'https://images.unsplash.com/photo-1552902865-b72c031ac5ea?auto=format&fit=crop&w=1000&q=85',
    hoverImage: 'https://images.unsplash.com/photo-1552902865-b72c031ac5ea?auto=format&fit=crop&w=1000&q=85',
    modelType: 'bottoms',
    stockCount: 3,
  },
  {
    id: 'ka-08',
    code: 'KA-08',
    name: 'RAW SELVEDGE DENIM',
    category: 'BOTTOMS',
    price: 230,
    description:
      '14oz Japanese selvedge denim in a straight-relaxed block with matte black hardware.',
    specs: ['14oz Selvedge Denim', 'Straight Relaxed Fit', 'Matte Black Rivets', 'Chain-Stitched Hem'],
    colors: [
      { name: 'Raw Indigo', hex: '#1E293B' },
      { name: 'Washed Grey', hex: '#64748B' },
    ],
    sizes: ['28', '30', '32', '34', '36'],
    image: 'https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&w=1000&q=85',
    hoverImage: 'https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&w=1000&q=85',
    modelType: 'bottoms',
    stockCount: 8,
  },

  // 2 FOOTWEAR
  {
    id: 'ka-09',
    code: 'KA-09',
    name: 'MONOLITH LEATHER RUNNER',
    category: 'FOOTWEAR',
    price: 380,
    tag: 'NEW DROP',
    description:
      'Sculpted Vibram-inspired lug sole paired with full-grain Italian calfskin and tonal suede panels.',
    specs: ['Full-Grain Calfskin', 'Custom Sculpted Outsole', 'Calfskin Lining', 'Handcrafted in Italy'],
    colors: [
      { name: 'Triple Black', hex: '#111111' },
      { name: 'Chalk / Gum', hex: '#EAE6DF' },
      { name: 'Sage / Cream', hex: '#A3B1A3' },
    ],
    sizes: ['40', '41', '42', '43', '44', '45'],
    image: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=1000&q=85',
    hoverImage: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=1000&q=85',
    modelType: 'shoe',
    stockCount: 4,
  },
  {
    id: 'ka-10',
    code: 'KA-10',
    name: 'ATELIER LOW-TOP SNEAKER',
    category: 'FOOTWEAR',
    price: 340,
    tag: 'ARCHIVE',
    description:
      'Minimalist court silhouette with an elevated 38mm cupsole and debossed heel tab.',
    specs: ['Nappa Leather Upper', '38mm Margom-Style Sole', 'Waxed Cotton Laces', 'Memory Foam Insole'],
    colors: [
      { name: 'Pure Chalk', hex: '#F4F4F0' },
      { name: 'Dusty Rose', hex: '#D4A5A5' },
      { name: 'Obsidian', hex: '#141414' },
    ],
    sizes: ['39', '40', '41', '42', '43', '44'],
    image: 'https://images.unsplash.com/photo-1560769629-975ec94e6a86?auto=format&fit=crop&w=1000&q=85',
    hoverImage: 'https://images.unsplash.com/photo-1560769629-975ec94e6a86?auto=format&fit=crop&w=1000&q=85',
    modelType: 'shoe',
    stockCount: 6,
  },
  {
    id: 'ka-12',
    code: 'KA-12',
    name: 'DISTRESSED JERSEY TEE',
    category: 'T-SHIRTS',
    price: 130,
    description:
      'Sun-faded 320GSM cotton jersey with subtle hand-finished collar distressing and boxy drape.',
    specs: ['320 GSM Sun-Faded Jersey', '100% Organic Cotton', 'Hand-Finished Collar', 'Relaxed Fit'],
    colors: [
      { name: 'Washed Charcoal', hex: '#2B2B2B' },
      { name: 'Chalk', hex: '#ECEBE6' },
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    image: 'https://images.unsplash.com/photo-1529374255404-311a2a4f1fd9?auto=format&fit=crop&w=1000&q=85',
    hoverImage: 'https://images.unsplash.com/photo-1529374255404-311a2a4f1fd9?auto=format&fit=crop&w=1000&q=85',
    modelType: 'tshirt',
    stockCount: 7,
  },
  {
    id: 'ka-13',
    code: 'KA-13',
    name: 'MOCK NECK STUDIO TEE',
    category: 'T-SHIRTS',
    price: 125,
    description:
      'Structured high-rib mock neck tee cut from compact interlock cotton with clean architectural shoulders.',
    specs: ['310 GSM Interlock', 'High-Rib Mock Neck', 'Structured Shoulder', 'Pre-Shrunk'],
    colors: [
      { name: 'Obsidian', hex: '#141414' },
      { name: 'Sage Mist', hex: '#B8C4B8' },
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    image: 'https://images.unsplash.com/photo-1581655353564-df123a1eb820?auto=format&fit=crop&w=1000&q=85',
    hoverImage: 'https://images.unsplash.com/photo-1581655353564-df123a1eb820?auto=format&fit=crop&w=1000&q=85',
    modelType: 'tshirt',
    stockCount: 10,
  },
  {
    id: 'ka-14',
    code: 'KA-14',
    name: 'RELAXED LINEN TROUSER',
    category: 'BOTTOMS',
    price: 225,
    description:
      'Breathable heavyweight Belgian linen-cotton trouser with an elasticated interior drawcord.',
    specs: ['Belgian Linen Blend', 'Interior Drawcord', 'Straight Wide Leg', 'Horn Buttons'],
    colors: [
      { name: 'Sandstone', hex: '#D6CFC2' },
      { name: 'Obsidian', hex: '#141414' },
    ],
    sizes: ['28', '30', '32', '34', '36'],
    image: 'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?auto=format&fit=crop&w=1000&q=85',
    hoverImage: 'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?auto=format&fit=crop&w=1000&q=85',
    modelType: 'bottoms',
    stockCount: 6,
  },
  {
    id: 'ka-15',
    code: 'KA-15',
    name: 'UTILITY PARACHUTE PANT',
    category: 'BOTTOMS',
    price: 250,
    description:
      'Lightweight crisp poplin parachute pant with knee pleats and concealed zip welt pockets.',
    specs: ['Japanese Cotton Poplin', 'Knee Pleat Volume', 'Concealed Zip Pockets', 'Toggle Hem'],
    colors: [
      { name: 'Slate', hex: '#475569' },
      { name: 'Chalk', hex: '#ECEBE6' },
    ],
    sizes: ['28', '30', '32', '34'],
    image: 'https://images.unsplash.com/photo-1517438476312-10d79c077509?auto=format&fit=crop&w=1000&q=85',
    hoverImage: 'https://images.unsplash.com/photo-1517438476312-10d79c077509?auto=format&fit=crop&w=1000&q=85',
    modelType: 'bottoms',
    stockCount: 5,
  },
  {
    id: 'ka-16',
    code: 'KA-16',
    name: 'SUEDE COURT TRAINER',
    category: 'FOOTWEAR',
    price: 360,
    description:
      'Low-profile Italian suede trainer set on a tonal vulcanized rubber sole with calfskin lining.',
    specs: ['Italian Calf Suede', 'Vulcanized Rubber Sole', 'Calfskin Lining', 'Made in Italy'],
    colors: [
      { name: 'Taupe', hex: '#B8ADA1' },
      { name: 'Charcoal', hex: '#262626' },
    ],
    sizes: ['40', '41', '42', '43', '44'],
    image: 'https://images.unsplash.com/photo-1600185365926-3a2ce3cdb9eb?auto=format&fit=crop&w=1000&q=85',
    hoverImage: 'https://images.unsplash.com/photo-1600185365926-3a2ce3cdb9eb?auto=format&fit=crop&w=1000&q=85',
    modelType: 'shoe',
    stockCount: 4,
  },
];
