import { cva } from "class-variance-authority";

export const buttonVariants = cva(
  "inline-flex items-center justify-center gap-3 rounded-full px-6 py-4 text-base font-semibold transition-colors focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-slate-900 dark:focus-visible:outline-brand",
  {
    variants: {
      variant: {
        default: "bg-brand text-brand-foreground hover:bg-brand-hover",
        secondary: "bg-white text-[#102947] hover:bg-blue-50",
      },
    },
    defaultVariants: { variant: "default" },
  },
);
