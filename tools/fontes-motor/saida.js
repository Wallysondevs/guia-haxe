
}catch(err){ self.postMessage({exit:2,erros:String(err&&err.stack||err)});}
};
