// The wordmark: weight runs from heavy on the left to thin on the right, one weight step per letter.
export const LOGO = 'FULLSPECTRA';
const W = [800, 800, 700, 700, 600, 500, 500, 400, 300, 200, 200];
// Manrope stops at 800, so the first letters get an extra outline (clipped to the gradient like the fill)
// and a little room so they don't touch.
const STROKE = [1.4, 1.1, 0.8, 0.5, 0.3, 0, 0, 0, 0, 0, 0];
// --w and --i drive the hover wave in base.css (.logo-wave).
export const letterStyle = (i: number) => `--w:${W[i]};--i:${i};font-weight:var(--w)` + (STROKE[i] ? `;-webkit-text-stroke:${STROKE[i]}px transparent;margin-right:${STROKE[i]}px` : '');
