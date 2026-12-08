import { siAngular, siCss, siDocker, siEslint, siGit, siHtml5, siJavascript, siNextdotjs, siNodedotjs, siNpm, siReact, siTailwindcss, siTypescript, siVuedotjs } from "simple-icons";

const tools = [
  [siNextdotjs, "#f7e9dd"],
  [siReact, "#79d9ef"],
  [siTypescript, "#82b7ef"],
  [siTailwindcss, "#74dbe6"],
  [siNodedotjs, "#a9d291"],
  [siJavascript, "#f3d577"],
  [siHtml5, "#f7a38c"],
  [siCss, "#c3a5ef"],
  [siGit, "#f89d83"],
  [siNpm, "#f5919b"],
  [siEslint, "#b5a3ef"],
  [siDocker, "#79bcf3"],
  [siAngular, "#ff8aab"],
  [siReact, "#79d9ef", "React Native"],
  [siVuedotjs, "#84d5af"],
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
