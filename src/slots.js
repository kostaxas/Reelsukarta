// Every photo frame on the site: its shape (width / height) and the widths cut for it.
// The larger width covers retina phones and laptops at that frame's biggest size.
export const SLOTS = {
  reel: { ratio: 9 / 16, widths: [720, 1080] }, // hero phone reel, up to ~400px wide
  stack: { ratio: 4 / 5, widths: [640, 1000] }, // "Apie" photo pile, up to ~440px wide
  duo: { ratio: 4 / 5, widths: [700, 1300] }, // Goda / Kristupas cards, up to ~600px wide
  avatar: { ratio: 1, widths: [160] }, // small round faces
  disko: { ratio: 1, widths: [500, 900] }, // record sleeves, up to ~290px wide
}

export const imgSrc = (slot, photo) => {
  const { widths } = SLOTS[slot]
  return {
    src: `/img/${slot}/${photo}-${widths[0]}.webp`,
    srcSet: widths.map((w) => `/img/${slot}/${photo}-${w}.webp ${w}w`).join(', '),
    width: widths[0],
    height: Math.round(widths[0] / SLOTS[slot].ratio),
  }
}
