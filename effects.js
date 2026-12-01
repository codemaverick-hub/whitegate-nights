// Default effect layout for studio.html. It loads for the Aphmau art and clips
// (any image or clip whose name matches "match") until you place your own effects with E;
// your saved per-image layout always wins. "Clear" in the panel goes back to an empty layout,
// and deleting the saved layout (localStorage key "au-fx:<name>") brings these defaults back.
//
// Positions are fractions of art/aphmau-balcony.png (1672x941, same framing as the Kling loop).
// emit: t = steam | flame | glow, s = size, a = strength (1 = normal).
// No rain: a clear night over the sea. "Embers" are drawn as warm lantern sparks.
window.DEFAULT_FX = {
  match: /aphmau-/i,
  aspect: 1672 / 941,
  fx: {
    emit: [
      { t: "steam", x: .491, y: .385, s: .5, a: .45 },  // chai glass (thin wisp)
      { t: "glow",  x: .119, y: .100, s: .8, a: .5 },   // wall lantern, left
      { t: "glow",  x: .453, y: .060, s: .8, a: .5 },   // ceiling lantern
      { t: "glow",  x: .685, y: .195, s: .6, a: .45 },  // balcony lantern
      { t: "glow",  x: .961, y: .150, s: .6, a: .45 },  // lantern, right edge
      { t: "glow",  x: .906, y: .093, s: .5, a: .3 },   // moon
    ],
    rain: [],
  },
  settings: { dust: 30, embers: 8, snow: 0 },
  // Night Bazaar albums: the studio adds 30 more sparks and a warm lamp glow from below.
  metal: { settings: { dust: 40, embers: 16 }, glow: 1.25 },
};
