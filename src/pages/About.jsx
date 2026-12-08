import { Link } from 'react-router-dom';
import { Page, Heading, Breadcrumbs, ImageWithFallback } from '../components/ui';
import { brand } from '../config/brand';
import { images } from '../data/images';

const sections = [
  [
    '50 Years in Textile Manufacturing',
    'Backed by around 50 years of experience in the textile industry and manufacturing sector, RAANA carries forward deep knowledge of fabric, weave, and garment finishing.',
  ],
  [
    'South Indian Tradition & Identity',
    'Rooted in the cultural dignity of South Indian menswear, RAANA celebrates garments worn for generations at weddings, temple visits, and family milestones.',
  ],
  [
    'Focused Exclusively on Men’s Shirts & Dhotis',
    'Rather than spreading across unrelated categories, RAANA specializes solely in traditional men’s shirts and classic dhotis (veshti) crafted to pair together effortlessly.',
  ],
  [
    'Timeless Style',
    'Clean tailoring, balanced proportions, and enduring ivory, deep plum, and antique gold tones ensure every piece feels composed and confident.',
  ],
];

export default function About() {
  const crumbs = [{ label: 'Home', to: '/' }, { label: 'About RAANA', to: '/about' }];
  return (
    <Page
      title="About RAANA | South Indian Traditional Menswear"
      description="About RAANA — THE RULER. A South Indian traditional men's clothing brand in Erode specializing exclusively in men's shirts and dhotis."
      path="/about"
      breadcrumbs={crumbs}
    >
      <div className="wrap grid items-center gap-10 md:grid-cols-2">
        <div>
          <Breadcrumbs items={crumbs} />
          <p className="mb-2 text-xs uppercase tracking-[.25em] text-gold">{brand.identity} · {brand.specialty}</p>
          <Heading as="h1">About {brand.name}</Heading>
          <p className="mb-8 font-serif text-xl italic text-maroon">"{brand.quote}"</p>
          {sections.map(([t, d]) => (
            <section key={t} className="mb-8">
              <h2 className="mb-2 text-2xl text-maroon">{t}</h2>
              <p className="text-brown/90">{d}</p>
            </section>
          ))}
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/shirts" className="btn">Explore Shirts</Link>
            <Link to="/dhotis" className="btn-outline">Explore Dhotis</Link>
          </div>
        </div>
        <div className="overflow-hidden border border-gold/40 bg-maroon/5 p-2">
          <ImageWithFallback
            src={images.about.barambariyam}
            alt="Traditional South Indian menswear heritage portrait"
            loading="eager"
            fallbackLabel="RAANA Heritage"
            className="aspect-[4/5] w-full object-cover"
          />
        </div>
      </div>
    </Page>
  );
}
