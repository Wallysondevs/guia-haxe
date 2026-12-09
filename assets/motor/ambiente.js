// O documento hospedeiro nunca injeta o código do aluno em seu próprio contexto.
// A moldura de origem opaca só constrói workers Blob, sem DOM da página e sem rede.
function moldura() {
  window.addEventListener('message', function receber(e) {
    if (e.source !== parent || e.data !== 'guia-iniciar' || !e.ports[0]) return;
    window.removeEventListener('message', receber);
    const canal = e.ports[0];
    canal.onmessage = (ev) => {
      const { fonte, entrada, canalPrivado } = ev.data;
      const url = URL.createObjectURL(new Blob([fonte], {type:'text/javascript'}));
      const worker = new Worker(url);
      let encerrado = false;
      function retornar(valor) {
        if (encerrado) return;
        encerrado = true;
        worker.terminate();
        URL.revokeObjectURL(url);
        canal.postMessage(valor);
      }
      const resposta = canalPrivado ? new MessageChannel() : null;
      if (resposta) resposta.port1.onmessage = ev => { resposta.port1.close(); retornar(ev.data); };
      else worker.onmessage = msg => retornar(msg.data);
      worker.onmessageerror = () => retornar({exit:2,erros:'Resposta inválida do worker.'});
      worker.onerror = err => {
        err.preventDefault(); retornar({exit:2,erros:String(err.error?.stack || err.message || 'Erro no worker.')+' ('+err.lineno+':'+err.colno+')'});
      };
      if (resposta) worker.postMessage(entrada,[resposta.port2]); else worker.postMessage(entrada);
    };
    canal.start();
  });
}
// Uma moldura e um worker novos por compilação e também por execução.
export function isolado(fonte, entrada, limite = 15000, canalPrivado = false) {
  return new Promise((resolve) => {
    const frame = document.createElement('iframe');
    frame.hidden = true;
    frame.setAttribute('title','Ambiente isolado da aula');
    frame.setAttribute('sandbox','allow-scripts');
    frame.setAttribute('referrerpolicy','no-referrer');
    const canal = new MessageChannel();
    let encerrado = false;
    function fim(v) {
      if (encerrado) return;
      encerrado = true;
      clearTimeout(timer);
      canal.port1.close();
      frame.remove();
      resolve(v);
    }
    const timer = setTimeout(()=>fim({exit:124,erros:'Tempo limite atingido. Verifique a condição dos laços.'}),limite);
    canal.port1.onmessage = ev => fim(ev.data);
    canal.port1.onmessageerror = () => fim({exit:2,erros:'Não foi possível ler a resposta.'});
    const nonce = Array.from(crypto.getRandomValues(new Uint8Array(16)), n=>n.toString(16).padStart(2,'0')).join('');
    const politica = "default-src 'none'; connect-src 'none'; img-src 'none'; media-src 'none'; object-src 'none'; frame-src 'none'; form-action 'none'; base-uri 'none'; worker-src blob:; script-src 'nonce-"+nonce+"' blob:";
    frame.srcdoc='<!doctype html><meta http-equiv="Content-Security-Policy" content="'+politica+'"><script nonce="'+nonce+'">('+moldura.toString()+')();<\/script>';
    frame.onload=()=>{ if(encerrado)return; frame.contentWindow.postMessage('guia-iniciar','*',[canal.port2]); canal.port1.postMessage({fonte,entrada,canalPrivado}); };
    frame.onerror=()=>fim({exit:2,erros:'A moldura isolada não abriu.'});
    document.body.append(frame);
  });
}
