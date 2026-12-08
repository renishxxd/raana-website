import { useState } from 'react';
import { Page, Heading, Breadcrumbs, ProductGrid } from '../components/ui';
import { dhotis } from '../data/dhotis';

export default function Dhotis() {
  const [query, setQuery] = useState('');
  const q = query.trim().toLowerCase();

  const items = dhotis.filter((p) =>
    `${p.name} ${p.styleCode} ${p.description} ${p.borderDesign || ''} ${p.colours.join(' ')}`
      .toLowerCase()
      .includes(q),
  );

  const crumbs = [{ label: 'Home', to: '/' }, { label: 'Traditional Dhotis', to: '/dhotis' }];
  return (
    <Page
      title="Traditional Dhoti for Men | South Indian Veshti | RAANA Dhotis"
      description="Explore RAANA traditional dhotis and South Indian veshtis — white dhotis with zari and temple borders from Erode."
      path="/dhotis"
      breadcrumbs={crumbs}
    >
      <div className="wrap">
        <Breadcrumbs items={crumbs} />
        <p className="mb-2 text-xs uppercase tracking-[.25em] text-gold">RAANA Collection</p>
        <Heading as="h1">Traditional Dhotis (Veshti)</Heading>
        <p className="mb-8 max-w-2xl text-brown/85">
          Classic South Indian veshtis finished with traditional gold zari and temple borders for comfort and poise.
        </p>

        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search dhotis by name, style code, or border"
          aria-label="Search traditional dhotis"
          className="mb-10 w-full max-w-md border border-gold bg-transparent p-3 text-sm"
        />

        {items.length ? (
          <ProductGrid items={items} />
        ) : (
          <p>No dhotis match your search. Clear the filter to view all styles.</p>
        )}
      </div>
    </Page>
  );
}
