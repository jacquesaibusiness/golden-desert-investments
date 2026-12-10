import PageHeader from '@/components/PageHeader';
import EnquiryForm from '@/components/EnquiryForm';
import { COMPANY } from '@/lib/site';
import { pageMeta } from '@/lib/meta';

export const metadata = pageMeta(
  'Contact Golden Desert Investment Consultant',
  'Contact Golden Desert Investment Consultant in Dubai Media City. Email info@goldendesert.ae to discuss investing in Dubai real estate.',
  '/contact',
);

export default function ContactPage() {
  return (
    <>
      <PageHeader
        label="Contact"
        title="Let's talk."
        intro="Tell us a little about what you are looking for. We reply within two working days, usually to arrange a call."
      />
      <section className="px-6 sm:px-10 lg:px-16 xl:px-20 py-16 md:py-20 grid grid-cols-1 lg:grid-cols-12 gap-14">
        <div className="lg:col-span-4 space-y-8">
          <div>
            <h2 className="label text-ink-soft font-sans mb-2">Email</h2>
            <a href={`mailto:${COMPANY.email}`} className="font-serif text-2xl link-underline">{COMPANY.email}</a>
          </div>
          {COMPANY.phoneDisplay && (
            <div>
              <h2 className="label text-ink-soft font-sans mb-2">Phone</h2>
              <a href={`tel:${COMPANY.phoneE164}`} className="font-serif text-2xl tabular-nums">{COMPANY.phoneDisplay}</a>
            </div>
          )}
          <div>
            <h2 className="label text-ink-soft font-sans mb-2">Office</h2>
            <address className="not-italic text-lg leading-relaxed">
              {COMPANY.address.street}<br />
              {COMPANY.address.area}<br />
              {COMPANY.address.city}, {COMPANY.address.country}
            </address>
            <a
              href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(COMPANY.mapsQuery)}`}
              target="_blank"
              rel="noopener"
              className="inline-block mt-3 text-[15px] link-underline"
            >
              Open in Google Maps ↗
            </a>
          </div>
          <p className="text-sm text-ink-soft leading-relaxed border-t border-line pt-6">
            We work with qualified investors and people introduced to us. Nothing on this website is an offer to invest. All enquiries are confidential, and anyone who invests goes through our identity and AML checks first.
          </p>
        </div>
        <div className="lg:col-span-8">
          <EnquiryForm />
        </div>
      </section>
    </>
  );
}
