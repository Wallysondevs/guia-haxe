"use strict";
// Backend de referência: Haxe real. Não invoca shell a partir dos dados da missão.
const fs = require("node:fs"), os = require("node:os"), path = require("node:path");
const { spawnSync } = require("node:child_process");
const LAB = process.env.HAXE_LAB || path.join(os.homedir(), "guia-haxe-lab");
const helper = path.join(__dirname, "lab-isolado.py");
function rodar(amostra) {
  const arquivos = amostra.arquivos ?? {"Main.hx": amostra.codigo};
  if (!Object.hasOwn(arquivos, "Main.hx")) throw Error("a missão exige Main.hx");
  const entries = Object.entries(arquivos);
  if (entries.length > 16 || entries.some(([n,c]) => !/^(?:[a-z][a-zA-Z0-9_]*\/)*[A-Z][a-zA-Z0-9_]*\.hx$/.test(n) || typeof c !== "string" || c.length > 100000)) throw Error("arquivo inválido");
  const temp = path.join(LAB, "tmp");
  fs.mkdirSync(temp, {recursive:true});
  const pasta = fs.mkdtempSync(path.join(temp, "missao-"));
  for (const [n,c] of entries) {
    const destino=path.join(pasta,n); fs.mkdirSync(path.dirname(destino),{recursive:true}); fs.writeFileSync(destino,c,{flag:"wx"});
  }
  const r = spawnSync("python3", [helper, pasta, "haxe", "-main", "Main", "--interp"], {
    encoding: "utf8", input: amostra.stdin || "", timeout: 95000, maxBuffer:1048576
  });
  if (r.error || r.signal) throw Error("laboratório interrompido: "+(r.error?.message||r.signal));
  return {saida:r.stdout.replace(/\r\n/g,"\n"), erros:r.stderr.replace(/\r\n/g,"\n"), exit:r.status};
}
module.exports={rodar};
if (require.main===module) {
  const input=JSON.parse(fs.readFileSync(0,"utf8")); console.log(JSON.stringify(rodar(input)));
}
