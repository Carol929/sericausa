/** Corners of the three boards the program is built around, each showing a real opening. */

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

/** Red's side after the central cannon opening, with the river above. */
function XiangqiBoard() {
  const x = (file: number) => 200 + (file - 4) * 76;
  const y = (rank: number) => 44 + (rank - 5) * 76;
  const pieces: [number, number, string][] = [
    [2, 6, "兵"], [4, 6, "兵"], [6, 6, "兵"], [6, 7, "馬"], [2, 9, "相"], [3, 9, "仕"], [4, 9, "帥"], [5, 9, "仕"], [6, 9, "相"],
  ];
  const piece = (file: number, rank: number, text: string) => (
    <>
      <Shadow x={x(file)} y={y(rank)} r={30} />
      <circle cx={x(file)} cy={y(rank)} r="30" fill="url(#xq-white)" />
      <circle cx={x(file)} cy={y(rank)} r="24" fill="none" stroke="#b3261e" strokeWidth="1.6" />
      <text x={x(file)} y={y(rank) + 1}>{text}</text>
    </>
  );
  return (
    <>
      <Wood id="xq" light="#e2cba2" dark="#c5a46d" />
      <path
        d={
          range(5).map((i) => `M-10 ${y(5 + i)}H410`).join("") +
          range(7).map((i) => `M${x(1 + i)} ${y(5)}V${y(9)}`).join("") +
          `M${x(3)} ${y(7)}L${x(5)} ${y(9)}M${x(5)} ${y(7)}L${x(3)} ${y(9)}`
        }
        fill="none"
        stroke="#302522"
        strokeOpacity="0.65"
        strokeWidth="1.6"
      />
      {pieces.map(([file, rank, text]) => (
        <g key={`${file}-${rank}`}>{piece(file, rank, text)}</g>
      ))}
      <g className="move move--cannon">{piece(4, 7, "炮")}</g>
    </>
  );
}

/** The middle of the board after 1. e4 e5. */
function ChessBoard() {
  const s = 100;
  const pawn =
    "M0-39a16.5 16.5 0 0 1 10.6 29.1c6.2 1 9.4 3 9.4 5.6 0 2.4-3 4.2-8.2 5.2 1.4 14.6 6.8 23 16.4 30.2 5 3.8 6.8 7 6.8 12.4 0 3-2 4.5-5 4.5h-60c-3 0-5-1.5-5-4.5 0-5.4 1.8-8.6 6.8-12.4 9.6-7.2 15-15.6 16.4-30.2-5.2-1-8.2-2.8-8.2-5.2 0-2.6 3.2-4.6 9.4-5.6A16.5 16.5 0 0 1 0-39Z";
  return (
    <>
      <Wood id="ch" light="#f5f0e6" dark="#e8dfd2" />
      <path
        d={range(16).filter((i) => ((i % 4) + Math.floor(i / 4)) % 2 === 0).map((i) => `M${(i % 4) * s} ${Math.floor(i / 4) * s}h${s}v${s}h${-s}z`).join("")}
        fill="#59463c"
      />
      {(["black", "white"] as const).map((side) => (
        <g key={side} className={`move move--${side}-pawn`}>
          <ellipse cx="158" cy={side === "black" ? 186 : 286} rx="34" ry="8" fill="#302522" opacity="0.35" />
          <path d={pawn} transform={`translate(150 ${side === "black" ? 146 : 246})`} fill={`url(#ch-${side})`} stroke="#302522" strokeOpacity="0.55" strokeWidth="1.2" />
        </g>
      ))}
    </>
  );
}

export function GameBoard({ kind, alt }: { kind: "go" | "xiangqi" | "chess"; alt: string }) {
  return (
    <svg viewBox="0 0 400 400" role="img" aria-label={alt} className={`game-board game-board--${kind}`}>
      {kind === "go" && <GoBoard />}
      {kind === "xiangqi" && <XiangqiBoard />}
      {kind === "chess" && <ChessBoard />}
    </svg>
  );
}
