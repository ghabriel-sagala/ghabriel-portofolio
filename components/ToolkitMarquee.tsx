"use client";

import { useState } from "react";
import type { ComponentType, SVGProps } from "react";
import {
  CppIcon,
  ExcelIcon,
  FigmaIcon,
  GitHubIcon,
  GitIcon,
  JavaIcon,
  JavaScriptIcon,
  LaravelIcon,
  MySqlIcon,
  NextJsIcon,
  NodeJsIcon,
  PythonIcon,
  ReactIcon,
  TailwindIcon,
  TypeScriptIcon,
  VsCodeIcon,
} from "./ToolIcons";

interface Tool {
  name: string;
  Icon: ComponentType<SVGProps<SVGSVGElement>>;
}

const TOP_TRACK: Tool[] = [
  { name: "Figma", Icon: FigmaIcon },
  { name: "VS Code", Icon: VsCodeIcon },
  { name: "C++", Icon: CppIcon },
  { name: "JavaScript", Icon: JavaScriptIcon },
  { name: "Python", Icon: PythonIcon },
  { name: "Java", Icon: JavaIcon },
  { name: "Excel", Icon: ExcelIcon },
  { name: "Git", Icon: GitIcon },
];

const BOTTOM_TRACK: Tool[] = [
  { name: "Laravel", Icon: LaravelIcon },
  { name: "Next.js", Icon: NextJsIcon },
  { name: "React", Icon: ReactIcon },
  { name: "TypeScript", Icon: TypeScriptIcon },
  { name: "MySQL", Icon: MySqlIcon },
  { name: "Node.js", Icon: NodeJsIcon },
  { name: "Tailwind CSS", Icon: TailwindIcon },
  { name: "GitHub", Icon: GitHubIcon },
];

function ToolRow({ tools, direction }: { tools: Tool[]; direction: "left" | "right" }) {
  return (
    <div className="toolkit-row toolkit-mask overflow-hidden">
      <div className={`toolkit-track-${direction} flex items-center`}>
        {[false, true].map((isDuplicate) => (
          <ul
            key={isDuplicate ? "duplicate" : "primary"}
            aria-hidden={isDuplicate || undefined}
            className="flex shrink-0 items-center gap-8 pr-8 sm:gap-12 sm:pr-12"
          >
            {tools.map(({ name, Icon }) => (
              <li
                key={name}
                className="toolkit-float flex shrink-0 items-center gap-3 py-3 text-sm text-ink sm:text-base"
              >
                <Icon
                  aria-hidden="true"
                  className="h-11 w-11 shrink-0"
                  focusable="false"
                />
                <span>{name}</span>
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}

export default function ToolkitMarquee() {
  const [isPaused, setIsPaused] = useState(false);

  return (
    <section
      id="toolkit"
      data-paused={isPaused ? "true" : undefined}
      className="toolkit-section relative isolate overflow-hidden bg-obsidian-2 py-20 sm:py-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(16, 185, 129, 0.1) 1px, transparent 1px), linear-gradient(to bottom, rgba(16, 185, 129, 0.1) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      />
      <div className="shell relative z-10">
        <p className="label text-emerald-bright">02 / TOOLKIT</p>
        <h2 className="mt-2 display text-3xl tracking-tight text-ink sm:text-4xl">
          Tools I Use
        </h2>
        <p className="mt-3 text-sm tracking-wide text-ink-muted sm:text-base">
          The stack behind the screen — moving across dual glass tracks.
        </p>
        <button
          type="button"
          aria-label={isPaused ? "Resume toolkit motion" : "Pause toolkit motion"}
          aria-pressed={isPaused}
          onClick={() => setIsPaused((paused) => !paused)}
          className="toolkit-motion-toggle mt-5 min-h-11 rounded-md border border-emerald px-4 py-2 text-sm text-ink-muted transition-colors hover:border-emerald-bright hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald motion-safe:active:scale-[0.98]"
        >
          {isPaused ? "Resume motion" : "Pause motion"}
        </button>
      </div>
      <div className="relative z-10 mt-10 grid gap-3 sm:mt-12 sm:gap-5">
        <ToolRow tools={TOP_TRACK} direction="left" />
        <ToolRow tools={BOTTOM_TRACK} direction="right" />
      </div>
    </section>
  );
}
