import { tech, type TechId } from "@/data/tech";

/**
 * Decorative logo from simple-icons. Techs without an official icon get a
 * neutral monogram tile (first letter) so grids stay aligned without
 * inventing a logo.
 */
export function TechIcon({ id, size = 14 }: { id: TechId; size?: number }) {
  const { icon, name } = tech[id];
  if (!icon) {
    return (
      <span
        aria-hidden="true"
        style={{ width: size, height: size, fontSize: Math.round(size * 0.62) }}
        className="inline-flex shrink-0 items-center justify-center rounded-[3px] border border-current font-mono font-semibold leading-none"
      >
        {name.charAt(0)}
      </span>
    );
  }
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      aria-hidden="true"
      focusable="false"
      fill="currentColor"
      className="shrink-0 transition-colors motion-reduce:transition-none group-hover/tech:text-(--brand)"
    >
      <path d={icon.path} />
    </svg>
  );
}
