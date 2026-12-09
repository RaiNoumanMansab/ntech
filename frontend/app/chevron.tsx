const rotations = {
  right: "rotate-45",
  left: "-rotate-135",
  up: "-rotate-45",
  "up-right": "rotate-0",
} as const;

export default function Chevron({ direction = "right" }: { direction?: keyof typeof rotations }) {
  return (
    <span className="inline-grid size-3 shrink-0 place-items-center self-center align-middle" aria-hidden="true">
      <span className={`size-1.5 border-t-2 border-r-2 ${rotations[direction]}`} />
    </span>
  );
}
