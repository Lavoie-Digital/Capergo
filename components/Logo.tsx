import Image from "next/image";

type Props = {
  variant?: "color" | "white";
  className?: string;
  showSlogan?: boolean;
};

/** Logo Capergo : icône officielle + mot-symbole en Urbanist (cap gris, ergo vert). */
export function Logo({ variant = "color", className = "", showSlogan = true }: Props) {
  const white = variant === "white";
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <Image
        src={white ? "/images/logo-icon-white.png" : "/images/logo-icon.png"}
        alt=""
        width={44}
        height={50}
        className="h-10 w-auto"
        priority
      />
      <span className="flex flex-col leading-none">
        {showSlogan && (
          <span
            className={`mb-0.5 self-end text-[7.5px] font-semibold uppercase tracking-[0.08em] ${
              white ? "text-white/85" : "text-ink"
            }`}
          >
            Cap vers vos occupations
          </span>
        )}
        <span className="font-display text-[1.9rem] font-bold leading-[0.85] tracking-[-0.03em]">
          <span className={white ? "text-white" : "text-ink"}>cap</span>
          <span className={white ? "text-brand-300" : "text-brand-500"}>ergo</span>
        </span>
      </span>
      <span className="sr-only">Capergo, accueil</span>
    </span>
  );
}
