import {
  Compass,
  Globe,
  Layers,
  Mail,
  MessageSquare,
  Monitor,
  PenTool,
  Rocket,
  ShieldCheck,
  Sparkles,
  Target,
  TrendingUp,
  User,
} from "lucide-react";

const iconRegistry = {
  compass: Compass,
  rocket: Rocket,
  target: Target,
  spark: Sparkles,
  trend: TrendingUp,
  pen: PenTool,
  mail: Mail,
  monitor: Monitor,
  chat: MessageSquare,
  user: User,
  shield: ShieldCheck,
  globe: Globe,
  layers: Layers,
} as const;

export type FloatingIconName = keyof typeof iconRegistry;

const positions = [
  { left: "4%", top: "10%", duration: "7s" },
  { left: "91%", top: "7%", duration: "9s" },
] as const;

interface FloatingIconsProps {
  icons: [FloatingIconName, FloatingIconName];
  light?: boolean;
}

export function FloatingIcons({ icons, light = false }: FloatingIconsProps) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 hidden lg:block"
    >
      {icons.map((name, idx) => {
        const Icon = iconRegistry[name];
        const pos = positions[idx % positions.length];
        return (
          <div
            key={`${name}-${idx}`}
            style={{
              left: pos.left,
              top: pos.top,
              animationDuration: pos.duration,
              animationDelay: `${-idx * 1.7}s`,
            }}
            className={`animate-chip-float absolute grid aspect-square w-[54px] place-items-center rounded-[16px] will-change-transform opacity-55 ${
              light
                ? "border border-white bg-white/90 text-royal shadow-[0_18px_40px_-16px_rgba(26,63,209,0.35)]"
                : "border border-white/[0.14] bg-gradient-to-br from-[#192B63] to-[#0A1333] text-cyan shadow-[0_18px_40px_-16px_rgba(0,0,0,0.6)]"
            }`}
          >
            <Icon className="h-6 w-6" strokeWidth={1.7} />
          </div>
        );
      })}
    </div>
  );
}
