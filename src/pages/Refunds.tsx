import { SUPPORT_EMAIL } from "../config/links";
import { LegalPage, type LegalSection } from "../components/brand/LegalPage";

const mail = <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a>;

const summary = [
  { title: "Before you pay", text: "Cancel for free at any time. You haven't been charged." },
  { title: "Shop can't do it", text: "If a shop turns down a paid order before starting, you get a full refund." },
  { title: "Something's wrong", text: "Report it from your order, and we'll work it through with the shop." },
  { title: "Where it goes", text: "Refunds go back to the card or wallet you paid with." },
];

const sections: LegalSection[] = [
  {
    id: "before-payment",
    title: "Cancelling before you pay",
    body: (
      <p>
        You pay for a marketplace order only after a shop accepts it. Until then, open the order and choose <strong>Cancel order</strong>.
        There's no charge, so there's nothing to refund.
      </p>
    ),
  },
  {
    id: "after-payment",
    title: "Cancelling after you pay",
    body: (
      <p>
        Once you've paid, the shop may start straight away, so you can't cancel in the app. Contact us as soon as you can at {mail}. If
        the shop hasn't started, we'll ask it to stop and arrange a refund. If it has started, you may have to pay for materials already
        used or work already done.
      </p>
    ),
  },
  {
    id: "shop-declines",
    title: "If the shop can't complete your order",
    body: (
      <p>
        If a shop turns down a paid order before starting work, we cancel it and refund you in full automatically. If the automatic
        refund doesn't go through, our team completes it by hand.
      </p>
    ),
  },
  {
    id: "problems",
    title: "If something is wrong with your print",
    body: (
      <>
        <p>
          Tell us as soon as possible after you receive it. Report the problem from your order or email {mail} with your order number and
          clear photos. Please keep the items until it's settled.
        </p>
        <p>We'll look into it with the shop. You may get a reprint, or a partial or full refund, if the order:</p>
        <ul>
          <li>doesn't match the product, size, material or quantity you ordered</li>
          <li>arrived damaged or has a clear printing fault</li>
          <li>never arrived</li>
        </ul>
      </>
    ),
  },
  {
    id: "not-covered",
    title: "What we can't usually refund",
    body: (
      <>
        <p>Printing is made to order, so we can't usually refund:</p>
        <ul>
          <li>mistakes in the files or details you approved, such as spelling, low-quality images or the wrong size</li>
          <li>small colour differences between your screen and the print</li>
          <li>a change of mind after printing has started</li>
        </ul>
        <p>This doesn't affect any rights the law gives you.</p>
      </>
    ),
  },
  {
    id: "timing",
    title: "How refunds are paid",
    body: (
      <p>
        Paystack sends refunds to the card or mobile money wallet you used. How long the money takes to appear depends on your bank or
        mobile network. If you're still waiting, email us your order number and we'll trace it.
      </p>
    ),
  },
];

export function Refunds() {
  return (
    <LegalPage
      title="Refund Policy"
      lede="When you can cancel, when you get your money back and how to report a problem."
      updated="17 December 2026"
      summary={summary}
      sections={sections}
    />
  );
}
