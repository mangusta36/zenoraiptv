import Link from "next/link";
import { brand } from "@/config/brand";
import { nav } from "@/config/navigation";

export function Footer() {
  const footerLink = (href: string, label: React.ReactNode) => (
    <Link href={href} prefetch={false}>{label}</Link>
  );
  return <footer className="footer"><div className="shell footer-grid"><div><div className="brand"><i />Zenora IPTV</div><p className="muted">{brand.tagline} Flexible plans, compatible devices, and guided setup in one considered experience.</p></div><div><p className="footer-heading">Explore</p>{nav.slice(1, 5).map((item) => <Link key={item.href} href={item.href} prefetch={false}>{item.label}</Link>)}{footerLink("/how-it-works", "How it works")}{footerLink("/trial", "Paid trial information")}{footerLink("/about", "About Zenora IPTV")}</div><div><p className="footer-heading">Blog</p>{footerLink("/blog", "All articles")}{footerLink("/blog?category=fundamentals", "IPTV fundamentals")}{footerLink("/blog?category=performance", "Troubleshooting")}{footerLink("/blog?category=sports", "Live sports")}{footerLink("/blog?category=safety", "Safety & privacy")}</div><div><p className="footer-heading">Legal</p>{footerLink("/privacy-policy", "Privacy")}{footerLink("/terms", "Terms")}{footerLink("/refund-policy", "Refund policy")}{footerLink("/cookie-policy", "Cookies")}</div></div><div className="shell muted" style={{ fontSize: 12, marginTop: 35 }}>© 2026 Zenora IPTV. Service details, availability, and policies are described on the relevant pages and remain subject to their published terms.</div><p className="shell muted" style={{ fontSize: 12, marginTop: 12 }}>Esta es una Parafarmacia. No vendemos medicamentos que requieran receta ni medicamentos sin receta (OTC).</p></footer>;
}
