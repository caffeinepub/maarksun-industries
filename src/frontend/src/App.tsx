import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Toaster } from "@/components/ui/sonner";
import { Textarea } from "@/components/ui/textarea";
import { useCallback, useEffect, useRef, useState } from "react";
import { toast } from "sonner";

// ─── Constants ───────────────────────────────────────────────────────────────
const WHATSAPP_URL = "https://wa.me/917563014152";
const PHONE_TEL = "tel:+917563014152";
const PHONE_DISPLAY = "+91 75630 14152";

// ─── useFadeUp hook ──────────────────────────────────────────────────────────
function useFadeUp() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
          }
        }
      },
      { threshold: 0.12 },
    );

    observer.observe(el);
    const children = el.querySelectorAll(".fade-up");
    for (const child of children) {
      observer.observe(child);
    }

    return () => observer.disconnect();
  }, []);

  return ref;
}

// ─── useScrolled hook ────────────────────────────────────────────────────────
function useScrolled(threshold = 20) {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > threshold);
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, [threshold]);
  return scrolled;
}

// ─── WhatsApp SVG Icon ───────────────────────────────────────────────────────
function WhatsAppIcon({
  size = 20,
  className = "",
}: { size?: number; className?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      role="img"
      aria-label="WhatsApp"
    >
      <title>WhatsApp</title>
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}

// ─── PhoneIcon ───────────────────────────────────────────────────────────────
function PhoneIcon({
  size = 20,
  className = "",
}: { size?: number; className?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      role="img"
      aria-label="Phone"
    >
      <title>Phone</title>
      <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.81a19.79 19.79 0 01-3.07-8.63A2 2 0 012 0h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L6.09 7.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 14.92z" />
    </svg>
  );
}

// ─── CheckIcon ───────────────────────────────────────────────────────────────
function CheckIcon({
  size = 20,
  className = "",
}: { size?: number; className?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      role="img"
      aria-label="Check"
    >
      <title>Check</title>
      <polyline points="20 6 9 17 4 12" />
    </svg>
  );
}

// ─── MenuIcon ────────────────────────────────────────────────────────────────
function MenuIcon({ size = 24 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      role="img"
      aria-label="Open menu"
    >
      <title>Open menu</title>
      <line x1="3" y1="12" x2="21" y2="12" />
      <line x1="3" y1="6" x2="21" y2="6" />
      <line x1="3" y1="18" x2="21" y2="18" />
    </svg>
  );
}

// ─── XIcon ───────────────────────────────────────────────────────────────────
function XIcon({ size = 24 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      role="img"
      aria-label="Close menu"
    >
      <title>Close menu</title>
      <line x1="18" y1="6" x2="6" y2="18" />
      <line x1="6" y1="6" x2="18" y2="18" />
    </svg>
  );
}

// ─── TOP BAR ─────────────────────────────────────────────────────────────────
function TopBar() {
  return (
    <div style={{ backgroundColor: "#003087" }} className="py-2 px-4">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2 text-sm">
        {/* Phone */}
        <a
          href={PHONE_TEL}
          className="flex items-center gap-2 text-white hover:text-orange-300 transition-colors font-medium"
        >
          <PhoneIcon size={14} />
          {PHONE_DISPLAY}
        </a>
        {/* Management */}
        <span className="font-bold text-center" style={{ color: "#FF9800" }}>
          ★ Now Managed by Moun10 Web ★
        </span>
        {/* WhatsApp */}
        <a
          href={WHATSAPP_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 text-white font-semibold rounded-full px-3 py-1 transition-all hover:opacity-90"
          style={{ backgroundColor: "#25D366" }}
        >
          <WhatsAppIcon size={14} />
          WhatsApp Us
        </a>
      </div>
    </div>
  );
}

// ─── HEADER / NAV ─────────────────────────────────────────────────────────────
function Header() {
  const scrolled = useScrolled(20);
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinks = [
    { label: "Home", href: "#home" },
    { label: "Products", href: "#products" },
    { label: "Solar Solutions", href: "#solar-solutions" },
    { label: "About", href: "#about" },
    { label: "Contact", href: "#contact" },
  ];

  const handleNav = useCallback((href: string) => {
    setMenuOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 bg-white transition-all duration-300 ${
        scrolled
          ? "shadow-blue border-b border-border"
          : "border-b border-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-18">
          {/* Logo */}
          <a
            href="#home"
            className="flex flex-col leading-tight hover:opacity-80 transition-opacity"
          >
            <span
              className="font-display font-black text-xl md:text-2xl tracking-tight"
              style={{ color: "#003087" }}
            >
              Maarksun Industries
            </span>
            <span
              className="text-xs font-medium tracking-wide"
              style={{ color: "#FF9800" }}
            >
              India Private Limited
            </span>
          </a>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleNav(link.href);
                }}
                className="px-3 py-2 text-sm font-semibold rounded-md transition-colors hover:text-brand-blue"
                style={{ color: "#1a1a2e" }}
              >
                {link.label}
              </a>
            ))}
            <a
              href={PHONE_TEL}
              className="ml-3 flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-bold text-white transition-all hover:opacity-90 shadow-blue"
              style={{ backgroundColor: "#003087" }}
            >
              <PhoneIcon size={14} />
              Call Now
            </a>
          </nav>

          {/* Mobile hamburger */}
          <button
            type="button"
            className="md:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label="Toggle menu"
          >
            {menuOpen ? <XIcon /> : <MenuIcon />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden border-t border-border bg-white">
          <div className="px-4 py-3 flex flex-col gap-1">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleNav(link.href);
                }}
                className="px-3 py-3 text-sm font-semibold rounded-lg transition-colors hover:bg-secondary"
                style={{ color: "#003087" }}
              >
                {link.label}
              </a>
            ))}
            <div className="flex gap-2 mt-2">
              <a
                href={PHONE_TEL}
                className="flex-1 flex items-center justify-center gap-2 px-3 py-3 rounded-lg text-sm font-bold text-white"
                style={{ backgroundColor: "#003087" }}
              >
                <PhoneIcon size={14} />
                Call Now
              </a>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 flex items-center justify-center gap-2 px-3 py-3 rounded-lg text-sm font-bold text-white"
                style={{ backgroundColor: "#25D366" }}
              >
                <WhatsAppIcon size={14} />
                WhatsApp
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}

