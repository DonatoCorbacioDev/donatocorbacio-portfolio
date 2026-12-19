// The logo: the large D and C are the initials of the name they start, and the
// area where they overlap takes a lighter blue. The lettering is drawn by hand
// as strokes, so no font is needed. The name is read from the link text.
const D = "M22 22H95A88 88 0 0 1 95 198H22Z";
const C = "M266 150A75 75 0 1 0 266 260";
const LETTERS = [
  "M282 52A26 26 0 1 1 230 52A26 26 0 1 1 282 52Z",
  "M311 16V88M311 50A24 24 0 0 1 359 50V88",
  "M440 52A26 26 0 1 1 388 52A26 26 0 1 1 440 52ZM440 16V88",
  "M476 -8V60A18 18 0 0 0 494 78H504M459 26H504",
  "M573 52A26 26 0 1 1 521 52A26 26 0 1 1 573 52Z",
  "M366 202A26 26 0 1 1 314 202A26 26 0 1 1 366 202Z",
  "M395 166V238M395 202A26 26 0 0 1 427 176.7",
  "M500 202A26 26 0 1 1 448 202A26 26 0 1 1 500 202ZM448 134V238",
  "M581 202A26 26 0 1 1 529 202A26 26 0 1 1 581 202ZM581 166V238",
  "M654.4 183.6A26 26 0 1 0 654.4 220.4",
  "M682 166V238",
  "M765 202A26 26 0 1 1 713 202A26 26 0 1 1 765 202Z",
];
const DOT = "M669 142a13 13 0 1 0 26 0a13 13 0 1 0 -26 0Z";

export default function Logo() {
  return (
    <svg className="logo" viewBox="0 0 777 303" aria-hidden="true" focusable="false">
      <mask id="logo-d" maskUnits="userSpaceOnUse" x="0" y="0" width="777" height="303">
        <path d={D} stroke="#fff" strokeWidth="44" />
      </mask>
      <g strokeWidth="44">
        <path stroke="currentColor" d={D} />
        <path className="logo-c" d={C} />
        <g mask="url(#logo-d)">
          <path className="logo-c logo-hit" d={C} />
        </g>
      </g>
      <g stroke="currentColor" strokeWidth="19">
        {LETTERS.map((d) => (
          <path key={d} d={d} />
        ))}
      </g>
      <path fill="currentColor" d={DOT} />
    </svg>
  );
}
