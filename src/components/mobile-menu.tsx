"use client";

import Link from "next/link";
import { Menu, X } from "lucide-react";
import { useState } from "react";

const links = [
  { href: "#features", label: "Features" },
  { href: "#workflow", label: "How it works" },
  { href: "#contact", label: "Contact" },
  { href: "/login", label: "Sign in" },
  { href: "/dashboard", label: "Open workspace" }
];

export function MobileMenu() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="mobile-menu">
      <button
        className="btn btn-plain mobile-menu-toggle"
        type="button"
        aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
        aria-expanded={isOpen}
        aria-controls="mobile-navigation"
        onClick={() => setIsOpen(open => !open)}
      >
        {isOpen ? <X size={19} /> : <Menu size={19} />}
      </button>
      {isOpen && (
        <nav id="mobile-navigation" className="mobile-menu-panel" aria-label="Mobile navigation">
          {links.map(({ href, label }) => (
            <Link key={href} href={href} onClick={() => setIsOpen(false)}>
              {label}
            </Link>
          ))}
        </nav>
      )}
    </div>
  );
}
