"use client";
/* RadialOrbitalTimeline: jatin-yadav05 on 21st.dev (MIT).
   The verbatim original is in docs/21st-originals/radial-orbital-timeline.tsx.
   Brand edits only:
   - colours: purple/blue/teal and black/white mapped to gold, void and soma tokens
   - size: the radius follows the container (max 200px, as in the original) instead of a fixed
     h-screen box
   - copy: optional centre label, status labels, and the energy block are props (they default to
     the original)
   - motion: rotation pauses off-screen; under prefers-reduced-motion there is no auto-rotate,
     pulse or ping
   - a11y: nodes are focusable buttons (Enter or Space toggles them)
   Timings (0.3deg every 50ms, duration-700/300, ping delay 0.5s) are unchanged. */
import { useState, useEffect, useRef } from "react";
import { ArrowRight, Link, Zap } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export interface TimelineItem {
  id: number;
  title: string;
  date: string;
  content: string;
  category: string;
  icon: React.ElementType;
  relatedIds: number[];
  status: "completed" | "in-progress" | "pending";
  energy: number;
}

interface RadialOrbitalTimelineProps {
  timelineData: TimelineItem[];
  /** Text under the centre orb (brand addition). */
  centerLabel?: string;
  /** Badge text per status. Defaults to the original COMPLETE / IN PROGRESS / PENDING. */
  statusLabels?: Partial<Record<TimelineItem["status"], string>>;
  /** Show the "Energy Level" meter in the expanded card (original: always shown). */
  showEnergy?: boolean;
  energyLabel?: string;
  connectedLabel?: string;
  className?: string;
}

const MAX_RADIUS = 200; // original fixed radius

