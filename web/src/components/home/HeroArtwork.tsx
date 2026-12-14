/** Decorative arch-and-rosette illustration beside the home hero copy. */
export function HeroArtwork() {
  return (
    <div
      aria-hidden="true"
      className="relative isolate overflow-hidden rounded-2xl border border-wine bg-linear-to-br from-darkwine via-darkwine to-wine shadow-[0_18px_44px_#073f4626]"
    >
      <svg viewBox="0 0 520 460" className="mx-auto block w-full max-w-[540px]" fill="none" focusable="false">
        <defs>
          <pattern id="hero-lattice" width="40" height="40" patternUnits="userSpaceOnUse">
            <path
              d="M20 0 40 20 20 40 0 20Z M20 0v40M0 20h40"
              stroke="#5ab5a2"
              strokeOpacity=".25"
              strokeWidth="1"
            />
          </pattern>
          <linearGradient id="hero-arch" x1="0" y1="0" x2="0" y2="1">
            <stop stopColor="#bdfbbc" stopOpacity=".24" />
            <stop offset="1" stopColor="#5ab5a2" stopOpacity=".03" />
          </linearGradient>
        </defs>
        <path fill="url(#hero-lattice)" d="M0 0h520v460H0z" />
        <rect x="22" y="22" width="476" height="416" rx="8" stroke="#bdfbbc" strokeOpacity=".5" />
        <path
          d="M111 416V221C111 135 185 99 260 42c75 57 149 93 149 179v195Z"
          fill="#073f46"
          stroke="#bdfbbc"
          strokeWidth="2"
        />
        <path
          d="M130 416V223c0-75 65-111 130-158 65 47 130 83 130 158v193Z"
          fill="url(#hero-arch)"
          stroke="#5ab5a2"
        />
        <path
          d="M149 416V229c0-66 52-99 111-143 59 44 111 77 111 143v187M89 416h342"
          stroke="#bdfbbc"
          strokeOpacity=".55"
        />
        <g transform="translate(260 245)" stroke="#bdfbbc" strokeWidth="1.5">
          <circle r="96" strokeOpacity=".4" />
          <circle r="89" strokeOpacity=".65" />
          <path
            d="M0-84 24-57 59-59 57-24 84 0 57 24 59 59 24 57 0 84-24 57-59 59-57 24-84 0-57-24-59-59-24-57Z"
            fill="#5ab5a2"
            fillOpacity=".15"
          />
          <path d="M0-59 16-38 42-42 38-16 59 0 38 16 42 42 16 38 0 59-16 38-42 42-38 16-59 0-38-16-42-42-16-38Z" />
          <path d="M0-31 31 0 0 31-31 0Z" fill="#bdfbbc" />
          <circle r="9" fill="#073f46" />
        </g>
        <path
          d="m72 62 8 8-8 8-8-8Zm376 0 8 8-8 8-8-8ZM72 383l8 8-8 8-8-8Zm376 0 8 8-8 8-8-8Z"
          fill="#bdfbbc"
        />
      </svg>
    </div>
  )
}
