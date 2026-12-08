import { useState } from 'react';
import { Page, Heading, Breadcrumbs, ProductGrid } from '../components/ui';
import { shirts } from '../data/shirts';

export default function Shirts() {
  const [query, setQuery] = useState('');
  const q = query.trim().toLowerCase();

  const items = shirts.filter((p) =>
    `${p.name} ${p.styleCode} ${p.description} ${p.colours.join(' ')} ${p.fabric || ''}`
      .toLowerCase()
      .includes(q),
  );

  const crumbs = [{ label: 'Home', to: '/' }, { label: "Men's Shirts", to: '/shirts' }];
  return (
    <Page
      title="Men's Traditional Shirts | RAANA Shirts"
      description="Explore RAANA traditional shirts for men — tailored South Indian men's shirts from Raana Clothing Company, Erode."
      path="/shirts"
      breadcrumbs={crumbs}
    >
      <div className="wrap">
        <Breadcrumbs items={crumbs} />
        <p className="mb-2 text-xs uppercase tracking-[.25em] text-gold">RAANA Collection</p>
        <Heading as="h1">Traditional Men&apos;s Shirts</Heading>
        <p className="mb-8 max-w-2xl text-brown/85">
          Tailored traditional shirts and men&apos;s cotton shirts crafted for festive occasions, weddings, and dignified daily wear.
        </p>

        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search shirts by name, style code, or colour"
          aria-label="Search men's shirts"
          className="mb-10 w-full max-w-md border border-gold bg-transparent p-3 text-sm"
        />

        {items.length ? (
          <ProductGrid items={items} />
        ) : (
          <p>No shirts match your search. Clear the filter to view all styles.</p>
        )}
      </div>
    </Page>
  );
}
