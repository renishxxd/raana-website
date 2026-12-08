import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { MessageCircle } from 'lucide-react';
import { categories } from '../data/products';
import { images } from '../data/images';
import { brand, siteUrl, whatsappLink } from '../config/brand';

export const supportedLanguages = [
  { code: 'en', label: 'English', pathPrefix: '', active: true },
  { code: 'ta', label: 'Tamil', pathPrefix: '/ta', active: false },
  { code: 'ml', label: 'Malayalam', pathPrefix: '/ml', active: false },
  { code: 'kn', label: 'Kannada', pathPrefix: '/kn', active: false },
  { code: 'te', label: 'Telugu', pathPrefix: '/te', active: false },
];

export function Page({ title, description, path = '', breadcrumbs = [], noIndex = false, children }) {
  useEffect(() => {
    const fullTitle = `${title} | ${brand.name} — ${brand.identity}`;
    document.title = fullTitle;

    const setMeta = (selector, attr, val) => {
      const el = document.querySelector(selector);
      if (el) el.setAttribute(attr, val);
    };

    const routePath = path || '/';
    const canonicalUrl = siteUrl ? `${siteUrl}${routePath}` : routePath;
    setMeta('meta[name="description"]', 'content', description);
    setMeta('meta[name="robots"]', 'content', noIndex ? 'noindex, follow' : 'index, follow');
    setMeta('meta[property="og:title"]', 'content', fullTitle);
    setMeta('meta[property="og:description"]', 'content', description);
    setMeta('meta[property="og:url"]', 'content', canonicalUrl);
    setMeta('meta[name="twitter:title"]', 'content', fullTitle);
    setMeta('meta[name="twitter:description"]', 'content', description);
    setMeta('link[rel="canonical"]', 'href', canonicalUrl);

    const existingScript = document.getElementById('raana-breadcrumb-schema');
    if (breadcrumbs.length > 0 && !noIndex) {
      const schema = {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: breadcrumbs.map((b, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          name: b.label,
          item: siteUrl ? `${siteUrl}${b.to}` : b.to,
        })),
      };
      const script = existingScript || document.createElement('script');
      script.id = 'raana-breadcrumb-schema';
      script.type = 'application/ld+json';
      script.textContent = JSON.stringify(schema);
      if (!existingScript) document.head.appendChild(script);
    } else if (existingScript) {
      existingScript.remove();
    }
  }, [title, description, path, breadcrumbs, noIndex]);

  return children;
}

