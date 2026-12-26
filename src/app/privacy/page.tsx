import type { Metadata } from 'next';
import Container from '@/components/shared/Container';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description:
    'What information profitforafterschool.com collects through its forms, why we need it, who receives it, and how to ask us to delete it.',
  alternates: { canonical: '/privacy' },
};

/** Fact the site owner still has to confirm. None may remain at publication. */
function Todo({ children }: { children: string }) {
  return (
    <mark className="rounded bg-yellow-300 px-1 font-semibold text-black">
      [УТОЧНИТЬ: {children}]
    </mark>
  );
}

// Keep in sync with the form components and public/__forms.html.
const forms = [
  ['Free demo lesson', 'Home page', 'Name and email. The short form asks only for email.'],
  [
    'Free demo lesson',
    'For Afterschool Centers',
    'Name, email, center name, city and state, number of students (optional)',
  ],
  [
    'Free demo lesson',
    'For Spanish Schools',
    'School name, your name, email, number of students, age group you need help with',
  ],
  [
    'Pilot program application',
    'For Korean Schools',
    'School name, NAKS affiliation, your name, email, number of students, what you would like to add to your school (optional)',
  ],
  ['Call booking', 'Contact', 'Name, center name, phone number, email'],
];

function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mt-10 space-y-4 text-[17px] text-text-muted">
      <h2 className="text-2xl font-bold text-text">{title}</h2>
      {children}
    </section>
  );
}

export default function PrivacyPage() {
  return (
    <Container className="py-16 sm:py-20">
      <article className="mx-auto max-w-3xl">
        <h1 className="text-3xl font-bold sm:text-5xl">Privacy Policy</h1>
        <p className="mt-3 text-sm text-text-muted">
          Effective date: <Todo>дата публикации</Todo>
        </p>
        <p className="mt-6 rounded-2xl border border-border bg-surface p-6 text-lg">
          We collect only what you type into our forms and basic technical data
          needed to run the site. We use it to send your demo lesson, answer
          you, and schedule a call. You can ask us to delete it at any time.
        </p>

        <Block title="Who we are">
          <p>
            This policy covers the website profitforafterschool.com. The site is
            operated by <Todo>ArgoPrep Center LLC (DBA GoCoding)?</Todo>{' '}
            (“GoCoding,” “we,” “us”).
          </p>
          <p>
            Questions about your data: <Todo>info@gocoding.tech?</Todo>
          </p>
        </Block>

        <Block title="What we collect">
          <p>Each form collects only the fields you see on the page:</p>
          <div className="overflow-x-auto rounded-2xl border border-border">
            <table className="w-full text-left text-[15px]">
              <thead className="bg-surface text-text">
                <tr>
                  {['Form', 'Page', 'Information'].map((h) => (
                    <th key={h} scope="col" className="px-4 py-3 font-semibold">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {forms.map(([form, page, fields]) => (
                  <tr key={page} className="border-t border-border align-top">
                    <td className="px-4 py-3 text-text">{form}</td>
                    <td className="px-4 py-3">{page}</td>
                    <td className="px-4 py-3">{fields}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p>
            Our hosting provider, Netlify, also processes technical data when
            you visit the site or send a form, such as your IP address and
            browser type.
          </p>
          <p>
            The profit calculator runs in your browser. The numbers you enter
            there are not sent to us.
          </p>
        </Block>

        <Block title="Why we need it">
          <ul className="list-disc space-y-2 pl-6">
            <li>To send the demo lesson you asked for.</li>
            <li>To answer your question or review your application.</li>
            <li>To call you and schedule a meeting.</li>
            <li>To keep the site working and block spam.</li>
          </ul>
        </Block>

        <Block title="Where it is stored and who receives it">
          <p>
            Form submissions are stored by Netlify, which hosts this site and
            processes its forms, and are sent to our email inbox.{' '}
            <Todo>попадают ли заявки ещё куда-то: CRM, рассылка, таблицы?</Todo>
          </p>
          <p>
            We do not sell your personal information or share it with third
            parties for their own marketing.{' '}
            <Todo>подтвердить, что это так</Todo>
          </p>
          <p>We may disclose information if the law requires it.</p>
        </Block>

        <Block title="Cookies and tracking">
          <p>
            This website does not set cookies and does not use analytics or
            advertising trackers. Links to other websites lead to services with
            their own privacy policies.
          </p>
        </Block>

        <Block title="How long we keep it and how to delete it">
          <p>
            We keep your request while we are in touch with you about it, and
            delete it when you ask us to, unless the law requires us to keep it.{' '}
            <Todo>подходит, или указать точный срок?</Todo>
          </p>
          <p>
            To see, correct, or delete your information, email{' '}
            <Todo>info@gocoding.tech?</Todo> from the address you used in the
            form.
          </p>
        </Block>

        <Block title="Children">
          <p>
            This website is for owners and staff of education centers. It is not
            directed to children, and we do not knowingly collect information
            from children here. Please do not enter students’ names or other
            details about them in our forms. If you think a child has sent us
            information, email us and we will delete it.
          </p>
        </Block>

        <Block title="Online lesson platform">
          <p>
            <Todo>
              адрес платформы, есть ли у неё своя политика, какие данные учителей и учеников она собирает
            </Todo>
          </p>
        </Block>

        <Block title="Changes to this policy">
          <p>
            If we change this policy, we will post the new version on this page
            and update the effective date.
          </p>
        </Block>
      </article>
    </Container>
  );
}
