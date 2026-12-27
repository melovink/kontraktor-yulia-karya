"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRef, useState } from "react";
import { Icon } from "./icon";
import { navigation, whatsappUrl } from "./site-content";

export function SiteHeader() {
  const pathname = usePathname();
  const [expanded, setExpanded] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);

  return (
    <header className="site-header" onKeyDown={(event) => {
      if (event.key === "Escape" && expanded) {
        setExpanded(false);
        menuButton.current?.focus();
      }
    }}>
      <div className="site-shell header-inner">
        <Link href="/" className="brand" onClick={() => setExpanded(false)}>
          <span className="brand-icon"><Icon name="hard-hat" size={26} /></span>
          <span className="brand-copy">
            <strong>CV YULIA KARYA</strong>
            <span>Kontraktor &amp; Renovasi Bangunan di Bali</span>
          </span>
        </Link>

        <button
          ref={menuButton}
          className="menu-toggle"
          type="button"
          aria-label={expanded ? "Tutup menu" : "Buka menu"}
          aria-controls="site-navigation"
          aria-expanded={expanded}
          onClick={() => setExpanded(!expanded)}
        >
          <Icon name={expanded ? "x" : "menu"} size={23} />
        </button>

        <nav id="site-navigation" className="site-navigation" aria-label="Navigasi utama" data-expanded={expanded}>
          {navigation.map(({ href, label }) => (
            <Link key={href} href={href} aria-current={pathname === href ? "page" : undefined} onClick={() => setExpanded(false)}>
              {label}
            </Link>
          ))}
          <a className="button button-accent mobile-whatsapp" href={whatsappUrl()}>
            <Icon name="message-circle" size={18} /> WhatsApp
          </a>
        </nav>

        <a className="button button-accent header-whatsapp" href={whatsappUrl()}>
          <Icon name="message-circle" size={17} /> WhatsApp
        </a>
      </div>
    </header>
  );
}
