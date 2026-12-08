/* Home 03 · The operating model: "Your Pod" orbit (section A of the 21st.dev rollout).
   Icons live here because React components can't be passed as props from .astro to an island. */
import { Compass, PenTool, FileText, Code, TrendingUp, BarChart3 } from "lucide-react";
import RadialOrbitalTimeline, { type TimelineItem } from "@/components/ui/radial-orbital-timeline";

const podMembers: TimelineItem[] = [
  {
    id: 1,
    title: "Strategy",
    date: "Specialist",
    content: "Turns this month's business need into the brief, the priorities and the plan the pod works to.",
    category: "Strategy",
    icon: Compass,
    relatedIds: [2, 5, 6],
    status: "in-progress",
    energy: 60,
  },
  {
    id: 2,
    title: "Design",
    date: "Specialist",
    content: "Shapes the visual direction, layouts and assets, and brings them to you at the direction gate.",
    category: "Design",
    icon: PenTool,
    relatedIds: [1, 3, 4],
    status: "in-progress",
    energy: 60,
  },
  {
    id: 3,
    title: "Content",
    date: "Specialist",
    content: "Writes and edits the copy, articles and campaign messaging in your brand voice.",
    category: "Content",
    icon: FileText,
    relatedIds: [2, 5],
    status: "in-progress",
    energy: 60,
  },
  {
    id: 4,
    title: "Development",
    date: "Specialist",
    content: "Builds and maintains pages, integrations and automations, checked at QA before go-live.",
    category: "Development",
    icon: Code,
    relatedIds: [2, 5],
    status: "in-progress",
    energy: 60,
  },
  {
    id: 5,
    title: "Growth",
    date: "Specialist",
    content: "Runs campaigns, search and channel work, and tunes them as the results come in.",
    category: "Growth",
    icon: TrendingUp,
    relatedIds: [1, 3, 4, 6],
    status: "in-progress",
    energy: 60,
  },
  {
    id: 6,
    title: "Reporting",
    date: "Monthly",
    content: "Reports each month against the scope agreed at Gate 1, with the credit balance visible.",
    category: "Reporting",
    icon: BarChart3,
    relatedIds: [1, 5],
    status: "in-progress",
    energy: 60,
  },
];

export default function PodOrbit() {
  return (
    <RadialOrbitalTimeline
      timelineData={podMembers}
      centerLabel="Your Pod"
      statusLabels={{ "in-progress": "IN YOUR POD" }}
      showEnergy={false}
      connectedLabel="Works with"
    />
  );
}