// ─── HERO SECTION ─────────────────────────────────────────────────────────────
function HeroSection() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      style={{
        backgroundImage: "url('/assets/generated/hero-solar.dim_1600x900.jpg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 hero-overlay" />

      {/* Content */}
      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 text-center py-24">
        {/* Badge */}
        <div
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-bold mb-6 fade-up visible"
          style={{ backgroundColor: "#FF9800", color: "#fff" }}
        >
          <span>☀</span>
          <span>Manufacturer &amp; Exporter | Noida, India</span>
        </div>

        {/* H1 */}
        <h1
          className="font-display font-black text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-white leading-tight mb-6 fade-up visible stagger-1"
          style={{ textShadow: "0 2px 20px rgba(0,0,0,0.3)" }}
        >
          Premium Solar &amp;{" "}
          <span style={{ color: "#FF9800" }}>LED Lighting</span> Solutions
        </h1>

        {/* Subtitle */}
        <p
          className="text-lg sm:text-xl md:text-2xl text-white/90 max-w-3xl mx-auto mb-10 leading-relaxed fade-up visible stagger-2"
          style={{ textShadow: "0 1px 8px rgba(0,0,0,0.3)" }}
        >
          Manufacturer of High-Quality Solar Inverters, Solar Power Plants &amp;
          LED Lights
          <span className="hidden sm:inline"> | </span>
          <span className="block sm:inline">Noida, India</span>
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-10 fade-up visible stagger-3">
          <a
            href="#contact"
            className="w-full sm:w-auto px-8 py-4 rounded-xl text-white font-bold text-lg transition-all hover:opacity-90 hover:scale-105 shadow-blue"
            style={{ backgroundColor: "#003087" }}
          >
            Get Best Quote
          </a>
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto flex items-center justify-center gap-3 px-8 py-4 rounded-xl text-white font-bold text-lg transition-all hover:opacity-90 hover:scale-105 shadow-orange whatsapp-pulse"
            style={{ backgroundColor: "#25D366" }}
          >
            <WhatsAppIcon size={22} />
            WhatsApp Abhishek Giri
          </a>
        </div>

        {/* Phone */}
        <div className="fade-up visible stagger-4">
          <a
            href={PHONE_TEL}
            className="inline-flex items-center gap-3 text-white font-bold text-xl sm:text-2xl hover:text-orange-300 transition-colors"
            style={{ textShadow: "0 1px 8px rgba(0,0,0,0.3)" }}
          >
            <div
              className="w-10 h-10 rounded-full flex items-center justify-center"
              style={{
                backgroundColor: "rgba(255,152,0,0.25)",
                border: "2px solid #FF9800",
              }}
            >
              <PhoneIcon size={18} />
            </div>
            {PHONE_DISPLAY}
          </a>
        </div>
      </div>

      {/* Scroll indicator */}
      <div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/60 animate-bounce"
        aria-hidden="true"
      >
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          role="presentation"
        >
          <polyline points="6 9 12 15 18 9" />
        </svg>
      </div>
    </section>
  );
}

