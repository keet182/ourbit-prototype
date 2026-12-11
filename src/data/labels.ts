// Label placement read from the Figma frame (canvas pixels).
// cx = horizontal center of the label, top = top edge of the label box.
// Only 'you', the 1st-degree people and the companies have visible labels.
export const labelAnchors: Record<string, { cx: number; top: number }> = {
  you: { cx: 537.5, top: 440.56 },
  ana: { cx: 290.13, top: 374.94 },
  ben: { cx: 341.56, top: 593.69 },
  jo: { cx: 470.31, top: 226.19 },
  priya: { cx: 759.13, top: 296.63 },
  leo: { cx: 750.25, top: 567.44 },
  sam: { cx: 539.81, top: 689.94 },
  p2: { cx: 890.31, top: 392.4 }, // Morgan, once they become 1st degree
  gigi: { cx: 111.56, top: 528.94 },
  par: { cx: 583.69, top: 117.69 },
  nw: { cx: 978.38, top: 188.13 },
  bl: { cx: 960.63, top: 703.94 },
}
