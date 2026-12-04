// Compila os compêndios (JSON em src/packs → LevelDB em packs) ou faz o caminho inverso.
//   npm run pack    → gera packs/<nome> a partir de src/packs/<nome>
//   npm run unpack  → depois de editar no Foundry, traz as mudanças de volta para src/packs
// Feche o Foundry antes de rodar: o banco fica travado enquanto o mundo está aberto.
import { compilePack, extractPack } from "@foundryvtt/foundryvtt-cli";
import { readFileSync } from "node:fs";

const modo = process.argv[2];
const sistema = JSON.parse(readFileSync("system.json", "utf8"));

for (const pack of sistema.packs ?? []) {
  const fonte = `src/packs/${pack.name}`;
  if (modo === "pack") {
    await compilePack(fonte, pack.path, { log: true, recursive: true });
  } else if (modo === "unpack") {
    await extractPack(pack.path, fonte, { log: true, clean: true });
  } else {
    console.error("Use: node tools/compendios.mjs pack|unpack");
    process.exit(1);
  }
}
