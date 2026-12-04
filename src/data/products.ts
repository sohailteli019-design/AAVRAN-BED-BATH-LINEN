export type ProductCategory =
  | 'Bedsheets'
  | 'Bath Towels'
  | 'Bath Mats'
  | 'Cushions'
  | 'Dohars & Comforters'
  | 'Pillow Covers'
  | 'Bathrobes & Spa'
  | 'Diwan Sets'
  | 'Headboards'
  | 'Sofas'
  | 'Mattresses'
  | 'Curtains';

export interface Product {
  id: number;
  brand: string;
  title: string;
  category: ProductCategory;
  size: string;
  fabric: string;
  price?: number;
  oldPrice?: number;
  image: string;
  tag?: string;
}

export interface CollectionPhoto {
  src: string;
  caption: string;
}

export interface CollectionItem {
  id: ProductCategory;
  title: string;
  subtitle: string;
  image: string;
  gallery: CollectionPhoto[];
}

export const HERO_IMAGE = '/src/assets/images/hero_bedroom_linen_1796368196551.jpg';
export const SHOWROOM_IMAGE = '/src/assets/images/showroom_interior_about_1796368197793.jpg';

export const COLLECTIONS: CollectionItem[] = [
  {
    id: 'Headboards',
    title: 'Headboards',
    subtitle: 'Upholstered & Cane',
    image: '/src/assets/images/collection_headboard_tufted_1796368670571.jpg',
    gallery: [
      {
        src: '/src/assets/images/collection_headboard_tufted_1796368670571.jpg',
        caption: 'Channel-Tufted Oatmeal Linen Upholstered Headboard',
      },
      {
        src: '/src/assets/images/headboard_wingback_velvet_1796369053020.jpg',
        caption: 'Curved Camel Wingback Tufted Headboard with Piped Trim',
      },
      {
        src: '/src/assets/images/headboard_walnut_panel_1796369053914.jpg',
        caption: 'Fluted Walnut Wall Panel with Upholstered Backrest',
      },
      {
        src: '/src/assets/images/collection_headboard_cane_1796368669297.jpg',
        caption: 'Solid Teak & Handwoven Rattan Cane King Headboard',
      },
      {
        src: '/src/assets/images/hero_bedroom_linen_1796368196551.jpg',
        caption: 'Warm Timber & Cane Master Suite Headboard',
      },
      {
        src: '/src/assets/images/cushions_bedding_accent_1796368197399.jpg',
        caption: 'Minimal Solid Oak Bedroom Headboard with Cushion Shams',
      },
      {
        src: '/src/assets/images/collection_dohars_comforters_1796368470012.jpg',
        caption: 'Arched Cane Headboard with Botanical Cotton Bedding',
      },
      {
        src: '/src/assets/images/collection_mattress_plush_1796368672004.jpg',
        caption: 'Low-Profile Timber Slatted Headboard Frame',
      },
      {
        src: '/src/assets/images/mattress_memory_foam_1796369056223.jpg',
        caption: 'Natural Oak Minimalist Platform Bedstead',
      },
    ],
  },
  {
    id: 'Sofas',
    title: 'Sofas',
    subtitle: 'Upholstery & Covers',
    image: '/src/assets/images/collection_sofa_linen_1796368670364.jpg',
    gallery: [
      {
        src: '/src/assets/images/collection_sofa_linen_1796368670364.jpg',
        caption: 'Tailored Warm Sand Linen Three-Seater Sofa',
      },
      {
        src: '/src/assets/images/sofa_sectional_modular_1796369054601.jpg',
        caption: 'Spacious Oatmeal Bouclé L-Shaped Modular Sectional Sofa',
      },
      {
        src: '/src/assets/images/sofa_chesterfield_wood_1796369054838.jpg',
        caption: 'Solid Teakwood Frame Tufted Cotton 3-Seater Sofa',
      },
      {
        src: '/src/assets/images/collection_sofa_velvet_1796368669622.jpg',
        caption: 'Deep Sage Olive Fabric Sofa with Quilted Protector Cover',
      },
      {
        src: '/src/assets/images/collection_diwan_sets_1796368469975.jpg',
        caption: 'Handloom Woven Daybed Sofa & Bolster Ensemble',
      },
      {
        src: '/src/assets/images/curtains_textured_drape_1796369054976.jpg',
        caption: 'Custom Upholstered Window Bench Sofa & Lounge Chair',
      },
      {
        src: '/src/assets/images/showroom_interior_about_1796368197793.jpg',
        caption: 'Boutique Lounge Armchair & Textured Throws',
      },
      {
        src: '/src/assets/images/collection_curtains_sheer_1796368672078.jpg',
        caption: 'Teak Accent Lounge Chair beside Linen Drapery',
      },
      {
        src: '/src/assets/images/headboard_wingback_velvet_1796369053020.jpg',
        caption: 'Bouclé Barrel Accent Chair in Bedroom Seating Corner',
      },
    ],
  },
  {
    id: 'Mattresses',
    title: 'Mattresses',
    subtitle: 'Orthopedic & Toppers',
    image: '/src/assets/images/collection_mattress_plush_1796368672004.jpg',
    gallery: [
      {
        src: '/src/assets/images/collection_mattress_plush_1796368672004.jpg',
        caption: 'Quilted Pillow-Top Orthopedic Mattress & Fitted Protector',
      },
      {
        src: '/src/assets/images/mattress_memory_foam_1796369056223.jpg',
        caption: '10-Inch Multi-Layer Memory Foam & Latex Mattress',
      },
      {
        src: '/src/assets/images/hero_bedroom_linen_1796368196551.jpg',
        caption: 'King Size Support Mattress Dressed in Pure Cotton',
      },
      {
        src: '/src/assets/images/collection_dohars_comforters_1796368470012.jpg',
        caption: 'Layered Comfort Mattress with Breathable Quilts',
      },
      {
        src: '/src/assets/images/bedsheet_pastel_cotton_1796368197235.jpg',
        caption: 'Deep-Pocket Fitted Mattress Sheets & Protectors',
      },
      {
        src: '/src/assets/images/collection_headboard_tufted_1796368670571.jpg',
        caption: 'Plush Master Mattress with Sateen Bedding Layers',
      },
      {
        src: '/src/assets/images/collection_headboard_cane_1796368669297.jpg',
        caption: 'Breathable Firm Coir & Cotton King Mattress Setup',
      },
      {
        src: '/src/assets/images/collection_floral_bedsheet_1796368470851.jpg',
        caption: 'Full King Size Mattress Fit with Block-Print Sheet',
      },
      {
        src: '/src/assets/images/headboard_walnut_panel_1796369053914.jpg',
        caption: 'Hotel-Grade Pocket Spring Mattress Ensemble',
      },
    ],
  },
  {
    id: 'Curtains',
    title: 'Curtains',
    subtitle: 'Blackout & Sheer Drapes',
    image: '/src/assets/images/collection_curtains_sheer_1796368672078.jpg',
    gallery: [
      {
        src: '/src/assets/images/collection_curtains_sheer_1796368672078.jpg',
        caption: 'Pleated Linen Blackout & Ivory Sheer Layered Curtains',
      },
      {
        src: '/src/assets/images/curtains_textured_drape_1796369054976.jpg',
        caption: 'Pinch-Pleated Sage Olive Linen & Sheer Window Drapes',
      },
      {
        src: '/src/assets/images/sofa_sectional_modular_1796369054601.jpg',
        caption: 'Full-Wall Ivory Sheer Curtains for Living Room Windows',
      },
      {
        src: '/src/assets/images/collection_sofa_linen_1796368670364.jpg',
        caption: 'Airy Floor-to-Ceiling Living Room Sheer Drapes',
      },
      {
        src: '/src/assets/images/collection_headboard_tufted_1796368670571.jpg',
        caption: 'Soft Neutral Linen Bedroom Window Curtains',
      },
      {
        src: '/src/assets/images/headboard_walnut_panel_1796369053914.jpg',
        caption: 'Floor-Length Balcony Sliding Door Linen Curtains',
      },
      {
        src: '/src/assets/images/headboard_wingback_velvet_1796369053020.jpg',
        caption: 'Double-Rod Sheer & Heavy Oatmeal Drapery Panels',
      },
      {
        src: '/src/assets/images/sofa_chesterfield_wood_1796369054838.jpg',
        caption: 'Translucent Light-Filtering Cotton Balcony Curtains',
      },
      {
        src: '/src/assets/images/hero_bedroom_linen_1796368196551.jpg',
        caption: 'Sun-Filtered Cotton & Linen Balcony Curtains',
      },
    ],
  },
  {
    id: 'Bedsheets',
    title: 'Bedsheets',
    subtitle: 'King · Queen · Double',
    image: '/src/assets/images/bedsheet_pastel_cotton_1796368197235.jpg',
    gallery: [
      {
        src: '/src/assets/images/bedsheet_pastel_cotton_1796368197235.jpg',
        caption: 'Pastel Sage & Botanical Folded Cotton Sets',
      },
      {
        src: '/src/assets/images/collection_floral_bedsheet_1796368470851.jpg',
        caption: 'Hand-Block Botanical Vine King Bedsheet',
      },
      {
        src: '/src/assets/images/hero_bedroom_linen_1796368196551.jpg',
        caption: 'Ivory & Warm Sand Layered Master Bedding',
      },
      {
        src: '/src/assets/images/collection_headboard_cane_1796368669297.jpg',
        caption: 'Earthy Combed Linen King Sheet Ensemble',
      },
    ],
  },
  {
    id: 'Bath Towels',
    title: 'Bath Towels',
    subtitle: 'Soft & Absorbent',
    image: '/src/assets/images/bath_towels_plush_1796368196842.jpg',
    gallery: [
      {
        src: '/src/assets/images/bath_towels_plush_1796368196842.jpg',
        caption: 'Plush 100% Cotton Rolled Spa Towels',
      },
      {
        src: '/src/assets/images/collection_towel_gift_set_1796368472113.jpg',
        caption: 'Curated Bath, Hand & Face Towel Gift Box',
      },
      {
        src: '/src/assets/images/collection_bathrobes_spa_1796368470762.jpg',
        caption: 'Waffle & Terry Coordinated Hand Towels',
      },
    ],
  },
  {
    id: 'Bath Mats',
    title: 'Bath Mats',
    subtitle: 'Anti-skid & Soft',
    image: '/src/assets/images/bath_mat_minimal_1796368197055.jpg',
    gallery: [
      {
        src: '/src/assets/images/bath_mat_minimal_1796368197055.jpg',
        caption: 'Tufted Cotton Anti-Skid Stone Bath Mat',
      },
      {
        src: '/src/assets/images/bath_towels_plush_1796368196842.jpg',
        caption: 'Coordinated Bath Linen Textures',
      },
      {
        src: '/src/assets/images/collection_bathrobes_spa_1796368470762.jpg',
        caption: 'Spa Bathroom Ensemble & Rugs',
      },
    ],
  },
  {
    id: 'Cushions',
    title: 'Cushions',
    subtitle: 'Decorative & Soft',
    image: '/src/assets/images/cushions_bedding_accent_1796368197399.jpg',
    gallery: [
      {
        src: '/src/assets/images/cushions_bedding_accent_1796368197399.jpg',
        caption: 'Woven Geometric & Linen Accent Cushions',
      },
      {
        src: '/src/assets/images/collection_sofa_velvet_1796368669622.jpg',
        caption: 'Embroidered Living Room Throw Cushions',
      },
      {
        src: '/src/assets/images/collection_diwan_sets_1796368469975.jpg',
        caption: 'Coordinated Cushion & Daybed Styling',
      },
    ],
  },
  {
    id: 'Dohars & Comforters',
    title: 'Dohars & Comforters',
    subtitle: 'All-Season AC Quilts',
    image: '/src/assets/images/collection_dohars_comforters_1796368470012.jpg',
    gallery: [
      {
        src: '/src/assets/images/collection_dohars_comforters_1796368470012.jpg',
        caption: 'Reversible Botanical Cotton Dohars & Quilts',
      },
      {
        src: '/src/assets/images/hero_bedroom_linen_1796368196551.jpg',
        caption: 'Lightweight Bed Layering Throws',
      },
      {
        src: '/src/assets/images/collection_headboard_tufted_1796368670571.jpg',
        caption: 'All-Season Quilted Duvet & Bed Runner',
      },
    ],
  },
  {
    id: 'Pillow Covers',
    title: 'Pillow Covers',
    subtitle: 'Combed Cotton & Flange',
    image: '/src/assets/images/collection_pillow_covers_1796368470052.jpg',
    gallery: [
      {
        src: '/src/assets/images/collection_pillow_covers_1796368470052.jpg',
        caption: 'Oxford Flange 100% Cotton Pillow Cover Sets',
      },
      {
        src: '/src/assets/images/collection_floral_bedsheet_1796368470851.jpg',
        caption: 'Botanical Printed Pillowcase Pairs',
      },
      {
        src: '/src/assets/images/collection_headboard_cane_1796368669297.jpg',
        caption: 'Textured Linen & Block-Print Shams',
      },
    ],
  },
  {
    id: 'Bathrobes & Spa',
    title: 'Bathrobes & Spa',
    subtitle: 'Waffle & Terry Weave',
    image: '/src/assets/images/collection_bathrobes_spa_1796368470762.jpg',
    gallery: [
      {
        src: '/src/assets/images/collection_bathrobes_spa_1796368470762.jpg',
        caption: 'Warm Sand Waffle-Weave Cotton Bathrobe & Hand Towels',
      },
      {
        src: '/src/assets/images/collection_towel_gift_set_1796368472113.jpg',
        caption: 'Spa Gift Box Ensemble',
      },
      {
        src: '/src/assets/images/bath_towels_plush_1796368196842.jpg',
        caption: 'Plush Cotton Bath & Spa Essentials',
      },
    ],
  },
  {
    id: 'Diwan Sets',
    title: 'Diwan Sets',
    subtitle: 'Bolsters & Cushion Sets',
    image: '/src/assets/images/collection_diwan_sets_1796368469975.jpg',
    gallery: [
      {
        src: '/src/assets/images/collection_diwan_sets_1796368469975.jpg',
        caption: '8-Piece Woven Cotton Diwan Sheet, Bolsters & Cushions',
      },
      {
        src: '/src/assets/images/showroom_interior_about_1796368197793.jpg',
        caption: 'In-Store Handloom & Festive Selections',
      },
      {
        src: '/src/assets/images/cushions_bedding_accent_1796368197399.jpg',
        caption: 'Coordinated Woven Cushions & Throws',
      },
    ],
  },
];

