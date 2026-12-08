import { siAngular, siCss, siDocker, siEslint, siGit, siHtml5, siJavascript, siNextdotjs, siNodedotjs, siNpm, siReact, siTailwindcss, siTypescript, siVuedotjs } from "simple-icons";

const tools = [
  [siNextdotjs, "#302031"],
  [siReact, "#167b95"],
  [siTypescript, "#2b6099"],
  [siTailwindcss, "#168293"],
  [siNodedotjs, "#487640"],
  [siJavascript, "#8d5e0e"],
  [siHtml5, "#ae4c36"],
  [siCss, "#734ba0"],
  [siGit, "#ba543c"],
  [siNpm, "#a63f45"],
  [siEslint, "#6450a2"],
  [siDocker, "#236b9e"],
  [siAngular, "#a92865"],
  [siReact, "#167b95", "React Native"],
  [siVuedotjs, "#267453"],
] as const;

export default function TechShowcase() {
  return (
    <ul className="tech-showcase" aria-label="Technologies">
      {tools.map(([tool, color, name = tool.title], index) => (
        <li key={name}>
          <span className="tech-emblem" style={{ color }}>
            <svg viewBox="0 0 24 24" aria-hidden="true" style={{ animationDelay: `${index * -0.32}s` }}>
              <path fill="currentColor" d={tool.path} />
            </svg>
          </span>
          <span>{name}</span>
        </li>
      ))}
    </ul>
  );
}
