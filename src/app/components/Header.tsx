"use client";

import { useEffect, useRef, useState } from "react";

const LINKS = [
  { href: "#top", label: "Home" },
  { href: "#services", label: "Services" },
  { href: "#destinations", label: "Destinations" },
  { href: "#student-journey", label: "Your Trail" },
  { href: "#why", label: "Why Us" },
  { href: "#faq", label: "FAQ" },
];

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  const closeMenu = () => setIsMenuOpen(false);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (!isMenuOpen) {
      if (dialog.open) dialog.close();
      return;
    }
    const trigger = triggerRef.current;
    dialog.showModal();
    const previousOverflow = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    const desktop = window.matchMedia("(min-width: 1101px)");
    const onResize = () => { if (desktop.matches) setIsMenuOpen(false); };
    desktop.addEventListener("change", onResize);
    return () => {
      document.documentElement.style.overflow = previousOverflow;
      desktop.removeEventListener("change", onResize);
      if (dialog.open) dialog.close();
      trigger?.focus({ preventScroll: true });
    };
  }, [isMenuOpen]);

  return (
    <header className="site-header">
      <a className="skip-link" href="#top">Skip to content</a>
      <div className="header-note"><span>YOUR NEXT CHAPTER STARTS HERE</span><a href="tel:+97711664371">Let’s talk · 011-664371 ↗</a></div>
      <nav className="nav wrap" aria-label="Main navigation">
        <a href="#top" className="brand" aria-label="Trailmaker Consultancy home">
          <img src="/logo.jpeg" alt="Trailmaker Consultancy" width="190" height="56" className="header-logo" />
        </a>
        <div className="navlinks">
          {LINKS.map((link) => <a key={link.href} href={link.href}>{link.label}</a>)}
        </div>
        <div className="navcta">
          <a href="#consultation" className="btn btn-gold header-consultation">Let’s plan your future <span aria-hidden="true">↗</span></a>
          <button ref={triggerRef} type="button" className="burger" aria-label="Open navigation menu" aria-expanded={isMenuOpen} aria-controls="mobileMenu" onClick={() => setIsMenuOpen(true)}>
            <span /><span /><span />
          </button>
        </div>
      </nav>
      <dialog ref={dialogRef} id="mobileMenu" className="mobile-nav-dialog" aria-labelledby="menu-title" onCancel={closeMenu} onClose={closeMenu} onClick={(event) => { if (event.target === event.currentTarget) closeMenu(); }}>
        <div className="mobile-nav-panel">
          <div className="mobile-nav-heading"><span id="menu-title">Explore your possibilities</span><button type="button" className="menu-close" aria-label="Close navigation menu" onClick={closeMenu} autoFocus>✕</button></div>
          <nav aria-label="Mobile navigation">
            {LINKS.map((link, index) => <a key={link.href} href={link.href} className="mobile-nav-link" onClick={closeMenu}><span className="menu-index">0{index + 1}</span>{link.label}<span className="menu-arrow" aria-hidden="true">↗</span></a>)}
          </nav>
          <div className="mobile-nav-footer"><p>A big future. A clear first step.</p><a href="#consultation" className="btn btn-gold btn-block" onClick={closeMenu}>Book a free consultation ↗</a><a href="tel:+97711664371">Call our Banepa team · 011-664371</a></div>
        </div>
      </dialog>
    </header>
  );
}
