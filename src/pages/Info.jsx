import { Link } from 'react-router-dom';
import { MapPin, Phone, MessageCircle, ExternalLink } from 'lucide-react';
import { Page, Heading, Breadcrumbs, ImageWithFallback } from '../components/ui';
import { brand, contact, whatsappLink } from '../config/brand';
import { images } from '../data/images';

const southIndiaStates = [
  {
    title: 'Tamil Nadu (TN)',
    description: 'Home to Raana Clothing Company in Pallipalayam, Erode and distribution at Erode Texvalley — serving traditional men’s shirts and veshti buyers across Tamil Nadu.',
    image: images.retail.tamilNadu,
    alt: 'Tamil Nadu temple heritage representing RAANA traditional men’s shirts and veshtis in Tamil Nadu',
  },
  {
    title: 'Karnataka (KA)',
    description: 'Existing retail shop presence in Mysore alongside growing demand for traditional menswear and dhoti collections across Karnataka.',
    image: images.retail.karnataka,
    alt: 'Karnataka heritage architecture representing RAANA traditional menswear in Karnataka',
  },
  {
    title: 'Kerala (KL)',
    description: 'Target South India market for classic white dhotis (veshti / mundu) with antique gold borders and traditional men’s shirts.',
    image: images.retail.kerala,
    alt: 'Traditional brass lamp representing RAANA traditional dhoti and shirt collections for Kerala',
  },
  {
    title: 'Andhra Pradesh (AP)',
    description: 'Target South India market for men’s traditional shirts, festive dhotis, and ceremonial South Indian menswear.',
    image: images.retail.andhraPradesh,
    alt: 'Gold zari border textile representing RAANA traditional wear for Andhra Pradesh',
  },
  {
    title: 'Telangana (TG)',
    description: 'Target South India market for men’s traditional clothing, tailored festive shirts, and classic veshtis.',
    image: images.retail.telangana,
    alt: 'Folded traditional fabrics representing RAANA traditional clothing for Telangana',
  },
];

export function Retail() {
  const crumbs = [{ label: 'Home', to: '/' }, { label: 'South India Presence', to: '/retail' }];
  return (
    <Page
      title="South India Presence | Traditional Men's Clothing"
      description="RAANA traditional men's shirts and dhotis — based in Erode (Tamil Nadu), present in Erode Texvalley and Mysore (Karnataka), serving Tamil Nadu, Kerala, Karnataka, Andhra Pradesh, and Telangana."
      path="/retail"
      breadcrumbs={crumbs}
    >
      <div className="wrap">
        <Breadcrumbs items={crumbs} />
        <p className="mb-2 text-xs uppercase tracking-[.25em] text-gold">South India Market</p>
        <Heading as="h1">Our Presence Across South India</Heading>
        <p className="mb-8 max-w-3xl text-brown/85">
          RAANA operates from Pallipalayam, Erode (Tamil Nadu), with known business presence at <strong>Erode Texvalley (Tamil Nadu)</strong> and <strong>retail shops in Mysore (Karnataka)</strong>, while serving retail buyers and customers across all five South Indian states.
        </p>

        <div className="mb-12 grid gap-6 border border-gold/40 bg-maroon/[0.03] p-6 md:grid-cols-2">
          <div>
            <h2 className="mb-2 text-xl text-maroon">Verified Business &amp; Retail Presence</h2>
            <ul className="list-disc space-y-1 pl-5 text-sm text-brown/90">
              <li>Office: Raana Clothing Company, 11, Nehru Nagar, Pallipalayam, Erode – 638006, Tamil Nadu</li>
              <li>Distribution Hub: Erode Texvalley, Tamil Nadu</li>
              <li>Retail Availability: Retail shops in Mysore, Karnataka</li>
            </ul>
          </div>
          <div>
            <h2 className="mb-2 text-xl text-maroon">South India Target States</h2>
            <p className="text-sm text-brown/90">
              We welcome retail and wholesale enquiries from Kerala (KL), Tamil Nadu (TN), Andhra Pradesh (AP), Karnataka (KA), and Telangana (TG). Direct enquiry is available via phone or WhatsApp.
            </p>
          </div>
        </div>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {southIndiaStates.map((state) => (
            <section key={state.title} className="border-t-4 border-gold pt-5">
              <ImageWithFallback
                src={state.image}
                alt={state.alt}
                fallbackLabel={state.title}
                className="mb-4 aspect-[16/10] w-full object-cover"
              />
              <h2 className="mb-2 text-2xl text-maroon">{state.title}</h2>
              <p className="text-sm text-brown/90">{state.description}</p>
            </section>
          ))}
        </div>
        <Link to="/contact" className="btn mt-10">Enquire about availability</Link>
      </div>
    </Page>
  );
}

