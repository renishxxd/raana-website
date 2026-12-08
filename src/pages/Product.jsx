import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { MessageCircle } from 'lucide-react';
import { Page, Heading, Breadcrumbs, ProductGrid, ImageWithFallback } from '../components/ui';
import { products, categories } from '../data/products';
import { whatsappLink } from '../config/brand';
import { NotFound } from './Info';

export default function Product() {
  const { code } = useParams();
  const p = products.find((x) => x.styleCode === code || x.id === code);
  const [selectedIdx, setSelectedIdx] = useState(0);

  useEffect(() => {
    setSelectedIdx(0);
  }, [code]);

  if (!p) return <NotFound />;

  const gallery = p.images || [];
  const activeImage = gallery[selectedIdx] || gallery[0];
  const categoryName = categories.find((c) => c.id === p.category)?.name || p.category;
  const related = products.filter((x) => x.id !== p.id && x.category === p.category).slice(0, 3);

  const rows = [
    ['Style Code', p.styleCode],
    ['Category', categoryName],
    ...(p.fabric ? [['Fabric', p.fabric]] : []),
    ...(p.borderDesign ? [['Border Design', p.borderDesign]] : []),
    ['Available Colours', p.colours.join(', ')],
    ['Available Sizes', p.sizes.join(', ')],
  ];

  const msg = `Hello RAANA, I am interested in ${p.name} (Style Code: ${p.styleCode}). Please share more details.`;

  const crumbs = [
    { label: 'Home', to: '/' },
    { label: categoryName, to: `/${p.category}` },
    { label: p.styleCode, to: `/product/${p.styleCode}` },
  ];

  return (
    <Page
      title={`${p.name} (${p.styleCode})`}
      description={`${p.name} — ${p.description}`}
      path={`/product/${p.styleCode}`}
      breadcrumbs={crumbs}
    >
      <article className="wrap">
        <Breadcrumbs items={crumbs} />
        <div className="grid gap-10 md:grid-cols-2">
          <div>
            <ImageWithFallback
              src={activeImage}
              alt={`${p.name} (${p.styleCode}) — view ${selectedIdx + 1}`}
              loading="eager"
              fallbackLabel={p.name}
              className="aspect-[3/4] w-full border border-gold/30 object-cover"
            />
            {gallery.length > 1 && (
              <div className="mt-3 grid grid-cols-4 gap-3">
                {gallery.map((imgSrc, idx) => (
                  <button
                    key={`${imgSrc}-${idx}`}
                    type="button"
                    onClick={() => setSelectedIdx(idx)}
                    aria-label={`View image ${idx + 1} of ${p.name}`}
                    className={`overflow-hidden border transition ${
                      selectedIdx === idx ? 'border-2 border-maroon' : 'border-gold/30 opacity-75 hover:opacity-100'
                    }`}
                  >
                    <ImageWithFallback
                      src={imgSrc}
                      alt={`${p.name} thumbnail ${idx + 1}`}
                      className="aspect-square w-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          <div>
            {p.isSample && (
              <span className="mb-3 inline-block border border-gold px-2.5 py-0.5 text-xs uppercase tracking-wider text-gold">
                Sample Listing
              </span>
            )}
            <Heading as="h1" className="!mb-3">{p.name}</Heading>
            <p className="mb-6 text-brown/90">{p.description}</p>

            <dl className="border-t border-gold/40">
              {rows.map(([k, v]) => (
                <div key={k} className="border-b border-gold/40 py-3">
                  <dt className="text-xs uppercase tracking-wider text-gold">{k}</dt>
                  <dd className="mt-1 text-brown">{v}</dd>
                </div>
              ))}
            </dl>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                className="btn"
                target="_blank"
                rel="noreferrer"
                href={whatsappLink(msg)}
              >
                <MessageCircle size={18} />
                Enquire on WhatsApp
              </a>
              <Link to={`/${p.category}`} className="btn-outline">
                Back to {categoryName}
              </Link>
            </div>
          </div>
        </div>
      </article>

      {related.length > 0 && (
        <section className="wrap border-t border-gold/30">
          <Heading>More in {categoryName}</Heading>
          <ProductGrid items={related} />
        </section>
      )}
    </Page>
  );
}
