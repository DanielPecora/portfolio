import { layerIds, type Layer } from "@/data/portfolio";

/** The five request layers as pills; active ones are filled amber. */
export function LayerPills({
  active,
  names,
  label,
}: {
  active: Layer[];
  names: Record<Layer, string>;
  label: string;
}) {
  return (
    <div>
      <p className="sr-only">
        {label}: {active.map((layer) => names[layer]).join(", ")}
      </p>
      <ul
        aria-hidden="true"
        className="flex list-none flex-wrap gap-1.5 p-0 font-mono text-[11px]"
      >
        {layerIds.map((layer) => (
          <li
            key={layer}
            className={`rounded-md px-2 py-1 ${active.includes(layer) ? "bg-accent text-bg" : "border border-line-strong text-subtle"}`}
          >
            {names[layer]}
          </li>
        ))}
      </ul>
    </div>
  );
}
