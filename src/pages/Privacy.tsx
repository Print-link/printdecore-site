import { SUPPORT_EMAIL } from "../config/links";
import { LegalPage, type LegalSection } from "../components/brand/LegalPage";

/**
 * What this says has to match what the apps and the backend really do. If you
 * add a provider, a tracker or a new kind of data, change it here too, and in
 * the App Privacy answers in App Store Connect.
 */
const mail = <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a>;

const summary = [
  { title: "We don't sell your data", text: "We don't show third-party ads or track you across other apps and websites." },
  { title: "Shops see what they need", text: "A print shop gets your contact details only once it has your order." },
  { title: "Paystack handles payment", text: "We never see or store your full card number or PIN." },
  { title: "You're in control", text: "Delete your account yourself, or ask us to correct or copy your data." },
];

const sections: LegalSection[] = [
  {
    id: "who-we-are",
    title: "Who we are",
    body: (
      <>
        <p>
          Printdecore is a marketplace that connects people who need printing with print shops near them. This policy covers the
          Printdecore website, the Printdecore customer app on the web and on mobile, and orders placed through them.
        </p>
        <p>
          In this policy, "we" and "us" mean Printdecore, based in Accra, Ghana. We decide how your personal data is used and are
          responsible for it. Questions? Write to {mail}.
        </p>
      </>
    ),
  },
  {
    id: "what-we-collect",
    title: "What we collect",
    body: (
      <>
        <p>You can browse products and shops without an account. When you use more of Printdecore, we collect:</p>
        <ul>
          <li><strong>Account details:</strong> your name, email address, phone number and password, and a profile photo if you have one. Passwords are stored scrambled, so we can't read them.</li>
          <li><strong>Orders and files:</strong> what you order, the designs, documents and photos you upload, your instructions, quotes and order history.</li>
          <li><strong>Delivery details:</strong> the address or map pin you choose for delivery.</li>
          <li><strong>Location:</strong> your precise location, only if you allow it. See "Your location" below.</li>
          <li><strong>Messages:</strong> chats with the Print Assistant and our team, reports about an order, and messages you send us.</li>
          <li><strong>Reviews and likes:</strong> ratings and reviews you leave for shops, and artwork you like.</li>
          <li><strong>Payment records:</strong> the amount, date, status and reference of each payment. Paystack collects your card or mobile money details, not us.</li>
          <li><strong>Device information:</strong> a notification token if you turn alerts on, and technical details such as your IP address and browser or app type.</li>
          <li><strong>Usage information:</strong> in some of our apps, which steps of a form were opened or completed, so we can make them easier to use.</li>
        </ul>
        <p>
          If you message a print shop on WhatsApp and that shop uses Printdecore to manage its messages, we process that chat on the
          shop's behalf.
        </p>
      </>
    ),
  },
  {
    id: "how-we-use-it",
    title: "How we use it",
    body: (
      <>
        <ul>
          <li><strong>To run your orders:</strong> find a shop, prepare quotes, take payment, arrange pickup or delivery, and handle refunds.</li>
          <li><strong>To keep you informed:</strong> order updates by notification, email or WhatsApp.</li>
          <li><strong>To help you:</strong> answer questions and sort out problems with an order.</li>
          <li><strong>To keep Printdecore safe:</strong> confirm your email, prevent fraud and fix faults.</li>
          <li><strong>To improve Printdecore:</strong> learn which features work and where people get stuck.</li>
          <li><strong>To meet the law:</strong> keep the financial records we're required to keep.</li>
        </ul>
        <p>
          We do this because it's needed to provide the service you asked for, because you agreed to it, because the law requires it, or
          because we have a fair business reason that doesn't override your rights.
        </p>
      </>
    ),
  },
  {
    id: "location",
    title: "Your location",
    body: (
      <>
        <p>
          With your permission, we use your location to show print shops near you, send your order to nearby shops and set a delivery
          address. The mobile app reads it only while you're using the app, never in the background.
        </p>
        <p>
          When you're signed in on the mobile app, we save your most recent location to your account and update it as you move. On the
          web, we may use your IP address to estimate your area if you don't share your location.
        </p>
        <p>
          You can turn location off at any time in your phone or browser settings. Printdecore still works, and you can type an address
          instead.
        </p>
      </>
    ),
  },
  {
    id: "who-sees-it",
    title: "Who we share it with",
    body: (
      <>
        <p>We share only what each party needs:</p>
        <ul>
          <li>
            <strong>Print shops.</strong> Before a shop accepts, it can see the job: your first name, what you need, your files, the price
            and how far away you are. The shop that gets your order also sees your name, phone number, email and delivery details. If you
            choose a shop yourself, your order goes to that shop.
          </li>
          <li><strong>Paystack</strong> takes payments and processes refunds.</li>
          <li><strong>OpenAI or Anthropic</strong> power the Print Assistant. See "The Print Assistant and AI" below.</li>
          <li><strong>Google Firebase and Apple</strong> deliver notifications to your device.</li>
          <li><strong>Brevo</strong> sends our emails, and <strong>WhatsApp</strong> carries WhatsApp messages.</li>
          <li><strong>Cloudinary</strong> stores uploaded files and images. Our hosting and database providers store everything else.</li>
          <li><strong>Komoot Photon</strong> looks up the addresses you search for, and <strong>ipapi</strong> estimates your area on the web.</li>
        </ul>
        <p>
          We may also share data when the law requires it, to protect people from harm or fraud, or if our business is sold or merged.
          We don't sell your personal data.
        </p>
      </>
    ),
  },
  {
    id: "print-assistant",
    title: "The Print Assistant and AI",
    body: (
      <>
        <p>
          The Print Assistant is an AI. To answer you, it sends your messages and what you attach to our AI provider (OpenAI or Anthropic),
          which processes them for us. If you're signed in, it can also send your first name, phone number and recent orders and requests.
        </p>
        <p>
          The mobile app asks for your permission before your first message. You can turn this off at any time on the Account screen, and
          nothing more is sent unless you allow it again.
        </p>
        <p>Our team, and the shop if you're using a shop's assistant, may read the chat to help with your request.</p>
        <p>Please don't share passwords, card details or sensitive personal information in the chat. You can always order without the assistant.</p>
      </>
    ),
  },
  {
    id: "cookies",
    title: "Cookies and similar storage",
    body: (
      <>
        <p>
          We use your browser's storage to keep you signed in and to remember your cart, theme, country and recent location. The service
          needs these to work well. We don't use advertising cookies.
        </p>
        <p>
          Paystack's checkout and the videos on our website come from other companies, which may set their own cookies. Clearing your
          browser data removes what we've stored and signs you out.
        </p>
      </>
    ),
  },
  {
    id: "how-long",
    title: "How long we keep it",
    body: (
      <>
        <p>
          We keep your data while your account is open. After that, we keep only what we still need, such as payment and order records for
          tax, accounting, fraud prevention or an open dispute. We then delete it or remove anything that identifies you.
        </p>
      </>
    ),
  },
  {
    id: "delete-account",
    title: "Deleting your account",
    body: (
      <>
        <p>
          You can delete your account yourself. Open Account in the mobile app or on the web, choose "Delete account" and confirm. It
          happens straight away and can't be undone. Orders in progress need to be completed or cancelled first.
        </p>
        <p>
          We delete your name, email, phone number, password, saved location, notification tokens, chats, messages, written reviews and
          uploaded files. Files can take a little longer to clear from our storage. You're signed out everywhere.
        </p>
        <p>
          We keep order and payment records, and your star ratings, without your name or contact details. Paystack keeps its own payment
          records.
        </p>
        <p>
          Can't sign in? Email {mail} from the address on your account with the subject "Delete my account". We may ask you to confirm
          it's you, and we'll finish within 30 days.
        </p>
      </>
    ),
  },
  {
    id: "your-rights",
    title: "Your rights",
    body: (
      <>
        <p>Under Ghana's Data Protection Act, 2012 (Act 843) and similar laws in other countries we serve, you can ask us to:</p>
        <ul>
          <li>give you a copy of your data</li>
          <li>correct anything that's wrong</li>
          <li>delete your data or stop using it in a certain way</li>
          <li>stop sending you marketing</li>
        </ul>
        <p>
          You can edit your profile in the app, and withdraw a permission in your device settings. For anything else, email {mail}. If
          you're not happy with our answer, you can complain to the Data Protection Commission in Ghana, or to the regulator in your
          country.
        </p>
      </>
    ),
  },
  {
    id: "security",
    title: "Security and transfers",
    body: (
      <>
        <p>
          Data travels over encrypted connections, and staff can reach only what their role needs. No system is perfectly secure, so please
          use a strong password and tell us straight away if you think someone has used your account.
        </p>
        <p>Some of our providers store data outside your country. When that happens, we take steps to keep it protected.</p>
      </>
    ),
  },
  {
    id: "children",
    title: "Children",
    body: (
      <p>
        Printdecore isn't meant for children under 13, and we don't knowingly collect their data. If you think a child has given us their
        details, email {mail} and we'll delete them.
      </p>
    ),
  },
  {
    id: "changes",
    title: "Changes to this policy",
    body: (
      <p>
        If we change this policy, we'll update the date on this page. If the change is significant, we'll tell you in the app or by email
        before it takes effect.
      </p>
    ),
  },
];

export function Privacy() {
  return (
    <LegalPage
      title="Privacy Policy"
      lede="What Printdecore collects, why we need it, who sees it and the choices you have."
      updated="17 December 2026"
      summary={summary}
      sections={sections}
    />
  );
}
