"use client";
/* BackgroundPaths: Kokonut UI (kokonutd) on 21st.dev (MIT).
   The verbatim original is in docs/21st-originals/background-paths.tsx.
   Brand edits only:
   - colour: paths in gold (currentColor = --gold) with stroke opacity 0.15 → 0.3 (the original
     ran 0.1 → 1.15); title gradient soma → soma/80; no white/neutral background
   - fonts: the title uses the site's display serif (font-serif) at the site's title size
   - structure: FloatingPaths and the letter-by-letter AnimatedTitle are exported so the
     paths can sit behind an existing section; BackgroundPaths keeps the original full layout
   - motion: path animation runs only while on screen; under prefers-reduced-motion the paths
     are static and the title appears without the letter animation
   Timings (20–30s linear loops, letter spring 150/25, 0.1s word / 0.03s letter delay, 2s fade)
   are unchanged. */
import { useEffect, useRef } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const OPACITY_MIN = 0.15;
const OPACITY_MAX = 0.3;

export function FloatingPaths({ position }: { position: number }) {
    const ref = useRef<HTMLDivElement>(null);
    const inView = useInView(ref, { margin: "200px" });
    const reduce = useReducedMotion();

    const paths = Array.from({ length: 36 }, (_, i) => ({
        id: i,
        d: `M-${380 - i * 5 * position} -${189 + i * 6}C-${
            380 - i * 5 * position
        } -${189 + i * 6} -${312 - i * 5 * position} ${216 - i * 6} ${
            152 - i * 5 * position
        } ${343 - i * 6}C${616 - i * 5 * position} ${470 - i * 6} ${
            684 - i * 5 * position
        } ${875 - i * 6} ${684 - i * 5 * position} ${875 - i * 6}`,
        width: 0.5 + i * 0.03,
    }));

    const animate = inView && !reduce;

    return (
        <div ref={ref} className="absolute inset-0 pointer-events-none overflow-hidden">
            <svg
                className="w-full h-full text-gold"
                viewBox="0 0 696 316"
                fill="none"
                preserveAspectRatio="xMidYMid slice"
                aria-hidden="true"
            >
                {paths.map((path) => (
                    <motion.path
                        key={path.id}
                        d={path.d}
                        stroke="currentColor"
                        strokeWidth={path.width}
                        strokeOpacity={
                            OPACITY_MIN + (path.id / 35) * (OPACITY_MAX - OPACITY_MIN)
                        }
                        initial={{ pathLength: 0.3, opacity: 0.6 }}
                        animate={
                            animate
                                ? {
                                      pathLength: 1,
                                      opacity: [0.3, 0.6, 0.3],
                                      pathOffset: [0, 1, 0],
                                  }
                                : { pathLength: reduce ? 1 : 0.3, opacity: 0.6 }
                        }
                        transition={
                            animate
                                ? {
                                      duration: 20 + Math.random() * 10,
                                      repeat: Number.POSITIVE_INFINITY,
                                      ease: "linear",
                                  }
                                : { duration: 0 }
                        }
                    />
                ))}
            </svg>
        </div>
    );
}

/**
 * FloatingPathsCanvas — perf version of FloatingPaths (2026-12-08). The same 36 paths, widths,
 * stroke opacities and motion (pathLength 0.3→1 loop, pathOffset 0→1→0, opacity 0.3→0.6→0.3,
 * 20–30 s linear, random per path, restarts when it re-enters view), drawn on a <canvas>.
 * Animating 72 SVG strokes via framer-motion re-rasterised the whole SVG every frame
 * (~45 ms/frame on the home page); the canvas redraw is ~1 ms.
 */
