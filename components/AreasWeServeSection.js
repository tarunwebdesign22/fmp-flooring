import Image from "next/image";
import { areasDefaults } from "@/data/site-layout";

function normalizeArea(area) {
  if (typeof area === "string") return { name: area, zips: [] };
  const name =
    area.name ||
    (typeof area.value === "string" ? area.value : area.value?.value) ||
    "";
  return { name, zips: area.zips || [] };
}

function LocationIcon() {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      className="mt-0.5 shrink-0 text-teal"
      aria-hidden="true"
    >
      <path d="M12 21s7-5.5 7-11a7 7 0 1 0-14 0c0 5.5 7 11 7 11z" />
      <circle cx="12" cy="10" r="2.5" />
    </svg>
  );
}

function AreaItem({ area }) {
  const { name, zips } = normalizeArea(area);
  const zipLabel = zips.join(", ");
  const hasZips = zips.length > 0;

  return (
    <li className="group relative">
      <button
        type="button"
        className="flex w-full items-start gap-2 text-left text-[15px] leading-relaxed text-blue transition-colors hover:text-teal focus-visible:text-teal focus-visible:outline-none sm:text-base"
        aria-describedby={hasZips ? `zip-${name.replace(/\s+/g, "-").toLowerCase()}` : undefined}
      >
        <LocationIcon />
        <span className="border-b border-transparent group-hover:border-teal/40 group-focus-visible:border-teal/40">
          {name}
        </span>
      </button>

      {hasZips ? (
        <div
          id={`zip-${name.replace(/\s+/g, "-").toLowerCase()}`}
          role="tooltip"
          className="pointer-events-none absolute bottom-full left-0 z-30 mb-2 w-max max-w-[220px] scale-95 rounded-lg bg-blue px-3 py-2.5 text-left opacity-0 shadow-[0_10px_28px_rgba(34,30,83,0.28)] transition-all duration-150 group-hover:scale-100 group-hover:opacity-100 group-focus-within:scale-100 group-focus-within:opacity-100 sm:max-w-[260px]"
        >
          <p className="text-[10px] font-bold uppercase tracking-[0.12em] text-teal">
            ZIP Code{zips.length > 1 ? "s" : ""}
          </p>
          <p className="mt-1 text-[13px] font-semibold leading-5 text-white">
            {zipLabel}
          </p>
          <span
            className="absolute top-full left-4 h-0 w-0 border-x-[6px] border-t-[6px] border-x-transparent border-t-blue"
            aria-hidden="true"
          />
        </div>
      ) : null}
    </li>
  );
}

export default function AreasWeServeSection({
  eyebrow = areasDefaults.eyebrow,
  title = areasDefaults.title,
  description = areasDefaults.description,
  areas = areasDefaults.areas,
  backgroundImage = areasDefaults.backgroundImage,
}) {
  if (!areas?.length) return null;

  const normalized = areas.map(normalizeArea).filter((area) => area.name);
  if (!normalized.length) return null;

  const perColumn = Math.ceil(normalized.length / 4);
  const columnLists = [0, 1, 2, 3].map((col) =>
    normalized.slice(col * perColumn, col * perColumn + perColumn),
  );

  return (
    <section className="relative isolate bg-greylight">
      {backgroundImage ? (
        <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
          <Image
            src={backgroundImage}
            alt=""
            fill
            className="object-cover object-center"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-white/75" />
        </div>
      ) : null}

      <div className="relative mx-auto max-w-7xl px-6 py-12 sm:px-8 sm:py-14 lg:px-10 lg:py-16">
        <div className="mx-auto max-w-3xl text-center">
          {eyebrow ? (
            <p className="text-sm font-bold uppercase tracking-[0.12em] text-teal">
              {eyebrow}
            </p>
          ) : null}
          <h2 className="mt-3 text-3xl font-bold text-blue sm:text-4xl">
            {title}
          </h2>
          <span
            className="mx-auto mt-3 block h-1 w-16 bg-teal"
            aria-hidden="true"
          />
          {description ? (
            <p className="mx-auto mt-5 max-w-2xl text-[15px] leading-7 text-blue/70 sm:text-base">
              {description}
            </p>
          ) : null}
        </div>

        <div className="mt-8 grid grid-cols-2 gap-x-8 gap-y-2 sm:mt-10 sm:gap-x-12 md:grid-cols-4 lg:mt-12 lg:gap-x-16">
          {columnLists.map((column, colIndex) => (
            <ul key={colIndex} className="space-y-3 sm:space-y-3.5">
              {column.map((area, rowIndex) => (
                <AreaItem key={`${colIndex}-${rowIndex}-${area.name}`} area={area} />
              ))}
            </ul>
          ))}
        </div>
      </div>
    </section>
  );
}

export const areasWeServeItems = areasDefaults.areas;
