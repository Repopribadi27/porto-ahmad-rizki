import type { ReactNode } from "react";

interface GlassSurfaceProps {
  children: ReactNode;
  className?: string;
  variant?: "outer" | "inner";
  showHandleDots?: boolean;
  statusPill?: string;
  id?: string;
}

/**
 * Shared Liquid Smoked Obsidian Glass container with directional specular rim,
 * subtle three-dot studio handle, and concentric radius nesting.
 */
export function GlassSurface({
  children,
  className = "",
  variant = "outer",
  showHandleDots = false,
  statusPill,
  id,
}: GlassSurfaceProps) {
  if (variant === "inner") {
    return (
      <div
        id={id}
        className={`glass-inner rounded-[10px] p-4 sm:p-5 ${className}`}
      >
        {children}
      </div>
    );
  }

  return (
    <div
      id={id}
      className={`glass-obsidian rounded-[10px] p-3 sm:p-4 ${className}`}
    >
      {(showHandleDots || statusPill) && (
        <div className="mb-2.5 flex flex-col items-center gap-2 pt-0.5 text-center">
          {showHandleDots && (
            <div aria-hidden="true" className="flex items-center gap-1">
              <span className="h-1 w-1 rounded-full bg-[#D5A7B1]/65" />
              <span className="h-1 w-1 rounded-full bg-[#F6ECEE]/85" />
              <span className="h-1 w-1 rounded-full bg-[#D5A7B1]/65" />
            </div>
          )}
          {statusPill && (
            <span className="inline-flex items-center rounded-[10px] border border-[#D5A7B1]/28 bg-[#7E3546]/42 px-3 py-0.5 text-[11px] font-medium text-[#F6ECEE] backdrop-blur-md">
              {statusPill}
            </span>
          )}
        </div>
      )}
      {children}
    </div>
  );
}
