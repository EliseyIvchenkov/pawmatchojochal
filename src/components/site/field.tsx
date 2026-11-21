import { Label } from "@/components/ui/label";

export function Field({
  id,
  label,
  error,
  hint,
  children,
}: {
  id: string;
  label: string;
  error?: string | undefined;
  hint?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="space-y-1.5">
      <Label htmlFor={id} className="font-brand text-base font-semibold text-foreground">
        {label}
        {hint && <span className="ml-1 font-sans text-sm font-normal text-muted-foreground">{hint}</span>}
      </Label>
      {children}
      {error && <p className="text-sm font-semibold text-destructive">{error}</p>}
    </div>
  );
}

export const inputClass = "h-11 rounded-xl border-input bg-popover text-base";
export const textareaClass = "min-h-28 rounded-xl border-input bg-popover text-base";
