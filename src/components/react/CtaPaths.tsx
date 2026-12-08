/* Home 10 · Next step: Background Paths behind the final CTA (section B of the 21st.dev rollout). */
import { FloatingPathsCanvas, AnimatedTitle } from "@/components/ui/background-paths";
import { cn } from "@/lib/utils";

/** Gold paths layer, absolutely positioned behind the section content.
 *  Perf 2026-12-08: canvas renderer of the same paths (FloatingPathsCanvas); SVG original kept as FloatingPaths. */
export function CtaPathsLayer() {
  return (
    <div className="absolute inset-0">
      <FloatingPathsCanvas position={1} />
      <FloatingPathsCanvas position={-1} />
    </div>
  );
}

/** The original letter-by-letter spring heading, at the site's title size. */
export function CtaPathsTitle({ title, id, className }: { title: string; id?: string; className?: string }) {
  // Site title metrics (sections.css: line-height 1.08, letter-spacing -.01em, weight 400).
  return <AnimatedTitle as="h2" title={title} id={id} className={cn("leading-[1.08] tracking-[-0.01em] font-normal", className)} />;
}
