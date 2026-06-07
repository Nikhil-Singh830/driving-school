import Link from "next/link";
import { galleryImages } from "@/lib/data";

export default function GallerySection({ limit }) {
  const images = limit ? galleryImages.slice(0, limit) : galleryImages;

  return (
    <section id="gallery" className="py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 text-indigo-600 font-bold text-sm uppercase tracking-wider mb-4">
            <span className="w-8 h-0.5 bg-indigo-600 inline-block" />
            Gallery
            <span className="w-8 h-0.5 bg-indigo-600 inline-block" />
          </div>
          <h2 className="font-display text-4xl lg:text-5xl font-bold text-slate-900 mb-4">
            Life at Kanha
          </h2>
          <p className="text-slate-600 text-lg">A glimpse into our training sessions, fleet, and happy students.</p>
        </div>

        {/* Masonry-style grid */}
        <div className="columns-2 md:columns-3 gap-4 space-y-4">
          {images.map((img, i) => (
            <div key={i} className="break-inside-avoid overflow-hidden rounded-3xl group border border-slate-100/50 shadow-sm hover:shadow-md transition-all duration-300">
              <img
                src={img.src}
                alt={img.alt}
                loading="lazy"
                className="w-full object-cover group-hover:scale-103 transition-transform duration-500 rounded-3xl"
              />
            </div>
          ))}
        </div>

        {limit && (
          <div className="text-center mt-14">
            <Link
              href="/gallery"
              id="gallery-cta-view-all"
              className="inline-flex items-center gap-2 border-2 border-indigo-600 hover:bg-indigo-600 text-indigo-600 hover:text-white font-bold px-8 py-3.5 rounded-full transition-all duration-300 shadow-md hover:shadow-indigo-600/10"
            >
              View Full Gallery →
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
