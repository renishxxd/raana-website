import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Page, Heading, Breadcrumbs, ProductGrid } from '../components/ui';
import { categories, products } from '../data/products';

export default function Catalogue() {
  const [params, setParams] = useSearchParams();
  const [query, setQuery] = useState('');
  const active = params.get('category') || 'all';
  const q = query.trim().toLowerCase();

  const items = products.filter(
    (p) =>
      (active === 'all' || p.category === active) &&
      `${p.name} ${p.styleCode} ${p.description} ${p.colours.join(' ')}`.toLowerCase().includes(q),
  );

  const crumbs = [{ label: 'Home', to: '/' }, { label: 'Catalogue', to: '/catalogue' }];
  return (
    <Page
      title="Men's Dhoti and Shirt Collection"
      description="Browse the complete RAANA collection of traditional men's shirts and South Indian dhotis (veshti)."
      path="/catalogue"
      breadcrumbs={crumbs}
    >
      <div className="wrap">
        <Breadcrumbs items={crumbs} />
        <p className="mb-2 text-xs uppercase tracking-[.25em] text-gold">Complete Catalogue</p>
        <Heading as="h1">Dhoti &amp; Shirt Collection</Heading>
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search by name, style code, or colour"
          aria-label="Search RAANA products"
          className="mb-4 w-full max-w-md border border-gold bg-transparent p-3 text-sm"
        />
        <div className="mb-8 flex flex-wrap gap-2">
          {[{ id: 'all', name: 'All' }, ...categories].map((c) => (
            <button
              key={c.id}
              aria-pressed={active === c.id}
              onClick={() => setParams(c.id === 'all' ? {} : { category: c.id })}
              className={`border border-maroon px-4 py-2 text-sm transition ${
                active === c.id ? 'bg-maroon text-ivory' : 'text-maroon hover:bg-maroon/10'
              }`}
            >
              {c.name}
            </button>
          ))}
        </div>
        {items.length ? (
          <ProductGrid items={items} />
        ) : (
          <p>No products match your search. Clear the search or select All.</p>
        )}
      </div>
    </Page>
  );
}