export function FloatingPathsCanvas({ position }: { position: number }) {
    const ref = useRef<HTMLCanvasElement>(null);
    const reduce = useReducedMotion();

    useEffect(() => {
        const canvas = ref.current;
        const ctx = canvas?.getContext("2d");
        if (!canvas || !ctx) return;
        const VB_W = 696, VB_H = 316;
        const svgPath = document.createElementNS("http://www.w3.org/2000/svg", "path");
        const paths = Array.from({ length: 36 }, (_, i) => {
            const d = `M-${380 - i * 5 * position} -${189 + i * 6}C-${380 - i * 5 * position} -${189 + i * 6} -${312 - i * 5 * position} ${216 - i * 6} ${152 - i * 5 * position} ${343 - i * 6}C${616 - i * 5 * position} ${470 - i * 6} ${684 - i * 5 * position} ${875 - i * 6} ${684 - i * 5 * position} ${875 - i * 6}`;
            svgPath.setAttribute("d", d);
            return {
                p2d: new Path2D(d),
                len: svgPath.getTotalLength(),
                width: 0.5 + i * 0.03,
                strokeOpacity: OPACITY_MIN + (i / 35) * (OPACITY_MAX - OPACITY_MIN),
                dur: (20 + Math.random() * 10) * 1000,
            };
        });

        let dpr = 1, w = 0, h = 0, scale = 1, tx = 0, ty = 0;
        let color = getComputedStyle(canvas).color;
        let visible = false, raf = 0, start = 0;

        const draw = (now: number) => {
            ctx.setTransform(1, 0, 0, 1, 0, 0);
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            ctx.setTransform(dpr * scale, 0, 0, dpr * scale, dpr * tx, dpr * ty);
            ctx.strokeStyle = color;
            const animating = visible && !reduce && start > 0;
            for (const p of paths) {
                let length = reduce ? 1 : 0.3, offset = 0, opacity = 0.6;
                if (animating) {
                    const ph = ((now - start) % p.dur) / p.dur;
                    const tri = ph < 0.5 ? ph * 2 : 2 - ph * 2;
                    length = 0.3 + 0.7 * ph;
                    offset = tri;
                    opacity = 0.3 + 0.3 * tri;
                }
                ctx.globalAlpha = p.strokeOpacity * opacity;
                ctx.lineWidth = p.width;
                ctx.setLineDash([length * p.len, p.len]);
                ctx.lineDashOffset = -offset * p.len;
                ctx.stroke(p.p2d);
            }
        };
        const loop = (now: number) => {
            draw(now);
            raf = visible && !reduce ? requestAnimationFrame(loop) : 0;
        };
        const resize = () => {
            const r = canvas.getBoundingClientRect();
            dpr = Math.min(window.devicePixelRatio || 1, 1.5);
            w = r.width; h = r.height;
            canvas.width = Math.max(1, Math.round(w * dpr));
            canvas.height = Math.max(1, Math.round(h * dpr));
            scale = Math.max(w / VB_W, h / VB_H); // preserveAspectRatio="xMidYMid slice"
            tx = (w - VB_W * scale) / 2;
            ty = (h - VB_H * scale) / 2;
            color = getComputedStyle(canvas).color;
            if (!raf) draw(performance.now());
        };
        const ro = new ResizeObserver(resize);
        ro.observe(canvas);
        const io = new IntersectionObserver(([e]) => {
            const was = visible;
            visible = e.isIntersecting;
            if (visible && !was) { start = performance.now(); if (!raf && !reduce) raf = requestAnimationFrame(loop); }
            if (!visible) { cancelAnimationFrame(raf); raf = 0; start = 0; draw(performance.now()); }
        }, { rootMargin: "200px" });
        io.observe(canvas);
        resize();
        return () => { ro.disconnect(); io.disconnect(); cancelAnimationFrame(raf); };
    }, [position, reduce]);

    return (
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
            <canvas ref={ref} className="block w-full h-full text-gold" aria-hidden="true" />
        </div>
    );
}

/** The original's letter-by-letter spring title, as its own piece. */
export function AnimatedTitle({
    title,
    as: Tag = "h1",
    id,
    className,
}: {
    title: string;
    as?: "h1" | "h2" | "h3";
    id?: string;
    className?: string;
}) {
    const reduce = useReducedMotion();
    const words = title.split(" ");

    return (
        <Tag id={id} className={cn("font-serif", className)} aria-label={title}>
            {words.map((word, wordIndex) => (
                <span
                    key={wordIndex}
                    aria-hidden="true"
                    className="inline-block mr-[0.25em] last:mr-0"
                >
                    {word.split("").map((letter, letterIndex) => (
                        <motion.span
                            key={`${wordIndex}-${letterIndex}`}
                            initial={reduce ? false : { y: 100, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            transition={{
                                delay: wordIndex * 0.1 + letterIndex * 0.03,
                                type: "spring",
                                stiffness: 150,
                                damping: 25,
                            }}
                            className="inline-block text-transparent bg-clip-text
                            bg-gradient-to-r from-soma to-soma/80"
                        >
                            {letter}
                        </motion.span>
                    ))}
                </span>
            ))}
        </Tag>
    );
}

export function BackgroundPaths({
    title = "Background Paths",
}: {
    title?: string;
}) {
    return (
        <div className="relative min-h-screen w-full flex items-center justify-center overflow-hidden bg-transparent">
            <div className="absolute inset-0">
                <FloatingPaths position={1} />
                <FloatingPaths position={-1} />
            </div>

            <div className="relative z-10 container mx-auto px-4 md:px-6 text-center">
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 2 }}
                    className="max-w-4xl mx-auto"
                >
                    <AnimatedTitle
                        title={title}
                        className="text-5xl sm:text-7xl md:text-8xl mb-8 tracking-tight"
                    />

                    <div
                        className="inline-block group relative bg-gradient-to-b from-soma/10 to-void/10
                        p-px rounded-2xl backdrop-blur-lg
                        overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300"
                    >
                        <Button
                            variant="ghost"
                            className="rounded-[1.15rem] px-8 py-6 text-lg font-semibold backdrop-blur-md
                            bg-void/95 hover:bg-void text-soma transition-all duration-300
                            group-hover:-translate-y-0.5 border border-soma/10
                            hover:shadow-md hover:shadow-gold/20"
                        >
                            <span className="opacity-90 group-hover:opacity-100 transition-opacity">
                                Discover Excellence
                            </span>
                            <span
                                className="ml-3 opacity-70 group-hover:opacity-100 group-hover:translate-x-1.5
                                transition-all duration-300"
                            >
                                →
                            </span>
                        </Button>
                    </div>
                </motion.div>
            </div>
        </div>
    );
}
