"""Extrai a prosa e os terminais da área editorial, sem depender de um navegador."""
import json
import re
import sys
import unicodedata
from html.parser import HTMLParser

# Letras Unicode; hífen e apóstrofo internos unem uma palavra. Números isolados não contam.
PALAVRA = re.compile(r"[^\W\d_]+(?:[-'’][^\W\d_]+)*", re.UNICODE)
VAZIAS = set("area base br col embed hr img input link meta param source track wbr".split())
BLOCOS = set("address article aside blockquote br caption dd details div dl dt fieldset figure figcaption h1 h2 h3 h4 h5 h6 hr label li main ol p section summary table tbody td th thead tr ul".split())
IGNORAR = set("button code footer kbd nav noscript pre samp script style svg template textarea".split())
CHROME = set("sidebar topbar site-footer pager eyebrow selo nivel-tabs sidebar-filter copy-btn".split())

class Conteudo(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.pilha = []
        self.trechos = []
        self.terminais = 0

    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        classes = (a.get("class") or "").split()
        pai = self.pilha[-1] if self.pilha else ("", False, False)
        dentro = pai[1] or tag == "main" or "content" in classes
        no_chrome = (bool(CHROME.intersection(classes)) or a.get("id") == "sidebar"
                     or a.get("role") in ("navigation", "banner", "contentinfo")
                     or "hidden" in a or a.get("aria-hidden") == "true")
        oculto = pai[2] or no_chrome
        if dentro and not oculto and tag == "pre" and "term" in classes:
            self.terminais += 1
        ignorado = oculto or tag in IGNORAR
        if dentro and (tag in BLOCOS or ignorado != pai[2]):
            self.trechos.append(" ")
        if tag not in VAZIAS:
            self.pilha.append((tag, dentro, ignorado))

    def handle_startendtag(self, tag, attrs):
        self.handle_starttag(tag, attrs)
        if tag not in VAZIAS:
            self.handle_endtag(tag)

    def handle_endtag(self, tag):
        for i in range(len(self.pilha) - 1, -1, -1):
            if self.pilha[i][0] == tag:
                _, dentro, ignorado = self.pilha[i]
                del self.pilha[i:]
                if dentro and (tag in BLOCOS or ignorado):
                    self.trechos.append(" ")
                break

    def handle_data(self, texto):
        if self.pilha and self.pilha[-1][1] and not self.pilha[-1][2]:
            self.trechos.append(texto)

def medir(html):
    p = Conteudo()
    p.feed(html)
    p.close()
    prosa = unicodedata.normalize("NFC", "".join(p.trechos))
    return {"palavras": len(PALAVRA.findall(prosa)), "terminais": p.terminais}

if __name__ == "__main__":
    print(json.dumps(medir(sys.stdin.read())))
