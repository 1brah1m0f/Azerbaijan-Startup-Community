import type { ReactNode } from "react";
import { Check } from "./Icons";

/** Title on the left, the form itself in a bordered card on the right. */
export function FormShell({
  id,
  title,
  sub,
  children,
}: {
  id: string;
  title: string;
  sub: string;
  children: ReactNode;
}) {
  return (
    <section
      id={id}
      className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.5fr)] lg:gap-[50px]"
    >
      <div className="flex flex-col gap-[14px]">
        <h1 className="text-[32px] font-semibold leading-[1.05] tracking-[-1.04px] text-foreground md:text-[52px]">
          {title}
        </h1>
        <p className="text-lg leading-[1.44] tracking-[-0.4px] text-muted-foreground md:text-xl">
          {sub}
        </p>
      </div>
      <div className="rounded-2xl border-2 border-foreground/10 bg-background p-5 md:p-8">
        {children}
      </div>
    </section>
  );
}

export function FormSuccess({ title, sub }: { title: string; sub: string }) {
  return (
    <div className="flex flex-col items-center gap-2 py-10 text-center" role="status">
      <div className="mb-3 flex size-14 items-center justify-center rounded-full bg-primary">
        <Check className="size-7 text-primary-foreground" />
      </div>
      <h2 className="text-2xl font-semibold">{title}</h2>
      <p className="text-muted-foreground">{sub}</p>
    </div>
  );
}