export default function RadialOrbitalTimeline({
  timelineData,
  centerLabel,
  statusLabels,
  showEnergy = true,
  energyLabel = "Energy Level",
  connectedLabel = "Connected Nodes",
  className = "",
}: RadialOrbitalTimelineProps) {
  const [expandedItems, setExpandedItems] = useState<Record<number, boolean>>(
    {}
  );
  const [viewMode] = useState<"orbital">("orbital");
  const [rotationAngle, setRotationAngle] = useState<number>(0);
  const [autoRotate, setAutoRotate] = useState<boolean>(true);
  const [pulseEffect, setPulseEffect] = useState<Record<number, boolean>>({});
  const [centerOffset] = useState<{ x: number; y: number }>({
    x: 0,
    y: 0,
  });
  const [activeNodeId, setActiveNodeId] = useState<number | null>(null);
  const [radius, setRadius] = useState<number>(MAX_RADIUS);
  const [onScreen, setOnScreen] = useState<boolean>(false);
  const [reducedMotion, setReducedMotion] = useState<boolean>(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const orbitRef = useRef<HTMLDivElement>(null);
  const nodeRefs = useRef<Record<number, HTMLDivElement | null>>({});

  // Brand: radius follows the container width (never larger than the original 200px).
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const ro = new ResizeObserver(([entry]) => {
      const w = entry.contentRect.width;
      setRadius(Math.max(110, Math.min(MAX_RADIUS, w / 2 - 56)));
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // Brand: pause the rotation while off-screen.
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => setOnScreen(entry.isIntersecting), {
      rootMargin: "100px",
    });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Brand: respect prefers-reduced-motion.
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  const handleContainerClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.target === containerRef.current || e.target === orbitRef.current) {
      setExpandedItems({});
      setActiveNodeId(null);
      setPulseEffect({});
      setAutoRotate(true);
    }
  };

  const toggleItem = (id: number) => {
    setExpandedItems((prev) => {
      const newState = { ...prev };
      Object.keys(newState).forEach((key) => {
        if (parseInt(key) !== id) {
          newState[parseInt(key)] = false;
        }
      });

      newState[id] = !prev[id];

      if (!prev[id]) {
        setActiveNodeId(id);
        setAutoRotate(false);

        const relatedItems = getRelatedItems(id);
        const newPulseEffect: Record<number, boolean> = {};
        relatedItems.forEach((relId) => {
          newPulseEffect[relId] = true;
        });
        setPulseEffect(newPulseEffect);

        centerViewOnNode(id);
      } else {
        setActiveNodeId(null);
        setAutoRotate(true);
        setPulseEffect({});
      }

      return newState;
    });
  };

  useEffect(() => {
    let rotationTimer: ReturnType<typeof setInterval> | undefined;

    if (autoRotate && viewMode === "orbital" && onScreen && !reducedMotion) {
      rotationTimer = setInterval(() => {
        setRotationAngle((prev) => {
          const newAngle = (prev + 0.3) % 360;
          return Number(newAngle.toFixed(3));
        });
      }, 50);
    }

    return () => {
      if (rotationTimer) {
        clearInterval(rotationTimer);
      }
    };
  }, [autoRotate, viewMode, onScreen, reducedMotion]);

  const centerViewOnNode = (nodeId: number) => {
    if (viewMode !== "orbital" || !nodeRefs.current[nodeId]) return;

    const nodeIndex = timelineData.findIndex((item) => item.id === nodeId);
    const totalNodes = timelineData.length;
    const targetAngle = (nodeIndex / totalNodes) * 360;

    setRotationAngle(270 - targetAngle);
  };

  const calculateNodePosition = (index: number, total: number) => {
    const angle = ((index / total) * 360 + rotationAngle) % 360;
    const radian = (angle * Math.PI) / 180;

    const x = radius * Math.cos(radian) + centerOffset.x;
    const y = radius * Math.sin(radian) + centerOffset.y;

    const zIndex = Math.round(100 + 50 * Math.cos(radian));
    const opacity = Math.max(
      0.4,
      Math.min(1, 0.4 + 0.6 * ((1 + Math.sin(radian)) / 2))
    );

    // Brand: rounded so the server HTML and the hydrated client agree (no visual change).
    const r3 = (n: number) => Math.round(n * 1000) / 1000;
    return { x: r3(x), y: r3(y), angle, zIndex, opacity: r3(opacity) };
  };

  const getRelatedItems = (itemId: number): number[] => {
    const currentItem = timelineData.find((item) => item.id === itemId);
    return currentItem ? currentItem.relatedIds : [];
  };

  const isRelatedToActive = (itemId: number): boolean => {
    if (!activeNodeId) return false;
    const relatedItems = getRelatedItems(activeNodeId);
    return relatedItems.includes(itemId);
  };

  const getStatusStyles = (status: TimelineItem["status"]): string => {
    switch (status) {
      case "completed":
        return "text-soma bg-void border-soma";
      case "in-progress":
        return "text-void bg-gold border-gold-light";
      case "pending":
        return "text-soma bg-void/40 border-soma/50";
      default:
        return "text-soma bg-void/40 border-soma/50";
    }
  };

  const statusText = (status: TimelineItem["status"]) =>
    statusLabels?.[status] ??
    (status === "completed"
      ? "COMPLETE"
      : status === "in-progress"
      ? "IN PROGRESS"
      : "PENDING");

  // Ring diameter keeps the original proportion (w-96 = 384px for radius 200).
  const ringSize = Math.round(radius * 1.92);

  return (
    <div
      className={`w-full flex flex-col items-center justify-center bg-transparent overflow-hidden ${className}`}
      style={{ height: Math.min(600, Math.max(420, radius * 2 + 200)) }}
      ref={containerRef}
      onClick={handleContainerClick}
    >
      <div className="relative w-full max-w-4xl h-full flex items-center justify-center">
        <div
          className="absolute w-full h-full flex items-center justify-center"
          ref={orbitRef}
          style={{
            perspective: "1000px",
            transform: `translate(${centerOffset.x}px, ${centerOffset.y}px)`,
          }}
        >
          <div className="absolute w-16 h-16 rounded-full bg-gradient-to-br from-gold-light via-gold to-gold-deep motion-safe:animate-pulse flex items-center justify-center z-10">
            <div className="absolute w-20 h-20 rounded-full border border-soma/20 motion-safe:animate-ping opacity-70"></div>
            <div
              className="absolute w-24 h-24 rounded-full border border-soma/10 motion-safe:animate-ping opacity-50"
              style={{ animationDelay: "0.5s" }}
            ></div>
            <div className="w-8 h-8 rounded-full bg-soma/80 backdrop-blur-md"></div>
            {centerLabel && (
              <div className="absolute top-full mt-4 whitespace-nowrap font-serif text-sm tracking-wide text-gold-light pointer-events-none">
                {centerLabel}
              </div>
            )}
          </div>

          <div
            className="absolute rounded-full border border-soma/10"
            style={{ width: ringSize, height: ringSize }}
          ></div>

          {timelineData.map((item, index) => {
            const position = calculateNodePosition(index, timelineData.length);
            const isExpanded = expandedItems[item.id];
            const isRelated = isRelatedToActive(item.id);
            const isPulsing = pulseEffect[item.id];
            const Icon = item.icon;

            const nodeStyle = {
              transform: `translate(${position.x}px, ${position.y}px)`,
              zIndex: isExpanded ? 200 : position.zIndex,
              opacity: isExpanded ? 1 : position.opacity,
            };

            return (
              <div
                key={item.id}
                ref={(el) => {
                  nodeRefs.current[item.id] = el;
                }}
                className="absolute transition-all duration-700 motion-reduce:transition-none cursor-pointer outline-none focus-visible:[&>div:nth-child(2)]:ring-2 focus-visible:[&>div:nth-child(2)]:ring-gold-light"
                style={nodeStyle}
                role="button"
                tabIndex={0}
                aria-expanded={!!isExpanded}
                aria-label={item.title}
                onClick={(e) => {
                  e.stopPropagation();
                  toggleItem(item.id);
                }}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    e.stopPropagation();
                    toggleItem(item.id);
                  }
                }}
              >
                <div
                  className={`absolute rounded-full -inset-1 ${
                    isPulsing ? "motion-safe:animate-pulse duration-1000" : ""
                  }`}
                  style={{
                    background: `radial-gradient(circle, rgb(var(--gold-rgb) / 0.2) 0%, rgb(var(--gold-rgb) / 0) 70%)`,
                    width: `${item.energy * 0.5 + 40}px`,
                    height: `${item.energy * 0.5 + 40}px`,
                    left: `-${(item.energy * 0.5 + 40 - 40) / 2}px`,
                    top: `-${(item.energy * 0.5 + 40 - 40) / 2}px`,
                  }}
                ></div>

                <div
                  className={`
                  w-10 h-10 rounded-full flex items-center justify-center
                  ${
                    isExpanded
                      ? "bg-gold text-void"
                      : isRelated
                      ? "bg-gold/50 text-void"
                      : "bg-void text-soma"
                  }
                  border-2
                  ${
                    isExpanded
                      ? "border-gold-light shadow-lg shadow-gold/30"
                      : isRelated
                      ? "border-gold-light motion-safe:animate-pulse"
                      : "border-soma/40"
                  }
                  transition-all duration-300 transform
                  ${isExpanded ? "scale-150" : ""}
                `}
                >
                  <Icon size={16} />
                </div>

                <div
                  className={`
                  absolute top-12  whitespace-nowrap
                  text-xs font-semibold tracking-wider
                  transition-all duration-300
                  ${isExpanded ? "text-gold-light scale-125" : "text-soma/70"}
                `}
                >
                  {item.title}
                </div>

                {isExpanded && (
                  <Card className="absolute top-20 left-1/2 -translate-x-1/2 w-64 bg-void/90 backdrop-blur-lg border-gold/30 shadow-xl shadow-gold/10 overflow-visible text-soma">
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-px h-3 bg-gold/50"></div>
                    <CardHeader className="pb-2">
                      <div className="flex justify-between items-center">
                        <Badge
                          className={`px-2 text-xs ${getStatusStyles(
                            item.status
                          )}`}
                        >
                          {statusText(item.status)}
                        </Badge>
                        <span className="text-xs font-mono text-soma/50">
                          {item.date}
                        </span>
                      </div>
                      <CardTitle className="text-sm mt-2">
                        {item.title}
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="text-xs text-soma/80">
                      <p>{item.content}</p>

                      {showEnergy && (
                        <div className="mt-4 pt-3 border-t border-soma/10">
                          <div className="flex justify-between items-center text-xs mb-1">
                            <span className="flex items-center">
                              <Zap size={10} className="mr-1" />
                              {energyLabel}
                            </span>
                            <span className="font-mono">{item.energy}%</span>
                          </div>
                          <div className="w-full h-1 bg-soma/10 rounded-full overflow-hidden">
                            <div
                              className="h-full bg-gradient-to-r from-gold-deep to-gold-light"
                              style={{ width: `${item.energy}%` }}
                            ></div>
                          </div>
                        </div>
                      )}

                      {item.relatedIds.length > 0 && (
                        <div className="mt-4 pt-3 border-t border-soma/10">
                          <div className="flex items-center mb-2">
                            <Link size={10} className="text-soma/70 mr-1" />
                            <h4 className="text-xs uppercase tracking-wider font-medium text-soma/70">
                              {connectedLabel}
                            </h4>
                          </div>
                          <div className="flex flex-wrap gap-1">
                            {item.relatedIds.map((relatedId) => {
                              const relatedItem = timelineData.find(
                                (i) => i.id === relatedId
                              );
                              return (
                                <Button
                                  key={relatedId}
                                  variant="outline"
                                  size="sm"
                                  className="flex items-center h-6 px-2 py-0 text-xs rounded-none border-soma/20 bg-transparent hover:bg-gold/10 text-soma/80 hover:text-gold-light transition-all"
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    toggleItem(relatedId);
                                  }}
                                >
                                  {relatedItem?.title}
                                  <ArrowRight
                                    size={8}
                                    className="ml-1 text-soma/60"
                                  />
                                </Button>
                              );
                            })}
                          </div>
                        </div>
                      )}
                    </CardContent>
                  </Card>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
