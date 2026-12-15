import {
  QrCode, Bell, Scale, FileSearch, BarChart3, FileSpreadsheet, Workflow, Bot,
  Globe, Monitor, Database, Cpu, Brain, LineChart, Table2, MessageSquare,
  Smartphone, Code2, Layers, ClipboardCheck, Factory, Mail, Cog, Zap, Gauge,
  Boxes, FolderKanban, AppWindow, Sparkles, BrainCircuit, AreaChart, Terminal,
  type LucideIcon,
} from "lucide-react";

/**
 * Icons an admin can pick for a project without a cover image, and for services.
 * Icons are React components, so the database stores only the NAME
 * (e.g. "QrCode") and this map turns it back into the component.
 * To offer a new icon: import it above and add it here.
 */
export const PROJECT_ICONS = {
  QrCode, Bell, Scale, FileSearch, BarChart3, FileSpreadsheet, Workflow, Bot,
  Globe, Monitor, Database, Cpu, Brain, LineChart, Table2, MessageSquare,
  Smartphone, Code2, Layers, ClipboardCheck, Factory, Mail, Cog, Zap, Gauge,
  Boxes, FolderKanban, AppWindow, Sparkles, BrainCircuit, AreaChart, Terminal,
} satisfies Record<string, LucideIcon>;

export type ProjectIconName = keyof typeof PROJECT_ICONS;
export const PROJECT_ICON_NAMES = Object.keys(PROJECT_ICONS) as ProjectIconName[];

export const DEFAULT_PROJECT_ICON: ProjectIconName = "Layers";

/** Resolve a stored icon name to a component, falling back safely. */
export function getProjectIcon(name: string | null | undefined): LucideIcon {
  if (name && name in PROJECT_ICONS) {
    return PROJECT_ICONS[name as ProjectIconName];
  }
  return PROJECT_ICONS[DEFAULT_PROJECT_ICON];
}
