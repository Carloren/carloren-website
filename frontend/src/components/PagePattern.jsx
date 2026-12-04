import ala from '../assets/images/pattern/ala.svg';
import sonido from '../assets/images/pattern/sonido.svg';
import micro from '../assets/images/pattern/micro.svg';
import c from '../assets/images/pattern/c.svg';

// The page's background: the logo's symbols as a pattern, like a wallpaper.
// Rows with every other one shifted half a step, and each row's pair swapped
// two rows down, so no column repeats a symbol. Fixed behind everything
// (style.css, .page-pattern). The symbols are the mask of a rect painted in
// --pattern-color, so each theme gives them its color.
const SIZE = 36;  // each symbol's box, in px
const STEP = 120; // from one symbol to the next in a row
const ROW = 60;   // from one row to the next
const ROWS = [[micro, c], [sonido, ala], [c, micro], [ala, sonido]];

function PagePattern() {
  return (
    <svg className="page-pattern" aria-hidden="true" focusable="false">
      <defs>
        <pattern id="page-pattern-tile" width={STEP * 2} height={ROW * ROWS.length} patternUnits="userSpaceOnUse">
          {ROWS.map((pair, row) => pair.map((src, col) => (
            <image
              key={`${row}-${col}`}
              href={src}
              x={STEP / 4 + col * STEP + (row % 2) * (STEP / 2) - SIZE / 2}
              y={ROW / 2 + row * ROW - SIZE / 2}
              width={SIZE}
              height={SIZE}
            />
          )))}
        </pattern>
        <mask id="page-pattern-mask" style={{ maskType: 'alpha' }}>
          <rect width="100%" height="100%" fill="url(#page-pattern-tile)" />
        </mask>
      </defs>
      <rect className="page-pattern-fill" width="100%" height="100%" mask="url(#page-pattern-mask)" />
    </svg>
  );
}

export default PagePattern;
