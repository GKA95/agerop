interface AgeropLogoProps {
  variant?: 'dark' | 'light';
  showMarkOnly?: boolean;
}

export function AgeropLogo({ variant = 'dark', showMarkOnly = false }: AgeropLogoProps) {
  const textColor = variant === 'light' ? 'text-white' : 'text-[#081C2C]';
  const markBg = variant === 'light' ? '#FFFFFF' : '#081C2C';
  const markInner = variant === 'light' ? '#081C2C' : '#FFFFFF';

  return (
    <span className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0">
      <svg
        width="32"
        height="32"
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        {/* Structural industrial frame */}
        <rect width="64" height="64" rx="6" fill={markBg} />
        {/* Geometric road & A-frame bridge pylon */}
        <path d="M13 47L26.5 16H37.5L51 47H42.5L39 38.5H25L21.5 47H13Z" fill={markInner} />
        <path d="M27.8 31.5H36.2L32 21L27.8 31.5Z" fill={markBg} />
        {/* Amber highway & haulage baseline */}
        <rect x="10" y="51" width="44" height="4" fill="#F4A900" />
        {/* Engineering keystone */}
        <rect x="28" y="8" width="8" height="4" fill="#F4A900" />
      </svg>
      {!showMarkOnly && (
        <span
          className={`font-heading text-xl font-extrabold tracking-tight uppercase ${textColor}`}
          style={{ fontFamily: 'var(--font-heading)' }}
        >
          AGEROP
        </span>
      )}
    </span>
  );
}
