export const siteConfig = {
  name: "Middle Class Musicians",
  shortName: "Middle Class Musicians",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://middleclassmusicians.in",
  description:
    "Middle Class Musicians is a music recording studio in Om Vihar, Uttam Nagar, West Delhi, New Delhi, offering vocal recording, music production, mixing and mastering, custom beat production, and practical music production courses.",
  phoneDisplay: "+91 89200 58164",
  phoneE164: "+918920058164",
  whatsapp: "https://wa.me/918920058164",
  instagram: "https://instagram.com/middleclassmusicians",
  maps: "https://www.google.com/maps/search/?api=1&query=Middle%20Class%20Musicians&query_place_id=ChIJOwEe00oFDTkRqoWdxFzxms8",
  mapEmbed: "https://www.google.com/maps?q=place_id%3AChIJOwEe00oFDTkRqoWdxFzxms8&output=embed",
  googleReviews: "https://share.google/2ig5EfQ69dRmQu5qb",
  placeId: "ChIJOwEe00oFDTkRqoWdxFzxms8",
  logo: "https://middleclassmusicians.in/favicon.png",
  email: undefined,
  address: {
    streetAddress: "261, Gali No. 19, Om Vihar Phase 1 Road, Phase 1A, Om Vihar",
    locality: "Om Vihar, Uttam Nagar",
    city: "New Delhi",
    region: "Delhi",
    postalCode: "110059",
    country: "IN",
  },
} as const;

export const absoluteUrl = (path = "/") => new URL(path, siteConfig.url).toString();
