import type { Art } from "@/content/types";

/** Square drawings of what the trip includes, in the colours of the drawn landscapes. */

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
        <g key={side} transform={side === "right" ? "matrix(-1 0 0 1 399 0)" : undefined}>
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

/** Two or more colours along a line, as fractions of the shape they fill. */
function Fade({ id, stops, across = false }: { id: string; stops: string[]; across?: boolean }) {
  return (
    <linearGradient id={id} x1="0" y1="0" x2={across ? 1 : 0} y2={across ? 0 : 1}>
      {stops.map((colour, i) => (
        <stop key={i} offset={i / (stops.length - 1)} stopColor={colour} />
      ))}
    </linearGradient>
  );
}

/** Draws its children, then the same again as in a mirror. The halves overlap a little, so no seam shows. */
const Mirrored = ({ children }: { children: React.ReactNode }) => (
  <>
    <g>{children}</g>
    <g transform="matrix(-1 0 0 1 399 0)">{children}</g>
  </>
);

function Tassel({ x, y, length, colour = "#b3261e" }: { x: number; y: number; length: number; colour?: string }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <path d={`M-7 0H7L12 ${length}Q0 ${length + 5} -12 ${length}Z`} fill={colour} />
      <path d={`M-4 6L-6 ${length}M0 6V${length + 1}M4 6L6 ${length}`} stroke="#302522" strokeOpacity="0.28" strokeWidth="1.6" />
      <rect x="-8" y="-5" width="16" height="10" rx="4" fill="#c5a46d" />
    </g>
  );
}

/** An embroidered sachet on a cord, with dried spices beside it. */
function Sachet() {
  const blossom = (x: number, y: number, r: number) => (
    <g key={`${x}-${y}`} transform={`translate(${x} ${y})`}>
      {range(5).map((i) => (
        <circle key={i} cx={(r * 0.72 * Math.sin((i * 2 * Math.PI) / 5)).toFixed(1)} cy={(-r * 0.72 * Math.cos((i * 2 * Math.PI) / 5)).toFixed(1)} r={r * 0.52} fill="#f8f5ef" />
      ))}
      <circle r={r * 0.3} fill="#c5a46d" />
    </g>
  );
  const anise = (x: number, y: number, turn: number) => (
    <g transform={`translate(${x} ${y}) rotate(${turn})`}>
      <ellipse cx="3" cy="6" rx="25" ry="22" fill="#302522" opacity="0.2" />
      {range(8).map((i) => (
        <g key={i} transform={`rotate(${i * 45})`}>
          <path d="M0-3C-7-10-6-20 0-27C6-20 7-10 0-3Z" fill="#6d4a35" />
          <ellipse cy="-14" rx="2.4" ry="4" fill="#d9b98a" />
        </g>
      ))}
    </g>
  );
  return (
    <>
      <defs>
        <Fade id="sc-wall" stops={["#dfe7da", "#a8bba6"]} />
        <Fade id="sc-silk" stops={["#8f1c17", "#cf372c", "#b3261e", "#7c1713"]} across />
      </defs>
      <rect width="400" height="400" fill="url(#sc-wall)" />
      <circle cx="200" cy="214" r="148" fill="#f8f5ef" opacity="0.42" />
      {anise(66, 340, 10)}
      {anise(342, 322, 32)}
      <path d="M92 372l30-9M322 366l34 8" stroke="#8a6549" strokeWidth="9" strokeLinecap="round" />
      <ellipse cx="206" cy="332" rx="86" ry="12" fill="#29483d" opacity="0.2" />
      <g className="move move--hang">
        <path d="M200-10V128" stroke="#8f1c17" strokeWidth="5" />
        <circle cx="200" cy="58" r="15" fill="#29483d" />
        <circle cx="195" cy="52" r="4.5" fill="#f8f5ef" opacity="0.55" />
        <rect x="190" y="36" width="20" height="8" rx="4" fill="#c5a46d" />
        <rect x="190" y="73" width="20" height="8" rx="4" fill="#c5a46d" />
        <Tassel x={164} y={318} length={58} />
        <Tassel x={236} y={318} length={58} />
        <Tassel x={200} y={326} length={66} colour="#c93329" />
        <path d="M158 166C152 146 142 132 132 122Q150 130 164 118Q178 131 200 118Q222 131 236 118Q250 130 268 122C258 132 248 146 242 166Z" fill="url(#sc-silk)" />
        <path d="M132 122Q150 130 164 118Q178 131 200 118Q222 131 236 118Q250 130 268 122" fill="none" stroke="#c5a46d" strokeWidth="3" />
        <path d="M160 164C96 184 76 246 98 290C120 336 280 336 302 290C324 246 304 184 240 164Z" fill="url(#sc-silk)" />
        <path d="M168 174C150 200 142 236 146 262M232 174C250 200 258 236 254 262M200 172V206" fill="none" stroke="#4d0f0c" strokeOpacity="0.35" strokeWidth="3" />
        <path d="M104 286C126 322 274 322 296 286" fill="none" stroke="#c5a46d" strokeWidth="3" />
        <path d="M112 274C134 306 266 306 288 274" fill="none" stroke="#c5a46d" strokeWidth="1.5" />
        <path d="M130 262C160 268 176 236 206 240C236 244 246 214 272 216M206 240C212 226 206 214 216 202M168 254C164 240 152 236 150 224" fill="none" stroke="#e3c793" strokeWidth="3.5" strokeLinecap="round" />
        {blossom(150, 218, 15)}
        {blossom(218, 198, 14)}
        {blossom(194, 248, 18)}
        {blossom(268, 214, 13)}
        {blossom(240, 254, 11)}
        <rect x="150" y="156" width="100" height="15" rx="7.5" fill="#c5a46d" />
        <path d="M200 164C176 148 160 176 178 184C190 188 198 174 200 164C202 174 210 188 222 184C240 176 224 148 200 164Z" fill="none" stroke="#e8c98f" strokeWidth="5" />
      </g>
    </>
  );
}

