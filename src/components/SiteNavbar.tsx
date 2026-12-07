import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight, ChevronDown, Menu, X } from "lucide-react";
import logo from "@/assets/logo.png";

interface NavItem {
  label: string;
  href: string;
  children?: { label: string; sub?: string; href: string }[];
}

export const SITE_NAV_MENU: NavItem[] = [
  { label: "Home", href: "/" },
  {
    label: "Products",
    href: "/products",
    children: [
      {
        label: "Fresh Nashik Red Onions",
        sub: "APEDA Certified 45–55mm & 55–65mm (HS 07031010)",
        href: "/products/fresh-onions-exporter-india",
      },
      {
        label: "G4 & Teja Green Chillies",
        sub: "Pre-Cooled Cold Chain 4kg/5kg (HS 07096010)",
        href: "/products/green-chillies-exporter",
      },
      {
        label: "Indian Basmati Rice (1121 & 1509)",
        sub: "Aged Steam & Parboiled Sella (HS 10063020)",
        href: "/products/indian-basmati-rice",
      },
      {
        label: "Pollachi Mature Coconuts",
        sub: "Semi-Husked Brown Coconuts CDB Certified",
        href: "/products/coconut-exporter-india",
      },
      {
        label: "Whole & Ground Spices",
        sub: "Unjha Cumin, Sangli Turmeric, Guntur Chilli",
        href: "/products/spices-masalas-exporter",
      },
      {
        label: "Sortex Pulses & Lentils",
        sub: "Kabuli Chickpeas, Toor Dal & Lentils",
        href: "/products/pulses-lentils-exporter",
      },
      {
        label: "All 103 Export Commodities & HS Codes",
        sub: "Complete B2B Export Directory",
        href: "/products",
      },
    ],
  },
  {
    label: "Global Markets",
    href: "/global-export-markets",
    children: [
      {
        label: "Agricultural Exports India (Pillar)",
        sub: "APEDA Sourcing & Cold-Chain Shipping",
        href: "/agricultural-exports-india",
      },
      {
        label: "Global Export Markets (25+ Countries)",
        sub: "Shipping Lanes, Ports & Transit Times",
        href: "/global-export-markets",
      },
      {
        label: "Export to UAE (Dubai / Jebel Ali)",
        sub: "3–4 Days Fast Sea Transit from JNPT",
        href: "/export-to/uae",
      },
      {
        label: "Export to Saudi Arabia (Dammam / Jeddah)",
        sub: "SFDA & SABER Compliant Rice & Spices",
        href: "/export-to/saudi-arabia",
      },
      {
        label: "Export to UK & Europe (Felixstowe / RTM)",
        sub: "EU-MRL Tested Garwa Onions & Coconuts",
        href: "/export-to/uk",
      },
      {
        label: "Export to Southeast Asia (Singapore / Klang)",
        sub: "SFA & MAQIS Cleared Onions & Produce",
        href: "/export-to/singapore",
      },
    ],
  },
  { label: "About Us", href: "/about" },
  {
    label: "Compliance",
    href: "/trade-compliance",
    children: [
      {
        label: "Trade Compliance Hub",
        sub: "APEDA, IEC, FSSAI, CDB & Lab Testing",
        href: "/trade-compliance",
      },
      {
        label: "About Sheshaan Global",
        sub: "India-Based Agricultural Export Partner",
        href: "/about",
      },
      {
        label: "Certifications & Quality Assurance",
        sub: "APEDA, FSSAI, CDB, IEC & SGS Inspection",
        href: "/quality",
      },
      {
        label: "Export Process & Logistics",
        sub: "Farm Sourcing to Port Handover",
        href: "/export-process",
      },
      {
        label: "Packaging & Private Label",
        sub: "Export Mesh, Jute, PP & Retail Packs",
        href: "/packaging",
      },
      {
        label: "2026 Crop Calendar & Trade Intel",
        sub: "Seasonality & CHA Customs Protocols",
        href: "/trade-intelligence",
      },
      {
        label: "Press Coverage",
        sub: "Published agricultural export media releases",
        href: "/press-coverage",
      },
      {
        label: "Company Profile & Policies",
        sub: "Leadership, Banking & Compliance Dossier",
        href: "/more-info",
      },
    ],
  },
  { label: "Contact", href: "/contact" },
];

