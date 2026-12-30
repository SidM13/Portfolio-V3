/**
 * PHOTO MANIFEST — campus and workplace photographs used as card backgrounds
 * (Professional Experience).
 *
 * These are photos of places, never of Siddharth (CLAUDE.md §7a).
 * Every Wikimedia Commons photo is credited in the footer, as its licence requires.
 * WebP derivatives (≤1280px, q78); masters are the JPGs in the Version 4 repo SidM13/version4.
 */
import northeastern from "@/assets/photos/campus/northeastern.webp";
import nex3 from "@/assets/photos/workplaces/nex3.webp";
import exl from "@/assets/photos/workplaces/exl.webp";
import ongc from "@/assets/photos/workplaces/ongc.webp";
import toshiba from "@/assets/photos/workplaces/toshiba.webp";
import aitmc from "@/assets/photos/workplaces/aitmc.webp";

export interface PlacePhoto {
  id: string;
  src: string;
  /** What the photo shows (used for the credit line). */
  subject: string;
  /** CSS object-position for the crop. */
  position?: string;
  source: string;
  author?: string;
  license?: string;
  licenseUrl?: string;
  localPath: string;
}

const COMMONS = "Wikimedia Commons";

export const placePhotos: PlacePhoto[] = [
  // Universities
  { id: "northeastern", src: northeastern, subject: "Northeastern University, Boston", source: `${COMMONS}: https://commons.wikimedia.org/wiki/File:Northeastern_University.jpg`, author: "Edward Orde", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/", localPath: "src/assets/photos/campus/northeastern.webp" },
  // Workplaces
  { id: "nex3", src: nex3, subject: "North Vancouver waterfront (SeaBus from Lonsdale Quay)", position: "center 20%", source: `${COMMONS}: https://commons.wikimedia.org/wiki/File:2017-06-19_North_Vancouver_(36473290532).jpg`, author: "Darren Kirby", license: "CC BY-SA 2.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/2.0/", localPath: "src/assets/photos/workplaces/nex3.webp" },
  { id: "exl", src: exl, subject: "EXL, 320 Park Avenue, New York", position: "center 75%", source: "Supplied by Siddharth (2026-12-14); copyright holder not recorded", localPath: "src/assets/photos/workplaces/exl.webp" },
  { id: "ongc", src: ongc, subject: "ONGC, Deendayal Urja Bhawan, Vasant Kunj, Delhi", source: "Supplied by Siddharth (2026-12-14); copyright holder not recorded", localPath: "src/assets/photos/workplaces/ongc.webp" },
  { id: "toshiba", src: toshiba, subject: "Cyber City, Gurgaon", source: `${COMMONS}: https://commons.wikimedia.org/wiki/File:Cyber_City_View.jpg`, author: "Tarun4u", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/", localPath: "src/assets/photos/workplaces/toshiba.webp" },
  { id: "aitmc", src: aitmc, subject: "DLF Cyber City with Rapid Metro, Gurgaon", source: `${COMMONS}: https://commons.wikimedia.org/wiki/File:DLF_Cyber_City_with_Rapid_Metro,_Gurgaon.jpg`, author: "Slyronit", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/", localPath: "src/assets/photos/workplaces/aitmc.webp" },
];

export const photosById: Record<string, PlacePhoto> = Object.fromEntries(placePhotos.map((p) => [p.id, p]));

/** Photo for an experience orgId (the Northeastern employer reuses the campus photo). */
export const photoFor = (orgId: string): PlacePhoto | undefined =>
  photosById[orgId === "northeastern-employer" ? "northeastern" : orgId];
