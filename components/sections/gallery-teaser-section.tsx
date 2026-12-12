import { GALLERY_PHOTOS } from "@/config/gallery";
import { handwritten } from "@/lib/font";
import { cn } from "@/lib/utils";
import { useTranslations } from "next-intl";
import Image from "next/image";
import Link from "next/link";
import { FC } from "react";

const TEASER_PHOTOS = [GALLERY_PHOTOS[6], GALLERY_PHOTOS[0], GALLERY_PHOTOS[9]];
const TRANSFORMS = ["-translate-x-4 translate-y-2 -rotate-12", "translate-x-3 translate-y-1 rotate-6", "-rotate-2"];

export const GalleryTeaserSection: FC = () => {
  const t = useTranslations("gallery");

  return (
    <section className="mt-12 flex w-full flex-col items-center justify-center gap-7">
      <div className="relative mx-4 h-36 w-28 shrink-0">
        {TEASER_PHOTOS.map((photo, index) => (
          <div
            key={photo.src}
            className={cn("absolute inset-0 overflow-hidden rounded-2xl border border-border shadow-lg", TRANSFORMS[index])}
            style={{ zIndex: index }}
          >
            <Image src={photo.src} alt="" width={photo.width} height={photo.height} className="h-full w-full object-cover" />
          </div>
        ))}
      </div>

      <div className="flex flex-col items-center gap-2 text-center">
        <h2 className={cn("text-4xl sm:text-5xl", handwritten.className)}>{t("teaserTitle")}</h2>
        <p className="text-muted-foreground">{t("teaserSubtitle")}</p>
        <Link
          href="/gallery"
          className="mt-1 inline-flex items-center rounded-full bg-primary px-4 py-1.5 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
        >
          {t("cta")}
        </Link>
      </div>
    </section>
  );
};