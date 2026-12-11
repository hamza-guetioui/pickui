"use client";

import IsometricError, { type IsometricErrorVariant } from "../library/isometric-error";

// The docs "version" switch picks the variant; shown as it would sit on an error page.
export default function IsometricErrorDemo({ variant = "glitch" }: { variant?: string }) {
  return (
    <div className="flex h-full min-h-[480px] w-full flex-col items-center justify-center gap-6 bg-[#0a0a0c] px-6 text-center text-white">
      <IsometricError variant={variant as IsometricErrorVariant} />
      <div>
        <h2 className="text-3xl font-semibold tracking-tight">Something went wrong</h2>
        <p className="mt-2 text-sm text-white/60">It&apos;s not you, it&apos;s us. Please try again.</p>
      </div>
    </div>
  );
}
