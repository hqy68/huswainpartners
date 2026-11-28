type Props = { size?: number; className?: string };

export default function Logo({ size = 44, className }: Props) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 64 64"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="hsGold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#f7d774" />
          <stop offset="50%" stopColor="#e8b330" />
          <stop offset="100%" stopColor="#b8861b" />
        </linearGradient>
      </defs>
      <rect
        x="12"
        y="12"
        width="40"
        height="40"
        transform="rotate(45 32 32)"
        fill="none"
        stroke="url(#hsGold)"
        strokeWidth="2.5"
      />
      <text
        x="32"
        y="37.5"
        fontFamily="Georgia, 'Times New Roman', serif"
        fontSize="15"
        fontWeight="700"
        fill="url(#hsGold)"
        textAnchor="middle"
      >
        H&amp;S
      </text>
    </svg>
  );
}
