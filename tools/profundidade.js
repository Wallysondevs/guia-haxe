"use strict";
// Aviso editorial, nunca validação de execução. A leitura da fonte HTML dá
// a mesma medida ao testador de missões e às duas larguras do navegador.
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const {spawnSync} = require("node:child_process");
const ROOT = path.resolve(__dirname, "..");
let niveis;
function curriculo() {
  if (!niveis) {
    const fonte = fs.readFileSync(path.join(ROOT, "assets/site.js"), "utf8");
    const fim = fonte.search(/\n\s*\(function\s*\(\s*\)\s*\{/);
    if (fim < 0) throw Error("catálogo não encontrado");
    const contexto = {};
    vm.runInNewContext(fonte.slice(0, fim), contexto, {timeout: 500});
    if (!Array.isArray(contexto.NIVEIS)) throw Error("catálogo inválido");
    niveis = contexto.NIVEIS;
  }
  return niveis;
}
function regular(arquivo, mapa = curriculo()) {
  if (arquivo === "index.html") return false;
  return mapa.some(n => ["n1", "n2", "n3"].includes(n.id)
    && n.grupos.some(g => g.itens.some(([nome]) => nome === arquivo)));
}
function medir(html) {
  const p = spawnSync("python3", [path.join(__dirname, "contar-prosa.py")], {
    input: html, encoding: "utf8", timeout: 10000, maxBuffer: 1024 * 1024
  });
  if (p.error || p.status !== 0) throw Error("não foi possível medir o HTML");
  return JSON.parse(p.stdout);
}
function aviso(arquivo, {palavras, terminais}) {
  if (palavras >= 2200 && terminais >= 8) return "";
  return "[AVISO editorial] " + arquivo + ": " + palavras + " palavras de prosa; "
    + terminais + " pre.term (aviso abaixo de 2.200 palavras ou 8 terminais).";
}
function avisar(arquivo, html, informar = console.warn) {
  try {
    if (!regular(arquivo)) return;
    const msg = aviso(arquivo, medir(html));
    if (msg) informar(msg);
  } catch (_) {
    informar("[AVISO editorial] Não foi possível medir " + arquivo + "; os testes continuam.");
  }
}
module.exports = {regular, medir, aviso, avisar};
