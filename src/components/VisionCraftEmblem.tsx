import { useId } from 'react';

interface VisionCraftEmblemProps {
  className?: string;
  showHalo?: boolean;
}

export function VisionCraftEmblem({
  className = 'h-10 w-10',
  showHalo = false,
}: VisionCraftEmblemProps) {
  const uid = useId().replace(/:/g, '');
  const leftFacetId = `vc-left-${uid}`;
  const rightFacetId = `vc-right-${uid}`;
  const bevelId = `vc-bevel-${uid}`;
  const prismId = `vc-prism-${uid}`;
  const shadowId = `vc-shadow-${uid}`;

  return (
    <div className={`relative inline-flex items-center justify-center shrink-0 ${className}`}>
      {showHalo && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-[-20%] rounded-full bg-[radial-gradient(circle,rgba(249,115,22,0.34)_0%,rgba(234,88,12,0.08)_45%,transparent_72%)] blur-xl"
        />
      )}

      <svg
        viewBox="0 0 120 120"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="relative h-full w-full overflow-visible drop-shadow-[0_10px_22px_rgba(2,6,16,0.65)]"
      >
        <defs>
          <linearGradient id={leftFacetId} x1="18" y1="18" x2="64" y2="104" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="32%" stopColor="#FED7AA" />
            <stop offset="72%" stopColor="#F97316" />
            <stop offset="100%" stopColor="#C2410C" />
          </linearGradient>

          <linearGradient id={rightFacetId} x1="102" y1="18" x2="58" y2="104" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FB923C" />
            <stop offset="45%" stopColor="#EA580C" />
            <stop offset="100%" stopColor="#7C2D12" />
          </linearGradient>

          <linearGradient id={bevelId} x1="20" y1="20" x2="100" y2="100" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FFF7ED" stopOpacity="0.95" />
            <stop offset="50%" stopColor="#FDBA74" stopOpacity="0.5" />
            <stop offset="100%" stopColor="#071224" stopOpacity="0.4" />
          </linearGradient>

          <linearGradient id={prismId} x1="52" y1="30" x2="76" y2="54" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="55%" stopColor="#FDBA74" />
            <stop offset="100%" stopColor="#EA580C" />
          </linearGradient>

          <linearGradient id={shadowId} x1="60" y1="68" x2="60" y2="108" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#040B16" stopOpacity="0.5" />
            <stop offset="100%" stopColor="#040B16" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* Left 3D Sculpted Wing of the V */}
        <path
          d="M14 22L36 22L60 76L60 104L14 22Z"
          fill={`url(#${leftFacetId})`}
        />
        {/* Left Inner Bevel Depth Plane */}
        <path
          d="M36 22L45 22L60 60L60 76L36 22Z"
          fill="#0A1628"
          fillOpacity="0.32"
        />

        {/* Right 3D Sculpted Wing of the V */}
        <path
          d="M106 22L84 22L60 76L60 104L106 22Z"
          fill={`url(#${rightFacetId})`}
        />
        {/* Right Specular Edge Plane */}
        <path
          d="M84 22L75 22L60 60L60 76L84 22Z"
          fill={`url(#${bevelId})`}
          fillOpacity="0.55"
        />

        {/* Crisp Top Chamfer Highlights */}
        <path
          d="M14 22L36 22L38 25L16 25L14 22Z"
          fill="#FFFFFF"
          fillOpacity="0.85"
        />
        <path
          d="M84 22L106 22L104 25L82 25L84 22Z"
          fill="#FED7AA"
          fillOpacity="0.7"
        />

        {/* Apex Shadow Fold */}
        <path
          d="M52 74L60 92L68 74L60 104L52 74Z"
          fill={`url(#${shadowId})`}
        />

        {/* Floating Dimensional Cinema Play Prism inside V Valley */}
        <path
          d="M52 29L74 42L52 55V29Z"
          fill={`url(#${prismId})`}
        />
        <path
          d="M52 29L74 42L52 42V29Z"
          fill="#FFFFFF"
          fillOpacity="0.45"
        />
      </svg>
    </div>
  );
}
