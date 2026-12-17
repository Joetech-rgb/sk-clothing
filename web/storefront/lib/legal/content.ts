import { BUSINESS } from "./business";

export interface LegalSection {
  heading: string;
  paragraphs: string[];
}

export interface LegalDocument {
  slug: "privacy" | "terms" | "refunds";
  title: string;
  summary: string;
  sections: LegalSection[];
}

const CONTACT = `${BUSINESS.email} or ${BUSINESS.phone}`;

/**
 * DRAFT text written from how the shop actually works, for the owner and a lawyer to review. It is
 * not legal advice. Anything in [square brackets] is a decision or a fact the business must supply.
 */
export const PRIVACY: LegalDocument = {
  slug: "privacy",
  title: "Privacy policy",
  summary: "What we collect when you shop with us, why, who sees it, and your rights.",
  sections: [
    {
      heading: "Who we are",
      paragraphs: [
        `${BUSINESS.tradingName} is run by ${BUSINESS.legalName}, ${BUSINESS.address}. We are registered with the Data Protection Commission of Ghana (${BUSINESS.dataProtectionRegistration}).`,
      ],
    },
    {
      heading: "What we collect",
      paragraphs: [
        "Your name and phone number, and your email address if you give it, so we can run your order and contact you about it.",
        "Your delivery details: a station, or an address and a pin on the map.",
        "Your orders and their status, including whether they were paid, delivered or refunded.",
        "We do not see or store your card number. Card and mobile money payments are handled by our payment provider, Paystack.",
        "Technical records that help us keep the shop safe and fix faults. We do not keep the text of messages we send you or your phone number in our error logs.",
      ],
    },
    {
      heading: "How we use it",
      paragraphs: [
        "To take your order, hold the items for you, collect payment, deliver, and refund you when that is due.",
        "To send you messages about your order by text and, if you gave an email address, by email: that we received it, that payment arrived, your delivery code, a cancellation, or a refund.",
        "To keep the shop secure, prevent fraud and abuse, and to answer your questions.",
      ],
    },
    {
      heading: "Who we share it with",
      paragraphs: [
        "Only the services we need to run the shop: Paystack (payments), Africa's Talking (text messages), Resend (email), Mapbox (the delivery map), Cloudflare (network protection), Sentry (fault monitoring) and our hosting provider.",
        "Delivery riders see what they need to deliver your order. We do not sell your information.",
      ],
    },
    {
      heading: "How long we keep it",
      paragraphs: [
        "We keep order records for [RETENTION PERIOD] because we need them for accounts, refunds and disputes. After that we delete or anonymise them.",
      ],
    },
    {
      heading: "Your rights",
      paragraphs: [
        "Under the Data Protection Act, 2012 (Act 843) you can ask to see the information we hold about you, ask us to correct it, and ask us to delete it where the law allows.",
        `To do any of this, contact us at ${CONTACT}.`,
      ],
    },
    {
      heading: "Cookies and your bag",
      paragraphs: [
        "We use a cookie to keep you signed in. Your bag is stored on your own phone or computer, and it is not sent to us until you check out.",
      ],
    },
    {
      heading: "Security",
      paragraphs: [
        "Pages are served over an encrypted connection. Sign-in codes expire and are limited so that they cannot be guessed. Your delivery code is not stored in a readable form.",
      ],
    },
    {
      heading: "Changes and contact",
      paragraphs: [
        `We will post any change to this policy on this page. Questions: ${CONTACT}.`,
      ],
    },
  ],
};

