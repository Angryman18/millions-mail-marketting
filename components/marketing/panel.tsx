import { DataBadge } from "@/components/ui/badge";
import { IconCheck } from "@/components/ui/icons";
import type { Block, PanelData } from "@/lib/content";
import { cn } from "@/lib/utils";

/**
 * Renders product-UI mockups from JSON block definitions. Pure server
 * component: zero client JS, all motion is CSS.
 */
export function Panel({
  panel,
  className,
  as: Tag = "figure",
}: {
  panel: PanelData;
  className?: string;
  as?: "figure" | "div";
}) {
  return (
    <Tag
      className={cn("card min-w-0 overflow-hidden shadow-[var(--elevation-2)]", className)}
      aria-label={panel.label}
    >
      {panel.header ? (
        <div className="flex items-center justify-between gap-3 border-b border-outline-variant bg-surface-container-low px-4 py-3 sm:px-5">
          <div className="min-w-0">
            <p className="kicker">{panel.header.kicker}</p>
            <p className="mt-0.5 truncate font-display text-sm font-semibold tracking-[-0.02em] text-on-surface">
              {panel.header.title}
            </p>
          </div>
          {panel.header.badge ? <DataBadge badge={panel.header.badge} className="shrink-0" /> : null}
        </div>
      ) : null}
      <div className="space-y-4 p-4 sm:p-5">
        {panel.blocks.map((block, i) => (
          <PanelBlock key={i} block={block} />
        ))}
      </div>
    </Tag>
  );
}

export function Blocks({ blocks, className }: { blocks: Block[]; className?: string }) {
  return (
    <div className={cn("space-y-3", className)} aria-hidden="true">
      {blocks.map((block, i) => (
        <PanelBlock key={i} block={block} />
      ))}
    </div>
  );
}

function PanelBlock({ block }: { block: Block }) {
  switch (block.type) {
    case "fields":
      return block.layout === "grid" ? (
        <dl className="grid gap-2.5 sm:grid-cols-2">
          {block.rows.map((row) => (
            <div key={row.label} className="inset px-3 py-2.5">
              <dt className="kicker">{row.label}</dt>
              <dd className="mt-1 truncate text-sm text-on-surface">{row.value}</dd>
            </div>
          ))}
        </dl>
      ) : (
        <dl className="inset divide-y divide-outline-variant/60 px-3">
          {block.rows.map((row) => (
            <div key={row.label} className="flex items-center justify-between gap-3 py-2">
              <dt className="kicker">{row.label}</dt>
              <dd className="truncate text-right text-xs font-medium text-on-surface">{row.value}</dd>
            </div>
          ))}
        </dl>
      );

    case "stats":
      return (
        <dl
          className={cn(
            "grid grid-cols-2 gap-2",
            block.columns === 4 && "sm:grid-cols-4",
          )}
        >
          {block.items.map((item) => (
            <div key={item.label} className="inset px-3 py-2.5">
              <dt className="kicker">{item.label}</dt>
              <dd className="data mt-0.5 text-lg font-semibold text-on-surface">{item.value}</dd>
            </div>
          ))}
        </dl>
      );

    case "meter":
      return (
        <div>
          <div className="flex items-center justify-between gap-3">
            <p className="text-sm font-medium text-on-surface">{block.label}</p>
            <p className="data text-xs text-on-surface-variant">{block.value}</p>
          </div>
          <div className="mt-2.5 h-2 overflow-hidden rounded-full bg-surface-container-highest">
            <div
              className={cn(
                "meter-fill h-full w-full rounded-full",
                block.tone === "success" ? "bg-success" : "bg-primary",
              )}
              style={{ "--value": block.percent / 100 } as React.CSSProperties}
            />
          </div>
          {block.badges?.length ? (
            <div className="mt-3 flex flex-wrap gap-1.5">
              {block.badges.map((badge) => (
                <DataBadge key={badge.label} badge={badge} />
              ))}
            </div>
          ) : null}
          {block.note ? <p className="mt-2 text-xs text-on-surface-muted">{block.note}</p> : null}
        </div>
      );

    case "chips":
      return (
        <div>
          <ul className="flex flex-wrap gap-1.5">
            {block.items.map((item) => (
              <li
                key={item}
                className="rounded-md border border-outline-variant bg-surface-container-lowest px-2.5 py-1 text-xs font-medium text-on-surface"
              >
                {item}
              </li>
            ))}
          </ul>
          {block.note ? (
            <p className="mt-3 text-xs font-medium text-on-surface-variant">{block.note}</p>
          ) : null}
        </div>
      );

    case "checklist":
      return (
        <div>
          {block.label ? <p className="kicker mb-2">{block.label}</p> : null}
          <ul className={cn("grid gap-2", block.columns === 2 && "grid-cols-2")}>
            {block.items.map((item) => (
              <li key={item} className="flex items-center gap-2 text-xs text-on-surface">
                <span className="inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-success-container text-success">
                  <IconCheck className="h-3 w-3" strokeWidth={2.25} />
                </span>
                {item}
              </li>
            ))}
          </ul>
          {block.badge ? <DataBadge badge={block.badge} className="mt-3" /> : null}
        </div>
      );

    case "calendar":
      return (
        <div>
          <ol className="grid grid-cols-7 gap-1.5 text-center">
            {block.days.map((day, index) => (
              <li
                key={day}
                className={cn(
                  "flex h-9 items-center justify-center rounded-md text-[0.6875rem] font-medium",
                  index === block.active
                    ? "bg-primary text-on-primary"
                    : "border border-outline-variant bg-surface-container-lowest text-on-surface-variant",
                )}
              >
                {day}
              </li>
            ))}
          </ol>
          <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
            <DataBadge badge={block.badge} />
            <p className="data text-sm font-medium text-on-surface">{block.time}</p>
          </div>
          <p className="mt-1 text-xs text-on-surface-muted">{block.note}</p>
        </div>
      );

    case "list":
      return (
        <div>
          {block.label ? <p className="kicker mb-2">{block.label}</p> : null}
          <ul className="inset divide-y divide-outline-variant/60">
            {block.items.map((item) => (
              <li key={item.title} className="flex items-center justify-between gap-3 px-3 py-2.5">
                <div className="min-w-0">
                  <p className="text-sm font-medium text-on-surface">{item.title}</p>
                  {item.meta ? (
                    <p className="data truncate text-xs text-on-surface-variant">{item.meta}</p>
                  ) : null}
                </div>
                <DataBadge badge={item.badge} className="shrink-0" />
              </li>
            ))}
          </ul>
        </div>
      );

    case "note":
      return <p className="text-xs text-on-surface-muted">{block.text}</p>;
  }
}
