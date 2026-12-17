export function BlogIllustration({
  variant,
}: {
  variant: "ux" | "seo" | "nocode";
}) {
  if (variant === "ux") {
    return (
      <div className="relative flex h-[171px] w-full items-center justify-center overflow-hidden rounded-[8px] bg-[#f8f8f8]">
        <div className="flex size-[132px] items-center justify-center rounded-[28px] border-[1.5px] border-dashed border-[#d41717]">
          <span className="font-[family-name:var(--font-display)] text-[56px] font-bold text-[#d41717]">
            UX
          </span>
        </div>
        {/* Maya cursor */}
        <div className="absolute left-[18%] top-[12%] flex items-center gap-1">
          <span className="rounded bg-[#090909] px-2 py-0.5 text-[9px] font-medium text-white shadow">
            Maya
          </span>
        </div>
        {/* Neil cursor */}
        <div className="absolute bottom-[10%] right-[16%] flex items-center gap-1">
          <span className="rounded bg-[#d41717] px-2 py-0.5 text-[9px] font-medium text-white shadow">
            Neil
          </span>
        </div>
      </div>
    );
  }

  if (variant === "seo") {
    return (
      <div className="relative flex h-[171px] w-full flex-col items-center justify-center gap-2 overflow-hidden rounded-[8px] bg-[#f8f8f8] px-4">
        <p className="font-[family-name:var(--font-display)] text-[11px] font-semibold">
          <span className="text-[#090909]">Search </span>
          <span className="text-[#666666]">engine </span>
          <span className="text-[#d41717]">optimization</span>
        </p>
        <div className="relative flex h-[112px] w-[212px] flex-col items-center justify-center gap-2 rounded-[7px] border-[1.4px] border-dashed border-[#d41717]">
          <div className="absolute right-2 top-2 flex gap-1">
            <span className="size-1.5 rounded-full bg-[#cccccc]" />
            <span className="size-1.5 rounded-full bg-[#d41717]" />
            <span className="size-1.5 rounded-full bg-[#323232]" />
          </div>
          <span className="font-[family-name:var(--font-display)] text-[18px] font-bold text-black">
            enfiq
          </span>
          <div className="flex w-[128px] items-center justify-between rounded-full border border-[#d7d9da] bg-white px-2.5 py-1">
            <span className="text-[7px] text-[#92969b]">
              Search or type URL
            </span>
            <span className="size-2 rounded-full bg-[#d41717]/60" />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="relative flex h-[171px] w-full flex-col items-center justify-center gap-3 overflow-hidden rounded-[8px] bg-[#f8f8f8] px-4">
      <p className="font-[family-name:var(--font-display)] text-[12px] font-semibold">
        <span className="text-[#090909]">No-code </span>
        <span className="text-[#666666]">vs </span>
        <span className="text-[#d41717]">full stack</span>
      </p>
      <div className="flex items-center gap-4">
        <div className="flex size-[88px] items-center justify-center rounded-full border-[1.5px] border-dashed border-[#d41717] bg-[#eeeeee]">
          <div className="flex flex-col items-center gap-1">
            <span className="h-3 w-8 rounded-sm border border-[#d41717] bg-white" />
            <span className="text-[8px] font-medium text-[#323232]">
              Visual
            </span>
          </div>
        </div>
        <span className="font-[family-name:var(--font-display)] text-sm font-bold text-[#090909]">
          -
        </span>
        <div className="flex size-[88px] items-center justify-center rounded-full border-[1.5px] border-dashed border-[#d41717] bg-[#eeeeee]">
          <div className="flex w-12 flex-col gap-1">
            <span className="h-1 w-9 rounded bg-[#d41717]" />
            <span className="h-1 w-6 rounded bg-[#ff7474]" />
            <span className="h-1 w-10 rounded bg-[#666666]" />
            <span className="h-1 w-7 rounded bg-[#cccccc]" />
          </div>
        </div>
      </div>
    </div>
  );
}