/** A pipa leaning across the picture. Its strings are still moving. */
function Pipa() {
  const string = (i: number) => `M${-9 + i * 6}-206L${-21 + i * 14} 112`;
  return (
    <>
      <defs>
        <Fade id="pp-wall" stops={["#23374d", "#3b5262"]} />
        <Fade id="pp-face" stops={["#d8b27a", "#efd6a8", "#d2a869"]} across />
        <Fade id="pp-back" stops={["#5e3527", "#8a4a34", "#4a2a20"]} across />
      </defs>
      <rect width="400" height="400" fill="url(#pp-wall)" />
      <circle cx="222" cy="186" r="142" fill="#e8dfd2" opacity="0.16" />
      <g fill="none" stroke="#e8dfd2" strokeOpacity="0.3" strokeWidth="2.5">
        <path className="move move--note" d="M34 118C70 92 92 146 128 118" />
        <path className="move move--note" d="M26 148C66 122 84 176 122 148" />
        <path className="move move--note" d="M282 330C318 304 338 358 376 330" />
        <path className="move move--note" d="M290 360C326 334 346 388 384 360" />
      </g>
      <g className="move move--lean">
        <g transform="translate(184 246) rotate(24)">
          <path d="M0 168C-76 168-100 120-91 64C-82 10-36-22-22-86L-17-214H17L22-86C36-22 82 10 91 64C100 120 76 168 0 168Z" fill="#0f1820" opacity="0.32" transform="translate(12 4)" />
          <path d="M0 168C-76 168-100 120-91 64C-82 10-36-22-22-86L-17-214H17L22-86C36-22 82 10 91 64C100 120 76 168 0 168Z" fill="url(#pp-back)" />
          <path d="M0 158C-68 158-90 116-82 64C-74 14-28-16-16-78H16C28-16 74 14 82 64C90 116 68 158 0 158Z" fill="url(#pp-face)" />
          <path d="M-52 120C-60 88-58 60-40 30M54 124C64 92 60 60 44 34" fill="none" stroke="#a87a3e" strokeOpacity="0.35" strokeWidth="3" />
          {range(4).map((i) => (
            <path key={i} d={`M${-13 - i * 0.8} ${-150 + i * 18}h${26 + i * 1.6}l-3 9h${-20 - i * 1.6}z`} fill="#f3eee5" />
          ))}
          {range(9).map((i) => (
            <rect key={i} x={-15 - i * 2.6} y={-68 + i * 14} width={30 + i * 5.2} height="5" rx="2.5" fill="#f3e6cd" stroke="#8a6549" strokeWidth="1" />
          ))}
          <path d="M-56 74a12 12 0 0 1 20-6a16 16 0 0 0-20 6ZM56 74a12 12 0 0 0-20-6a16 16 0 0 1 20 6Z" fill="#59463c" />
          <rect x="-36" y="110" width="72" height="13" rx="5" fill="#4a2a20" />
          <path className="move move--strings" d={range(4).map(string).join("")} fill="none" stroke="#fdfaf3" strokeWidth="1.5" />
          <path d="M-50-172H-14M-50-196H-14M14-184H50M14-208H50" stroke="#302522" strokeWidth="8" strokeLinecap="round" />
          <path d="M-50-172h6M-50-196h6M44-184h6M44-208h6" stroke="#c5a46d" strokeWidth="8" strokeLinecap="round" />
          <path d="M-17-212C-24-236-8-256 14-250C30-246 32-226 17-212Z" fill="#8a4a34" />
          <circle cx="4" cy="-233" r="8" fill="#c5a46d" />
        </g>
      </g>
    </>
  );
}

