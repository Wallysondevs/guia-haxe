"""Extrai caixas de missão do HTML, respeitando aninhamento e entidades."""
import json, sys
from html.parser import HTMLParser
class Page(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.boxes=[]; self.depth=0; self.box=None; self.pre=None
    def handle_starttag(self, tag, attrs):
        a=dict(attrs); c=(a.get('class') or '').split()
        if tag=='div' and self.box is None and 'tryhaxe' in c:
            self.box={'goal':a.get('data-goal'), 'stdin':a.get('data-stdin','').replace('\\n','\n'),'script':{},'solucao':{}}
            self.depth=1; return
        if self.box is None: return
        if tag=='div': self.depth+=1
        if tag=='pre' and ('script' in c or 'solucao' in c):
            kind='solucao' if 'solucao' in c else 'script'; name=a.get('data-file','Main.hx')
            if name in self.box[kind]: raise ValueError('nome de arquivo repetido: '+name)
            self.pre=(kind,name); self.box[kind][name]=''
    def handle_data(self, data):
        if self.pre:
            k,n=self.pre; self.box[k][n]+=data
    def handle_endtag(self, tag):
        if self.box is None: return
        if tag=='pre': self.pre=None
        elif tag=='div':
            self.depth-=1
            if self.depth==0:
                self.boxes.append(self.box); self.box=None; self.pre=None
p=Page(); p.feed(sys.stdin.read()); p.close()
if p.box is not None: raise ValueError('caixa .tryhaxe não fechada')
print(json.dumps(p.boxes,ensure_ascii=False))