export const PRODUCTS: Product[] = [
  {
    id: 1,
    brand: 'Welspun',
    title: 'Delight Super King Bedsheet',
    category: 'Bedsheets',
    size: '2.74 m × 2.74 m · 2 Pillow Covers',
    fabric: 'Breathable Cotton Blend',
    price: 1049,
    oldPrice: 1499,
    image: '/src/assets/images/hero_bedroom_linen_1796368196551.jpg',
    tag: 'Bestseller',
  },
  {
    id: 2,
    brand: 'Trident',
    title: 'Pastel Poetry Collection',
    category: 'Bedsheets',
    size: 'King Size · 100% Cotton',
    fabric: 'Combed Long-Staple Cotton',
    price: 1999,
    oldPrice: 2499,
    image: '/src/assets/images/bedsheet_pastel_cotton_1796368197235.jpg',
  },
  {
    id: 3,
    brand: 'Spaces',
    title: 'Aurum Double Bedsheet',
    category: 'Bedsheets',
    size: '2.24 m × 2.54 m · Double',
    fabric: 'Sateen Finish Cotton',
    price: 2999,
    oldPrice: 3499,
    image: '/src/assets/images/collection_floral_bedsheet_1796368470851.jpg',
    tag: 'Premium',
  },
  {
    id: 4,
    brand: 'Welspun',
    title: 'Whisper Green Floral Set',
    category: 'Bedsheets',
    size: 'Double · 2.24 × 2.54 m',
    fabric: 'Skin-Safe Soft Cotton',
    price: 2299,
    oldPrice: 2799,
    image: '/src/assets/images/bedsheet_pastel_cotton_1796368197235.jpg',
  },
  {
    id: 5,
    brand: 'Trident',
    title: 'Aroma Green Apple Towel',
    category: 'Bath Towels',
    size: '75 cm × 150 cm · Bath Size',
    fabric: 'High-Absorbency Terry Cotton',
    price: 599,
    oldPrice: 799,
    image: '/src/assets/images/bath_towels_plush_1796368196842.jpg',
    tag: 'New',
  },
  {
    id: 6,
    brand: 'Spaces',
    title: 'Soft Tufted Bath Mat',
    category: 'Bath Mats',
    size: '40 cm × 60 cm · Anti-skid',
    fabric: 'Plush Tufted Cotton with Grip Backing',
    price: 449,
    oldPrice: 599,
    image: '/src/assets/images/bath_mat_minimal_1796368197055.jpg',
  },
  {
    id: 7,
    brand: 'Success',
    title: 'Atlas King Bedsheet Set',
    category: 'Bedsheets',
    size: 'King Size · 2 Pillow Covers',
    fabric: 'Fine Percale Weave',
    price: 1899,
    oldPrice: 2299,
    image: '/src/assets/images/collection_floral_bedsheet_1796368470851.jpg',
  },
  {
    id: 8,
    brand: 'Trident',
    title: 'Luxury Bath Linen Gift Box',
    category: 'Bath Towels',
    size: '3-Piece Set · Bath, Hand & Face',
    fabric: '550 GSM Combed Ring-Spun Cotton',
    price: 1499,
    oldPrice: 1899,
    image: '/src/assets/images/collection_towel_gift_set_1796368472113.jpg',
    tag: 'Offer',
  },
  {
    id: 9,
    brand: 'AAVRAN Curated',
    title: 'Handloom Geometric Cushion Covers',
    category: 'Cushions',
    size: '40 cm × 40 cm · Set of 2',
    fabric: 'Textured Cotton Slub Weave',
    price: 799,
    oldPrice: 999,
    image: '/src/assets/images/cushions_bedding_accent_1796368197399.jpg',
    tag: 'Curated',
  },
  {
    id: 10,
    brand: 'Spaces',
    title: 'Botanical Reversible Cotton Dohar',
    category: 'Dohars & Comforters',
    size: 'Double · 2.28 m × 2.54 m',
    fabric: '3-Layer Pure Mulmul & Cotton Fill',
    price: 2499,
    oldPrice: 3199,
    image: '/src/assets/images/collection_dohars_comforters_1796368470012.jpg',
    tag: 'New',
  },
  {
    id: 11,
    brand: 'Welspun',
    title: 'Oxford Flange Pillow Cover Pair',
    category: 'Pillow Covers',
    size: '46 cm × 69 cm · Set of 2',
    fabric: '300 TC Combed Cotton',
    price: 499,
    oldPrice: 699,
    image: '/src/assets/images/collection_pillow_covers_1796368470052.jpg',
  },
  {
    id: 12,
    brand: 'Trident',
    title: 'Waffle Weave Cotton Bathrobe',
    category: 'Bathrobes & Spa',
    size: 'Free Size · Unisex Spa Fit',
    fabric: '100% Waffle-Weave Cotton',
    price: 1799,
    oldPrice: 2299,
    image: '/src/assets/images/collection_bathrobes_spa_1796368470762.jpg',
  },
  {
    id: 13,
    brand: 'AAVRAN Curated',
    title: 'Earthy Loom 8-Piece Diwan Set',
    category: 'Diwan Sets',
    size: '1 Sheet · 2 Bolsters · 5 Cushions',
    fabric: 'Heavy Woven Casement Cotton',
    price: 2199,
    oldPrice: 2799,
    image: '/src/assets/images/collection_diwan_sets_1796368469975.jpg',
    tag: 'Festive',
  },
  {
    id: 14,
    brand: 'AAVRAN Bespoke',
    title: 'Channel-Tufted Linen Headboard',
    category: 'Headboards',
    size: 'King & Queen · Custom Sizing',
    fabric: 'Oatmeal Linen Upholstery & Cushioned Frame',
    price: 12999,
    oldPrice: 15499,
    image: '/src/assets/images/collection_headboard_tufted_1796368670571.jpg',
    tag: 'Bespoke',
  },
  {
    id: 15,
    brand: 'AAVRAN Bespoke',
    title: 'Curved Camel Wingback Headboard',
    category: 'Headboards',
    size: 'King Size · Piped Edge Detail',
    fabric: 'Heavy Woven Chenille & Solid Wood Frame',
    price: 15999,
    oldPrice: 18999,
    image: '/src/assets/images/headboard_wingback_velvet_1796369053020.jpg',
    tag: 'Premium',
  },
  {
    id: 16,
    brand: 'AAVRAN Bespoke',
    title: 'Fluted Walnut & Linen Headboard',
    category: 'Headboards',
    size: 'King Wall-Panel · 240 cm Span',
    fabric: 'Fluted Walnut Veneer & Linen Cushion',
    price: 17499,
    oldPrice: 20999,
    image: '/src/assets/images/headboard_walnut_panel_1796369053914.jpg',
  },
  {
    id: 17,
    brand: 'AAVRAN Bespoke',
    title: 'Teak & Woven Cane Headboard',
    category: 'Headboards',
    size: 'King Size · 183 cm Width',
    fabric: 'Seasoned Teak & Natural Rattan Cane',
    price: 14499,
    oldPrice: 16999,
    image: '/src/assets/images/collection_headboard_cane_1796368669297.jpg',
  },
  {
    id: 18,
    brand: 'AAVRAN Living',
    title: 'Tailored Sand Linen 3-Seater Sofa',
    category: 'Sofas',
    size: '3-Seater · High-Density Foam',
    fabric: 'Removable Washed Linen Upholstery',
    price: 34999,
    oldPrice: 41999,
    image: '/src/assets/images/collection_sofa_linen_1796368670364.jpg',
    tag: 'Showroom Pick',
  },
  {
    id: 19,
    brand: 'AAVRAN Living',
    title: 'Oatmeal Bouclé L-Shape Modular Sofa',
    category: 'Sofas',
    size: '5-Seater Sectional · Reversible Chaise',
    fabric: 'Textured Bouclé Weave & Feather-Wrap Cushions',
    price: 49999,
    oldPrice: 58999,
    image: '/src/assets/images/sofa_sectional_modular_1796369054601.jpg',
    tag: 'New',
  },
  {
    id: 20,
    brand: 'AAVRAN Living',
    title: 'Solid Teakwood Tufted 3-Seater Sofa',
    category: 'Sofas',
    size: '3-Seater · Solid Teak Armrests',
    fabric: 'Button-Tufted Heavy Cotton Upholstery',
    price: 32499,
    oldPrice: 38999,
    image: '/src/assets/images/sofa_chesterfield_wood_1796369054838.jpg',
  },
  {
    id: 21,
    brand: 'Spaces',
    title: 'Quilted Cotton Sofa Cover & Cushion Set',
    category: 'Sofas',
    size: '3-Seater · Anti-Slip Backing',
    fabric: 'Pre-Washed Sage Cotton Quilted Mat',
    price: 2499,
    oldPrice: 3299,
    image: '/src/assets/images/collection_sofa_velvet_1796368669622.jpg',
  },
  {
    id: 22,
    brand: 'AAVRAN Sleep',
    title: 'Orthopedic Pillow-Top Mattress',
    category: 'Mattresses',
    size: 'King · 198 cm × 183 cm · 8 Inch',
    fabric: 'Breathable Knitted Cotton & Dual-Density Core',
    price: 18999,
    oldPrice: 23499,
    image: '/src/assets/images/collection_mattress_plush_1796368672004.jpg',
    tag: 'Bestseller',
  },
  {
    id: 23,
    brand: 'AAVRAN Sleep',
    title: 'Multi-Layer Latex & Memory Foam Mattress',
    category: 'Mattresses',
    size: 'King & Queen · 10 Inch Thickness',
    fabric: 'Organic Knitted Cotton Top & Pin-Core Latex',
    price: 24999,
    oldPrice: 29999,
    image: '/src/assets/images/mattress_memory_foam_1796369056223.jpg',
    tag: 'Orthopedic',
  },
  {
    id: 24,
    brand: 'Welspun',
    title: 'Pleated Blackout & Sheer Curtain Pair',
    category: 'Curtains',
    size: '7 ft & 9 ft · Set of 2 Panels',
    fabric: 'Textured Linen-Look Blackout & Ivory Sheer',
    image: '/src/assets/images/collection_curtains_sheer_1796368672078.jpg',
    tag: 'New',
  },
  {
    id: 25,
    brand: 'Spaces',
    title: 'Sage Olive Pinch-Pleat Linen Curtains',
    category: 'Curtains',
    size: '9 ft Door Length · Set of 2',
    fabric: 'Heavy Linen Blend with Translucent Sheer Backing',
    image: '/src/assets/images/curtains_textured_drape_1796369054976.jpg',
  },
];