/** A round silk fan painted with West Lake, and a cup of green tea. */
function SilkFan() {
  return (
    <>
      <defs>
        <Fade id="fn-wall" stops={["#f1e8da", "#d6c4a8"]} />
        <Fade id="fn-sky" stops={["#fbf7ee", "#efe0c6", "#cfd8cb"]} />
        <Fade id="fn-water" stops={["#b9cbc2", "#7f9f98"]} />
        <Fade id="fn-grip" stops={["#8a4a34", "#5e3527"]} across />
        <clipPath id="fn-disc">
          <circle cx="190" cy="164" r="130" />
        </clipPath>
      </defs>
      <rect width="400" height="400" fill="url(#fn-wall)" />
      <circle cx="198" cy="176" r="138" fill="#302522" opacity="0.16" />
      <g className="move move--lean">
        <path d="M183 286H197L200 384Q190 392 180 384Z" fill="url(#fn-grip)" />
        <path d="M190 384V392" stroke="#b3261e" strokeWidth="3" />
        <g clipPath="url(#fn-disc)">
          <rect x="50" y="24" width="280" height="280" fill="url(#fn-sky)" />
          <circle cx="146" cy="96" r="21" fill="#d94032" opacity="0.88" />
          <path d="M40 176C84 128 118 122 158 158C196 116 246 112 340 172V210H40Z" fill="#a8bba6" />
          <path d="M40 192C70 166 104 158 146 184C186 166 226 160 340 192V214H40Z" fill="#6f8f80" />
          <g fill="#4a3830">
            <path d="M228 100l3-20 3 20ZM220 112Q231 98 242 112ZM217 128Q231 112 245 128ZM214 145Q231 128 248 145ZM211 163Q231 145 251 163Z" />
            <path d="M224 110h14v54h-14z" />
          </g>
          <rect x="40" y="194" width="300" height="120" fill="url(#fn-water)" />
          <path d="M56 214C96 214 104 190 138 190S182 214 224 214V221H56Z" fill="#d9cdbb" />
          <path d="M116 221a22 17 0 0 1 44 0Z" fill="#8aa9a0" />
          <path d="M56 214C96 214 104 190 138 190S182 214 224 214" fill="none" stroke="#59463c" strokeWidth="2.5" />
          <path d="M94 236h40M190 230h54M108 262h66M214 254h38M152 280h52" stroke="#f8f5ef" strokeOpacity="0.65" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M218 246q28 13 58 0l-7 11h-44zM232 246q14-17 30 0z" fill="#4a3830" />
          <path d="M340 34C300 46 264 44 236 30" fill="none" stroke="#4a3830" strokeWidth="7" />
          <path d="M246 34q-8 40 2 76M262 38q-6 50 6 92M278 40q-2 54 8 112M294 40q2 60 6 128M310 36q4 60 4 120" fill="none" stroke="#29483d" strokeWidth="4" strokeLinecap="round" strokeDasharray="9 5" />
        </g>
        <circle cx="190" cy="164" r="130" fill="none" stroke="#6d3a2a" strokeWidth="9" />
        <circle cx="190" cy="164" r="123" fill="none" stroke="#c5a46d" strokeWidth="2.5" />
        <path d="M172 292H208L200 306H180Z" fill="#c5a46d" />
      </g>
      <g transform="translate(316 330)">
        <ellipse cx="4" cy="42" rx="58" ry="9" fill="#302522" opacity="0.22" />
        <path d="M-46-14C-44 20-26 38-14 40H14C26 38 44 20 46-14Z" fill="#fbf8f2" />
        <path d="M20 39C34 32 44 14 46-14H34C32 14 28 30 14 40Z" fill="#cfc3b2" />
        <ellipse cy="-14" rx="46" ry="11" fill="#e8dfd2" />
        <ellipse cy="-13" rx="40" ry="8" fill="#b9bd6c" />
        <path d="M-18-14q8-6 16 0q-8 5-16 0ZM6-11q8-5 14 0q-7 4-14 0Z" fill="#54693a" />
        <path d="M-10 40h20l3 5h-26z" fill="#cfc3b2" />
      </g>
    </>
  );
}

