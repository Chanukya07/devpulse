// Colors follow the widely used GitHub linguist palette.
const COLORS: Record<string, string> = {
  JavaScript: "#f1e05a",
  TypeScript: "#3178c6",
  Python: "#3572A5",
  Java: "#b07219",
  "C++": "#f34b7d",
  C: "#555555",
  "C#": "#178600",
  Go: "#00ADD8",
  Rust: "#dea584",
  Ruby: "#701516",
  PHP: "#4F5D95",
  Swift: "#F05138",
  Kotlin: "#A97BFF",
  Dart: "#00B4AB",
  Scala: "#c22d40",
  Shell: "#89e051",
  HTML: "#e34c26",
  CSS: "#563d7c",
  SCSS: "#c6538c",
  Vue: "#41b883",
  Svelte: "#ff3e00",
  "Jupyter Notebook": "#DA5B0B",
  R: "#198CE7",
  Lua: "#000080",
  Perl: "#0298c3",
  Haskell: "#5e5086",
  Elixir: "#6e4a7e",
  Clojure: "#db5855",
  "Objective-C": "#438eff",
  Dockerfile: "#384d54",
  Nix: "#7e7eff",
  Zig: "#ec915c",
  Solidity: "#AA6746",
  MDX: "#fcb32c",
  Astro: "#ff5a03",
  "Vim Script": "#199f4b",
  "Emacs Lisp": "#c065db",
  Julia: "#a270ba",
  Assembly: "#6E4C13",
  PowerShell: "#012456",
  Makefile: "#427819",
  TeX: "#3D6117",
  OCaml: "#ef7a08",
  Erlang: "#B83998",
  Groovy: "#4298b8",
  Other: "#8b949e",
};

const FALLBACK = ["#6366f1", "#14b8a6", "#f59e0b", "#ec4899", "#84cc16", "#06b6d4", "#a855f7", "#ef4444"];

export function languageColor(name: string | null | undefined): string {
  if (!name) return COLORS.Other;
  if (COLORS[name]) return COLORS[name];
  let hash = 0;
  for (const ch of name) hash = (hash * 31 + ch.charCodeAt(0)) >>> 0;
  return FALLBACK[hash % FALLBACK.length];
}
