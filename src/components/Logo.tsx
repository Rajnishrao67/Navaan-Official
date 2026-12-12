import Image from "next/image";

interface LogoMarkProps {
  size?: number;
  className?: string;
}

export function LogoMark({ size = 38, className = "" }: LogoMarkProps) {
  return (
    <Image
      src="/images/navaan-logo.jpg"
      alt="Navaan logo"
      width={size}
      height={size}
      priority
      className={`block shrink-0 rounded-[10px] object-cover ${className}`.trim()}
    />
  );
}

interface LogoProps {
  size?: number;
  showWordmark?: boolean;
  className?: string;
}

export function Logo({
  size = 38,
  showWordmark = true,
  className = "",
}: LogoProps) {
  return (
    <div className={`inline-flex items-center gap-3 ${className}`.trim()}>
      <LogoMark size={size} />
      {showWordmark && (
        <span className="font-display text-base font-semibold tracking-[0.26em] text-ivory">
          NAVAAN
        </span>
      )}
    </div>
  );
}
