import { cva } from "class-variance-authority";
import { ArrowUpRight, LoaderCircle } from "lucide-react";
import { forwardRef, type ButtonHTMLAttributes } from "react";
import { cn } from "../../lib/utils";
const variants = cva("cursor-pointer inline-flex h-12 items-center justify-center gap-2 rounded-xl px-5 text-sm font-semibold transition-all duration-200 active:scale-[.98] disabled:pointer-events-none disabled:opacity-50 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-violet-200", {
  variants: { variant: { primary: "bg-violet-600 text-white shadow-[0_8px_20px_-10px_#6d28d9] hover:bg-violet-700 cursor-pointer", secondary: "cursor-pointer border border-slate-200 bg-white text-slate-900 hover:border-violet-200 hover:bg-violet-50", ghost: "text-slate-600 hover:bg-slate-100" } },
  defaultVariants: { variant: "primary" },
});
type Props = ButtonHTMLAttributes<HTMLButtonElement> & { variant?: "primary" | "secondary" | "ghost"; loading?: boolean; arrow?: boolean };
export const Button = forwardRef<HTMLButtonElement, Props>(function Button({ className, variant = "primary", loading = false, arrow = false, children, disabled, ...props }, ref) {
  return (
    <button ref={ref} disabled={disabled || loading} className={cn(variants({ variant }), className)} {...props}>
      {loading ? <LoaderCircle className="size-4 animate-spin" /> : null}
      {children}
      {arrow && !loading ? <ArrowUpRight className="size-4" /> : null}
    </button>
  );
});