export function Contact() {
  const crumbs = [{ label: 'Home', to: '/' }, { label: 'Contact', to: '/contact' }];
  return (
    <Page
      title="Contact Raana Clothing Company, Erode"
      description="Contact Raana Clothing Company at 11, Nehru Nagar, Pallipalayam, Erode – 638006, Tamil Nadu. Call 9095059258 or 9626318500 for RAANA shirts and dhotis."
      path="/contact"
      breadcrumbs={crumbs}
    >
      <div className="wrap grid items-center gap-10 md:grid-cols-2">
        <div>
          <Breadcrumbs items={crumbs} />
          <p className="mb-2 text-xs uppercase tracking-[.25em] text-gold">{brand.name} · {brand.identity}</p>
          <Heading as="h1">Contact</Heading>
          <p className="mb-6 font-serif text-lg italic text-maroon">"{brand.quote}"</p>

          <a
            className="btn"
            target="_blank"
            rel="noreferrer"
            href={whatsappLink('Hello RAANA, I would like to enquire about your shirts and dhotis.')}
          >
            <MessageCircle size={18} />
            Enquire on WhatsApp
          </a>

          <div className="mt-8 space-y-6 border-t border-gold/40 pt-6">
            <div className="flex items-start gap-3">
              <MapPin className="mt-1 shrink-0 text-maroon" size={20} />
              <div>
                {contact.addressLines.map((line, i) => (
                  <p key={line} className={i === 0 ? 'font-medium text-maroon' : 'text-brown/90'}>
                    {line}
                  </p>
                ))}
                <a
                  href={contact.mapsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-2 inline-flex items-center gap-1 text-sm text-maroon underline hover:text-brown"
                >
                  Open in Google Maps
                  <ExternalLink size={14} />
                </a>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Phone className="mt-1 shrink-0 text-maroon" size={20} />
              <div>
                <p className="text-xs uppercase tracking-wider text-gold">Phone</p>
                <p className="mt-1">
                  {contact.phones.map((num, i) => (
                    <span key={num}>
                      {i > 0 && ' / '}
                      <a className="underline hover:text-maroon" href={`tel:+91${num}`}>
                        {num}
                      </a>
                    </span>
                  ))}
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="overflow-hidden border border-gold/40 bg-maroon/5 p-2">
          <ImageWithFallback
            src={images.about.contactShowroom}
            alt="RAANA South Indian menswear showroom featuring folded cotton shirts, gold zari veshtis, and a brass lamp"
            loading="eager"
            fallbackLabel="Raana Clothing Company"
            className="aspect-[4/3] w-full object-cover"
          />
        </div>
      </div>
    </Page>
  );
}

export function NotFound() {
  return (
    <Page title="Page not found" description="This page does not exist." path="/404" noIndex>
      <div className="wrap">
        <Heading as="h1">Page not found</Heading>
        <div className="flex flex-wrap gap-3">
          <Link className="btn" to="/shirts">Explore Shirts</Link>
          <Link className="btn-outline" to="/dhotis">Explore Dhotis</Link>
        </div>
      </div>
    </Page>
  );
}
