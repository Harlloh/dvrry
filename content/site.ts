/**
 * All editable content lives here.
 * Art files are in /public/art. To change a piece, edit its `src`.
 * Anything marked TODO is a placeholder that needs real text from the artist.
 */

export type Piece = { title: string; src: string; alt: string };
export type ExhibitionWork = {
  name: string;
  label: string;
  /** Bold opening line, optional. */
  lead?: string;
  /** Spec rows shown above the write-up. */
  details: [string, string][];
  /** One paragraph per item. */
  writeUp: string[];
  pieces: Piece[];
};

export const site = {
  name: "Dvrry",
  whatsapp: "https://wa.link/qt235f",
  mail: "mailto:hello@dvrry.art",
  socials: [
    {
      label: "Instagram",
      href: "https://www.instagram.com/artbydvrry?hvrq=MWdwMnd0dmdlaGdwcA%3D%3D&utm_source=qr",
    },
    {
      label: "WhatsApp",
      href: "https://wa.link/qt235f",
    },
  ],
  statement: {
    heading: "The line comes first. Everything else follows it.",
    body: [
      "Dvrry is a multidisciplinary artist whose practice explores human experiences, emotions, spirituality, and the relationship between reality and imagination. Working across different mediums, his approach is driven by intuition, curiosity, and a continuous desire to explore ideas, challenge perspectives, and find meaning through creative expression. ZHis work is an ongoing exploration of self, existence, and the world around him.",
      "His work is an ongoing exploration of self, existence, and the world around him.",
    ],
  },
};

export const exhibition = {
  title: "Exhibition I",
  headline: "Letters, out of the frame.", // TODO
  intro: [
    "A first solo showing of new work. Three works, one room, and a route through it that is meant to be read slowly, one piece at a time.",
  ],
  works: [
    {
      name: "Never Give Up (N.G.U.)",
      label: "Single piece",
      details: [
        ["Medium", "Acrylic on canvas"],
        ["Dimensions", "40 x 48 inches"],
        ["Year", "2026"],
        ["Price", "Available on demand"],
      ],
      writeUp: [
        "Inspired by a personal chess experience, this work captures a moment when defeat seemed inevitable. With only four seconds and just one move left before my opponent could deliver checkmate, I refused to surrender. My opponent had a significant advantage, both in time and position. Against all odds and circumstances, I won, and my opponent eventually quit.",
        "The experience became a reflection on resilience and the human instinct to hold on. Beyond the chessboard, N.G.U. explores perseverance, the refusal to die before death comes, and the courage to hold on until the outcome is revealed.",
        "It reminds us that even when the odds are against us, refusing to give up leaves room for victory.",
      ],
      pieces: [
        {
          title: "N.G.U.",
          src: "/art/ngu.jpg",
          alt: "A painted chess game screen. A halo-crowned white king sits alone on the bottom row, and the banner reads 'Your opponent quit...'.",
        },
      ],
    },
    {
      name: "Headspace I–III",
      label: "Three pieces",
      details: [
        ["Medium", "Fine art paper print"],
        ["Dimensions", "16 x 20 inches"],
        ["Year", "2026"],
        ["Price", "$100 each"],
      ],
      writeUp: [
        "Headspace is a psychological exploration of the human mind through three states: Anxiety, Introspection and Melancholy. The collection examines the complexities of our inner experiences, exploring how thoughts, emotions and self-reflection shape our perception of ourselves and the world around us.",
      ],
      // TODO confirm which face is which. Titles run I to III: Melancholy, Introspection, Anxiety.
      pieces: [
        { title: "Melancholy", src: "/art/face-blue.jpg", alt: "An oval speckled face with red eyes and clenched teeth, on a blue ground." },
        { title: "Introspection", src: "/art/face-yellow.jpg", alt: "A leaning, bean-shaped speckled face with red eyes and clenched teeth, on a yellow ground." },
        { title: "Anxiety", src: "/art/face-red.jpg", alt: "A speckled, scribbled face with wide yellow and red eyes and clenched teeth, on a red ground." },
      ],
    },
    {
      name: "Salvation I–III",
      label: "Three pieces",
      lead: "Gods, men, demons... We all need salvation.",
      details: [
        ["Medium", "Acrylic on canvas"],
        ["Dimensions", "16 x 20 inches"],
        ["Year", "2026"],
        ["Price", "$200 each"],
      ],
      writeUp: [
        "Three identities, three manifestations, united by a common symbol. The collection explores three forces that influence the world: divinity, represented by the Halo; humanity, represented by the Cross, caught between both forces; and darkness, represented by the Devil. Together, they explore the relationship between divinity, darkness, faith and redemption, questioning the boundaries between good and evil, the sacred and the profane.",
        "The cross appears on every figure, challenging the notion that salvation belongs exclusively to the righteous or the divine.",
        "Perhaps nobody is beyond salvation. Perhaps nobody is above needing it.",
      ],
      pieces: [
        { title: "Halo", src: "/art/halo.jpg", alt: "A grey, speckled skull-like face with red eyes and a wide white grin, a gold halo above a cross, on a deep blue canvas." },
        { title: "Cross", src: "/art/cross.jpg", alt: "The same face with a cross on its head, on a yellow canvas." },
        { title: "Devil", src: "/art/devil.jpg", alt: "The same face with curved brown horns and a cross on its head, on a red canvas." },
      ],
    },
  ] as ExhibitionWork[],
};

/** The hover index in the Works section. Built from the exhibition pieces. */
export type Work = { title: string; meta: string; src: string };
export const works: Work[] = exhibition.works.flatMap((w) =>
  w.pieces.map((p) => ({ title: p.title, meta: w.name, src: p.src }))
);
