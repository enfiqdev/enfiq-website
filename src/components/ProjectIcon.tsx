import type { ProjectItem } from "@/data/siteData";

export function ProjectIcon({ project }: { project: ProjectItem }) {
  if (project.iconType === "tartan") {
    return (
      <div className="flex size-[30px] shrink-0 flex-col items-center justify-center gap-[2px] rounded-[6px] bg-[#152644] p-1">
        <img
          src="/assets/024b0e2817d1f2e1.svg"
          alt=""
          className="h-[5px] w-5"
        />
        <img
          src="/assets/5b4a0f9bc3377a6d.svg"
          alt=""
          className="h-[5px] w-5"
        />
        <img
          src="/assets/345f947cdc992450.svg"
          alt=""
          className="h-[5px] w-5"
        />
      </div>
    );
  }
  if (project.iconType === "newslettr") {
    return (
      <div className="flex size-[30px] shrink-0 items-center justify-center rounded-[6px] border border-[#d5d5d5] bg-white p-1">
        <img src="/assets/cdebefb3474b2c7b.svg" alt="" className="size-5" />
      </div>
    );
  }
  if (project.iconType === "reeler") {
    return (
      <div className="size-[30px] shrink-0 overflow-hidden rounded-[6px] bg-black">
        <img
          src="/assets/b3473bf14039f709.png"
          alt=""
          className="size-full object-cover"
        />
      </div>
    );
  }
  if (project.iconType === "domaincomp") {
    return (
      <div className="size-[30px] shrink-0 overflow-hidden rounded-[6px] bg-[#051c15]">
        <img
          src="/assets/6be3d752facdf527.png"
          alt=""
          className="size-full object-cover"
        />
      </div>
    );
  }
  if (project.iconType === "phivariate") {
    return (
      <div className="size-[30px] shrink-0 overflow-hidden rounded-[6px] border border-black/10 bg-white">
        <img
          src="/assets/f8918b5de3c23d63.png"
          alt=""
          className="size-full object-cover"
        />
      </div>
    );
  }
  if (project.iconType === "badge") {
    const initials = project.title
      .split(/\s+/)
      .slice(0, 2)
      .map((w) => w[0]?.toUpperCase() ?? "")
      .join("");
    return (
      <div
        className="flex size-[30px] shrink-0 items-center justify-center rounded-[6px] text-[12px] font-bold tracking-tight text-white"
        style={{ backgroundColor: project.iconBg }}
      >
        {initials}
      </div>
    );
  }
  return (
    <div className="flex size-[30px] shrink-0 items-center justify-center rounded-[6px] bg-[#121212] p-1">
      <img
        src="/assets/5ca119859b787199.png"
        alt=""
        className="size-5 object-contain"
      />
    </div>
  );
}
