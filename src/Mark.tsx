const C = 'M12 4h4v1h-4zM8 5h2v1h-2zM13 5h2v1h-2zM18 5h2v1h-2zM8 6h3v1h-3zM13 6h2v1h-2zM17 6h3v1h-3zM5 7h1v1h-1zM8 7h3v1h-3zM13 7h2v1h-2zM17 7h3v1h-3zM4 8h3v1h-3zM9 8h2v1h-2zM17 8h2v1h-2zM3 9h4v1h-4zM13 9h2v1h-2zM4 10h3v1h-3zM10 10h8v1h-8zM8 11h12v1h-12zM1 12h3v1h-3zM7 12h14v1h-14zM1 13h4v1h-4zM7 13h4v1h-4zM17 13h3v1h-3zM2 14h3v1h-3zM6 14h4v1h-4zM6 15h3v1h-3zM0 16h1v1h-1zM6 16h3v1h-3zM0 17h4v1h-4zM5 17h4v1h-4zM0 18h4v1h-4zM5 18h4v1h-4zM0 19h1v1h-1zM6 19h3v1h-3zM6 20h3v1h-3zM2 21h3v1h-3zM6 21h4v1h-4zM1 22h4v1h-4zM7 22h4v1h-4zM17 22h3v1h-3zM1 23h3v1h-3zM7 23h14v1h-14zM8 24h12v1h-12zM4 25h3v1h-3zM10 25h8v1h-8zM3 26h4v1h-4zM13 26h2v1h-2zM4 27h3v1h-3zM9 27h2v1h-2zM17 27h2v1h-2zM5 28h1v1h-1zM8 28h3v1h-3zM13 28h2v1h-2zM17 28h3v1h-3zM8 29h3v1h-3zM13 29h2v1h-2zM17 29h3v1h-3zM8 30h2v1h-2zM13 30h2v1h-2zM18 30h2v1h-2zM12 31h4v1h-4z'
const STAR = 'M24 4h2v1h-2zM24 5h2v1h-2zM23 6h4v1h-4zM21 7h8v1h-8zM21 8h8v1h-8zM23 9h4v1h-4zM24 10h2v1h-2zM24 11h2v1h-2z'

/** The C and star of the favicon in pixels, lit from above like Seraphim's banner. */
export function Mark() {
  return (
    <svg className="mark" viewBox="0 0 32 32" aria-hidden="true">
      <defs>
        <radialGradient id="halo"><stop offset="0" stop-color="var(--fg)" stop-opacity=".22" /><stop offset="1" stop-color="var(--fg)" stop-opacity="0" /></radialGradient>
        <linearGradient id="ray" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="var(--fg)" stop-opacity=".16" /><stop offset=".85" stop-color="var(--fg)" stop-opacity="0" /></linearGradient>
      </defs>
      {['9,-12 12,-12 5,40 -6,40', '14,-12 18,-12 19,40 8,40', '20,-12 22,-12 27,40 21,40', '24,-12 27,-12 40,40 29,40'].map((points) => <polygon key={points} className="ray" points={points} fill="url(#ray)" />)}
      <circle className="halo" cx="16" cy="17" r="23" fill="url(#halo)" />
      <path d={C} />
      <path className="star" d={STAR} />
      {[[-3, 9], [1, 30], [22, 27], [30, 20], [33, 3], [27, 34]].map(([x, y]) => <rect key={x} className="mote" x={x} y={y} width=".4" height=".4" />)}
    </svg>
  )
}
