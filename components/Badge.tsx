import { cn } from "@/lib/utils";

export default function Badge({
  children,
  tone = "primary",
  className,
}: {
  children: React.ReactNode;
  tone?: "primary" | "accent" | "success";
  className?: string;
}) {
  const tones = {
    primary: "bg-primary-50 text-primary",
    accent: "bg-accent/15 text-accent-dark",
    success: "bg-success/10 text-success",
  };
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium",
        tones[tone],
        className
      )}
    >
      {children}
    </span>
  );
}
