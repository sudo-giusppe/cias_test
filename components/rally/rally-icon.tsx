import {
  ClipboardCheck,
  FileVideo,
  HeartHandshake,
  Leaf,
  Lightbulb,
  Presentation,
  Sparkles,
  Trophy,
  Users,
  Wrench,
} from "lucide-react";
import type { RallyIconName } from "@/lib/rally";

const icons = {
  users: Users,
  sparkles: Sparkles,
  video: FileVideo,
  trophy: Trophy,
  clipboard: ClipboardCheck,
  lightbulb: Lightbulb,
  leaf: Leaf,
  impact: HeartHandshake,
  viability: Wrench,
  presentation: Presentation,
};

export function RallyIcon({
  name,
  className,
}: {
  name: RallyIconName;
  className?: string;
}) {
  const Icon = icons[name];
  return <Icon className={className} />;
}
