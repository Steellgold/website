import { KITTY, NOISETTE, type CatPhoto } from "@/config/gallery";
import { formatAge } from "@/lib/pet-age";

const CATS = { kitty: KITTY, noisette: NOISETTE };

export const catNames = (photo: CatPhoto, locale: "fr" | "en"): string =>
  photo.cats
    .map((cat) => CATS[cat].name)
    .join(locale === "fr" ? " et " : " and ");

/** Age of each cat when the photo was taken, or null for undated photos. */
export const catAges = (
  photo: CatPhoto,
  locale: "fr" | "en"
): string[] | null => {
  const { date } = photo;
  if (!date) return null;

  return photo.cats.map((cat) => {
    const { name, birth } = CATS[cat];
    const age = formatAge(birth, date, locale);
    return photo.cats.length > 1 ? `${name}: ${age}` : age;
  });
};
