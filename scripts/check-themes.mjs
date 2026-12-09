import { readFileSync } from "node:fs";

const fivebees = readFileSync(new URL("../src/themes/fivebees.css", import.meta.url), "utf8");
const honey = readFileSync(new URL("../src/themes/honey.css", import.meta.url), "utf8");
const solver = readFileSync(new URL("../src/themes/solver.css", import.meta.url), "utf8");
const palettes = readFileSync(new URL("../src/tokens/palettes.ts", import.meta.url), "utf8");

const semantic = [
  "--bg:",
  "--fg:",
  "--accent:",
  "--raised:",
  "--sub:",
  "--ctl:",
  "--div:",
  "--danger:",
  "--radius-base:",
  "--font-sans:",
  "--tile-border:",
  "--background:",
  "--primary:",
];

function assertIncludes(file, name, needles) {
  for (const needle of needles) {
    if (!file.includes(needle)) {
      throw new Error(`${name} nie zawiera ${needle}`);
    }
  }
}

for (const [name, file] of [
  ["fivebees", fivebees],
  ["honey", honey],
  ["solver", solver],
]) {
  assertIncludes(file, name, semantic);
}

assertIncludes(fivebees, "fivebees", [
  "#fdfcf9",
  "#232526",
  "#db1a7a",
  "#d8e710",
  "--radius-base: 0",
  "Funnel Display",
]);

if (!fivebees.includes('[data-mode="dark"]')) {
  throw new Error("fivebees nie ma wariantu ciemnego");
}

const honeyBlock = palettes.split('name: "honey"')[1].split('name: "solver"')[0];
const solverBlock = palettes.split('name: "solver"')[1];
const honeyHex = [...honeyBlock.matchAll(/#[0-9a-fA-F]{6}/g)].map((match) => match[0].toLowerCase());
const solverHex = [...solverBlock.matchAll(/#[0-9a-fA-F]{6}/g)].map((match) => match[0].toLowerCase());

for (const hex of honeyHex) {
  if (!honey.toLowerCase().includes(hex)) throw new Error(`honey.css gubi kolor z palettes.ts: ${hex}`);
}
for (const hex of solverHex) {
  if (!solver.toLowerCase().includes(hex)) throw new Error(`solver.css gubi kolor z palettes.ts: ${hex}`);
}

if (solver.toLowerCase().includes("#4101f6")) {
  throw new Error("solver.css zawiera kolor spoza palettes.ts");
}
if (honey.toLowerCase().includes("#db1a7a") || solver.toLowerCase().includes("#db1a7a")) {
  throw new Error("kolor motywu fivebees wpadł do honey albo solver");
}

console.log("motywy: warstwy i kolory zgodne ze źródłem");
