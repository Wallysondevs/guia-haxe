// O mesmo Chromium e os mesmos workers do editor, sem outro interpretador.
import {spawn} from 'node:child_process';
import {createInterface} from 'node:readline';
import {fileURLToPath} from 'node:url';
let proc,pronto, fila=Promise.resolve(),pender,erro='',fim;
function iniciar(){
 if(proc)return pronto;
 proc=spawn('python3',[fileURLToPath(new URL('./navegador-isolado.py',import.meta.url)),'--motor-stdio'],{stdio:['pipe','pipe','pipe']});
 fim=new Promise(resolve=>proc.once('close',resolve));
 proc.stderr.on('data',b=>{erro=(erro+b.toString()).slice(-2000);});
 const linhas=createInterface({input:proc.stdout});
 pronto=new Promise((resolve,reject)=>{
  proc.once('error',reject);
  fim.then(()=>{const e=Error(erro||'O navegador do laboratório foi encerrado.');reject(e);pender?.reject(e);});
  linhas.on('line',line=>{try{const v=JSON.parse(line);if(v.pronto){resolve();return;}pender?.resolve(v);pender=null;}catch(e){pender?.reject(e);reject(e);}});
 });return pronto;
}
export function rodar(amostra,celular=false){
 const item=fila.then(async()=>{await iniciar();return new Promise((resolve,reject)=>{pender={resolve,reject};proc.stdin.write(JSON.stringify({amostra,celular})+'\n',e=>{if(e){pender=null;reject(e);}});});});
 fila=item.catch(()=>{});return item;
}
export async function fechar(){await fila;if(!proc)return;proc.stdin.end();await fim;proc=null;pronto=null;}
