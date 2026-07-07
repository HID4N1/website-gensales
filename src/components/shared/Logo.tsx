import Image from "next/image";

import { cn } from "@/lib/utils";

type LogoProps = {
  className?: string;
  imageClassName?: string;
  inverse?: boolean;
};

export function Logo({ className, imageClassName, inverse = false }: LogoProps) {
  return (
    <div
      className={cn("inline-flex items-center", className)}
      aria-label="GenSales Morocco"
    >
      <div
        className={cn(
          "relative flex h-16 w-28 items-center justify-center overflow-hidden rounded-2xl border bg-white p-2 shadow-lg",
          inverse
            ? "border-white/12 shadow-black/20"
            : "border-slate-200/70 shadow-slate-950/8",
          imageClassName,
        )}
      >
        <Image
          src="/images/logo/logo.jpg"
          alt="Logo GenSales Morocco"
          width={1249}
          height={1114}
          priority
          className="h-full w-full object-contain"
        />
      </div>
    </div>
  );
}
