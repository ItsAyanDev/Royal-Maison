"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { newArrivals } from "../../data-objects/hero";

const tabs = ["All", "Extrait de Parfum", "Private Reserve", "Pure Attar"];

export default function NewArrivalsGrid() {
  const [activeTab, setActiveTab] = useState("All");
  const items = activeTab === "All" ? newArrivals : newArrivals.filter((p) => p.category === activeTab);

  return (
    <section id="new-arrivals-grid" className="bg-[#FAF8F5] text-[#141414] py-20 border-b border-[#B89768]/30">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="flex flex-wrap items-end justify-between gap-4 pb-8 border-b border-[#141414]/15">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#8C7046]">Latest Releases</p>
            <h2 className="font-serif font-bold text-4xl sm:text-5xl mt-1">The New Drop</h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {tabs.map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setActiveTab(tab)}
                className={`px-4 py-2 text-xs font-bold uppercase tracking-[0.16em] border cursor-pointer ${
                  activeTab === tab ? "bg-[#141414] text-[#FAF8F5] border-[#141414]" : "bg-[#F3EFE6] border-[#B89768]/40"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
          {items.map((item) => (
            <article key={item.id} className="bg-[#F5F2EA] border border-[#B89768]/35 flex flex-col justify-between">
              <div>
                <div className="relative aspect-[4/3] overflow-hidden bg-[#EAE4D7]">
                  <Image src={item.image} alt={item.name} fill sizes="33vw" className="object-cover" />
                  {item.badge && (
                    <span className="absolute top-3 left-3 bg-[#141414] text-[#FAF8F5] px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.18em]">
                      {item.badge}
                    </span>
                  )}
                </div>

                <div className="p-5">
                  <div className="flex justify-between text-[11px] font-bold uppercase tracking-[0.16em] text-[#8C7046]">
                    <span>{item.category}</span>
                    <span>{item.volume}</span>
                  </div>
                  <h3 className="mt-1.5 font-serif font-bold text-2xl">{item.name}</h3>
                  <p className="mt-1 text-xs font-medium text-[#5C5852] line-clamp-2">{item.description}</p>
                </div>
              </div>

              <div className="px-5 py-3.5 border-t border-[#141414]/10 bg-[#ECE7DC] flex items-center justify-between">
                <span className="font-serif font-bold text-xl">{item.currency}{item.price}</span>
                <Link href={`/fragrances/${item.slug}`} className="bg-[#141414] text-[#FAF8F5] px-4 py-2 text-[11px] font-bold uppercase tracking-[0.18em] hover:bg-[#8C7046] transition-colors">
                  View -&gt;
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}