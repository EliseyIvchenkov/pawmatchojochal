import { PawPrint } from "lucide-react";

export function PageIntro({ title, script, children }: { title: string; script: string; children?: React.ReactNode }) {
  return (
    <section className="mx-auto max-w-3xl px-5 pt-6 pb-4 text-center">
      <p className="font-script text-2xl text-primary-deep">{script}</p>
      <h1 className="mt-1 flex items-center justify-center gap-2 text-4xl font-extrabold text-foreground md:text-5xl">
        <PawPrint className="size-8 fill-foreground" aria-hidden />
        {title}
      </h1>
      {children && <p className="mx-auto mt-3 max-w-xl text-base text-muted-foreground">{children}</p>}
    </section>
  );
}