export function SiteNavbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [mobileExpanded, setMobileExpanded] = useState<string | null>(null);

  useEffect(() => {
    let raf = 0;
    const on = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        setScrolled(window.scrollY > 20);
      });
    };
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => {
      window.removeEventListener("scroll", on);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  // Lock body scroll and close on Escape while the mobile menu is open.
  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <header
      className={`sticky inset-x-0 top-0 z-50 border-b border-slate-200 transition-all ${
        scrolled ? "bg-white shadow-[0_5px_18px_rgba(8,28,48,0.055)]" : "bg-white"
      }`}
    >
      <div className="relative flex h-[88px] w-full items-center justify-between gap-3 px-[clamp(24px,6.5vw,128px)]">
        <Link
          to="/"
          aria-label="Sheshaan Global - Indian Agricultural Exporter Home"
          className="flex shrink-0 items-center gap-3"
        >
          <img
            src={logo}
            alt="Sheshaan Global - Indian Agricultural Exporter Logo"
            width={60}
            height={60}
            className="h-12 w-12 object-contain sm:h-[60px] sm:w-[60px]"
          />
          <div className="leading-tight">
            <div className="font-serif text-xl font-bold tracking-[0.08em] text-[#0B2440] sm:text-2xl">
              SHESHAAN
            </div>
            <div className="text-[7px] font-medium tracking-[0.18em] text-[#0B2440] sm:text-[8px]">
              EXPORTING GOODNESS WORLDWIDE
            </div>
          </div>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Main Navigation">
          {SITE_NAV_MENU.map((item) =>
            item.children ? (
              <div key={item.label} className="group relative">
                <Link
                  to={item.href}
                  className="relative inline-flex items-center gap-1 whitespace-nowrap px-3 py-3 text-sm font-medium text-[#0B2440] transition-colors after:absolute after:bottom-2 after:left-3 after:h-px after:w-0 after:bg-[#b88616] after:transition-all hover:text-[#8e6513] hover:after:w-[calc(100%-1.5rem)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B2440]"
                >
                  <span>{item.label}</span>
                  <ChevronDown className="h-4 w-4 text-[#0B2440] transition-transform duration-200 group-hover:rotate-180" />
                </Link>

                {/* Hover / Focus Dropdown Panel */}
                <div className="invisible absolute left-0 top-full z-50 w-80 pt-2 opacity-0 transition-all duration-200 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100 translate-y-1">
                  <div className="overflow-hidden rounded-md border border-slate-200 bg-white p-2 shadow-[0_16px_36px_rgba(8,27,44,0.14)]">
                    {item.children.map((subItem) => (
                      <Link
                        key={subItem.href}
                        to={subItem.href}
                        className="block rounded-xl px-3.5 py-2.5 transition-colors hover:bg-slate-50"
                      >
                        <div className="text-xs font-bold text-slate-900 hover:text-[#0057B8]">
                          {subItem.label}
                        </div>
                        {subItem.sub && (
                          <div className="mt-0.5 text-[11px] text-slate-500">{subItem.sub}</div>
                        )}
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <Link
                key={item.href}
                to={item.href}
                className="relative inline-flex whitespace-nowrap px-3 py-3 text-sm font-medium text-[#0B2440] transition-colors after:absolute after:bottom-2 after:left-3 after:h-px after:w-0 after:bg-[#b88616] after:transition-all hover:text-[#8e6513] hover:after:w-[calc(100%-1.5rem)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B2440]"
              >
                {item.label}
              </Link>
            ),
          )}
        </nav>

        <div className="hidden shrink-0 items-center lg:flex">
          <Link
            to="/contact"
            data-lead-event="request_quote_click"
            className="inline-flex min-h-11 shrink-0 items-center gap-2 whitespace-nowrap rounded-md bg-[#0B2440] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#163959] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B2440]"
          >
            Request a Quote <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <button
          type="button"
          className="absolute right-6 top-1/2 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-md text-[#081c30] transition hover:bg-[#f5f1e9] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B2440] lg:hidden"
          onClick={() => setOpen(!open)}
          aria-label="Menu"
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {open && (
        <div className="max-h-[82vh] overflow-y-auto border-t bg-white lg:hidden">
          <div className="flex flex-col gap-1 p-4">
            {SITE_NAV_MENU.map((item) =>
              item.children ? (
                <div key={item.label} className="border-b border-slate-100 pb-1 last:border-none">
                  <button
                    type="button"
                    onClick={() =>
                      setMobileExpanded(mobileExpanded === item.label ? null : item.label)
                    }
                    className="flex w-full items-center justify-between rounded-lg px-4 py-3 text-left text-sm font-semibold text-slate-800 hover:bg-slate-100"
                  >
                    <span>{item.label}</span>
                    <ChevronDown
                      className={`h-4 w-4 transition-transform ${
                        mobileExpanded === item.label
                          ? "rotate-180 text-[#0057B8]"
                          : "text-slate-400"
                      }`}
                    />
                  </button>
                  {mobileExpanded === item.label && (
                    <div className="mb-2 ml-4 flex flex-col gap-1 border-l-2 border-slate-200 pl-3">
                      {item.children.map((subItem) => (
                        <Link
                          key={subItem.href}
                          to={subItem.href}
                          onClick={() => setOpen(false)}
                          className="rounded-lg px-3 py-2 text-xs font-medium text-slate-600 hover:bg-slate-50 hover:text-[#0057B8]"
                        >
                          <div className="font-bold text-slate-800">{subItem.label}</div>
                          {subItem.sub && (
                            <div className="text-[11px] text-slate-500">{subItem.sub}</div>
                          )}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <Link
                  key={item.href}
                  to={item.href}
                  onClick={() => setOpen(false)}
                  className="rounded-lg px-4 py-3 text-sm font-semibold text-slate-800 hover:bg-slate-100"
                >
                  {item.label}
                </Link>
              ),
            )}
            <div className="mt-3 flex flex-col gap-2 px-2 pt-2">
              <Link
                to="/contact"
                onClick={() => setOpen(false)}
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-md bg-[#0B2440] px-5 py-3 text-sm font-semibold text-white"
              >
                Request a Quote <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
