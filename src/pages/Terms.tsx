import { useMemo } from "react";
import { type CountryConfig } from "../config/countries";
import { SUPPORT_EMAIL } from "../config/links";
import { LegalPage, type LegalSection } from "../components/brand/LegalPage";

const mail = <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a>;

const summary = [
  { title: "We connect, shops print", text: "Printdecore runs the marketplace. Independent print shops produce your order." },
  { title: "Pay after acceptance", text: "You pay for a marketplace order once a shop has accepted it." },
  { title: "Check before you pay", text: "Shops print what you send, so review your files, sizes and quantities." },
  { title: "Own what you upload", text: "Only print designs you own or have permission to use." },
];

const buildSections = (locale: string): LegalSection[] => [
  {
    id: "agreement",
    title: "Our agreement",
    body: (
      <>
        <p>
          These terms apply when you use the Printdecore website or customer app, or place an order through them. By using Printdecore you
          agree to them. If you don't agree, please don't use the service.
        </p>
        <p>Print shops that sell on Printdecore also agree to separate terms covering plans, commission and payouts.</p>
      </>
    ),
  },
  {
    id: "your-account",
    title: "Your account",
    body: (
      <ul>
        <li>You must be 18 or older to place an order, or have permission from a parent or guardian.</li>
        <li>Give us accurate details and keep them up to date, so shops can reach you.</li>
        <li>Keep your password private. You're responsible for orders placed from your account.</li>
        <li>Tell us at {mail} if you think someone else has used it.</li>
      </ul>
    ),
  },
  {
    id: "our-role",
    title: "Our role",
    body: (
      <>
        <p>
          Printdecore provides the marketplace: finding shops, quotes, payment, order tracking and support. Print shops are independent
          businesses, not our employees or agents. The shop that accepts your order is responsible for producing it to the specification
          you agreed.
        </p>
        <p>We check shops before they join, and we'll help sort out problems between you and a shop.</p>
      </>
    ),
  },
  {
    id: "orders",
    title: "Orders and quotes",
    body: (
      <>
        <ul>
          <li>Placing an order sends it to the shop you chose, or to shops near you. It's confirmed once a shop accepts and you've paid.</li>
          <li>If no shop accepts in time, you can search again or cancel at no cost.</li>
          <li>For custom jobs, you'll get a quote first. Nothing is produced until you approve and pay for it.</li>
          <li>Check your files, spelling, sizes, colours and quantities before you pay. Printed colours can look slightly different from your screen.</li>
          <li>Ready times are estimates. We'll let you know if a shop needs longer.</li>
        </ul>
        <p>The Print Assistant is an AI and can make mistakes. The details and price on your order or quote are the ones that count.</p>
      </>
    ),
  },
  {
    id: "payment",
    title: "Prices and payment",
    body: (
      <>
        <p>
          Shops set their own prices, and you'll see the total before you pay. Payments are processed by Paystack by mobile money or card,
          and Paystack's own terms apply. Delivery may cost extra, and we'll show you when it does.
        </p>
        <p>If a price is clearly wrong because of an error, the shop or Printdecore may cancel the order and refund you in full.</p>
      </>
    ),
  },
  {
    id: "cancellations",
    title: "Cancellations and refunds",
    body: (
      <p>
        You can cancel for free at any time before you pay. After that, our{" "}
        <a href={`/${locale}/refunds`}>Refund Policy</a> explains what happens.
      </p>
    ),
  },
  {
    id: "your-content",
    title: "Your files and designs",
    body: (
      <>
        <p>
          You keep ownership of everything you upload. You give Printdecore and the shops handling your order permission to store, copy,
          adjust and print it, only to provide the service.
        </p>
        <p>You must have the right to use your files. Don't upload or order anything that:</p>
        <ul>
          <li>copies someone else's work, logo or brand without permission</li>
          <li>is illegal, fraudulent, hateful, threatening or sexually exploitative</li>
          <li>imitates banknotes, identity documents, certificates or official stamps</li>
          <li>contains viruses or harmful code</li>
        </ul>
        <p>We and the shops can refuse or remove these, and we may report them to the authorities.</p>
      </>
    ),
  },
  {
    id: "fair-use",
    title: "Using Printdecore fairly",
    body: (
      <p>
        Please don't abuse shops or staff, post false reviews, try to break or copy the service, collect other people's data, or use
        Printdecore to commit fraud. We may suspend or close accounts that do.
      </p>
    ),
  },
  {
    id: "liability",
    title: "Our responsibility to you",
    body: (
      <>
        <p>
          We work to keep Printdecore accurate and available, but we can't promise it will never have faults or interruptions. As far as
          the law allows, we aren't responsible for indirect losses, such as lost profit or a missed event, and our total responsibility
          for an order is limited to what you paid for it.
        </p>
        <p>Nothing in these terms limits rights the law gives you, or responsibility that can't legally be limited.</p>
      </>
    ),
  },
  {
    id: "ending",
    title: "Closing your account",
    body: (
      <p>
        You can stop using Printdecore at any time and{" "}
        <a href={`/${locale}/privacy#delete-account`}>ask us to delete your account</a>. Orders you've already paid for will still be
        completed or refunded.
      </p>
    ),
  },
  {
    id: "law",
    title: "Law and disputes",
    body: (
      <p>
        These terms follow the laws of Ghana. Please contact us first at {mail} so we can try to put things right. If we can't, the
        courts of Ghana can decide, unless the law in your country lets you go to court there.
      </p>
    ),
  },
  {
    id: "changes",
    title: "Changes to these terms",
    body: (
      <p>
        We may update these terms as Printdecore grows. We'll change the date on this page and tell you about significant changes. The
        terms in place when you order apply to that order.
      </p>
    ),
  },
];

export function Terms({ country }: { country: CountryConfig }) {
  const sections = useMemo(() => buildSections(country.locale), [country.locale]);
  return (
    <LegalPage
      title="Terms of Service"
      lede="The agreement between you and Printdecore when you order printing through us."
      updated="17 December 2026"
      summary={summary}
      sections={sections}
    />
  );
}
