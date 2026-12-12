"use client";

import { PhotoTile } from "@/components/photo-tile";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import type { CatPhoto } from "@/config/gallery";
import { catAges, catNames } from "@/lib/cats";
import { RiArrowLeftSLine, RiArrowRightSLine } from "@remixicon/react";
import Image from "next/image";
import { FC, MouseEvent, useEffect, useState } from "react";

type GalleryLightboxProps = { featured: CatPhoto; featuredLifespan: string; photos: CatPhoto[]; locale: "fr" | "en" };

export const GalleryLightbox: FC<GalleryLightboxProps> = ({ featured, featuredLifespan, photos, locale }) => {
  const allPhotos = [featured, ...photos];
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const goPrev = () => setOpenIndex((i) => (i === null ? i : (i - 1 + allPhotos.length) % allPhotos.length));
  const goNext = () => setOpenIndex((i) => (i === null ? i : (i + 1) % allPhotos.length));
  const close = () => setOpenIndex(null);
  const stopPropagation = (event: MouseEvent) => event.stopPropagation();

  useEffect(() => {
    if (openIndex === null) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "ArrowRight") goNext();
      if (event.key === "ArrowLeft") goPrev();
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [openIndex]);

  const current = openIndex !== null ? allPhotos[openIndex] : null;
  const isFeatured = openIndex === 0;

  const names = current ? catNames(current, locale) : "";
  const ages = current && !isFeatured ? catAges(current, locale) : null;

  return (
    <>
      <div className="mb-6">
        <PhotoTile
          photo={featured}
          locale={locale}
          aspectClassName="aspect-1600/840"
          sizes="768px"
          priority
          lifespan={featuredLifespan}
          grayscale
          onClick={() => setOpenIndex(0)}
        />
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        {photos.map((photo, index) => (
          <PhotoTile key={photo.src} photo={photo} locale={locale} onClick={() => setOpenIndex(index + 1)} />
        ))}
      </div>

      <Dialog open={openIndex !== null} onOpenChange={(open) => !open && close()}>
        <DialogContent
          onClick={close}
          className="flex h-screen w-screen max-w-none items-center justify-center rounded-none border-0 bg-black/95 p-0 ring-0 sm:max-w-none"
        >
          <DialogTitle className="sr-only">{current?.description[locale]}</DialogTitle>

          {current && (
            <>
              <button
                onClick={(event) => {
                  stopPropagation(event);
                  goPrev();
                }}
                className="absolute top-1/2 left-2 z-10 -translate-y-1/2 rounded-full bg-white/10 p-2 transition-colors hover:bg-white/20 sm:left-6"
                aria-label="Previous"
              >
                <RiArrowLeftSLine className="h-6 w-6 text-white" />
              </button>

              <div
                key={current.src}
                onClick={stopPropagation}
                className="relative h-full max-h-[85vh] w-full max-w-[92vw] animate-in duration-200 fade-in"
                style={{ aspectRatio: `${current.width} / ${current.height}` }}
              >
                <Image src={current.src} alt={current.description[locale]} fill className="object-contain" sizes="90vw" />
              </div>

              <button
                onClick={(event) => {
                  stopPropagation(event);
                  goNext();
                }}
                className="absolute top-1/2 right-2 z-10 -translate-y-1/2 rounded-full bg-white/10 p-2 transition-colors hover:bg-white/20 sm:right-6"
                aria-label="Next"
              >
                <RiArrowRightSLine className="h-6 w-6 text-white" />
              </button>

              <div
                key={`${current.src}-caption`}
                onClick={stopPropagation}
                className="absolute bottom-6 left-1/2 flex -translate-x-1/2 animate-in flex-col items-center gap-0.5 px-4 text-center duration-200 fade-in"
              >
                <span className="text-sm font-medium text-white">{names}</span>
                <span className="text-xs text-white/80">{current.description[locale]}</span>
                {isFeatured && <span className="text-[11px] text-white/60">{featuredLifespan}</span>}
                {ages && (
                  <div className="flex flex-col">
                    {ages.map((age) => (
                      <span key={age} className="text-[11px] text-white/60">
                        {age}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
};