import { cn } from "@/lib/cn";

/**
 * Full-width section wrapper: 100px gutters on desktop and a max content
 * width matching the 1282px design frame.
 */
export function LandingContainer({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      className={cn("mx-auto w-full max-w-[1282px] px-4 md:px-gutter", className)}
      {...props}
    />
  );
}
