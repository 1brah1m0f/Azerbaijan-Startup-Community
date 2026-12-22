import Image from "next/image";
import { cn } from "@/lib/cn";

export function BrandLogo({
  className,
  priority = false,
  alt = "Azerbaijan Startup Community",
}: {
  className?: string;
  priority?: boolean;
  alt?: string;
}) {
  return (
    <Image
      src="/landing/asc-logo.png"
      alt={alt}
      width={360}
      height={176}
      priority={priority}
      className={cn("w-auto object-contain object-left", className)}
    />
  );
}