/** Face changing, the best known trick of Sichuan opera: one painted face gives way to another. */
function Opera() {
  const face = "M200 84C272 84 302 128 298 194C294 268 252 342 200 350C148 342 106 268 102 194C98 128 128 84 200 84Z";
  return (
    <>
      <defs>
        <Fade id="op-curtain" stops={["#7c1713", "#c02d24", "#8f1c17", "#c02d24", "#8f1c17", "#c93329", "#7c1713"]} across />
        <Fade id="op-first" stops={["#ffffff", "#e8dfd2"]} />
        <Fade id="op-second" stops={["#2f4a66", "#1b2b3d"]} />
        <Fade id="op-gold" stops={["#e8c98f", "#b49a64"]} />
      </defs>
      <rect width="400" height="400" fill="url(#op-curtain)" />
      <path d="M0 0H400V26Q366 52 333 26Q300 52 267 26Q233 52 200 26Q167 52 133 26Q100 52 67 26Q34 52 0 26Z" fill="#6a120f" />
      <path d="M0 26Q34 52 67 26Q100 52 133 26Q167 52 200 26Q233 52 267 26Q300 52 333 26Q366 52 400 26" fill="none" stroke="#c5a46d" strokeWidth="4" />
      <path d={face} transform="translate(8 12)" fill="#1d0806" opacity="0.4" />
      <path d={face} fill="url(#op-first)" />
      <Mirrored>
        <path d="M200 84C146 84 116 108 106 150C128 120 156 116 176 138C186 150 192 164 200 168Z" fill="#b3261e" />
        <path d="M190 178C170 146 136 140 112 156C104 186 122 212 156 212C176 212 188 200 190 178Z" fill="#1d1512" />
        <path d="M112 156C98 146 94 134 96 118C108 132 126 140 146 142Z" fill="#1d1512" />
        <path d="M130 182Q152 162 176 184Q152 198 130 182Z" fill="#fbf8f2" />
        <circle cx="154" cy="181" r="9" fill="#1d1512" />
        <path d="M116 226C142 222 166 232 168 254C168 276 138 282 130 264C126 252 140 244 148 254" fill="none" stroke="#b3261e" strokeWidth="7" strokeLinecap="round" />
        <path d="M200 208C190 224 178 232 180 244C184 254 194 254 200 252Z" fill="#1d1512" />
        <path d="M200 276C180 268 164 272 154 284C166 304 184 310 200 310Z" fill="#b3261e" />
        <path d="M156 285Q180 288 200 286" fill="none" stroke="#1d1512" strokeWidth="4" />
        <path d="M150 300C158 324 178 340 200 346V326C182 322 166 314 150 300Z" fill="#1d1512" />
      </Mirrored>
      <path d="M200 98C188 118 188 132 200 148C212 132 212 118 200 98Z" fill="url(#op-gold)" />
      <g className="move move--mask">
        <path d={face} fill="url(#op-second)" />
        <Mirrored>
          <path d="M200 92C160 96 130 114 122 142C150 126 172 134 184 158C190 168 196 172 200 174Z" fill="url(#op-gold)" />
          <path d="M192 184C172 152 138 150 116 170C122 200 146 214 168 208C182 204 190 196 192 184Z" fill="#fbf8f2" />
          <path d="M136 184Q156 168 176 186Q156 196 136 184Z" fill="#1d1512" />
          <circle cx="156" cy="183" r="5" fill="#fbf8f2" />
          <path d="M112 220C140 214 172 226 166 262C160 284 136 278 138 262M126 292C140 286 150 288 156 296" fill="none" stroke="#e8c98f" strokeWidth="6" strokeLinecap="round" />
          <path d="M200 204C188 222 176 232 180 246C186 254 194 252 200 250Z" fill="#d94032" />
          <path d="M200 280C182 270 162 276 150 292C168 312 186 316 200 316Z" fill="#d94032" />
          <path d="M152 292Q178 296 200 292" fill="none" stroke="#fbf8f2" strokeWidth="5" />
        </Mirrored>
        <circle cx="200" cy="128" r="13" fill="#d94032" />
      </g>
      <path d="M94 142C92 82 132 56 200 56S308 82 306 142C284 112 246 100 200 100S116 112 94 142Z" fill="url(#op-gold)" />
      <path d="M104 126C120 94 156 82 200 82S280 94 296 126" fill="none" stroke="#8f1c17" strokeWidth="3" />
      {[[106, 92, 13], [134, 64, 14], [166, 48, 15], [200, 42, 18], [234, 48, 15], [266, 64, 14], [294, 92, 13]].map(([x, y, r], i) => (
        <g key={x}>
          <circle cx={x} cy={y} r={r} fill={i % 2 ? "#23374d" : "#d94032"} />
          <circle cx={x - r * 0.3} cy={y - r * 0.35} r={r * 0.28} fill="#fff" opacity="0.6" />
        </g>
      ))}
      <Mirrored>
        <path d="M97 150V214" stroke="#c5a46d" strokeWidth="4" />
        <Tassel x={97} y={216} length={74} colour="#d94032" />
      </Mirrored>
    </>
  );
}

