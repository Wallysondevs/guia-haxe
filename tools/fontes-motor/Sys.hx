// Complemento do alvo JavaScript do guia. Nenhum destes métodos cria um processo.
class Sys {
  static var entrada:haxe.io.Input;
  static var saida:haxe.io.Output;
  static var erros:haxe.io.Output;
  public static function print(v:Dynamic):Void js.Syntax.code("self.__guiaEscreve({0})", Std.string(v));
  public static function println(v:Dynamic):Void print(Std.string(v) + "\n");
  public static function stdin():haxe.io.Input {
    if (entrada == null) entrada = new haxe.io.StringInput(js.Syntax.code("self.__guiaEntrada"));
    return entrada;
  }
  public static function stdout():haxe.io.Output {
    if (saida == null) saida = new SaidaGuia(false);
    return saida;
  }
  public static function stderr():haxe.io.Output {
    if (erros == null) erros = new SaidaGuia(true);
    return erros;
  }
  public static function args():Array<String> return [];
  public static function time():Float return js.lib.Date.now() / 1000;
  public static function cpuTime():Float return js.Syntax.code("performance.now()/1000");
  public static function exit(codigo:Int):Void js.Syntax.code("self.__guiaSair({0})", codigo);
}
private class SaidaGuia extends haxe.io.Output {
  final erro:Bool;
  public function new(erro:Bool) this.erro = erro;
  function emitir(texto:String):Void {
    if (erro) js.Syntax.code("self.__guiaErro({0})", texto); else Sys.print(texto);
  }
  override public function writeByte(c:Int):Void emitir(String.fromCharCode(c & 255));
  override public function writeBytes(b:haxe.io.Bytes, pos:Int, len:Int):Int {
    if (pos < 0 || len < 0 || pos > b.length-len) throw haxe.io.Error.OutsideBounds;
    emitir(b.getString(pos,len)); return len;
  }
}
