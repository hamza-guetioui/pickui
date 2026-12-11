"use client";

import Isometric404, { type Isometric404Variant } from "../library/isometric-404";

// The docs "version" switch picks the variant; shown as it would sit on a not-found page.
export default function Isometric404Demo({ variant = "wireframe" }: { variant?: string }) {
  return (
    <div className="flex h-full min-h-[480px] w-full flex-col items-center justify-center gap-6 bg-[#0a0a0c] px-6 text-center text-white">
      <Isometric404 variant={variant as Isometric404Variant} />
      <div>
        <h2 className="text-3xl font-semibold tracking-tight">Page not found</h2>
        <p className="mt-2 text-sm text-white/60">This link is broken or the page has moved.</p>
      </div>
    </div>
  );
}
