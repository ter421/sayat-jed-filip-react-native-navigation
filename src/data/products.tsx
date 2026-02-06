import { Product } from '../types';

export const products: Product[] = [
  {
    id: '1',
    name: 'Standard Stratocaster',
    price: 1799.99,
    brand: 'Fender',
    category: 'Electric Guitar',
    image: 'https://cdn.mos.cms.futurecdn.net/APvvPmWm3iF6HHAgZJnwLX.jpg',
    description:
      'A legendary electric guitar known for its smooth playability and unmistakable tone. Equipped with V-Mod II single-coil pickups, this Strat delivers warm vintage sounds, sparkling highs, and dynamic response—perfect for blues, rock, pop, and funk.',
  },
  {
    id: '2',
    name: 'Les Paul Standard',
    price: 2499.99,
    brand: 'Gibson',
    category: 'Electric Guitar',
    image: 'https://images.guitarguitar.co.uk/cdn/small/160/753_gg_bursts_ccIllustration1.jpg',
    description:
      'An iconic solid-body guitar offering thick, rich tones and long sustain. Featuring Burstbucker humbuckers and a mahogany body with a maple top, the Les Paul Standard excels in rock, blues, and classic lead playing.',
  },
  {
    id: '3',
    name: 'Standard Telecaster',
    price: 849.99,
    brand: 'Fender',
    category: 'Electric Guitar',
    image: 'https://cdn.mos.cms.futurecdn.net/3pm9G6fXrViMZKEG3Zxr3n.jpg',
    description:
      'Famous for its sharp attack and bright, twangy character. The Telecaster’s simple yet versatile design makes it ideal for country, indie, blues, and rock, offering excellent clarity and reliability on stage or in the studio.',
  },
  {
    id: '4',
    name: 'SG Standard',
    price: 1699.99,
    brand: 'Gibson',
    category: 'Electric Guitar',
    image: 'https://adamharkus.com/wp-content/uploads/2023/03/Gibson_SG_Standard_2006.jpg',
    description:
      'A lightweight, fast-playing guitar with aggressive tone and exceptional sustain. Dual humbuckers and a slim neck profile make the SG Standard a favorite for hard rock and classic rock players who want power without the weight.',
  },
  {
    id: '5',
    name: 'RG Series Premium',
    price: 799.99,
    brand: 'Ibanez',
    category: 'Electric Guitar',
    image: 'https://media.musicarts.com/is/image/MMGS7/L90666000002000-00-2000x2000.jpg',
    description:
      'Designed for high-speed performance and technical playing. Featuring Ibanez’s ultra-thin Wizard neck, powerful pickups, and sleek body contours, this guitar is built for metal, shred, and modern rock styles.',
  },
  {
    id: '6',
    name: 'Pacifica 112V',
    price: 449.99,
    brand: 'Yamaha',
    category: 'Electric Guitar',
    image: 'https://openchordmusicshop.com/cdn/shop/files/yamaha-pacifica-vintage-white-pac112v-oc-em-2_7911b750-ec55-41ba-93d8-f44a738a00d0_1100x.jpg?v=1751057362',
    description:
      'A highly versatile electric guitar ideal for beginners and intermediate players. With a comfortable neck, quality hardware, and a wide range of tones, the Pacifica 112V adapts easily to rock, pop, blues, and more.',
  },
  {
    id: '7',
    name: 'CD-60S Dreadnought',
    price: 199.99,
    brand: 'Fender',
    category: 'Acoustic Guitar',
    image: 'https://www.fender.com/cdn/shop/files/0970110021_gtr_frt_001_rr.png?v=1742191495&width=1445',
    description:
      'A budget-friendly acoustic guitar with a full, resonant sound. Its solid spruce top produces strong projection and clarity, making it a great choice for beginners, casual players, and singer-songwriters.',
  },
  {
    id: '8',
    name: 'J-45 Standard',
    price: 3199.99,
    brand: 'Gibson',
    category: 'Acoustic Guitar',
    image: 'https://cdn.long-mcquade.com/files/122144/lg_0849cf1739933778466c260a39932bde.jpg',
    description:
      'Known as the “workhorse” acoustic guitar, the J-45 delivers warm mids, smooth lows, and balanced projection. Perfect for studio recording and live performance, it suits strumming, fingerstyle, and vocal accompaniment.',
  },
  {
    id: '9',
    name: 'FG800 Folk Acoustic',
    price: 279.99,
    brand: 'Yamaha',
    category: 'Acoustic Guitar',
    image: 'https://yupangco.com/wp-content/uploads/2024/07/OQRwgFTgK2zIgtSBbWUKAYxanuGPMtCZww8pQOjU-scaled-1-rotated.jpeg',
    description:
      'A reliable entry-level acoustic guitar with impressive sound quality. The solid spruce top combined with nato back and sides delivers clear, balanced tone and excellent durability for everyday practice and performance.',
  },
  {
    id: '10',
    name: 'Custom 24',
    price: 4499.99,
    brand: 'PRS',
    category: 'Electric Guitar',
    image: 'https://cdn.mos.cms.futurecdn.net/3yAmTDCUQNaNujhgoawGUP-1200-80.jpg',
    description:
      'A premium electric guitar offering flawless craftsmanship and tonal versatility. With dual humbuckers and a smooth neck profile, the Custom 24 transitions effortlessly from clean jazz tones to heavy rock and fusion sounds.',
  },
  {
    id: '11',
    name: 'Precision Bass',
    price: 899.99,
    brand: 'Fender',
    category: 'Bass Guitar',
    image: 'https://www.sweelee.ph/cdn/shop/files/F03-014-9803-515_1539657013062.jpg?v=1696303097&width=2048',
    description:
      'The classic bass guitar that shaped modern music. Known for its deep, punchy tone and simple design, the Precision Bass delivers consistent low-end that works perfectly in rock, funk, pop, and jazz settings.',
  },
  {
    id: '12',
    name: 'Thunderbird Bass',
    price: 1299.99,
    brand: 'Gibson',
    category: 'Bass Guitar',
    image: 'https://thumbs.static-thomann.de/thumb/padthumb600x600/pics/bdb/_52/524011/17051078_800.jpg',
    description:
      'A bold bass guitar with a powerful low-frequency presence and unmistakable style. The Thunderbird offers strong sustain and aggressive tone, making it a favorite for rock and alternative bass players.',
  },
];

export const brands = ['Fender', 'Gibson', 'Ibanez', 'Yamaha', 'PRS'];
export const categories = ['Electric Guitar', 'Acoustic Guitar', 'Bass Guitar'];
