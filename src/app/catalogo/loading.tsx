import React from "react";

export default function CatalogoLoading() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="h-4 w-36 animate-pulse rounded-sm bg-[#E2E8F0]" />
      <div className="mt-4 h-10 w-80 max-w-full animate-pulse rounded-sm bg-[#E2E8F0]" />
      <div className="mt-8 h-28 w-full animate-pulse rounded-sm bg-[#F1F5F9]" />
      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {Array.from({ length: 8 }).map((_, idx) => (
          <div
            key={idx}
            className="h-80 animate-pulse rounded-sm border border-[#E2E8F0] bg-[#F8FAFC]"
          />
        ))}
      </div>
    </div>
  );
}
