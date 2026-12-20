// Swap these for your own photos (put files in /public and use "/photo.jpg").
const u = (id, w = 900) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;

export const IMG = {
  hero: u("photo-1618221195710-dd6b41faaea6", 1200),
  niche: u("photo-1600210492486-724fe5c67fb0", 1000),
  villa: u("photo-1600585154340-be6161a56a0c"),
  courtyard: u("photo-1600607687939-ce8a6c25118c"),
  pavilion: u("photo-1613490493576-7fde63acd811"),
  apartment: u("photo-1600566753190-17f0baa2a6c3"),
  stone: u("photo-1615529182904-14819c35db37", 700),
  plaster: u("photo-1600585152220-90363fe7e115", 700),
  timber: u("photo-1595428774223-ef52624120d2", 700),
  linen: u("photo-1555041469-a586c61ea9bc", 700),
  journal1: u("photo-1600210491892-03d54c0aaf87", 700),
  journal2: u("photo-1618219908412-a29a1bb7b86e", 700),
  journal3: u("photo-1600566752355-35792bedcfea", 700),
  p5: u("photo-1600596542815-ffad4c1539a9"),
  p6: u("photo-1600047509807-ba8f99d2cdde"),
  p7: u("photo-1600573472550-8090b5e0745e"),
  p8: u("photo-1600607687644-c7171b42498f"),
  p9: u("photo-1600121848594-d8644e57abab"),
  p10: u("photo-1618221118493-9cfa1a1c00da"),
};
