import ProfileBarong from "@/assets/profiles/profile-barong.jpg";
import ProfileToga from "@/assets/profiles/profile-toga.jpg";

export type Portrait = {
  src: string;
  alt: string;
};

/**
 * Hero portrait gallery. Add more entries here and the hero will
 * automatically cross-fade between them (every 10s). Order = display order.
 */
export const heroPortraits: Portrait[] = [
  { src: ProfileBarong, alt: "Daven Alajid" },
  { src: ProfileToga, alt: "Daven Alajid" },
];
