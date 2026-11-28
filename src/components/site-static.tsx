import Link from "next/link";
import {
  CircleHelp,
  CreditCard,
  Headphones,
  MessageCircle,
  Monitor,
  Smartphone,
  Sparkles,
  Tv,
} from "lucide-react";
import { supportWhatsAppUrl } from "@/config/contact";
import { faqItems } from "@/data/faqs";

export const Icon = ({ name }: { name: string }) => {
  const Glyph =
    (
      {
        tv: Tv,
        devices: Monitor,
        phone: Smartphone,
        support: Headphones,
        help: CircleHelp,
        payment: CreditCard,
      } as Record<string, typeof Tv>
    )[name] || Sparkles;
  return <Glyph size={22} />;
};

export function PageHero({
  eyebrow,
  title,
  children,
}: {
  eyebrow: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="page-hero">
      <div className="shell">
        <div className="eyebrow">{eyebrow}</div>
        <h1>{title}</h1>
        <p>{children}</p>
      </div>
    </section>
  );
}

export function WhatsAppAction({
  href = supportWhatsAppUrl(),
  children = "Chat on WhatsApp",
  className = "btn whatsapp-action",
}: {
  href?: string;
  children?: React.ReactNode;
  className?: string;
}) {
  return (
    <a className={className} href={href} target="_blank" rel="noreferrer">
      <MessageCircle aria-hidden="true" size={17} />
      {children}
    </a>
  );
}

export const FAQs = ({ limit }: { limit?: number }) => (
  <div className="faq">
    {faqItems.slice(0, limit).map(([question, answer]) => (
      <details key={question}>
        <summary>{question}</summary>
        <p>{answer}</p>
      </details>
    ))}
  </div>
);

export function CTA() {
  return (
    <section className="section">
      <div
        className="shell card"
        style={{
          padding: "clamp(30px,6vw,75px)",
          background:
            "radial-gradient(circle at 80% 10%,#20d4df36,transparent 26%),radial-gradient(circle at 10% 100%,#705cff46,transparent 35%),#111b2b",
        }}
      >
        <div className="eyebrow">A more considered way to watch</div>
        <h2
          style={{
            fontSize: "clamp(34px,5vw,64px)",
            letterSpacing: "-.06em",
            maxWidth: 700,
          }}
        >
          Choose your next step with Zenora IPTV.
        </h2>
        <Link className="btn primary" href="/pricing" prefetch={false}>
          View pricing
        </Link>{" "}
        <Link className="btn ghost" href="/contact" prefetch={false}>
          Contact support
        </Link>
      </div>
    </section>
  );
}