// ─── TRUST BADGES ─────────────────────────────────────────────────────────────
function TrustBadges() {
  const ref = useFadeUp();
  const badges = [
    { icon: "✓", label: "GST Verified" },
    { icon: "🇮🇳", label: "Made in India" },
    { icon: "🚚", label: "PAN India Delivery" },
    { icon: "★", label: "3+ Years Experience" },
    { icon: "◈", label: "ISO Quality" },
  ];

  return (
    <section
      className="py-8 border-b border-border"
      style={{ backgroundColor: "#f0f4ff" }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" ref={ref}>
        <div className="flex flex-wrap justify-center gap-6 md:gap-10">
          {badges.map((badge, i) => (
            <div
              key={badge.label}
              className={`fade-up flex items-center gap-3 stagger-${i + 1}`}
            >
              <span className="text-2xl">{badge.icon}</span>
              <span
                className="font-bold text-sm md:text-base"
                style={{ color: "#003087" }}
              >
                {badge.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── PRODUCTS SECTION ─────────────────────────────────────────────────────────
const PRODUCTS = [
  {
    name: "Solar On Grid Inverters",
    image: "/assets/generated/prod-1-solar-on-grid-inverters.jpg",
    description:
      "Grid-tied inverters for maximum energy efficiency and net metering",
    waText: "I am interested in Solar On Grid Inverters",
  },
  {
    name: "Solar Hybrid Inverters",
    image: "/assets/generated/prod-2-solar-hybrid-inverters.jpg",
    description:
      "Hybrid inverters with battery backup for uninterrupted power supply",
    waText: "I am interested in Solar Hybrid Inverters",
  },
  {
    name: "Solar Power Plants (10kW+)",
    image: "/assets/generated/prod-3-solar-power-plants.jpg",
    description:
      "Commercial & industrial solar power plants from 10kW to MW scale",
    waText: "I am interested in Solar Power Plants",
  },
  {
    name: "All-in-One Solar Street Lights",
    image: "/assets/generated/prod-4-solar-street-lights.jpg",
    description:
      "Integrated solar street lights with motion sensor and auto dusk-to-dawn",
    waText: "I am interested in All-in-One Solar Street Lights",
  },
  {
    name: "Lithium LFP Batteries",
    image: "/assets/generated/prod-5-lithium-lfp-batteries.jpg",
    description:
      "High-capacity LFP batteries with 3000+ cycle life for solar storage",
    waText: "I am interested in Lithium LFP Batteries and Prismatic Cells",
  },
  {
    name: "LED Tube, Panel & Street Lights",
    image: "/assets/generated/prod-6-led-lights.jpg",
    description:
      "Energy-efficient LED lighting for commercial, industrial and outdoor use",
    waText: "I am interested in LED Lights",
  },
  {
    name: "Solar Charge Controllers",
    image: "/assets/generated/prod-7-solar-charge-controllers.jpg",
    description: "MPPT & PWM solar charge controllers for all battery types",
    waText: "I am interested in Solar Charge Controllers",
  },
  {
    name: "Complete Solar Solutions",
    image: "/assets/generated/prod-8-complete-solar-solutions.jpg",
    description:
      "End-to-end solar solutions for home, commercial & industrial applications",
    waText: "I am interested in Complete Solar Solutions",
  },
];

function ProductCard({
  product,
  index,
}: { product: (typeof PRODUCTS)[0]; index: number }) {
  const stagger = (index % 4) + 1;
  return (
    <div
      className={`fade-up stagger-${stagger} group flex flex-col bg-white rounded-2xl overflow-hidden shadow-card hover:shadow-card-hover transition-all duration-300 hover:-translate-y-1`}
    >
      {/* Image */}
      <div className="relative overflow-hidden aspect-[4/3]">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
      </div>

      {/* Content */}
      <div className="flex flex-col flex-1 p-5">
        <h3
          className="font-display font-bold text-base md:text-lg mb-2 leading-tight"
          style={{ color: "#003087" }}
        >
          {product.name}
        </h3>
        <p className="text-sm text-gray-500 leading-relaxed flex-1 mb-4">
          {product.description}
        </p>
        <a
          href={`${WHATSAPP_URL}?text=${encodeURIComponent(product.waText)}`}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-2 w-full py-2.5 px-4 rounded-xl text-white font-bold text-sm transition-all hover:opacity-90 hover:scale-105"
          style={{ backgroundColor: "#FF9800" }}
        >
          Get Quote
        </a>
      </div>
    </div>
  );
}

function ProductsSectionHeading() {
  const headingRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = headingRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) entry.target.classList.add("visible");
        }
      },
      { threshold: 0.1 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="text-center mb-14 fade-up" ref={headingRef}>
      <Badge
        className="mb-4 text-sm font-bold px-4 py-1.5"
        style={{
          backgroundColor: "#fff3e0",
          color: "#FF9800",
          border: "1px solid #FF9800",
        }}
      >
        Our Products
      </Badge>
      <h2
        className="font-display font-black text-3xl sm:text-4xl md:text-5xl mb-4"
        style={{ color: "#003087" }}
      >
        Our Product Range
      </h2>
      <p className="text-lg text-gray-500 max-w-2xl mx-auto">
        High-quality solar &amp; lighting solutions for every need
      </p>
      <div
        className="mt-4 mx-auto w-16 h-1 rounded-full"
        style={{ backgroundColor: "#FF9800" }}
      />
    </div>
  );
}

function ProductsSection() {
  const ref = useFadeUp();

  return (
    <section id="products" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ProductsSectionHeading />

        {/* Grid */}
        <div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
          ref={ref}
        >
          {PRODUCTS.map((product, i) => (
            <ProductCard key={product.name} product={product} index={i} />
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 px-8 py-4 rounded-xl text-white font-bold text-lg transition-all hover:opacity-90 hover:scale-105 shadow-orange"
            style={{ backgroundColor: "#25D366" }}
          >
            <WhatsAppIcon size={22} />
            Request Bulk Quote on WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}

// ─── SOLAR SOLUTIONS SECTION ──────────────────────────────────────────────────
const SOLUTIONS = [
  {
    icon: "🏠",
    title: "Home Solar Solutions",
    points: [
      "1kW – 10kW rooftop systems",
      "Grid-tied & hybrid inverters",
      "Battery backup included",
      "Govt subsidy eligible",
      "Easy EMI options available",
    ],
  },
  {
    icon: "🏢",
    title: "Commercial Solar Solutions",
    points: [
      "10kW – 500kW systems",
      "Net metering compliant",
      "ROI in 3–4 years",
      "LED lighting integration",
      "End-to-end installation",
    ],
  },
  {
    icon: "🏭",
    title: "Industrial Solar Solutions",
    points: [
      "500kW – MW scale plants",
      "High-efficiency panels",
      "SCADA monitoring",
      "Grid synchronization",
      "Long-term maintenance AMC",
    ],
  },
];

function SolarSolutionsSection() {
  const ref = useFadeUp();

  return (
    <section
      id="solar-solutions"
      className="py-20 relative pattern-dots"
      style={{ backgroundColor: "#003087" }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" ref={ref}>
        {/* Heading */}
        <div className="text-center mb-14 fade-up">
          <Badge
            className="mb-4 text-sm font-bold px-4 py-1.5"
            style={{
              backgroundColor: "rgba(255,152,0,0.2)",
              color: "#FF9800",
              border: "1px solid rgba(255,152,0,0.4)",
            }}
          >
            Solutions
          </Badge>
          <h2 className="font-display font-black text-3xl sm:text-4xl md:text-5xl text-white mb-4">
            Complete Solar Energy Solutions
          </h2>
          <p className="text-lg text-white/70 max-w-2xl mx-auto">
            Tailored solar systems for every scale — from homes to large
            industries
          </p>
          <div
            className="mt-4 mx-auto w-16 h-1 rounded-full"
            style={{ backgroundColor: "#FF9800" }}
          />
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {SOLUTIONS.map((sol, i) => (
            <div
              key={sol.title}
              className={`fade-up stagger-${i + 1} rounded-2xl p-8 border transition-all hover:-translate-y-1`}
              style={{
                backgroundColor: "rgba(255,255,255,0.06)",
                borderColor: "rgba(255,152,0,0.25)",
              }}
            >
              <div className="text-5xl mb-5">{sol.icon}</div>
              <h3 className="font-display font-bold text-xl text-white mb-4">
                {sol.title}
              </h3>
              <ul className="space-y-2">
                {sol.points.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-3 text-white/80 text-sm"
                  >
                    <CheckIcon size={16} className="mt-0.5 flex-shrink-0" />
                    {point}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-14">
          <a
            href={`${WHATSAPP_URL}?text=${encodeURIComponent("I want to request a custom solar solution quote")}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 px-8 py-4 rounded-xl text-white font-bold text-lg transition-all hover:opacity-90 hover:scale-105"
            style={{ backgroundColor: "#FF9800" }}
          >
            Request a Custom Quote
          </a>
        </div>
      </div>
    </section>
  );
}

// ─── ABOUT SECTION ────────────────────────────────────────────────────────────
const STATS = [
  { value: "2021", label: "Est. Year" },
  { value: "500+", label: "Clients Served" },
  { value: "PAN India", label: "Distribution" },
  { value: "8+", label: "Product Lines" },
];

function AboutSection() {
  const ref = useFadeUp();

  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" ref={ref}>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
          {/* Left: Text */}
          <div className="fade-up">
            <Badge
              className="mb-4 text-sm font-bold px-4 py-1.5"
              style={{
                backgroundColor: "#fff3e0",
                color: "#FF9800",
                border: "1px solid #FF9800",
              }}
            >
              About Us
            </Badge>
            <h2
              className="font-display font-black text-3xl sm:text-4xl md:text-5xl mb-6"
              style={{ color: "#003087" }}
            >
              Trusted Manufacturer Since 2021
            </h2>
            <p className="text-gray-600 text-base md:text-lg leading-relaxed mb-6">
              Maarksun Industries India Private Limited is an established
              manufacturer and exporter of solar energy and LED lighting
              products. Founded in 2021 and based in Noida, Gautam Buddha Nagar,
              Uttar Pradesh, we supply high-quality solar inverters, power
              plants, batteries, and LED lights across India.
            </p>
            <div
              className="rounded-xl p-5 mb-8 border-l-4"
              style={{ backgroundColor: "#f0f4ff", borderLeftColor: "#003087" }}
            >
              <p className="text-sm font-medium" style={{ color: "#003087" }}>
                <strong>GST No.:</strong> 09AAQCM3562L1ZS
              </p>
              <p
                className="text-sm font-medium mt-1"
                style={{ color: "#003087" }}
              >
                <strong>Location:</strong> Noida, Gautam Buddha Nagar, Uttar
                Pradesh
              </p>
              <p
                className="text-sm font-medium mt-1"
                style={{ color: "#003087" }}
              >
                <strong>Distribution:</strong> PAN India Trusted Supplier
              </p>
            </div>

            {/* Trust badges row */}
            <div className="flex flex-wrap gap-3">
              {[
                { icon: "✓", text: "GST Verified" },
                { icon: "🇮🇳", text: "Made in India" },
                { icon: "★", text: "Quality Assured" },
              ].map((badge) => (
                <div
                  key={badge.text}
                  className="flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold"
                  style={{ backgroundColor: "#f0f4ff", color: "#003087" }}
                >
                  <span>{badge.icon}</span>
                  {badge.text}
                </div>
              ))}
            </div>
          </div>

          {/* Right: Stats */}
          <div className="grid grid-cols-2 gap-5 fade-up stagger-2">
            {STATS.map((stat, i) => (
              <div
                key={stat.label}
                className={`rounded-2xl p-7 text-center shadow-card stagger-${i + 1} fade-up`}
                style={{
                  backgroundColor: i % 2 === 0 ? "#003087" : "#fff3e0",
                  border: i % 2 === 0 ? "none" : "1px solid #FF9800",
                }}
              >
                <div
                  className="font-display font-black text-3xl md:text-4xl mb-2"
                  style={{ color: i % 2 === 0 ? "#FF9800" : "#003087" }}
                >
                  {stat.value}
                </div>
                <div
                  className="text-sm font-semibold"
                  style={{
                    color: i % 2 === 0 ? "rgba(255,255,255,0.8)" : "#6b7280",
                  }}
                >
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── CONTACT SECTION ──────────────────────────────────────────────────────────
function ContactSection() {
  const ref = useFadeUp();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    await new Promise((r) => setTimeout(r, 1200));
    setSubmitting(false);
    toast.success(
      "Thank you! Your inquiry has been received. Abhishek Giri will contact you shortly.",
    );
    setFormData({ name: "", email: "", phone: "", message: "" });
  };

  return (
    <section
      id="contact"
      className="py-20"
      style={{ backgroundColor: "#f8faff" }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" ref={ref}>
        {/* Heading */}
        <div className="text-center mb-14 fade-up">
          <Badge
            className="mb-4 text-sm font-bold px-4 py-1.5"
            style={{
              backgroundColor: "#fff3e0",
              color: "#FF9800",
              border: "1px solid #FF9800",
            }}
          >
            Contact Us
          </Badge>
          <h2
            className="font-display font-black text-3xl sm:text-4xl md:text-5xl mb-4"
            style={{ color: "#003087" }}
          >
            Get In Touch
          </h2>
          <div
            className="mx-auto w-16 h-1 rounded-full"
            style={{ backgroundColor: "#FF9800" }}
          />
        </div>

        {/* Management Highlight Box */}
        <div
          className="rounded-2xl p-6 mb-12 text-center fade-up"
          style={{
            backgroundColor: "#fff8ee",
            border: "2px solid #FF9800",
          }}
        >
          <p
            className="font-bold text-base md:text-lg"
            style={{ color: "#003087" }}
          >
            <span style={{ color: "#FF9800" }}>★</span> Business Development
            Manager: <strong>Abhishek Giri</strong> &nbsp;|&nbsp; Now Managed by{" "}
            <strong>Moun10 Web</strong>
          </p>
          <a
            href={PHONE_TEL}
            className="inline-flex items-center gap-2 mt-2 font-bold text-xl"
            style={{ color: "#003087" }}
          >
            <PhoneIcon size={18} />
            {PHONE_DISPLAY}
          </a>
        </div>

        {/* Two-column layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Left: Form */}
          <div className="fade-up">
            <div className="bg-white rounded-2xl shadow-card p-8">
              <h3
                className="font-display font-bold text-2xl mb-6"
                style={{ color: "#003087" }}
              >
                Send an Inquiry
              </h3>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-sm font-semibold mb-1.5"
                    style={{ color: "#003087" }}
                  >
                    Your Name *
                  </label>
                  <Input
                    id="contact-name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="e.g., Ramesh Kumar"
                    required
                    className="h-12 rounded-xl border-border focus:ring-2"
                    style={{ fontSize: "16px" }}
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-sm font-semibold mb-1.5"
                    style={{ color: "#003087" }}
                  >
                    Email Address
                  </label>
                  <Input
                    id="contact-email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="your@email.com"
                    className="h-12 rounded-xl border-border focus:ring-2"
                    style={{ fontSize: "16px" }}
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-phone"
                    className="block text-sm font-semibold mb-1.5"
                    style={{ color: "#003087" }}
                  >
                    Phone Number *
                  </label>
                  <Input
                    id="contact-phone"
                    name="phone"
                    type="tel"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="+91 98765 43210"
                    required
                    className="h-12 rounded-xl border-border focus:ring-2"
                    style={{ fontSize: "16px" }}
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-sm font-semibold mb-1.5"
                    style={{ color: "#003087" }}
                  >
                    Your Message *
                  </label>
                  <Textarea
                    id="contact-message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Tell us about your solar requirements (capacity, location, usage type...)"
                    required
                    rows={4}
                    className="rounded-xl border-border focus:ring-2 resize-none"
                    style={{ fontSize: "16px" }}
                  />
                </div>
                <Button
                  type="submit"
                  disabled={submitting}
                  className="w-full h-12 rounded-xl text-base font-bold text-white transition-all hover:opacity-90"
                  style={{ backgroundColor: "#003087" }}
                >
                  {submitting ? "Sending..." : "Send Inquiry"}
                </Button>
              </form>
            </div>
          </div>

          {/* Right: Contact Info + Map */}
          <div className="flex flex-col gap-6 fade-up stagger-2">
            {/* Contact Info Card */}
            <div className="bg-white rounded-2xl shadow-card p-8">
              {/* Big phone */}
              <a
                href={PHONE_TEL}
                className="flex items-center gap-3 mb-4 group"
              >
                <div
                  className="w-14 h-14 rounded-2xl flex items-center justify-center flex-shrink-0"
                  style={{ backgroundColor: "#003087" }}
                >
                  <PhoneIcon size={26} className="text-white" />
                </div>
                <div>
                  <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider">
                    Call / WhatsApp
                  </p>
                  <p
                    className="font-display font-black text-2xl group-hover:opacity-80 transition-opacity"
                    style={{ color: "#003087" }}
                  >
                    {PHONE_DISPLAY}
                  </p>
                </div>
              </a>

              <div className="space-y-2 mb-6 pl-1">
                <p className="font-bold text-base" style={{ color: "#003087" }}>
                  Abhishek Giri – Business Development Manager
                </p>
                <p className="text-sm font-medium" style={{ color: "#FF9800" }}>
                  Managed by Moun10 Web
                </p>
                <p className="text-sm text-gray-500 flex items-start gap-2">
                  <span className="mt-0.5">📍</span>
                  Noida, Gautam Buddha Nagar, Uttar Pradesh, India
                </p>
                <p className="text-sm text-gray-500 flex items-start gap-2">
                  <span>🏢</span>
                  GST: 09AAQCM3562L1ZS
                </p>
              </div>

              {/* Action buttons */}
              <div className="flex flex-col sm:flex-row gap-3">
                <a
                  href={`${WHATSAPP_URL}?text=${encodeURIComponent("Hello Abhishek, I want to know more about your solar products")}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 flex items-center justify-center gap-2.5 py-3.5 rounded-xl text-white font-bold text-base transition-all hover:opacity-90 hover:scale-105 whatsapp-pulse"
                  style={{ backgroundColor: "#25D366" }}
                >
                  <WhatsAppIcon size={20} />
                  WhatsApp Now
                </a>
                <a
                  href={PHONE_TEL}
                  className="flex-1 flex items-center justify-center gap-2.5 py-3.5 rounded-xl text-white font-bold text-base transition-all hover:opacity-90 hover:scale-105 shadow-blue"
                  style={{ backgroundColor: "#003087" }}
                >
                  <PhoneIcon size={18} />
                  Call Now
                </a>
              </div>
            </div>

            {/* Map */}
            <div
              className="rounded-2xl overflow-hidden shadow-card"
              style={{ height: "260px" }}
            >
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d224345.83923192776!2d77.06889754725782!3d28.52758200617607!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390ce5a43173357b%3A0x37ffce30c87cc03f!2sNoida%2C%20Uttar%20Pradesh!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Maarksun Industries Location - Noida, UP"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── FLOATING WHATSAPP BUTTON ─────────────────────────────────────────────────
function FloatingWhatsApp() {
  const [showTooltip, setShowTooltip] = useState(false);

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-2">
      {showTooltip && (
        <div
          className="mb-1 px-3 py-2 rounded-lg text-white text-sm font-semibold shadow-lg"
          style={{ backgroundColor: "#003087" }}
        >
          Chat on WhatsApp
        </div>
      )}
      <a
        href={`${WHATSAPP_URL}?text=${encodeURIComponent("Hello Abhishek, I am interested in your solar products")}`}
        target="_blank"
        rel="noopener noreferrer"
        onMouseEnter={() => setShowTooltip(true)}
        onMouseLeave={() => setShowTooltip(false)}
        aria-label="Chat on WhatsApp"
        className="w-16 h-16 rounded-full flex items-center justify-center text-white shadow-orange transition-all hover:scale-110 whatsapp-pulse"
        style={{ backgroundColor: "#25D366" }}
      >
        <WhatsAppIcon size={30} />
      </a>
    </div>
  );
}

// ─── FOOTER ───────────────────────────────────────────────────────────────────
function Footer() {
  const year = new Date().getFullYear();
  const navLinks = [
    { label: "Home", href: "#home" },
    { label: "Products", href: "#products" },
    { label: "Solar Solutions", href: "#solar-solutions" },
    { label: "About", href: "#about" },
    { label: "Contact", href: "#contact" },
  ];

  const products = [
    "Solar On Grid Inverters",
    "Solar Hybrid Inverters",
    "Solar Power Plants",
    "Solar Street Lights",
    "Lithium LFP Batteries",
    "LED Lights",
    "Solar Charge Controllers",
  ];

  return (
    <footer style={{ backgroundColor: "#003087" }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        {/* Row 1: 3 columns */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-10">
          {/* Brand */}
          <div>
            <div className="font-display font-black text-2xl text-white mb-1">
              Maarksun Industries
            </div>
            <div
              className="text-sm font-semibold mb-4"
              style={{ color: "#FF9800" }}
            >
              India Private Limited
            </div>
            <p className="text-white/70 text-sm leading-relaxed mb-4">
              Manufacturer &amp; Exporter of Solar Inverters, Solar Power
              Plants, LED Lights &amp; Lithium Batteries. Based in Noida, UP,
              India.
            </p>
            <a
              href={`${WHATSAPP_URL}?text=${encodeURIComponent("Hello, I want a solar quote")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-white font-bold text-sm transition-all hover:opacity-90"
              style={{ backgroundColor: "#25D366" }}
            >
              <WhatsAppIcon size={16} />
              WhatsApp Us
            </a>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-display font-bold text-base text-white mb-5">
              Quick Links
            </h4>
            <ul className="space-y-2">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-white/70 hover:text-white text-sm transition-colors"
                  >
                    → {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Products */}
          <div>
            <h4 className="font-display font-bold text-base text-white mb-5">
              Our Products
            </h4>
            <ul className="space-y-2">
              {products.map((p) => (
                <li key={p}>
                  <span className="text-white/70 text-sm">→ {p}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-white/15 pt-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-center md:text-left">
            <p className="text-white/60 text-sm">
              © {year} Maarksun Industries India Private Limited
            </p>
            <p className="text-white/60 text-sm">
              Managed by{" "}
              <span className="font-bold" style={{ color: "#FF9800" }}>
                Moun10 Web
              </span>
              {" | "}
              Business Development:{" "}
              <strong className="text-white">Abhishek Giri</strong>
              {" | "}
              <a
                href={PHONE_TEL}
                className="text-white hover:text-orange-300 transition-colors font-bold"
              >
                {PHONE_DISPLAY}
              </a>
            </p>
          </div>
          <div className="text-center mt-4">
            <p className="text-white/40 text-xs">
              © {year}. Built with love using{" "}
              <a
                href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white/70 transition-colors underline"
              >
                caffeine.ai
              </a>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}

// ─── APP ROOT ──────────────────────────────────────────────────────────────────
export default function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <Toaster position="top-center" richColors />
      <TopBar />
      <Header />
      <main className="flex-1">
        <HeroSection />
        <TrustBadges />
        <ProductsSection />
        <SolarSolutionsSection />
        <AboutSection />
        <ContactSection />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
