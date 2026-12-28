/** The logo is the icon alone. Don't pair it with the name as a lockup. */
export function Logo({ size = 40 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 400 400.8" aria-hidden="true" focusable="false">
      <rect width="400" height="400.8" rx="35.9" fill="#B3261E" />
      <path
        fill="#F8F5EF"
        d="M52.1 44.8H352.7V158.8H241.5V99.3H274.5V126.5H319.9V79.2H92V137.3L352.2 228V357.1H47.1V238H162.8V301.3H129.6V271.7H82.2V322.5H312.8V258.5L52.1 167.6Z"
      />
    </svg>
  );
}
