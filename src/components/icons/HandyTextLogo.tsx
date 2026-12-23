const HandyTextLogo = ({
  width,
  height,
  className,
}: {
  width?: number;
  height?: number;
  className?: string;
}) => {
  return (
    <svg
      width={width}
      height={height}
      className={className}
      viewBox="0 0 260 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <rect x="4" y="6" width="52" height="52" rx="14" className="fill-logo-primary" />
      <rect x="25" y="16" width="10" height="19" rx="5" fill="#FFFFFF" />
      <path
        d="M19 31C19 37.075 23.925 42 30 42C36.075 42 41 37.075 41 31"
        stroke="#FFFFFF"
        strokeWidth="3.2"
        strokeLinecap="round"
      />
      <line x1="30" y1="42" x2="30" y2="48" stroke="#FFFFFF" strokeWidth="3.2" strokeLinecap="round" />
      <line x1="24" y1="48" x2="36" y2="48" stroke="#FFFFFF" strokeWidth="3.2" strokeLinecap="round" />
      <text
        x="70"
        y="44"
        fill="currentColor"
        fontFamily="Inter, system-ui, -apple-system, sans-serif"
        fontSize="34"
        fontWeight="800"
        letterSpacing="-0.03em"
      >
        VoxTap
      </text>
    </svg>
  );
};

export default HandyTextLogo;
