import PageHeader from '@/components/PageHeader';
import { COMPANY } from '@/lib/site';
import { pageMeta } from '@/lib/meta';

export const metadata = pageMeta('Privacy', 'How Golden Desert Investment Consultant handles personal information.', '/privacy');

export default function PrivacyPage() {
  return (
    <>
      <PageHeader label="Privacy" title="Privacy notice." />
      <section className="px-6 sm:px-10 lg:px-16 xl:px-20 py-16 max-w-3xl space-y-5 text-lg text-ink-soft leading-relaxed">
        <p>This website does not use advertising or tracking cookies, and it does not collect form data on a server.</p>
        <p>
          If you email us, including through the enquiry form, we use your name, contact details and message only to reply and to discuss your enquiry. We do not sell or share them with third parties.
        </p>
        <p>
          If you go on to invest, we collect the identity and source-of-funds information required by UAE anti-money-laundering rules. We keep it securely for as long as the law requires.
        </p>
        <p>
          To ask what we hold about you, or to have it deleted, email <a href={`mailto:${COMPANY.email}`} className="text-ink link-underline">{COMPANY.email}</a>.
        </p>
      </section>
    </>
  );
}