export function Breadcrumbs({ items = [] }) {
  if (!items.length) return null;
  return (
    <nav aria-label="Breadcrumb" className="mb-6 text-xs uppercase tracking-wider text-gold">
      <ol className="flex flex-wrap items-center gap-2">
        {items.map((item, idx) => {
          const isLast = idx === items.length - 1;
          return (
            <li key={item.to} className="flex items-center gap-2">
              {idx > 0 && <span aria-hidden="true">/</span>}
              {isLast ? (
                <span aria-current="page" className="text-maroon">{item.label}</span>
              ) : (
                <Link to={item.to} className="hover:underline">{item.label}</Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

export const Heading = ({ children, as: Tag = 'h2', className = '' }) => (
  <Tag className={`mb-6 text-3xl text-maroon md:text-5xl ${className}`}>{children}</Tag>
);

export function ImageWithFallback({
  src,
  alt,
  className = '',
  loading = 'lazy',
  fetchPriority,
  fallbackLabel,
}) {
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [src]);

  if (!src || failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center border border-gold/40 bg-maroon/10 p-6 text-center text-maroon/80 ${className}`}
      >
        <span className="font-serif text-lg tracking-[0.25em] text-maroon">{brand.name}</span>
        <span className="mt-2 max-w-[16rem] text-xs leading-relaxed opacity-80">
          {fallbackLabel || alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      decoding="async"
      fetchPriority={fetchPriority}
      onError={() => setFailed(true)}
      className={className}
    />
  );
}

export const ProductGrid = ({ items }) => (
  <div className="grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
    {items.map((p) => {
      const primaryImage = p.images?.[0];
      const msg = `Hello RAANA, I am interested in ${p.name} (Style Code: ${p.styleCode}). Please share more details.`;

      return (
        <article key={p.id} className="flex flex-col border border-gold/30 bg-ivory">
          <Link to={`/product/${p.styleCode}`} className="group block overflow-hidden bg-maroon/5">
            <ImageWithFallback
              src={primaryImage}
              alt={`${p.name} (${p.styleCode})`}
              fallbackLabel={p.name}
              className="aspect-[3/4] w-full object-cover transition duration-500 group-hover:scale-105"
            />
          </Link>
          <div className="flex flex-1 flex-col p-5">
            <div className="mb-1 flex items-center justify-between gap-2 text-xs uppercase tracking-wider text-gold">
              <span>{p.styleCode}</span>
              {p.isSample && <span className="border border-gold/50 px-2 py-0.5 text-[10px]">Sample</span>}
            </div>
            <h3 className="text-xl text-maroon">
              <Link to={`/product/${p.styleCode}`} className="hover:underline">
                {p.name}
              </Link>
            </h3>
            <p className="mt-2 text-sm text-brown/85">{p.description}</p>
            <dl className="mt-4 space-y-1 border-t border-gold/30 pt-3 text-xs text-brown/80">
              {p.fabric && (
                <div><dt className="inline font-medium text-maroon">Fabric: </dt><dd className="inline">{p.fabric}</dd></div>
              )}
              {p.borderDesign && (
                <div><dt className="inline font-medium text-maroon">Border: </dt><dd className="inline">{p.borderDesign}</dd></div>
              )}
              <div><dt className="inline font-medium text-maroon">Colours: </dt><dd className="inline">{p.colours.join(', ')}</dd></div>
              <div><dt className="inline font-medium text-maroon">Sizes: </dt><dd className="inline">{p.sizes.join(', ')}</dd></div>
            </dl>
            <div className="mt-5 flex flex-wrap gap-2 pt-2">
              <Link to={`/product/${p.styleCode}`} className="btn flex-1 text-xs">
                View Details
              </Link>
              <a
                href={whatsappLink(msg)}
                target="_blank"
                rel="noreferrer"
                className="btn-outline flex-1 text-xs"
                aria-label={`Enquire on WhatsApp about ${p.name}`}
              >
                <MessageCircle size={15} />
                WhatsApp
              </a>
            </div>
          </div>
        </article>
      );
    })}
  </div>
);

const categoryMeta = {
  shirts: {
    to: '/shirts',
    image: images.shirts.araliMaroon,
    alt: 'South Indian man wearing traditional RAANA maroon shirt',
    subtitle: 'Tailored cotton and festive shirts (Sattai) crafted for traditional elegance.',
  },
  dhotis: {
    to: '/dhotis',
    image: images.dhotis.kalyanaZari,
    alt: 'Traditional South Indian white veshti with antique gold zari karai border',
    subtitle: 'Classic white veshtis with zari and temple borders.',
  },
};

export const CategoryGrid = () => (
  <div className="grid gap-6 md:grid-cols-2">
    {categories.map((c) => {
      const meta = categoryMeta[c.id];
      return (
        <Link key={c.id} to={meta.to} className="group relative overflow-hidden border border-gold/40 bg-ivory">
          <ImageWithFallback
            src={meta.image}
            alt={meta.alt}
            fallbackLabel={c.name}
            className="aspect-[4/5] w-full object-cover transition duration-500 group-hover:scale-105"
          />
          <div className="absolute inset-x-0 bottom-0 bg-ivory/95 p-5">
            <span className="block font-serif text-2xl text-maroon">{c.name}</span>
            <span className="mt-1 block text-sm text-brown/80">{meta.subtitle}</span>
          </div>
        </Link>
      );
    })}
  </div>
);
