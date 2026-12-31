/** One drawing for each thread of the trip: a Go board, a hanfu robe and a covered tea bowl. */

const range = (n: number) => Array.from({ length: n }, (_, i) => i);

function Wood({ id, light, dark }: { id: string; light: string; dark: string }) {
  return (
    <>
      <defs>
        <linearGradient id={`${id}-wood`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={light} />
          <stop offset="1" stopColor={dark} />
        </linearGradient>
        <radialGradient id={`${id}-black`} cx="0.36" cy="0.3" r="0.75">
          <stop offset="0" stopColor="#7d706a" />
          <stop offset="0.35" stopColor="#3b2f2b" />
          <stop offset="1" stopColor="#191211" />
        </radialGradient>
        <radialGradient id={`${id}-white`} cx="0.36" cy="0.3" r="0.8">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="0.55" stopColor="#f8f5ef" />
          <stop offset="1" stopColor="#cfc3b2" />
        </radialGradient>
      </defs>
      <rect width="400" height="400" fill={`url(#${id}-wood)`} />
      <path
        d={range(9).map((i) => `M-10 ${18 + i * 47}Q110 ${2 + i * 47 + (i % 3) * 9} 210 ${22 + i * 46}T410 ${10 + i * 48}`).join("")}
        fill="none"
        stroke="#59463c"
        strokeOpacity="0.09"
        strokeWidth="5"
      />
    </>
  );
}

const Shadow = ({ x, y, r }: { x: number; y: number; r: number }) => (
  <ellipse cx={x + r * 0.16} cy={y + r * 0.24} rx={r} ry={r * 0.98} fill="#302522" opacity="0.28" />
);

/** The upper right corner. Black opens on the star point, White approaches and slides. */
function GoBoard() {
  // Lines are counted from the corner, starting at 1.
  const x = (line: number) => 352 - (line - 1) * 54;
  const y = (line: number) => 48 + (line - 1) * 54;
  const moves = [[4, 4], [6, 3], [3, 6], [4, 2], [3, 3]];
  return (
    <>
      <Wood id="go" light="#dcc190" dark="#bf9c62" />
      <path
        d={range(8).map((i) => `M${x(i + 1)} ${y(1)}V410M-10 ${y(i + 1)}H${x(1)}`).join("")}
        fill="none"
        stroke="#302522"
        strokeOpacity="0.7"
        strokeWidth="1.6"
      />
      <circle cx={x(4)} cy={y(4)} r="4.5" fill="#302522" />
      {moves.map(([col, row], i) => (
        <g key={i} className="move move--place" style={{ transitionDelay: `${200 + i * 260}ms` }}>
          <Shadow x={x(col)} y={y(row)} r={25} />
          <circle cx={x(col)} cy={y(row)} r="25" fill={`url(#go-${i % 2 ? "white" : "black"})`} />
        </g>
      ))}
    </>
  );
}

/** A cross-collared robe on a rod. The wearer's left side closes over the right, so the collar reads as a "y". */
function Hanfu() {
  const sleeve = "M160 92H46Q36 92 36 102V224Q36 240 52 239C98 236 130 214 146 184Z";
  return (
    <>
      <defs>
        <linearGradient id="hf-wall" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f8f5ef" />
          <stop offset="1" stopColor="#dccfbb" />
        </linearGradient>
        <linearGradient id="hf-robe" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#b9c9b6" />
          <stop offset="1" stopColor="#8fa892" />
        </linearGradient>
        <linearGradient id="hf-sleeve" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#adbfaa" />
          <stop offset="1" stopColor="#87a08a" />
        </linearGradient>
        <linearGradient id="hf-sash" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#8f1c17" />
          <stop offset="0.45" stopColor="#c93329" />
          <stop offset="1" stopColor="#99201a" />
        </linearGradient>
        <clipPath id="hf-bodice">
          <path d="M154 87H246L262 197H138Z" />
        </clipPath>
      </defs>
      <rect width="400" height="400" fill="url(#hf-wall)" />
      <circle cx="200" cy="196" r="150" fill="#c5a46d" opacity="0.2" />
      <path d="M96-10V78M304-10V78" stroke="#59463c" strokeWidth="2.5" />
      <ellipse cx="206" cy="380" rx="112" ry="9" fill="#302522" opacity="0.16" />
      <rect x="14" y="76" width="372" height="10" rx="5" fill="#4a3830" />
      <circle cx="14" cy="81" r="8" fill="#b49a64" />
      <circle cx="386" cy="81" r="8" fill="#b49a64" />
      {(["left", "right"] as const).map((side) => (
        <g key={side} transform={side === "right" ? "matrix(-1 0 0 1 400 0)" : undefined}>
          <g className="move move--sleeve">
            <path d={sleeve} fill="url(#hf-sleeve)" />
            <path d="M46 92Q36 92 36 102V224Q36 240 52 239L58 238.4V92Z" fill="#23374d" />
            <path d="M63 92V238" stroke="#c5a46d" strokeWidth="2" />
            <path d="M88 96Q84 168 92 228M118 96Q112 160 122 212" fill="none" stroke="#29483d" strokeOpacity="0.2" strokeWidth="2" />
          </g>
        </g>
      ))}
      <path d="M154 88H246L262 196L290 366Q200 382 110 366L138 196Z" fill="url(#hf-robe)" />
      <path d="M160 222L142 369M178 222L170 373M222 222L230 373M240 222L258 369" stroke="#29483d" strokeOpacity="0.2" strokeWidth="2.5" fill="none" />
      <path d="M110 366Q200 382 290 366L287.5 351Q200 367 112.5 351Z" fill="#23374d" />
      <path d="M113 347Q200 363 287 347" fill="none" stroke="#c5a46d" strokeWidth="2" />
      <path d="M172 88H228L198 146Z" fill="#6d7f6e" />
      <g clipPath="url(#hf-bodice)">
        <path d="M168 88L222 178" stroke="#f8f5ef" strokeWidth="26" />
        <path d="M165 88L222 184" stroke="#23374d" strokeWidth="16" />
        <path d="M230 90L262 196H146L146 190Z" fill="#b2c3af" />
        <path d="M228 86L143 196" stroke="#f8f5ef" strokeWidth="28" />
        <path d="M236 86L149 199" stroke="#23374d" strokeWidth="17" />
        <path d="M245 88L160 199" stroke="#c5a46d" strokeWidth="2" />
      </g>
      {[[153, 278], [240, 262], [244, 326], [154, 336]].map(([x, y]) => (
        <g key={`${x}-${y}`} fill="none" stroke="#f8f5ef" strokeOpacity="0.55" strokeWidth="1.8">
          <circle cx={x} cy={y} r="9" />
          <path d={`M${x - 5} ${y}a5 5 0 0 1 10 0a2.5 2.5 0 0 1-5 0`} />
        </g>
      ))}
      <path d="M138 194H262L266 222H134Z" fill="url(#hf-sash)" />
      <path d="M137.5 199H262.500M134.8 217H265.2" stroke="#c5a46d" strokeWidth="1.8" />
      <path d="M192 218Q188 270 180 322L194 326Q200 272 202 220ZM204 220Q210 262 208 300L222 298Q222 258 214 218Z" fill="#b3261e" />
      <rect x="188" y="198" width="26" height="24" rx="7" fill="#d94032" />
    </>
  );
}

/** A covered tea bowl and two mahjong tiles on a teahouse table. */
function Gaiwan() {
  const leaf = "M0 0Q10-9 34-7Q14 5 0 0Z";
  return (
    <>
      <defs>
        <linearGradient id="gw-wall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#23374d" />
          <stop offset="1" stopColor="#57707c" />
        </linearGradient>
        <linearGradient id="gw-table" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#8a6549" />
          <stop offset="1" stopColor="#4f3a2f" />
        </linearGradient>
        <linearGradient id="gw-cup" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#d5cbbb" />
          <stop offset="0.3" stopColor="#ffffff" />
          <stop offset="0.7" stopColor="#f3eee5" />
          <stop offset="1" stopColor="#bdb0a0" />
        </linearGradient>
      </defs>
      <rect width="400" height="400" fill="url(#gw-wall)" />
      <circle cx="306" cy="92" r="54" fill="#e8dfd2" opacity="0.18" />
      <rect y="286" width="400" height="114" fill="url(#gw-table)" />
      <path d="M0 312Q120 304 220 314T400 308M0 352Q140 342 240 354T400 346" fill="none" stroke="#302522" strokeOpacity="0.25" strokeWidth="3" />
      <ellipse cx="184" cy="342" rx="128" ry="16" fill="#1d1512" opacity="0.4" />
      <g className="move move--steam" fill="none" stroke="#f8f5ef" strokeLinecap="round" strokeWidth="7">
        <path d="M146 108C126 84 166 68 146 38" opacity="0.3" />
        <path d="M182 98C158 68 206 50 182 14" opacity="0.42" />
        <path d="M216 110C198 88 234 72 216 46" opacity="0.26" />
      </g>
      <ellipse cx="176" cy="326" rx="112" ry="17" fill="#cfc3b2" />
      <ellipse cx="176" cy="321" rx="112" ry="16" fill="url(#gw-cup)" />
      <ellipse cx="176" cy="320" rx="60" ry="8" fill="#b8ab9a" opacity="0.7" />
      <path d="M82 200C86 268 126 304 146 312H206C226 304 266 268 270 200Z" fill="url(#gw-cup)" />
      <path d="M146 312H206L209 321H143Z" fill="#d9cfc0" />
      <ellipse cx="176" cy="200" rx="94" ry="14" fill="#9a8c7d" />
      <ellipse cx="176" cy="201" rx="87" ry="10.5" fill="#a87a3e" />
      <g fill="#23374d">
        <path d="M150 304Q170 262 162 226M206 298Q190 270 198 236" fill="none" stroke="#23374d" strokeWidth="3.5" />
        {[[160, 270, -28], [163, 250, 196], [162, 232, -16], [197, 262, 14], [196, 248, 208], [198, 238, -30]].map(([x, y, turn]) => (
          <path key={`${x}-${y}`} d={leaf} transform={`translate(${x} ${y}) rotate(${turn})`} />
        ))}
      </g>
      <g className="move move--lid">
        <g transform="rotate(-7 176 190)">
          <path d="M90 192C98 150 138 134 176 134S254 150 262 192Q176 208 90 192Z" fill="url(#gw-cup)" />
          <path d="M94 184Q176 201 258 184" fill="none" stroke="#23374d" strokeWidth="2.5" />
          <path d="M160 136L154 120Q176 112 198 120L192 136Q176 141 160 136Z" fill="url(#gw-cup)" />
          <ellipse cx="176" cy="119" rx="22" ry="5" fill="#e4dacb" />
        </g>
      </g>
      {[[306, "中"], [354, ""]].map(([x, text]) => (
        <g key={x} transform={`translate(${x} 336)`}>
          <ellipse cx="4" cy="34" rx="27" ry="6" fill="#1d1512" opacity="0.4" />
          <rect x="-17" y="-32" width="42" height="64" rx="7" fill="#29483d" />
          <rect x="-22" y="-32" width="42" height="64" rx="7" fill="#fbf8f2" />
          {text ? (
            <text x="-1" y="1">{text}</text>
          ) : (
            <g fill="none" strokeWidth="3.5">
              <circle cx="-1" cy="0" r="13" stroke="#29483d" />
              <circle cx="-1" cy="0" r="5" stroke="#b3261e" />
            </g>
          )}
        </g>
      ))}
    </>
  );
}

export function ThreadArt({ kind, alt }: { kind: "campus" | "culture" | "city"; alt: string }) {
  return (
    <svg viewBox="0 0 400 400" role="img" aria-label={alt} className="thread-art">
      {kind === "campus" && <GoBoard />}
      {kind === "culture" && <Hanfu />}
      {kind === "city" && <Gaiwan />}
    </svg>
  );
}
