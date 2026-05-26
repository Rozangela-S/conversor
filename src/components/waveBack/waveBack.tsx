export function WaveBackground() {
  return (
    <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[320px] overflow-hidden">
      <div className="absolute bottom-0 h-full w-[140%] -translate-x-[10%] rounded-[50%] bg-[#101226]" />

      <div className="absolute bottom-[-80px] left-[-10%] h-[250px] w-[120%]">
        <svg
          viewBox="0 0 1200 320"
          className="h-full w-full"
          preserveAspectRatio="none"
        >
          <path
            d="M0 180 C80 230 120 260 170 220 C220 180 230 300 290 260 C350 220 390 285 460 245 C540 200 520 90 610 115 C710 145 670 270 760 230 C840 190 790 70 870 95 C940 115 920 190 1000 165 C1080 140 1100 210 1200 260 L1200 320 L0 320 Z"
            fill="#17193d"
            opacity="0.85"
          />
        </svg>
      </div>
    </div>
  )
}