import Image from "next/image";
import { arrivalNotes } from "@/app/data-objects/hero";

export default function NewArrivalsHighlights() {
  return (
    <section className="bg-cream text-charcoal py-20 border-t border-gold/25">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="flex flex-wrap items-end justify-between gap-4 pb-8 border-b border-charcoal/15">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#8C7046]">
              Scent Architecture
            </p>
            <h2 className="mt-1 font-serif font-bold text-3xl sm:text-5xl">
              Signature Notes Inside The Drop
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-charcoal/75 max-w-md">
            Six key botanical and resin elements shaping the latest Royal Maison editions.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
          {arrivalNotes.map((item) => (
            <div
              key={item.id}
              className="bg-[#F5F2EA] border border-gold/30 overflow-hidden"
            >
              <div className="relative aspect-[4/3] w-full bg-[#EAE4D7]">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover"
                />
              </div>

              <div className="p-5">
                <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#8C7046]">
                  {item.label}
                </span>
                <h3 className="mt-1 font-serif font-bold text-2xl text-charcoal">
                  {item.title}
                </h3>
                <p className="mt-2 text-xs text-charcoal/75 leading-relaxed">
                  {item.text}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}