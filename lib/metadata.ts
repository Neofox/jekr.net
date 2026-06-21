export const siteUrl = "https://jekr.net";

export const artist = {
  name: "JΞKR",
  tagline: "Bass music from Seoul",
  description:
    "JΞKR is a French DJ and producer based in Seoul, playing dubstep, drum & bass, and future bass. Follow the journey from bedroom mixes to the dancefloor.",
  genres: ["Dubstep", "Drum & Bass", "Future Bass"],
  location: "Seoul, South Korea",
  links: {
    instagram: "https://instagram.com/le_jekr",
  },
};

export function musicGroupJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "MusicGroup",
    name: artist.name,
    url: siteUrl,
    genre: artist.genres,
    sameAs: Object.values(artist.links).filter(Boolean),
    areaServed: {
      "@type": "Place",
      name: artist.location,
    },
  };
}
