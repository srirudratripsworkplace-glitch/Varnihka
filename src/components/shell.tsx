"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ArrowUpRight, Menu, X, Phone, ArrowRight } from "lucide-react";
import { whatsapp } from "@/lib/business";
import { WhatsAppIcon } from "./whatsapp-icon";
import { useBusinessSettings } from "@/lib/use-business-settings";
export function Logo() {
  return (
    <Link href="/" className="brand" aria-label="LandKart, Varnika Properties home">
      <span className="brand-mark">
        <svg viewBox="0 0 60 65" aria-hidden="true">
          <path
            d="M7 41A25 25 0 1 1 47 41"
            fill="none"
            stroke="#C6A46C"
            strokeWidth="1.1"
          />
          <path
            className="navy-building"
            fill="#101D32"
            d="M14 45V26l8-8v24zm-7 6V36l6-7v17zm29-9V30l7-7v24z"
          />
          <path
            fill="#C6A46C"
            d="M24 40V11l11 7v24l-5-4zm21 7V27l8 8v16zM6 55l24-19 25 19h-5L30 41 11 55z"
          />
          <path
            stroke="#FAF8F3"
            strokeWidth="1"
            d="M29 17v19m3-17v18M10 36v12m7-19v13"
          />
          <path
            fill="#C6A46C"
            d="M27 49h3v3h-3zm4 0h3v3h-3zm-4 4h3v3h-3zm4 0h3v3h-3z"
          />
        </svg>
      </span>
      <span>
        LandKart<small>V A R N I K A  P R O P E R T I E S</small>
      </span>
    </Link>
  );
}
export function Shell({ children }: { children: React.ReactNode }) {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const [showSplash, setShowSplash] = useState(true);
  const settings = useBusinessSettings();
  useEffect(() => {
    const duration = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 200 : 1400;
    const timeout = window.setTimeout(() => setShowSplash(false), duration);
    return () => window.clearTimeout(timeout);
  }, []);
  return (
    <>
      {showSplash && <div className="site-splash" role="status" aria-label="Loading LandKart"><div className="splash-content"><span className="splash-mark" aria-hidden="true">⌂</span><strong>LandKart</strong><span>VARNIKA PROPERTIES</span><i aria-hidden="true" /></div></div>}
      <div className="topbar">
        <span>BUILDING TRUST. CREATING FUTURES.</span>
        <a className="topbar-phone" href={`tel:${settings.phone}`}>
          <Phone size={13} /> {settings.phone.replace(/^\+91/, "")}{" "}
          <span>· Let’s talk property</span>
        </a>
      </div>
      <header>
        <div className="nav-wrap">
          <Logo />
          <nav className={open ? "open" : ""} aria-label="Main navigation">
            {[
              ["/", "Home"],
              ["/properties/", "Properties"],
              ["/under-99-lakhs/", "Under ₹99 lakhs"],
              ["/buy/", "Buy"],
              ["/sell/", "For Developers"],
              ["/about/", "About Us"],
              ["/contact/", "Contact"],
            ].map(([href, label]) => (
              <Link
                key={href}
                href={href}
                className={path === href ? "active" : ""}
                aria-current={path === href ? "page" : undefined}
                onClick={() => setOpen(false)}
              >
                {label}
              </Link>
            ))}
            <Link className="mobile-nav-access" href="/sell/?view=login" onClick={() => setOpen(false)}>Builder sign in <ArrowUpRight size={15}/></Link>
            <Link className="mobile-nav-access" href="/admin/login/" onClick={() => setOpen(false)}>Admin sign in <ArrowUpRight size={15}/></Link>
          </nav>
          <Link className="nav-cta" href="/sell/?view=login">
            Builder Login <ArrowUpRight size={16} />
          </Link>
          <Link className="nav-cta admin-login-link" href="/admin/login/">Admin Login</Link>
          <button
            className="mobile-menu"
            onClick={() => setOpen(!open)}
            aria-label="Toggle navigation"
            aria-expanded={open}
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </header>
      <main id="content">{children}</main>
      <footer>
        <div className="footer-top">
          <div>
            <Logo />
            <p>
              Exceptional properties.
              <br />
              Personal connections. New beginnings.
            </p>
            <div className="footer-contact">
              <a href={`tel:${settings.phone}`}>
                <Phone size={16} />
                {settings.phone.replace(/^\+91/, "")}
              </a>
              <a
                href={whatsapp(
                  "Hello Varnika Properties, I would like to discuss a property.",
                  settings.whatsapp,
                )}
              >
                <WhatsAppIcon size={20} />
                WhatsApp us
              </a>
            </div>
            <span className="footer-tag">
              BUILDING TRUST. CREATING FUTURES.
            </span>
          </div>
          <div>
            <h4>Discover</h4>
            <Link href="/properties/">Explore properties</Link>
            <Link href="/buy/">Buy a property</Link>
            <Link href="/sell/">Sell your property</Link>
          </div>
          <div>
            <h4>Varnika Properties</h4>
            <Link href="/about/">Our story</Link>
            <Link href="/contact/">Get in touch</Link>
            <Link href="/privacy/">Privacy policy</Link>
          </div>
          <div className="footer-note">
            <h4>Your next chapter starts here.</h4>
            <p>
              Tell us what you have in mind.
              <br />
              We’ll help you find your way.
            </p>
            <Link href="/contact/">
              Let’s connect <ArrowRight size={17} />
            </Link>
          </div>
        </div>
        <div className="footer-bottom">
          <span>
            © {new Date().getFullYear()} Varnika Properties. All rights
            reserved.
          </span>
          <span>India, with possibility.</span>
        </div>
      </footer>
      <a
        className="whatsapp"
        href={whatsapp(
          "Hello Varnika Properties, I would like to discuss a property.",
          settings.whatsapp,
        )}
        aria-label="Contact via WhatsApp"
      >
        <WhatsAppIcon size={29} />
      </a>
    </>
  );
}
