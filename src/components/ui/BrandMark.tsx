import { cn } from '../../utils/cn';

interface BrandMarkProps {
  className?: string;
}

export function BrandMark({ className }: BrandMarkProps) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      aria-hidden="true"
      className={cn('h-9 w-9 shrink-0', className)}
    >
      <circle
        cx="24"
        cy="24"
        r="22"
        stroke="currentColor"
        strokeOpacity="0.32"
        strokeWidth="1"
      />
      <circle
        cx="24"
        cy="24"
        r="17.5"
        stroke="currentColor"
        strokeOpacity="0.16"
        strokeWidth="0.75"
        strokeDasharray="2 3"
      />
      <path
        d="M24 11L34.2 35.5H30.3L27.9 29.4H20.1L17.7 35.5H13.8L24 11ZM21.3 26.2H26.7L24 19.3L21.3 26.2Z"
        fill="currentColor"
      />
      <circle cx="24" cy="7.5" r="1.3" fill="currentColor" />
    </svg>
  );
}
