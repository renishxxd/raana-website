import { Link } from 'react-router-dom';
import { Page, Heading, Breadcrumbs, ImageWithFallback } from '../components/ui';
import { images } from '../data/images';

const craftPillars = [
  {
    title: 'Textile Materials',
    body: 'Thoughtfully selected weaves suited for warm South Indian weather and ceremonial comfort across shirts and veshtis.',
  },
  {
    title: 'Shirt Tailoring',
    body: 'Clean collars, balanced proportions, and neat finishing designed to complement traditional dhoti draping.',
  },
  {
    title: 'Veshti Borders & Aesthetics',
    body: 'Classic ivory and white grounds paired with antique gold zari and traditional border accents.',
  },
];

export default function Craft() {
  const crumbs = [{ label: 'Home', to: '/' }, { label: 'Our Craft', to: '/craft' }];
  return (
    <Page
      title="Our Craft | Traditional Shirt & Veshti Craftsmanship"
      description="Explore the textile materials, weaving aesthetics, and menswear craftsmanship behind RAANA traditional shirts and dhotis."
      path="/craft"
      breadcrumbs={crumbs}
    >
      <div className="wrap">
        <Breadcrumbs items={crumbs} />
        <p className="mb-2 text-xs uppercase tracking-[.25em] text-gold">Craftsmanship &amp; Textiles</p>
        <Heading as="h1">Our Craft</Heading>
        <p className="mb-12 max-w-2xl text-lg text-brown/90">
          Every RAANA shirt and dhoti honours the heritage of South Indian menswear through clean tailoring and traditional textile aesthetics.
        </p>

        <div className="grid gap-8 md:grid-cols-3">
          <div className="overflow-hidden border border-gold/40 bg-maroon/5 p-2">
            <ImageWithFallback
              src={images.dhotis.zariKaraiDetail}
              alt="Traditional gold zari karai border weave detail"
              fallbackLabel="Zari Karai Detail"
              className="aspect-square w-full object-cover"
            />
          </div>
          <div className="overflow-hidden border border-gold/40 bg-maroon/5 p-2">
            <ImageWithFallback
              src={images.fabrics.paruthiCotton}
              alt="Soft South Indian paruthi cotton fabric texture"
              fallbackLabel="Paruthi Cotton Weave"
              className="aspect-square w-full object-cover"
            />
          </div>
          <div className="overflow-hidden border border-gold/40 bg-maroon/5 p-2">
            <ImageWithFallback
              src={images.manufacturing.taiyal}
              alt="Traditional menswear tailoring and stitching craftsmanship"
              fallbackLabel="Tailoring Craft"
              className="aspect-square w-full object-cover"
            />
          </div>
        </div>

        <div className="mt-14 grid gap-8 md:grid-cols-3">
          {craftPillars.map((item) => (
            <section key={item.title} className="border-t-2 border-gold pt-5">
              <h2 className="mb-2 text-2xl text-maroon">{item.title}</h2>
              <p className="text-sm text-brown/85">{item.body}</p>
            </section>
          ))}
        </div>

        <div className="mt-12 flex flex-wrap gap-3">
          <Link to="/shirts" className="btn">Explore Shirts</Link>
          <Link to="/dhotis" className="btn-outline">Explore Dhotis</Link>
        </div>
      </div>
    </Page>
  );
}
