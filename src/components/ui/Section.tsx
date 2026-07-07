import type { HTMLAttributes } from "react";

import { cn } from "@/lib/utils";

export function Section({ className, ...props }: HTMLAttributes<HTMLElement>) {
  return (
    <section
      className={cn("relative overflow-hidden py-20 sm:py-24", className)}
      {...props}
    />
  );
}
