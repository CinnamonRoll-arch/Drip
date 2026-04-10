import { Product, Review } from './types';

export const PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Essential Sand Hoodie',
    price: 2499,
    category: 'Hoodies & Sweatshirts',
    image: 'https://www.prohibited.shop/cdn/shop/files/PB0403_M1-14430_9da92434-3889-42da-a634-995a868a98d1.jpg?v=1772101416&width=3000',
  },
  {
    id: '2',
    name: 'Korean Trousers',
    price: 1999,
    category: 'Bottoms',
    image: 'https://dennison.in/cdn/shop/files/11-5-2422963.jpg?v=1768898360',
  },
  {
    id: '3',
    name: 'Oversized Tan Shirt',
    price: 1499,
    category: 'Shirts',
    image: 'https://assets.myntassets.com/w_360,q_50,,dpr_2,fl_progressive,f_webp/assets/images/2024/JULY/31/Tmy05rO4_ba9a8876082341af899b31b2b0eedf70.jpg',
  },
  {
    id: '4',
    name: 'Relaxed Beige Trousers',
    price: 2999,
    category: 'Bottoms',
    image: 'https://campussutra.com/cdn/shop/files/CSMSSTR9199_1_935f8189-229c-47db-8c24-8493eafc6ace.jpg?v=1759229714',
  },
  {
    id: '5',
    name: 'Canvas Tote Bag',
    price: 999,
    category: 'Accessories',
    image: 'https://www.invoguish.in/cdn/shop/files/topican_canvas_in_voguish_tote.png?v=1764828230',
  },
  {
    id: '6',
    name: 'Classic Neutral Cap',
    price: 799,
    category: 'Accessories',
    image: 'https://xcdn.next.co.uk/common/items/default/default/itemimages/3_4Ratio/product/lge/H17332s.jpg?im=Resize,width=750',
  },
  {
    id: '7',
    name: 'Earth Tone Sweatpants',
    price: 1999,
    category: 'Bottoms',
    image: 'https://www.earthtonesus.com/cdn/shop/files/IMAGE9B.jpg?v=1696203394&width=1445',
  },
  {
    id: '8',
    name: 'Structured Linen Shirt',
    price: 2299,
    category: 'Shirts',
    image: 'https://www.jackjones.in/cdn/shop/files/901036301_g0.jpg?v=1758709032&width=2048',
  },
];

export const REVIEWS: Review[] = [
  {
    id: '1',
    name: 'Alex Johnson',
    rating: 5,
    text: 'The quality of the fabric is unmatched. Drip has become my go-to for essentials.',
  },
  {
    id: '2',
    name: 'Sarah Miller',
    rating: 4,
    text: 'Love the minimalist aesthetic. The beige tones are perfect for my wardrobe.',
  },
  {
    id: '3',
    name: 'Jordan Smith',
    rating: 5,
    text: 'Fast shipping and beautiful packaging. The "Make Your Mark" tagline really resonates.',
  },
  {
    id: '4',
    name: 'Emma Davis',
    rating: 5,
    text: 'The fit is perfect. Finally found a brand that understands clean design.',
  },
];

export const CATEGORIES = [
  'All',
  'Hoodies & Sweatshirts',
  'T-Shirts & Tops',
  'Shirts',
  'Bottoms',
  'Accessories',
];
