import Link from "next/link";
import LandingNav from "./LandingNav";
import SeatButton from "./SeatButton";

const navLinks = [
  { href: "/#vision", label: "The Vision" },
  { href: "/#martha", label: "Martha’s Story" },
  { href: "/#series", label: "The Series" },
  { href: "/#seasons", label: "Every Season" },
  { href: "/#women", label: "Your Story" },
  { href: "/about", label: "About Us" },
];

export function SiteHeader({ collapsible = false }: { collapsible?: boolean }) {
  const links = navLinks.map(({ href, label }) => <Link key={href} href={href}>{label}</Link>);
  return (
    <header className="site-header">
      <Link href="/" aria-label="At His Table home">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/images/logo.png" alt="At His Table" height={44} className="site-logo" />
      </Link>
      {collapsible ? <LandingNav>{links}</LandingNav> : <nav aria-label="Main">{links}</nav>}
      <div className="header-cta">
        <SeatButton />
      </div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer
      style={{
        display: "flex",
        flexWrap: "wrap",
        justifyContent: "space-between",
        alignItems: "center",
        gap: 20,
        padding: "36px 5%",
        borderTop: "1px solid var(--line)",
      }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/images/logo.png" alt="At His Table" style={{ height: 39, width: "auto" }} />
      <nav aria-label="Footer" style={{ display: "flex", flexWrap: "wrap", gap: 24, fontSize: 14 }}>
        {navLinks.map((l) => (
          <Link key={l.href} href={l.href}>
            {l.label}
          </Link>
        ))}
      </nav>
      <div style={{ display: "flex", gap: 20, fontSize: 13 }}>
        <Link href="/preview">About this Preview</Link>
        <Link href="/care">Care &amp; Privacy</Link>
        <a href="mailto:jgallas25@gmail.com">Contact</a>
      </div>
    </footer>
  );
}

const tabs = [
  { href: "/overview", label: "Overview" },
  { href: "/today", label: "Today" },
  { href: "/planner", label: "Planner" },
  { href: "/journal", label: "Journal" },
];

export function AppTabBar({ active }: { active: "/overview" | "/today" | "/planner" | "/journal" }) {
  return (
    <nav className="tabbar" aria-label="App">
      {tabs.map((t) => (
        <Link key={t.href} href={t.href} aria-current={t.href === active ? "page" : undefined}>
          {t.label}
        </Link>
      ))}
    </nav>
  );
}
