import Link from "next/link";
import { cn } from "@/lib/utils";

const CustomLogoIcon = ({ className }: { className?: string }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={cn("h-8 w-8", className)}
  >
    <path
      d="M12.83 20.99a1.67 1.67 0 0 1-1.66 0L4.6 16.17a4.3 4.3 0 0 1-2.26-3.77V8.58a4.88 4.88 0 0 1 2.5-4.29l6.57-3.79a1.67 1.67 0 0 1 1.66 0l6.57 3.79a4.88 4.88 0 0 1 2.5 4.29v4.02a4.3 4.3 0 0 1-2.26 3.77Z"
      fill="hsl(var(--accent))"
      stroke="none"
    />
    <path
      d="m8 12.5 2.5 2.5L16 10"
      stroke="hsl(var(--primary))"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);


const HeartCheckIcon = ({ className }: { className?: string }) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="28"
      height="28"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={cn("h-7 w-7", className)}
    >
      <path d="M20.42 4.58a5.4 5.4 0 0 0-7.65 0l-.77.77-.77-.77a5.4 5.4 0 0 0-7.65 7.65l.77.77 7.65 7.65 7.65-7.65.77-.77a5.4 5.4 0 0 0 0-7.65z" 
        fill="hsl(var(--accent))"
        stroke="none"
      />
      <path d="m15 10-4.5 4.5L8 12" 
        stroke="hsl(var(--primary))"
        strokeWidth="2.5"
        className="text-primary"
      />
    </svg>
);

const NewLogoIcon = ({ className }: { className?: string }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    className={cn("h-8 w-8", className)}
  >
    <path
      d="M12.02 5.86c-1.8-1.8-4.72-1.8-6.52 0-1.8 1.8-1.8 4.72 0 6.52l6.52 6.52 6.52-6.52c1.8-1.8 1.8-4.72 0-6.52-1.8-1.8-4.72-1.8-6.52 0l-.02.02-.02-.02z"
      fill="hsl(var(--accent))"
      stroke="none"
    />
    <path
      d="M7.5 12.5l3 3 6-6"
      stroke="hsl(var(--primary))"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      fill="none"
    />
  </svg>
);



export const Logo = () => {
  return (
    <Link href="/" className="flex items-center gap-2" prefetch={false}>
      <NewLogoIcon />
      <span className="text-lg font-semibold font-headline">
        ViverBemMelhor
      </span>
    </Link>
  );
};
