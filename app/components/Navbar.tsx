"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Search, ChevronDown, ArrowUpRight, Menu, X } from "lucide-react";

const fragranceCategories = [
  {
    name: "Royal Oud",
    notes: "Cambodian Agarwood & Smoked Cedar",
    href: "/collections/royal-oud",
  },
  {
    name: "Oriental & Amber",
    notes: "Warm Resin, Saffron & Madagascar Vanilla",
    href: "/collections/oriental-amber",
  },
  {
    name: "Pure Attars",
    notes: "Zero-Alcohol Steam-Distilled Oils",
    href: "/collections/pure-attars",
  },
  {
    name: "Private Reserve",
    notes: "Small-Batch Oak-Matured Extraits",
    href: "/collections/private-reserve",
  },
];

const popularTags = [
  "Royal Oud",
  "Blue Oriental",
  "Pure Attar",
  "Private Reserve",
  "Saffron & Musk",
];

export default function Navbar() {
  const [fragranceOpen, setFragranceOpen] = useState(false);
  const [mobileFragranceOpen, setMobileFragranceOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const pathname = usePathname();

  return (
    <>
      <header
        onMouseLeave={() => setFragranceOpen(false)}
        className="fixed top-0 left-0 z-50 w-full bg-charcoal/50 backdrop-blur-xs text-white py-5"
      >
        <div className="flex justify-between items-center mx-auto px-5 sm:px-8 md:px-12">
          <Link href={"/"} className="flex items-center">
            <Image
              src={"/main/maison-logo.png"}
              width={180}
              height={100}
              alt="maison-logo"
              priority
              className="h-9 sm:h-10 md:h-12 w-auto object-contain"
            />
          </Link>

          <nav className="hidden lg:flex items-center gap-6 text-[11px] tracking-[0.2em] uppercase font-medium">
            <Link
              href={"/"}
              className={`pb-1 transition ${
                pathname === "/"
                  ? "border-b border-gold text-gold"
                  : "hover:text-gold"
              }`}
            >
              Home
            </Link>

            <div className="relative">
              <button
                type="button"
                onClick={() => setFragranceOpen((prev) => !prev)}
                onMouseEnter={() => setFragranceOpen(true)}
                className={`pb-1 flex items-center gap-1 uppercase tracking-[0.2em] cursor-pointer transition ${
                  fragranceOpen ? "text-gold" : "hover:text-gold"
                }`}
              >
                Fragrances
                <ChevronDown
                  className={`h-3.5 w-3.5 transition-transform duration-300 ${
                    fragranceOpen ? "rotate-180 text-gold" : ""
                  }`}
                />
              </button>

              {fragranceOpen && (
                <div
                  onMouseEnter={() => setFragranceOpen(true)}
                  onMouseLeave={() => setFragranceOpen(false)}
                  className="fixed left-1/2 -translate-x-1/2 top-[76px] pt-2 w-[min(760px,calc(100vw-3rem))] z-50"
                >
                  <div className="bg-[#111111]/95 backdrop-blur-md text-cream border border-gold/25 shadow-2xl p-7 grid grid-cols-12 gap-6 normal-case tracking-normal">
                    {/* Column 1: Editorial Intro */}
                    <div className="col-span-3 flex flex-col justify-between border-r border-white/10 pr-5">
                      <div>
                        <span className="text-[9px] uppercase tracking-[0.28em] text-gold block mb-2">
                          The Vault
                        </span>
                        <h3 className="font-serif text-2xl leading-snug text-white">
                          Haute <br /> Parfums
                        </h3>
                        <p className="text-[11px] text-white/55 leading-relaxed mt-3">
                          Rare botanicals, aged agarwood, and artisanal extraits.
                        </p>
                      </div>

                      <div className="pt-6 border-t border-white/10">
                        <p className="font-serif text-xs tracking-[0.22em] uppercase text-gold">
                          ROYAL MAISON
                        </p>
                        <p className="text-[8px] tracking-[0.3em] uppercase text-white/45 mt-1">
                          Haute Parfumerie
                        </p>
                      </div>
                    </div>

                    {/* Column 2: Fragrance Categories */}
                    <div className="col-span-5 flex flex-col justify-center">
                      {fragranceCategories.map((item) => (
                        <Link
                          key={item.name}
                          href={item.href}
                          onClick={() => setFragranceOpen(false)}
                          className="group flex items-center justify-between py-2.5 border-b border-white/10 last:border-b-0 hover:border-gold/40 transition"
                        >
                          <div>
                            <span className="font-serif text-sm text-white group-hover:text-gold transition block">
                              {item.name}
                            </span>
                            <span className="text-[10px] text-white/45 group-hover:text-white/70 transition block mt-0.5">
                              {item.notes}
                            </span>
                          </div>
                          <ArrowUpRight className="w-4 h-4 text-white/35 group-hover:text-gold transition shrink-0" />
                        </Link>
                      ))}
                    </div>

                    {/* Column 3: Featured Reserve Image Card */}
                    <Link
                      href="/new-arrivals"
                      onClick={() => setFragranceOpen(false)}
                      className="col-span-4 relative min-h-[240px] overflow-hidden group block border border-white/10"
                    >
                      <Image
                        src="/images/products/ambre-sacre-reserve.webp"
                        alt="The Private Reserve"
                        fill
                        sizes="(max-width: 1024px) 100vw, 250px"
                        className="object-cover group-hover:scale-105 transition duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/35 to-transparent" />
                      <div className="absolute top-3 left-3">
                        <span className="text-[8px] uppercase tracking-[0.25em] bg-black/70 border border-gold/40 text-gold px-2.5 py-1">
                          Limited Edition
                        </span>
                      </div>
                      <div className="absolute bottom-4 left-4 right-4 text-white">
                        <p className="font-serif text-lg leading-tight">
                          The Private Reserve
                        </p>
                        <span className="inline-flex items-center gap-1 text-[9px] uppercase tracking-[0.22em] text-gold mt-1.5">
                          Explore Collection{" "}
                          <ArrowUpRight className="w-3 h-3" />
                        </span>
                      </div>
                    </Link>
                  </div>
                </div>
              )}
            </div>

            <Link
              href={"/new-arrivals"}
              className={`pb-1 transition ${
                pathname === "/new-arrivals"
                  ? "border-b border-gold text-gold"
                  : "hover:text-gold"
              }`}
            >
              New Arrivals
            </Link>
            <Link
              href={"/our-craft"}
              className={`pb-1 transition ${
                pathname === "/our-craft"
                  ? "border-b border-gold text-gold"
                  : "hover:text-gold"
              }`}
            >
              Our Craft
            </Link>
            <Link
              href={"/about"}
              className={`pb-1 transition ${
                pathname === "/about"
                  ? "border-b border-gold text-gold"
                  : "hover:text-gold"
              }`}
            >
              About Us
            </Link>
            <Link
              href={"/contact"}
              className={`pb-1 transition ${
                pathname === "/contact"
                  ? "border-b border-gold text-gold"
                  : "hover:text-gold"
              }`}
            >
              Contact Us
            </Link>
          </nav>

          <div className="flex items-center gap-2 sm:gap-3">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Search"
              className="p-2 text-white/90 hover:text-gold transition cursor-pointer"
            >
              <Search />
            </button>
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open menu"
              className="block lg:hidden p-2 text-white/90 hover:text-gold transition cursor-pointer"
            >
              <Menu />
            </button>
          </div>
        </div>
      </header>

      {searchOpen && (
        <div
          onClick={() => setSearchOpen(false)}
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-xs flex items-start justify-center pt-24 sm:pt-28 px-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl bg-[#111111] text-white border border-gold/25 shadow-2xl p-6 md:p-8"
          >
            <div className="flex items-center justify-between border-b border-white/15 pb-3">
              <div className="flex items-center gap-3 flex-1">
                <Search className="w-4 h-4 text-gold" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search Royal Maison fragrances, ouds, attars..."
                  className="w-full bg-transparent text-sm text-white placeholder:text-white/40 focus:outline-none"
                />
              </div>
              <button
                type="button"
                onClick={() => setSearchOpen(false)}
                aria-label="Close search"
                className="w-4 h-4 text-white/50 hover:text-gold transition cursor-pointer"
              >
                <X />
              </button>
            </div>

            <div className="flex gap-2 items-center flex-wrap mt-5">
              <h3 className="text-white/50 text-[11px] uppercase tracking-[0.15em]">
                Popular:
              </h3>
              {popularTags.map((tag) => (
                <button
                  onClick={() => setSearchQuery(tag)}
                  type="button"
                  key={tag}
                  className="text-[11px] border py-2 px-3 border-white/20 hover:text-white hover:-translate-y-1 hover:rounded-xs transition-all origin-center duration-200 hover:border-white cursor-pointer"
                >
                  {tag}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            onClick={() => setMobileMenuOpen(false)}
            className="fixed inset-0 bg-black/80 backdrop-blur-xs"
          />

          <aside className="fixed top-0 right-0 h-full w-[86%] max-w-[380px] bg-[#0E0E0E] text-white border-l border-gold/25 shadow-2xl flex flex-col justify-between z-10">
            <div className="flex items-center justify-between px-6 py-5 border-b border-white/10">
              <Image
                src="/main/maison-logo.png"
                alt="Royal Maison"
                width={140}
                height={55}
                className="h-8 w-auto object-contain"
              />
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                aria-label="Close menu"
                className="p-2 border border-white/20 text-white/80 hover:border-gold hover:text-gold transition cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-6 space-y-1">
              <Link
                href="/"
                onClick={() => setMobileMenuOpen(false)}
                className={`block py-3.5 border-b border-white/10 font-serif text-lg tracking-wide transition ${
                  pathname === "/" ? "text-gold" : "text-white hover:text-gold"
                }`}
              >
                Home
              </Link>

              <div className="border-b border-white/10">
                <button
                  type="button"
                  onClick={() => setMobileFragranceOpen(!mobileFragranceOpen)}
                  className="w-full flex items-center justify-between py-3.5 font-serif text-lg tracking-wide text-white hover:text-gold transition cursor-pointer"
                >
                  <span>Fragrances</span>
                  <ChevronDown
                    className={`w-4 h-4 text-gold transition-transform duration-300 ${
                      mobileFragranceOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {mobileFragranceOpen && (
                  <div className="pl-3 pb-4 border-l border-gold/30 space-y-3">
                    {fragranceCategories.map((item) => (
                      <Link
                        key={item.name}
                        href={item.href}
                        onClick={() => setMobileMenuOpen(false)}
                        className="group flex items-center justify-between py-1"
                      >
                        <div>
                          <span className="text-xs uppercase tracking-[0.16em] text-white/90 group-hover:text-gold transition block">
                            {item.name}
                          </span>
                          <span className="text-[10px] text-white/45 block mt-0.5">
                            {item.notes}
                          </span>
                        </div>
                        <ArrowUpRight className="w-3.5 h-3.5 text-gold/70" />
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              <Link
                href="/new-arrivals"
                onClick={() => setMobileMenuOpen(false)}
                className={`block py-3.5 border-b border-white/10 font-serif text-lg tracking-wide transition ${
                  pathname === "/new-arrivals"
                    ? "text-gold"
                    : "text-white hover:text-gold"
                }`}
              >
                New Arrivals
              </Link>
              <Link
                href="/our-craft"
                onClick={() => setMobileMenuOpen(false)}
                className={`block py-3.5 border-b border-white/10 font-serif text-lg tracking-wide transition ${
                  pathname === "/our-craft"
                    ? "text-gold"
                    : "text-white hover:text-gold"
                }`}
              >
                Our Craft
              </Link>
              <Link
                href="/about"
                onClick={() => setMobileMenuOpen(false)}
                className={`block py-3.5 border-b border-white/10 font-serif text-lg tracking-wide transition ${
                  pathname === "/about"
                    ? "text-gold"
                    : "text-white hover:text-gold"
                }`}
              >
                About Us
              </Link>
              <Link
                href="/contact"
                onClick={() => setMobileMenuOpen(false)}
                className={`block py-3.5 font-serif text-lg tracking-wide transition ${
                  pathname === "/contact"
                    ? "text-gold"
                    : "text-white hover:text-gold"
                }`}
              >
                Contact Us
              </Link>
            </div>

            <div className="px-6 py-5 border-t border-white/10 bg-black/50">
              <p className="text-[9px] uppercase tracking-[0.28em] text-gold">
                Royal Maison
              </p>
              <p className="text-[11px] text-white/50 mt-1">
                Haute Parfumerie &amp; Artisanal Ouds
              </p>
            </div>
          </aside>
        </div>
      )}
    </>
  );
}