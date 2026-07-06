import { Figurine } from './types';
import roboBunnyImg from './assets/images/robo_bunny_1780664773474.png';
import fuzzyMonsterImg from './assets/images/fuzzy_monster_1780664792303.png';
import cyberShibaImg from './assets/images/cyber_shiba_1780664808781.png';
import bubblegumSlimeImg from './assets/images/bubblegum_slime_1780664827141.png';

export const figurines: Figurine[] = [
  {
    id: 'robo-bunny',
    name: 'ROBO-BUNNY',
    tagline: 'Next-gen cybernetic fluff with metallic pink ears',
    description: 'A masterpiece of future design, Robo-Bunny balances organic cuteness with advanced metal frameworks. Built with glossy white ceramic panels, custom chrome joint articulation, and metallic pink signal ears, this figurine has active LED screens portraying happy emotional responses. Topped with a vibrant fluffy cyan tail that provides an amazing sensory contrast.',
    price: 189.00,
    rarity: 'Epic',
    stock: 12,
    designer: 'Kenji Takahashi',
    imageUrl: roboBunnyImg,
    themeColor: '#ffb3ae', // Pinkish theme
    accentColor: '#38bdf8', // Cyan tail accent
    glowColor: 'rgba(255, 179, 174, 0.4)', // Pink/Coral glow
    glowClassName: 'shadow-[0_0_50px_10px_rgba(255,179,174,0.3)]',
    specs: {
      height: '8.2 inches (21 cm)',
      material: 'Glossy ABS Resin & Electroplated Chrome',
      weight: '480 grams',
      releaseYear: 2026,
      editionSize: 500
    },
    rating: 4.8,
    reviews: [
      {
        id: 'r1',
        userName: 'PixelPioneer',
        rating: 5,
        comment: 'Absolutly gorgeous! The metallic pink ears reflect light beautifully and the LED eyes add so much character to my shelf.',
        date: '2026-05-12'
      },
      {
        id: 'r2',
        userName: 'VinylVixen',
        rating: 4,
        comment: 'Super premium feel. The weight is satisfying and the fluffy tail is a brilliant touch.',
        date: '2026-05-28'
      }
    ]
  },
  {
    id: 'fuzzy-monster',
    name: 'FUZZY-PET',
    tagline: 'Gummy purple friendly critter with tactile organic fluff',
    description: 'An absolute fan-favorite from the organic series, Fuzzy-Pet features a delightful high-pile lavender plush coat wrapped around a soft polymer skeleton. His wide, infectious smile reveals a whimsical tooth, making him the ultimate companion for workspace layouts or design shelves. Features a solid tactile construct that invites interaction.',
    price: 145.00,
    rarity: 'Legendary',
    stock: 4,
    designer: 'Maya Lin',
    imageUrl: fuzzyMonsterImg,
    themeColor: '#f36494', // Purple/Pink theme
    accentColor: '#ffd9e1',
    glowColor: 'rgba(243, 100, 148, 0.4)', // Warm pinkish purple glow
    glowClassName: 'shadow-[0_0_50px_10px_rgba(243,100,148,0.3)]',
    specs: {
      height: '7.5 inches (19 cm)',
      material: 'Velvet-Flocked Matte Vinyl & Composite core',
      weight: '320 grams',
      releaseYear: 2026,
      editionSize: 250
    },
    rating: 4.9,
    reviews: [
      {
        id: 'r3',
        userName: 'ArtToyLord',
        rating: 5,
        comment: 'This is the crown jewel of my collection. The flocking is immaculate and incredibly satisfying to look at.',
        date: '2026-05-19'
      },
      {
        id: 'r4',
        userName: 'CozyCollector',
        rating: 5,
        comment: 'Maya Lin outdid herself here. Pure joy in toy form.',
        date: '2026-06-01'
      }
    ]
  },
  {
    id: 'cyber-shiba',
    name: 'CYBER-SHIBA',
    tagline: 'Heroic robotic neon canine with active yellow visor',
    description: 'Commanding and sleek, the Cyber-Shiba is cut from carbon fiber black panels highlighted with neon green electric grids. Sporting gold electro-plated sensory listening arrays and a wide tactical yellow screen protecting its tracking sensors, this designer piece represents Tokyo neo-noir street aesthetics. Perfect for synthwave or technical set displays.',
    price: 215.00,
    rarity: 'Epic',
    stock: 0, // Rare out-of-stock experience
    designer: 'Hiroshi Sato',
    imageUrl: cyberShibaImg,
    themeColor: '#77dc7a', // Green/Lime theme
    accentColor: '#eab308', // Gold/Yellow visor accent
    glowColor: 'rgba(119, 220, 122, 0.4)', // Neon green glow
    glowClassName: 'shadow-[0_0_50px_10px_rgba(119,220,122,0.3)]',
    specs: {
      height: '8.8 inches (22.5 cm)',
      material: 'Matte Polyurethane & Gold Plated Alloy',
      weight: '550 grams',
      releaseYear: 2026,
      editionSize: 300
    },
    rating: 4.7,
    reviews: [
      {
        id: 'r5',
        userName: 'NeoTokyoGlitch',
        rating: 5,
        comment: 'The contrast of matte black and fluorescent green lines is stunning. Incredible detailing on the panel seams!',
        date: '2026-04-30'
      }
    ]
  },
  {
    id: 'candy-slime',
    name: 'CANDY-SLIME',
    tagline: 'Translucent pink gel slime with warm internal light pulse',
    description: 'Experimental and playful, the Candy-Slime figurine is sculpted from highly purified translucent elastomers. It mimics the light-refracting behavior of bubblegum candy syrup while housing a slow-fading internal induction light. Complete with animated googly eyes and an adorable bubble-blowing profile, it floats beautifully under custom shelf illumination.',
    price: 99.00,
    rarity: 'Common',
    stock: 25,
    designer: 'Clara Dupond',
    imageUrl: bubblegumSlimeImg,
    themeColor: '#ffb1c5', // Rose slime theme
    accentColor: '#fbbf24', // Warm internal yellow yellow glow
    glowColor: 'rgba(255, 177, 197, 0.4)', // Soft neon pink glow
    glowClassName: 'shadow-[0_0_50px_10px_rgba(255,177,197,0.35)]',
    specs: {
      height: '6.0 inches (15 cm)',
      material: 'Photo-Reactive Translucent Gel & Smart LED Core',
      weight: '410 grams',
      releaseYear: 2026,
      editionSize: 1000
    },
    rating: 4.6,
    reviews: [
      {
        id: 'r6',
        userName: 'GummyGeek',
        rating: 4,
        comment: 'So squishy-looking but solid! When you turn on its internal light in a dim room, it looks magical.',
        date: '2026-05-10'
      }
    ]
  }
];
