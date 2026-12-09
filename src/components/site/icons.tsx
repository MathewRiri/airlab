import {
  Boxes,
  Building2,
  ClipboardCheck,
  Compass,
  FlaskConical,
  FolderLock,
  Landmark,
  Languages,
  ScrollText,
  Shield,
  Users,
  Workflow,
} from "lucide-react";

const icons = {
  shield: Shield,
  languages: Languages,
  folder: FolderLock,
  workflow: Workflow,
  landmark: Landmark,
  boxes: Boxes,
  compass: Compass,
  flask: FlaskConical,
  clipboard: ClipboardCheck,
  scroll: ScrollText,
  users: Users,
  building: Building2,
} as const;

export function SiteIcon({
  name,
  className = "size-5",
}: {
  name: keyof typeof icons;
  className?: string;
}) {
  const Icon = icons[name];
  return <Icon className={className} strokeWidth={1.5} aria-hidden />;
}
