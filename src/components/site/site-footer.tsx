import { Heart } from "lucide-react";

function Palm({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 80 120" className={className} aria-hidden fill="currentColor">
      <path d="M40 40 C42 70 44 95 46 120 L40 120 C38 95 37 70 38 40 Z" />
      <path d="M39 40 C25 28 10 30 2 40 C14 32 28 34 39 42 Z" />
      <path d="M39 40 C30 22 18 14 6 16 C20 20 30 28 38 42 Z" />
      <path d="M39 40 C42 22 52 10 66 8 C54 16 46 26 40 42 Z" />
      <path d="M39 40 C55 30 70 32 78 44 C66 36 52 36 40 43 Z" />
      <path d="M39 40 C40 26 38 14 32 4 C42 14 44 28 40 42 Z" />
    </svg>
  );
}

export function SiteFooter() {
  return (
    <footer className="relative mt-12 overflow-hidden bg-sunset pt-10">
      <div className="pointer-events-none absolute left-1/2 bottom-10 size-48 -translate-x-1/2 rounded-full bg-sun opacity-60" />
      <p className="relative z-10 mx-auto max-w-md px-6 text-center font-script text-3xl leading-tight text-foreground">
        Together, we can give every animal in Ojochal a loving home.{" "}
        <Heart className="inline size-6 align-[-2px] text-foreground" aria-hidden />
      </p>

      <div className="relative mt-4 h-28">
        <svg viewBox="0 0 400 80" preserveAspectRatio="none" className="absolute inset-x-0 bottom-0 h-20 w-full text-hills" aria-hidden>
          <path fill="currentColor" d="M0 50 C60 20 110 30 160 45 C220 62 260 25 320 30 C360 34 380 45 400 40 L400 80 L0 80 Z" />
        </svg>
        <Palm className="absolute bottom-2 left-2 h-24 text-palm" />
        <Palm className="absolute bottom-4 left-16 h-16 text-palm opacity-80" />
        <Palm className="absolute right-4 bottom-2 h-24 -scale-x-100 text-palm" />
        <Palm className="absolute right-20 bottom-6 h-14 -scale-x-100 text-palm opacity-80" />
      </div>

      <div className="relative bg-palm px-6 py-4 text-center text-sm text-jungle-foreground">
        PawMatch · Rescuing homeless animals in Ojochal, Costa Rica · Pura vida 🐾
      </div>
    </footer>
  );
}