/** A giant panda with its breakfast. */
function Panda() {
  const leaf = "M0 0C12-15 40-17 62-6C40 9 14 11 0 0Z";
  const stem = (x: number, joints: number[]) => (
    <g key={x}>
      <rect x={x} y="-10" width="17" height="420" fill="url(#pd-stem)" />
      {joints.map((y) => (
        <rect key={y} x={x - 1.5} y={y} width="20" height="5" rx="2.5" fill="#4f7560" />
      ))}
    </g>
  );
  return (
    <>
      <defs>
        <Fade id="pd-wall" stops={["#e6ecdf", "#b5c8ae"]} />
        <Fade id="pd-stem" stops={["#7d9f86", "#a5c0a4", "#6b8d75"]} across />
        <Fade id="pd-fur" stops={["#ffffff", "#ffffff", "#ddd2c3"]} />
        <Fade id="pd-dark" stops={["#54443d", "#261c19", "#1d1512"]} />
      </defs>
      <rect width="400" height="400" fill="url(#pd-wall)" />
      <g opacity="0.75">
        {stem(26, [60, 190, 320])}
        {stem(66, [120, 250])}
        {stem(330, [40, 170, 300])}
        {stem(368, [110, 240])}
        {[[40, 62, 20], [82, 122, -24], [30, 190, 150], [340, 42, 160], [334, 172, 196], [374, 110, 172], [78, 250, 14]].map(([x, y, turn]) => (
          <g key={`${x}-${y}`} transform={`translate(${x} ${y}) rotate(${turn})`} fill="#4f7560">
            <path d={leaf} />
            <path d={leaf} transform="rotate(34) scale(0.8)" />
          </g>
        ))}
      </g>
      <path d="M0 356Q200 326 400 356V400H0Z" fill="#6f8f73" />
      <g transform="translate(200 384) scale(0.54)">
        <ellipse cy="4" rx="270" ry="26" fill="#1d1512" opacity="0.25" />
        <path fill="url(#pd-fur)" d="M-206-60C-236-210-170-350 0-352C170-350 236-210 206-60C190 6-190 6-206-60Z" />
        <path fill="url(#pd-dark)" d="M-176-262C-150-350-80-366 0-366C80-366 150-350 176-262C120-296 60-304 0-304C-60-304-120-296-176-262Z" />
        {[[-150, -14], [150, 14]].map(([x, turn]) => (
          <g key={x} transform={`translate(${x} -52) rotate(${turn})`}>
            <ellipse rx="74" ry="66" fill="url(#pd-dark)" />
            <ellipse cy="10" rx="36" ry="27" fill="#8d7568" />
            {[[-36, -20], [-13, -34], [13, -34], [36, -20]].map(([px, py]) => (
              <ellipse key={px} cx={px} cy={py} rx="10" ry="12" fill="#8d7568" />
            ))}
          </g>
        ))}
        <path fill="url(#pd-dark)" d="M168-296C228-250 232-160 186-112C160-86 118-102 116-140C114-186 128-230 110-270Z" />
        <g className="move move--nod">
          <g transform="translate(0 -452)">
            <circle cx="-136" cy="-108" r="54" fill="url(#pd-dark)" />
            <circle cx="136" cy="-108" r="54" fill="url(#pd-dark)" />
            <path fill="url(#pd-fur)" d="M0-152C110-152 182-84 184 8C186 92 104 136 0 136C-104 136-186 92-184 8C-182-84-110-152 0-152Z" />
            <path fill="#261c19" d="M-108-34C-88-58-52-48-46-18C-42 8-58 34-84 42C-112 48-128 24-124 2C-122-12-116-24-108-34ZM108-34C88-58 52-48 46-18C42 8 58 34 84 42C112 48 128 24 124 2C122-12 116-24 108-34Z" />
            {[-74, 74].map((x) => (
              <g key={x}>
                <circle cx={x} cy="-8" r="13" fill="#0d0908" />
                <circle cx={x + 5} cy="-13" r="5" fill="#fff" />
              </g>
            ))}
            <path fill="#261c19" d="M-25 32Q0 22 25 32Q22 54 0 58Q-22 54-25 32Z" />
            <path d="M0 56V72M0 72Q-16 86-32 76M0 72Q16 86 32 76" fill="none" stroke="#261c19" strokeWidth="5" strokeLinecap="round" />
          </g>
        </g>
        <g transform="translate(-58 -330) rotate(-38)">
          <rect x="-190" y="-13" width="330" height="26" rx="11" fill="#86a86f" />
          <path d="M-110-13V13M-20-13V13M70-13V13" stroke="#55754a" strokeWidth="5" />
          {[[-190, 0, 172], [-186, 4, 205], [-150, -12, 232], [-120, -12, 262], [-176, 8, 140]].map(([x, y, turn]) => (
            <path key={turn} d={leaf} transform={`translate(${x} ${y}) rotate(${turn}) scale(1.5)`} fill="#5d8a5a" />
          ))}
        </g>
        <path fill="url(#pd-dark)" d="M-172-290C-246-262-262-176-204-148C-160-128-122-176-106-232C-96-262-58-268-52-298C-46-330-92-344-118-326Z" />
      </g>
    </>
  );
}

