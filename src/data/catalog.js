const image = (name) => `/images/optimized/${name}.webp`;

export const categories = [
  { slug: 'soft-toys', name: 'Soft Toys', image: image('bear') },
  { slug: 'educational-toys', name: 'Educational Toys', image: image('sorter') },
  { slug: 'baby-toys', name: 'Baby Toys', image: image('rainbow') },
  { slug: 'building-blocks', name: 'Building Blocks', image: image('blocks') },
  { slug: 'outdoor-toys', name: 'Outdoor Toys', image: image('scooter') },
  { slug: 'pretend-play', name: 'Pretend Play', image: image('train') },
  { slug: 'puzzles-games', name: 'Puzzles & Games', image: image('puzzle') },
  { slug: 'baby-essentials', name: 'Baby Essentials', image: image('feeding') },
];

// Demonstration inventory. Replace with verified product information before launch.
export const products = [
  { id: 'classic-teddy', name: 'Classic Cuddle Teddy', price: 2490, category: 'soft-toys', image: image('bear'), age: '12 months+', stock: 'In stock', badge: 'Best seller', description: 'A soft, classic teddy with a gentle neutral coat. A lovely companion for quiet stories and imaginative adventures.', keywords: 'bear plush soft cuddle gift' },
  { id: 'rainbow-ring-stacker', name: 'Rainbow Ring Stacker', price: 1990, category: 'baby-toys', image: image('rings'), age: '12 months+', stock: 'In stock', badge: 'Popular', description: 'Colorful rings stack onto a wooden base for hands-on play. Little hands can practice grasping, sorting, and balancing.', keywords: 'wooden baby stacking rings colors' },
  { id: 'shape-sorter-cube', name: 'Wooden Shape Sorter', price: 1790, category: 'educational-toys', image: image('sorter'), age: '18 months+', stock: 'In stock', description: 'Match colorful shapes to their wooden openings. An inviting first puzzle for practicing recognition and coordination.', keywords: 'learning cube sorting shapes montessori' },
  { id: 'color-express-train', name: 'Color Express Train', price: 2190, category: 'pretend-play', image: image('train'), age: '3 years+', stock: 'In stock', description: 'A bright wooden train with linked carriages for imaginative journeys across the playroom floor.', keywords: 'wooden railway locomotive pretend vehicle' },
  { id: 'natural-building-blocks', name: 'Natural Building Blocks', price: 3290, category: 'building-blocks', image: image('blocks'), age: '3 years+', stock: 'In stock', description: 'A collection of natural wooden shapes for building towers, houses, and entirely new little worlds.', keywords: 'wood blocks construction architecture building' },
  { id: 'first-scooter', name: 'Little Explorer Scooter', price: 7490, category: 'outdoor-toys', image: image('scooter'), age: '3 years+', stock: 'In stock', description: 'A playful three-wheel scooter for supervised outdoor adventures. Use with appropriate protective equipment.', keywords: 'outdoor ride scooter wheels blue' },
  { id: 'dinosaur-puzzle-set', name: 'Dinosaur Puzzle Set', price: 1590, category: 'puzzles-games', image: image('puzzle'), age: '3 years+', stock: 'In stock', description: 'Explore colorful dinosaur shapes with a hands-on wooden puzzle set that invites matching and discovery.', keywords: 'dinosaur animals wooden puzzle matching' },
  { id: 'sage-feeding-set', name: 'Sage Feeding Set', price: 2890, category: 'baby-essentials', image: image('feeding'), age: '6 months+', stock: 'In stock', description: 'A coordinated sage-colored feeding set with a divided plate, bowl, cup, and little utensils.', keywords: 'baby silicone feeding plate bowl spoon cup' },
  { id: 'color-stacking-tower', name: 'Color Stacking Tower', price: 1890, category: 'educational-toys', image: image('rainbow'), age: '18 months+', stock: 'In stock', description: 'A cheerful tower of colorful stacking pieces for exploring size, sequence, and balance.', keywords: 'rainbow stacking tower learning colors wood' },
  { id: 'elephant-puzzle', name: 'Elephant Puzzle', price: 1490, category: 'puzzles-games', image: image('elephant'), age: '3 years+', stock: 'In stock', description: 'A colorful elephant-shaped wooden puzzle with chunky pieces for little hands to fit together.', keywords: 'animal elephant wood puzzle matching' },
];

export const getCategory = (slug) => categories.find((category) => category.slug === slug);
export const bestSellerIds = ['classic-teddy', 'rainbow-ring-stacker', 'shape-sorter-cube', 'color-express-train'];
export const getProduct = (id) => products.find((product) => product.id === id);
export const formatPrice = (amount) => `PKR ${amount.toLocaleString('en-PK')}`;
export const asset = image;
