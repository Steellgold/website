import type { CatPhoto } from "@/config/gallery";
import { catAges, catNames } from "@/lib/cats";
import { formatPhotoDate } from "@/lib/pet-age";
import { cn } from "@/lib/utils";
import Image from "next/image";
import { CSSProperties, FC } from "react";

type PhotoTileProps = {
  photo: CatPhoto;
  locale: "fr" | "en";
  sizes?: string;
  priority?: boolean;
  aspectClassName?: string;
  lifespan?: string;
  grayscale?: boolean;
  onClick?: () => void;
};

export const PhotoTile: FC<PhotoTileProps> = ({ photo, locale, sizes, priority, aspectClassName = "aspect-3/4", lifespan, grayscale = false, onClick }) => {
  const zoom = photo.zoom ?? 1;
  const names = catNames(photo, locale);
  const ages = catAges(photo, locale);

  return (
    <div
      className={cn("group relative overflow-hidden rounded-lg border border-border", onClick && "cursor-pointer", aspectClassName)}
      onClick={onClick}
      role={onClick ? "button" : undefined}
      tabIndex={onClick ? 0 : undefined}
      onKeyDown={
        onClick
          ? (event) => {
              if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                onClick();
              }
            }
          : undefined
      }
    >
      <Image
        src={photo.src}
        alt={photo.description[locale]}
        fill
        className={cn("object-cover transition duration-300 ease-out group-hover:scale-(--hover-zoom)", grayscale && "grayscale group-hover:grayscale-0")}
        style={{ "--hover-zoom": zoom * 1.08, transform: `scale(${zoom})` } as CSSProperties}
        sizes={sizes ?? "(max-width: 640px) 50vw, 33vw"}
        priority={priority}
      />

      <div
        className={cn(
          "absolute inset-0 flex flex-col justify-end p-3",
          "bg-linear-to-t from-black/85 via-black/30 to-transparent backdrop-blur-[1px]",
          grayscale
            ? "opacity-100 transition-opacity duration-200 sm:opacity-70 sm:group-hover:opacity-100"
            : "opacity-0 transition-opacity duration-200 group-hover:opacity-100"
        )}
      >
        {photo.date && (
          <span className="absolute top-3 right-3 rounded bg-black/50 px-1.5 py-0.5 text-[11px] text-white/80 backdrop-blur-[1px]">
            {formatPhotoDate(photo.date, locale)}
          </span>
        )}

        <span className="text-sm font-medium text-white">{names}</span>
        <span className="text-xs text-white/80">{photo.description[locale]}</span>
        {lifespan && <span className="mt-0.5 text-[11px] text-white/60">{lifespan}</span>}
        {!lifespan && ages && (
          <div className="mt-0.5 flex flex-col">
            {ages.map((age) => (
              <span key={age} className="text-[11px] text-white/60">
                {age}
              </span>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};