/** A scent being blended: the formula rises from the bottle as a net of notes. */
function Perfume() {
  const notes: [number, number, number, string][] = [
    [200, 128, 8, "#e3c793"],
    [148, 98, 11, "#d94032"],
    [250, 92, 13, "#e8dfd2"],
    [104, 56, 8, "#a8bba6"],
    [186, 46, 15, "#c5a46d"],
    [292, 42, 9, "#d94032"],
    [328, 104, 10, "#a8bba6"],
    [64, 116, 10, "#e3c793"],
  ];
  const links = [[0, 1], [0, 2], [1, 3], [1, 4], [2, 4], [2, 5], [2, 6], [1, 7], [3, 4], [4, 5]];
  return (
    <>
      <defs>
        <Fade id="pf-wall" stops={["#1c2d40", "#4d6674"]} />
        <Fade id="pf-table" stops={["#e8dfd2", "#c9b9a1"]} />
        <Fade id="pf-gold" stops={["#8d7440", "#e8cf9c", "#b49a64", "#8d7440"]} across />
        <Fade id="pf-glass" stops={["#b9c7c6", "#f8f5ef", "#dfe6e2", "#9fb0b1"]} across />
        <Fade id="pf-scent" stops={["#e9b978", "#c9803c"]} />
      </defs>
      <rect width="400" height="400" fill="url(#pf-wall)" />
      <circle cx="200" cy="210" r="150" fill="#f8f5ef" opacity="0.07" />
      <rect y="334" width="400" height="66" fill="url(#pf-table)" />
      <g className="move move--steam">
        <path
          d={links.map(([a, b]) => `M${notes[a][0]} ${notes[a][1]}L${notes[b][0]} ${notes[b][1]}`).join("")}
          fill="none"
          stroke="#e8dfd2"
          strokeOpacity="0.5"
          strokeWidth="2"
        />
        {notes.map(([x, y, r, colour]) => (
          <g key={`${x}-${y}`}>
            <circle cx={x} cy={y} r={r + 6} fill={colour} opacity="0.18" />
            <circle cx={x} cy={y} r={r} fill={colour} />
          </g>
        ))}
      </g>
      <ellipse cx="206" cy="356" rx="112" ry="13" fill="#302522" opacity="0.28" />
      <path d="M316 352L338 214L354 217L332 354Z" fill="#f8f5ef" />
      <path d="M333 246L338 214L354 217L349 249Z" fill="#e9b978" opacity="0.75" />
      <rect x="112" y="210" width="176" height="144" rx="30" fill="url(#pf-glass)" />
      <rect x="125" y="223" width="150" height="118" rx="20" fill="#f3eee5" />
      <path d="M125 252Q162 242 200 252T275 252V321Q275 341 255 341H145Q125 341 125 321Z" fill="url(#pf-scent)" />
      <path d="M125 252Q162 242 200 252T275 252" fill="none" stroke="#f6d9a8" strokeWidth="3" />
      <path d="M136 238V312" stroke="#ffffff" strokeOpacity="0.75" strokeWidth="7" strokeLinecap="round" />
      <circle cx="244" cy="300" r="5" fill="#f6d9a8" opacity="0.8" />
      <circle cx="232" cy="318" r="3.5" fill="#f6d9a8" opacity="0.7" />
      <circle cx="250" cy="280" r="3" fill="#f6d9a8" opacity="0.7" />
      <rect x="170" y="272" width="60" height="44" rx="9" fill="#f8f5ef" />
      <path d="M182 288H218M188 300H212" stroke="#b3261e" strokeWidth="4" strokeLinecap="round" />
      <rect x="172" y="192" width="56" height="20" rx="6" fill="url(#pf-gold)" />
      <g className="move move--lid">
        <rect x="180" y="146" width="40" height="46" rx="14" fill="#8f1c17" />
        <rect x="180" y="146" width="22" height="46" rx="11" fill="#c93329" />
        <path d="M189 156V180" stroke="#f8f5ef" strokeOpacity="0.45" strokeWidth="4" strokeLinecap="round" />
      </g>
    </>
  );
}

const drawings: Record<Art, () => React.ReactNode> = {
  sachet: Sachet,
  perfume: Perfume,
  pipa: Pipa,
  hanfu: Hanfu,
  go: GoBoard,
  lake: SilkFan,
  opera: Opera,
  tea: Gaiwan,
  panda: Panda,
};

/** Leave `alt` empty where the words beside the drawing already say what it shows. */
export function ExperienceArt({ kind, alt }: { kind: Art; alt: string }) {
  const Drawing = drawings[kind];
  return (
    <svg viewBox="0 0 400 400" className="art" {...(alt ? { role: "img", "aria-label": alt } : { "aria-hidden": true })}>
      <Drawing />
    </svg>
  );
}
