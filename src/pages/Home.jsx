import { Link } from 'react-router-dom';
import { Phone, MessageCircle, MapPin } from 'lucide-react';
import { Page, Heading, ProductGrid, ImageWithFallback } from '../components/ui';
import { shirts } from '../data/shirts';
import { dhotis } from '../data/dhotis';
import { images } from '../data/images';
import { brand, contact, whatsappLink } from '../config/brand';

export default function Home() {
  return (
    <Page
      title="Traditional South Indian Men's Shirts & Dhotis"
      description="RAANA — THE RULER. Traditional men's shirts and South Indian dhotis (veshti) by Raana Clothing Company, Erode — serving Tamil Nadu, Kerala, Karnataka, Andhra Pradesh, and Telangana."
      path="/"
    >
      {/* Hero Section */}
      <section className="relative flex min-h-[76vh] items-center overflow-hidden bg-maroon text-ivory md:min-h-[84vh]">
        <ImageWithFallback
          src={images.hero.main}
          alt="Folded crisp white and deep plum RAANA traditional men's shirts with antique gold zari-bordered veshti beside a brass kuthuvilakku"
          loading="eager"
          fetchPriority="high"
          fallbackLabel="RAANA — Traditional Men's Shirts & Veshtis"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-maroon/95 via-maroon/80 to-maroon/35"
        />
        <div className="relative z-10 mx-auto w-full max-w-6xl px-5 py-20 md:py-28">
          <div className="max-w-xl">
            <p className="font-serif text-4xl tracking-[.3em] text-ivory md:text-6xl">{brand.name}</p>
            <p className="mt-2 text-xs uppercase tracking-[.35em] text-gold">{brand.identity} · {brand.specialty}</p>
            <h1 className="mt-6 text-4xl leading-tight lg:text-6xl">
              {brand.quote}
            </h1>
            <p className="my-6 max-w-md text-ivory/90">
              South Indian traditional menswear dedicated exclusively to tailored men&apos;s shirts and classic veshtis.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link to="/shirts" className="btn !bg-ivory !text-maroon hover:!bg-gold hover:!text-brown">
                Explore Shirts
              </Link>
              <Link to="/dhotis" className="btn border border-gold bg-maroon/40 text-ivory backdrop-blur-sm hover:!bg-gold hover:!text-brown">
                Explore Dhotis
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Shirts */}
      <section className="wrap">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="mb-2 text-xs uppercase tracking-[.25em] text-gold">Signature Menswear</p>
            <Heading className="!mb-0">Featured Shirts</Heading>
          </div>
          <Link to="/shirts" className="btn-outline">View All Shirts</Link>
        </div>
        <ProductGrid items={shirts.slice(0, 3)} />
      </section>

      {/* Featured Dhotis */}
      <section className="border-t border-gold/30 bg-maroon/[0.03]">
        <div className="wrap">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="mb-2 text-xs uppercase tracking-[.25em] text-gold">Traditional Veshti</p>
              <Heading className="!mb-0">Featured Dhotis</Heading>
            </div>
            <Link to="/dhotis" className="btn-outline">View All Dhotis</Link>
          </div>
          <ProductGrid items={dhotis.slice(0, 3)} />
        </div>
      </section>

      {/* Our Brand Story */}
      <section className="wrap grid items-center gap-10 md:grid-cols-2">
        <ImageWithFallback
          src={images.about.barambariyam}
          alt="Traditional South Indian menswear heritage portrait"
          fallbackLabel="RAANA Brand Heritage"
          className="aspect-[4/5] w-full object-cover"
        />
        <div>
          <p className="mb-2 text-xs uppercase tracking-[.25em] text-gold">Our Brand Story</p>
          <Heading>Rooted in South Indian tradition</Heading>
          <p className="mb-4 font-serif text-lg italic text-maroon">"{brand.quote}"</p>
          <p className="mb-6 text-brown/90">
            RAANA focuses exclusively on two pillars of South Indian men&apos;s dressing: traditional men&apos;s shirts and classic dhotis (veshti). Designed for weddings, temple occasions, and dignified everyday wear.
          </p>
          <Link to="/about" className="btn">About RAANA</Link>
        </div>
      </section>

      {/* Our Craftsmanship */}
      <section className="border-y border-gold/30 bg-maroon/[0.03]">
        <div className="wrap grid items-center gap-10 md:grid-cols-2">
          <div>
            <p className="mb-2 text-xs uppercase tracking-[.25em] text-gold">Our Craftsmanship</p>
            <Heading>Care in every weave and border</Heading>
            <p className="mb-6 text-brown/90">
              From crisp woven cottons and subtle festive textures in our shirts to traditional zari and temple borders on our veshtis, every garment honours enduring South Indian aesthetics.
            </p>
            <Link to="/craft" className="btn">Explore Our Craft</Link>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="overflow-hidden border border-gold/40 bg-maroon/5 p-2">
              <ImageWithFallback
                src={images.dhotis.zariKaraiDetail}
                alt="Close-up of traditional gold zari karai border on veshti"
                fallbackLabel="Zari Karai Detail"
                className="aspect-square w-full object-cover"
              />
            </div>
            <div className="overflow-hidden border border-gold/40 bg-maroon/5 p-2">
              <ImageWithFallback
                src={images.manufacturing.taiyal}
                alt="Traditional menswear tailoring craftsmanship"
                fallbackLabel="Tailoring Craft"
                className="aspect-square w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* South India Presence */}
      <section className="bg-brown text-ivory">
        <div className="wrap grid items-center gap-10 md:grid-cols-2">
          <div>
            <p className="mb-2 text-xs uppercase tracking-[.25em] text-gold">South India Market &amp; Presence</p>
            <h2 className="mb-4 text-3xl md:text-5xl">Traditional Menswear Across South India</h2>
            <p className="mb-4 text-ivory/85">
              With existing presence in Erode Texvalley (Tamil Nadu) and retail shops in Mysore (Karnataka), RAANA serves traditional men&apos;s clothing demand across Tamil Nadu, Kerala, Karnataka, Andhra Pradesh, and Telangana.
            </p>
            <Link to="/retail" className="btn !bg-gold !text-brown hover:!bg-ivory">
              Explore South India Presence
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            {[
              ['Tamil Nadu', images.retail.tamilNadu],
              ['Karnataka', images.retail.karnataka],
              ['Kerala', images.retail.kerala],
              ['Andhra Pradesh', images.retail.andhraPradesh],
              ['Telangana', images.retail.telangana],
            ].map(([name, src]) => (
              <div key={name} className="overflow-hidden border border-gold/30">
                <ImageWithFallback
                  src={src}
                  alt={`RAANA presence in ${name}`}
                  fallbackLabel={name}
                  className="aspect-[16/10] w-full object-cover"
                />
                <p className="bg-brown/90 px-2 py-1.5 text-center text-xs text-ivory">{name}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="wrap">
        <div className="grid items-center gap-8 border border-gold/40 bg-ivory p-8 md:grid-cols-2 md:p-12">
          <div>
            <p className="mb-2 text-xs uppercase tracking-[.25em] text-gold">Get in Touch</p>
            <Heading className="!mb-4">Contact {brand.company}</Heading>
            <div className="space-y-3 text-sm text-brown/90">
              <p className="flex items-start gap-2">
                <MapPin className="mt-0.5 shrink-0 text-maroon" size={18} />
                <span>11, Nehru Nagar, Pallipalayam, Erode – 638006, Tamil Nadu, India</span>
              </p>
              <p className="flex items-center gap-2">
                <Phone className="shrink-0 text-maroon" size={18} />
                <span>
                  {contact.phones.map((num, i) => (
                    <span key={num}>
                      {i > 0 && ' / '}
                      <a className="underline hover:text-maroon" href={`tel:+91${num}`}>{num}</a>
                    </span>
                  ))}
                </span>
              </p>
            </div>
          </div>
          <div className="flex flex-wrap gap-3 md:justify-end">
            <a
              href={whatsappLink('Hello RAANA, I would like to enquire about your shirts and dhotis.')}
              target="_blank"
              rel="noreferrer"
              className="btn"
            >
              <MessageCircle size={18} />
              Enquire on WhatsApp
            </a>
            <Link to="/contact" className="btn-outline">Full Contact Details</Link>
          </div>
        </div>
      </section>
    </Page>
  );
}
