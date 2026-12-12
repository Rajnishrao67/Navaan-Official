import Image from "next/image";

export function LogoMark({
  size = 34,
  className = "",
}: {
  size?: number;
  className?: string;
}) {
  return (
    <Image
      src="/images/navaan-logo.jpg"
      alt="Navaan mark"
      width={size}
      height={size}
      priority
      className={`block shrink-0 rounded-[9px] object-cover ring-1 ring-white/10 ${className}`.trim()}
    />
  );
}

export function Logo({
  size = 34,
  showWordmark = true,
  className = "",
}: {
  size?: number;
  showWordmark?: boolean;
  className?: string;
}) {
  return (
    <div className={`inline-flex items-center gap-[12px] ${className}`.trim()}>
      <LogoMark size={size} />
      {showWordmark && (
        <span className="font-display text-[15px] font-semibold tracking-[0.2em] text-ivory">
          NAVAAN
        </span>
      )}
    </div>
  );
}
