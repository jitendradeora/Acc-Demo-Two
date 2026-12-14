/** Decorative eight-point Islamic rosette ornament. */
export function Rosette({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      className={className}
      viewBox="0 0 200 200"
      fill="none"
      stroke="currentColor"
      strokeWidth="0.85"
    >
      <path d="M100 2l29 27h42v42l27 29-27 29v42h-42l-29 27-29-27H29v-42L2 100l27-29V29h42L100 2Z" />
      <path d="M100 13l25 26h36v36l26 25-26 25v36h-36l-25 26-25-26H39v-36l-26-25 26-25V39h36l25-26Z" />
      <path d="M100 29l71 71-71 71-71-71 71-71ZM50 50h100v100H50zM100 50l50 50-50 50-50-50 50-50Z" />
      <path d="M100 62l11 27 27 11-27 11-11 27-11-27-27-11 27-11 11-27Z" />
      <circle cx="100" cy="100" r="8" />
    </svg>
  )
}
