"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Menu, Moon, Sun, X } from "lucide-react";
import { useTheme } from "next-themes";

const links = [
  { href: "/", label: "Home" },
  { href: "/projects", label: "Projects" },
  { href: "/resume", label: "Resume" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const { resolvedTheme, setTheme } = useTheme();
  const [open, setOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const nav = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!open) return;
    function onEscape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
        menuButton.current?.focus();
      }
    }
    function dismiss(event: Event) {
      if (event.target instanceof Node && !nav.current?.contains(event.target)) {
        setOpen(false);
      }
    }
    const desktop = window.matchMedia("(min-width: 48rem)");
    function close() {
      setOpen(false);
    }
    desktop.addEventListener("change", close);
    document.addEventListener("focusin", dismiss);
    document.addEventListener("pointerdown", dismiss);
    document.addEventListener("keydown", onEscape);
    return () => {
      desktop.removeEventListener("change", close);
      document.removeEventListener("focusin", dismiss);
      document.removeEventListener("pointerdown", dismiss);
      document.removeEventListener("keydown", onEscape);
    };
  }, [open]);

  return (
    <header className="sticky top-0 z-50 pt-3 md:pt-5">
      <nav ref={nav} aria-label="Main" className="site-nav wrap">
        <Link
          href="/"
          onClick={() => setOpen(false)}
          aria-label="Sunil Jain home"
          className="flex items-center gap-3"
        >
          <span className="monogram">SJ</span>
          <span className="text-[15px] font-semibold tracking-tight">Sunil Jain</span>
        </Link>
        <div className="flex items-center gap-1 md:order-last">
          <button
            type="button"
            onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
            className="icon-button"
            aria-label="Toggle color theme"
          >
            <Sun className="hidden dark:block" size={19} />
            <Moon className="dark:hidden" size={19} />
          </button>
          <button
            ref={menuButton}
            type="button"
            className="icon-button md:hidden"
            aria-controls="nav-links"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen(!open)}
          >
            {open ? <X size={21} /> : <Menu size={21} />}
          </button>
        </div>
        <div id="nav-links" className={`nav-links ${open ? "flex" : "hidden"} md:flex`}>
          {links.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              onClick={() => setOpen(false)}
              aria-current={pathname === href || pathname.startsWith(href + "/") ? "page" : undefined}
            >
              {label}
            </Link>
          ))}
        </div>
      </nav>
    </header>
  );
}
