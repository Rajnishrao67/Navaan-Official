import {
  Building2,
  Mail,
  MessageSquare,
  Monitor,
  PenTool,
  TrendingUp,
  User,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const orbitServices = [
  {
    label: "Personal branding",
    slug: "personal-branding",
    left: "50%",
    top: "8%",
    x2: 50,
    y2: 8,
    Icon: User,
  },
  {
    label: "Social media",
    slug: "social-media-management",
    left: "82.8%",
    top: "23.8%",
    x2: 82.8,
    y2: 23.8,
    Icon: MessageSquare,
  },
  {
    label: "Performance",
    slug: "performance-marketing",
    left: "90.9%",
    top: "59.3%",
    x2: 90.9,
    y2: 59.3,
    Icon: TrendingUp,
  },
  {
    label: "Brand design",
    slug: "brand-design-creative-strategy",
    left: "68.2%",
    top: "87.8%",
    x2: 68.2,
    y2: 87.8,
    Icon: PenTool,
  },
  {
    label: "Enterprise",
    slug: "enterprise-branding",
    left: "31.8%",
    top: "87.8%",
    x2: 31.8,
    y2: 87.8,
    Icon: Building2,
  },
  {
    label: "Websites",
    slug: "website-creation-management",
    left: "9.1%",
    top: "59.3%",
    x2: 9.1,
    y2: 59.3,
    Icon: Monitor,
  },
  {
    label: "Email",
    slug: "email-marketing",
    left: "17.2%",
    top: "23.8%",
    x2: 17.2,
    y2: 23.8,
    Icon: Mail,
  },
] as const;

export function ServicesOrbit() {
  return (
    <div
      className="relative mx-auto aspect-square w-[min(100%,540px)]"
      aria-label="Navaan services"
    >
      {/* Two Translucent Floating Glass Orbs */}
      <div
        aria-hidden="true"
        className="animate-orb pointer-events-none absolute -right-[12%] -top-[6%] aspect-square w-[34%] rounded-full border border-white/[0.18] backdrop-blur-[10px]"
        style={{
          background:
            "linear-gradient(145deg, rgba(255,255,255,0.16), rgba(255,255,255,0.02))",
          boxShadow:
            "inset 0 1px 0 rgba(255,255,255,0.25), 0 30px 60px -30px rgba(0,0,0,0.6)",
        }}
      />
      <div
        aria-hidden="true"
        className="animate-orb pointer-events-none absolute -left-[10%] bottom-[2%] aspect-square w-[20%] rounded-full border border-white/[0.18] backdrop-blur-[10px]"
        style={{
          animationDelay: "-4s",
          background:
            "linear-gradient(145deg, rgba(255,255,255,0.16), rgba(255,255,255,0.02))",
          boxShadow:
            "inset 0 1px 0 rgba(255,255,255,0.25), 0 30px 60px -30px rgba(0,0,0,0.6)",
        }}
      />

      {/* Lighter Area Behind the Icon Ring */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-[22%] rounded-full blur-[30px]"
        style={{
          background:
            "radial-gradient(circle, rgba(43, 125, 240, 0.2), transparent 70%)",
        }}
      />

      {/* Concentric Rings */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-full border border-line"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-[15%] rounded-full border border-dashed border-line opacity-80"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-[31%] rounded-full border border-line"
      />

      {/* Rotating Ring of 7 Service Glass Tiles */}
      <div className="animate-orbit absolute inset-0">
        <svg
          className="pointer-events-none absolute inset-0 h-full w-full"
          viewBox="0 0 100 100"
          aria-hidden="true"
        >
          {orbitServices.map((item) => (
            <line
              key={item.slug}
              x1="50"
              y1="50"
              x2={item.x2}
              y2={item.y2}
              stroke="rgba(60, 203, 240, 0.22)"
              strokeWidth="0.25"
              strokeDasharray="1 1.4"
            />
          ))}
        </svg>

        {orbitServices.map(({ label, slug, left, top, Icon }) => (
          <Link
            key={slug}
            href={`/services/${slug}`}
            style={{ left, top }}
            className="group absolute -translate-x-1/2 -translate-y-1/2 focus-visible:outline-none"
          >
            <div className="animate-orbit-reverse flex flex-col items-center gap-2">
              <div
                className="grid aspect-square w-[clamp(46px,9vw,60px)] place-items-center rounded-[16px] border border-line text-cyan backdrop-blur-md transition-all duration-300 group-hover:scale-105 group-hover:border-cyan/60 group-focus-visible:ring-2 group-focus-visible:ring-cyan"
                style={{
                  background:
                    "linear-gradient(160deg, rgba(255,255,255,0.12), rgba(255,255,255,0.03))",
                  boxShadow:
                    "0 14px 34px -14px rgba(0,0,0,0.8), inset 0 1px 0 rgba(255,255,255,0.12)",
                }}
              >
                <Icon
                  className="h-[clamp(20px,3.6vw,26px)] w-[clamp(20px,3.6vw,26px)]"
                  strokeWidth={1.7}
                  aria-hidden="true"
                />
              </div>
              <span className="hidden whitespace-nowrap text-xs text-mist transition-colors group-hover:text-ivory sm:block">
                {label}
              </span>
            </div>
          </Link>
        ))}
      </div>

      {/* Glowing Core Logo */}
      <div
        className="absolute left-1/2 top-1/2 aspect-square w-[25%] -translate-x-1/2 -translate-y-1/2 rounded-[24%]"
        style={{
          boxShadow:
            "0 0 0 10px rgba(255, 255, 255, 0.05), 0 24px 50px -14px rgba(0, 0, 0, 0.6)",
        }}
      >
        <Image
          src="/images/navaan-logo.jpg"
          alt="Navaan logo"
          width={160}
          height={160}
          priority
          className="block h-full w-full rounded-[inherit] object-cover"
        />
      </div>
    </div>
  );
}