export const TERMS: LegalDocument = {
  slug: "terms",
  title: "Terms of use",
  summary: "The rules for ordering, paying and receiving what you buy from us.",
  sections: [
    {
      heading: "About these terms",
      paragraphs: [
        `By using this shop you agree to these terms. The shop is run by ${BUSINESS.legalName} (${BUSINESS.tradingName}), ${BUSINESS.address}.`,
      ],
    },
    {
      heading: "Prices and stock",
      paragraphs: [
        "All prices are in Ghana cedis (GHS). Our system works out the price and the total, so the amount you see at checkout is the amount you pay.",
        "When you start to check out we hold the items for you for 15 minutes. If you pay after that and the items are gone, we refund your payment in full.",
      ],
    },
    {
      heading: "Placing and paying for an order",
      paragraphs: [
        "You can order as a guest or with an account. You can pay online by card or mobile money, or choose pay on delivery where it is offered. For pay on delivery we phone you to confirm the order before we pack it.",
        "An order is confirmed when your payment is confirmed, or, for pay on delivery, when we have confirmed it with you.",
      ],
    },
    {
      heading: "Delivery",
      paragraphs: [
        "You can collect your order, have it sent to a station, or have it delivered to your door. The delivery fee is shown at checkout. If your place is not on our list, we work out the fee and send you a text with the total and how to pay.",
        "When your order goes out for delivery we send you a delivery code. Give it to the rider only when you have received your items.",
      ],
    },
    {
      heading: "Cancellations",
      paragraphs: [
        "We cancel an order that has not been paid for after [24 hours] for online orders, and after [72 hours] for orders waiting for a delivery fee or for our phone confirmation. [CONFIRM THESE TIMES.]",
        "To cancel an order you have paid for, contact us as soon as possible. See our refund policy.",
      ],
    },
    {
      heading: "Our responsibility",
      paragraphs: [
        "[LIMITS ON LIABILITY, TO BE WRITTEN WITH A LAWYER.] Nothing in these terms limits your rights under Ghanaian law.",
      ],
    },
    {
      heading: "Changes and law",
      paragraphs: [
        "We may change these terms and will post the new version here. These terms are governed by the laws of Ghana.",
      ],
    },
  ],
};

export const REFUNDS: LegalDocument = {
  slug: "refunds",
  title: "Refund and returns policy",
  summary: "When you get your money back, how, and how long it takes.",
  sections: [
    {
      heading: "When we cannot complete your order",
      paragraphs: [
        "If you have paid and we cannot fulfil the order, for example because an item ran out of stock or the order was cancelled, we refund the full amount you paid.",
        "Refunds go back to the way you paid, through Paystack. You do not need to ask.",
      ],
    },
    {
      heading: "If you paid twice",
      paragraphs: [
        "If the same order is paid twice by mistake, we refund the extra payment in full.",
      ],
    },
    {
      heading: "How long a refund takes",
      paragraphs: [
        "We start the refund straight away and send you a text. It can take a few days to reach you, depending on your bank or mobile money provider.",
        "If a refund cannot be sent automatically, our team handles it and contacts you.",
      ],
    },
    {
      heading: "Returns",
      paragraphs: [
        "You can return an item within [RETURN WINDOW, PER PRODUCT TYPE] of receiving it if it is unused and in its original condition. [DESCRIBE ITEMS THAT CANNOT BE RETURNED, FOR EXAMPLE UNDERWEAR OR PERFUME.]",
        "[SAY WHO PAYS FOR RETURN DELIVERY, AND WHETHER THE ORIGINAL DELIVERY FEE IS REFUNDED.]",
      ],
    },
    {
      heading: "Orders you have not paid for",
      paragraphs: [
        "An order that is not paid within the time in our terms is cancelled and nothing is charged.",
      ],
    },
    {
      heading: "How to contact us",
      paragraphs: [
        `Tell us your order number and what went wrong: ${CONTACT}.`,
      ],
    },
  ],
};

export const LEGAL_DOCUMENTS: LegalDocument[] = [PRIVACY, TERMS, REFUNDS];

/** Every [bracketed] item still to be filled in on a document. */
export function placeholders(policy: LegalDocument): string[] {
  const text = [policy.title, policy.summary]
    .concat(policy.sections.flatMap((s) => [s.heading, ...s.paragraphs]))
    .join(" ");
  return text.match(/\[[^\]]+\]/g) ?? [];
}

export function unfilledPlaceholders(): string[] {
  return LEGAL_DOCUMENTS.flatMap(placeholders);
}
