import { Page, Heading, Breadcrumbs, CategoryGrid } from '../components/ui';

export default function Collections() {
  const crumbs = [{ label: 'Home', to: '/' }, { label: 'Collections', to: '/collections' }];
  return (
    <Page
      title="Collections"
      description="Explore RAANA's two signature traditional menswear collections: Men's Shirts and Traditional Dhotis (Veshti)."
      path="/collections"
      breadcrumbs={crumbs}
    >
      <div className="wrap">
        <Breadcrumbs items={crumbs} />
        <p className="mb-2 text-xs uppercase tracking-[.25em] text-gold">RAANA Menswear</p>
        <Heading as="h1">Collections</Heading>
        <CategoryGrid />
      </div>
    </Page>
  );
}
