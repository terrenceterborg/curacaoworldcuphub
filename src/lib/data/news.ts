export interface NewsArticle {
  id: number;
  title: string;
  excerpt: string;
  content?: string;
  imageUrl: string;
  publishedAt: string;
  category: string;
  sourceUrl: string;
  author: string;
}

export const STATIC_NEWS: NewsArticle[] = [
  {
    id: 1,
    title: "Curaçao Makes History: Smallest Nation to Qualify for FIFA World Cup",
    excerpt: "In a stunning CONCACAF qualification campaign, Curaçao has secured their place at the 2026 FIFA World Cup, becoming the smallest nation by population ever to qualify for the tournament. The Caribbean island of 150,000 people will compete against Germany, Ivory Coast, and Ecuador in Group E.",
    imageUrl: "https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=800&q=80",
    publishedAt: "2025-11-21T18:00:00Z",
    content: "<p>In a stunning CONCACAF qualification campaign, Curaçao has secured their place at the 2026 FIFA World Cup, becoming the smallest nation by population ever to qualify for the tournament. The Caribbean island of 150,000 people will compete against Germany, Ivory Coast, and Ecuador in Group E.</p><p>Coach Fred Rutten praised his team's defensive cohesion over the qualification cycle. 'No one believed in us,' he said. 'But this is exactly what football is about.'</p>",
    category: "World Cup",
    sourceUrl: "https://vigilantekorsou.news",
    author: "Vigilante Korsou",
  },
  {
    id: 2,
    title: "Fred Rutten Appointed as New Head Coach of Curaçao National Team",
    excerpt: "Following the resignation of Dick Advocaat in February 2026, the Dutch tactician Fred Rutten has taken charge of the Curaçao national team. Rutten, who has extensive experience in Eredivisie and European football, aims to prepare the squad for their World Cup debut.",
    imageUrl: "https://images.unsplash.com/photo-1431324155629-1a6deb1dec8d?w=800&q=80",
    publishedAt: "2026-02-15T10:00:00Z",
    content: "<p>Following the resignation of Dick Advocaat in February 2026, the Dutch tactician Fred Rutten has taken charge of the Curaçao national team.</p><p>Rutten, who has extensive experience in Eredivisie and European football, aims to prepare the squad for their World Cup debut, maintaining the heavily tactical approach favored by the national team pipeline.</p>",
    category: "Team News",
    sourceUrl: "https://vigilantekorsou.news",
    author: "Vigilante Korsou",
  },
  {
    id: 3,
    title: "Blue Wave Fan Group Partners with Adidas for Exclusive World Cup Kit",
    excerpt: "The Blue Wave fan organization has announced an exciting collaboration with Adidas and the FFK (Football Federation Curaçao) to release a special edition World Cup supporter kit. The kit features the iconic blue and yellow of the Curaçao flag with wave-inspired patterns.",
    imageUrl: "https://images.unsplash.com/photo-1517466787929-bc90951d0974?w=800&q=80",
    publishedAt: "2026-03-01T12:00:00Z",
    category: "Fan Hub",
    sourceUrl: "https://vigilantekorsou.news",
    author: "Vigilante Korsou",
  },
  {
    id: 4,
    title: "Group E Draw: Curaçao to Face Germany, Ecuador, and Ivory Coast",
    excerpt: "The FIFA World Cup 2026 group draw placed Curaçao in Group E alongside heavyweights Germany and Côte d'Ivoire, and South American side Ecuador. The matches will be played across Houston, Kansas City, and Philadelphia.",
    imageUrl: "/stadium.png",
    publishedAt: "2025-12-05T20:00:00Z",
    category: "World Cup",
    sourceUrl: "https://vigilantekorsou.news",
    author: "Vigilante Korsou",
  },
  {
    id: 5,
    title: "Leandro Bacuna on Leading Curaçao at the World Cup: 'A Dream Come True'",
    excerpt: "Captain Leandro Bacuna spoke exclusively about what it means to lead Curaçao at the World Cup. 'I grew up watching the World Cup on TV. To now be part of it as captain of our national team is surreal. This is for every child on the island,' said the Middlesbrough midfielder.",
    imageUrl: "https://images.unsplash.com/photo-1560272564-c83b66b1ad12?w=800&q=80",
    publishedAt: "2026-01-20T09:00:00Z",
    category: "Interview",
    sourceUrl: "https://vigilantekorsou.news",
    author: "Vigilante Korsou",
  },
  {
    id: 6,
    title: "Curaçao vs Germany: Preview — David Meets Goliath in Houston",
    excerpt: "The opening match pits Curaçao against four-time World Cup champions Germany at NRG Stadium on June 14. Despite the daunting challenge, the Blue/Yellow believe in their ability to pull off one of football's biggest upsets. Coach Rutten is preparing a resilient defensive setup.",
    imageUrl: "https://images.unsplash.com/photo-1459865264687-595d652de67e?w=800&q=80",
    publishedAt: "2026-04-10T14:00:00Z",
    category: "Preview",
    sourceUrl: "https://vigilantekorsou.news",
    author: "Vigilante Korsou",
  },
];
