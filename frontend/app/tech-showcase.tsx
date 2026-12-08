import { siAngular, siCss, siDocker, siEslint, siGit, siHtml5, siJavascript, siNextdotjs, siNodedotjs, siNpm, siReact, siTailwindcss, siTypescript, siVuedotjs } from "simple-icons";

const tools = [
  [siNextdotjs, "text-[#302031]", "[animation-delay:0ms]"],
  [siReact, "text-[#167b95]", "[animation-delay:-320ms]"],
  [siTypescript, "text-[#2b6099]", "[animation-delay:-640ms]"],
  [siTailwindcss, "text-[#168293]", "[animation-delay:-960ms]"],
  [siNodedotjs, "text-[#487640]", "[animation-delay:-1280ms]"],
  [siJavascript, "text-[#8d5e0e]", "[animation-delay:-1600ms]"],
  [siHtml5, "text-[#ae4c36]", "[animation-delay:-1920ms]"],
  [siCss, "text-[#734ba0]", "[animation-delay:-2240ms]"],
  [siGit, "text-[#ba543c]", "[animation-delay:-2560ms]"],
  [siNpm, "text-[#a63f45]", "[animation-delay:-2880ms]"],
  [siEslint, "text-[#6450a2]", "[animation-delay:-3200ms]"],
  [siDocker, "text-[#236b9e]", "[animation-delay:-3520ms]"],
  [siAngular, "text-[#a92865]", "[animation-delay:-3840ms]"],
  [siReact, "text-[#167b95]", "[animation-delay:-4160ms]", "React Native"],
  [siVuedotjs, "text-[#267453]", "[animation-delay:-4480ms]"],
] as const;

export default function TechShowcase() {
  return (
    <ul className="tech-showcase" aria-label="Technologies">
      {tools.map(([tool, color, animationDelay, name = tool.title]) => (
        <li key={name}>
          <span className={`tech-emblem ${color}`}>
            <svg viewBox="0 0 24 24" aria-hidden="true" className={animationDelay}>
              <path fill="currentColor" d={tool.path} />
            </svg>
          </span>
          <span>{name}</span>
        </li>
      ))}
    </ul>
  );
}
