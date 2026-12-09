import Chevron from "./chevron";

export default function CardAction({ label, className = "" }: { label: string; className?: string }) {
  return (
    <span className={`button mt-auto min-h-[30px] gap-1.5 self-start px-3 py-0.5 text-[.82rem] pointer-coarse:min-h-[38px] pointer-fine:opacity-0 pointer-fine:group-hover:opacity-100 pointer-fine:group-focus-visible:opacity-100 motion-safe:transition-[opacity,background-color] ${className}`}>
      {label}
      <Chevron />
    </span>
  );
}
