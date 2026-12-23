import { cn } from "@/lib/utils";

/** Placeholder shapes. Give each the same type and layout classes as the content it stands in for. */
export function Block({ className }: { className?: string }) {
  return <div className={cn("rounded-base bg-skeleton", className)} />;
}

/** Number of lines everywhere, or on phones and on wider screens. */
export type LineCount = number | [phone: number, wide: number];

/** Lines of text at the line height of the `className` type style; the last line is shorter. */
export function Lines({ count = 1, className }: { count?: LineCount; className?: string }) {
  const [phone, wide] = typeof count === "number" ? [count, count] : count;
  return (
    <div className={className}>
      {Array.from({ length: Math.max(phone, wide) }, (_, index) => (
        <div
          key={index}
          className={cn(
            "flex h-[1lh] items-center",
            index >= phone && "max-md:hidden",
            index >= wide && "md:hidden"
          )}
        >
          <Block
            className={cn(
              "h-[0.7em] w-full",
              index > 0 && index === phone - 1 && "max-md:w-3/5",
              index > 0 && index === wide - 1 && "md:w-3/5"
            )}
          />
        </div>
      ))}
    </div>
  );
}

export function Repeat({ count, children }: { count: number; children: React.ReactNode }) {
  return Array.from({ length: count }, (_, index) => <div key={index}>{children}</div>);
}
