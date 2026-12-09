/* Adaptação do hospedeiro do compilador, não do código Haxe do aluno. */
//Provides: guia_input_files
//Requires: caml_string_of_jsstring
function guia_input_files() { var fs=globalThis.guiaEntrada.arquivos, out=[0]; Object.keys(fs).forEach(function(k){out.push([0,caml_string_of_jsstring(k),caml_string_of_jsstring(fs[k])]);}); return out; }

//Provides: guia_compilation_result
//Requires: caml_jsstring_of_string
function guia_compilation_result(exit,js,erros) { globalThis.guiaRemete({exit:exit,js:caml_jsstring_of_string(js),erros:caml_jsstring_of_string(erros)}); return 0; }

//Provides: sys_time
function sys_time(x) { return (globalThis.performance?globalThis.performance.now():Date.now())/1000; }

//Provides: get_full_path
//Requires: caml_make_path, caml_string_of_jsstring
function get_full_path(name) { return caml_string_of_jsstring(caml_make_path(name).join("/")||"/"); }

//Provides: get_real_path
//Requires: get_full_path
function get_real_path(name) { return get_full_path(name); }

//Provides: executable_path
//Requires: caml_string_of_jsstring
function executable_path(name) { return caml_string_of_jsstring("/bin/haxe"); }

//Provides: sys_filetime
function sys_filetime(name) { return 0; }

//Provides: pcre2_ocaml_init
function pcre2_ocaml_init(x) { return 0; }

//Provides: pcre2_config_unicode_stub
function pcre2_config_unicode_stub(x) { return 1; }

//Provides: pcre2_config_newline_stub
function pcre2_config_newline_stub(x) { return 10; }

//Provides: pcre2_config_link_size_stub_bc
function pcre2_config_link_size_stub_bc(x) { return 2; }

//Provides: pcre2_config_match_limit_stub_bc
function pcre2_config_match_limit_stub_bc(x) { return 10000000; }

//Provides: pcre2_config_depth_limit_stub_bc
function pcre2_config_depth_limit_stub_bc(x) { return 1000000; }

//Provides: pcre2_config_stackrecurse_stub
function pcre2_config_stackrecurse_stub(x) { return 0; }

//Provides: integers_unsigned_init
function integers_unsigned_init(x) { return 0; }

//Provides: integers_ushort_size
function integers_ushort_size(x) { return 2; }

//Provides: integers_uint_size
function integers_uint_size(x) { return 4; }

//Provides: integers_size_t_size
function integers_size_t_size(x) { return 4; }

//Provides: integers_ulong_size
function integers_ulong_size(x) { return 4; }

//Provides: integers_ulonglong_size
function integers_ulonglong_size(x) { return 8; }

//Provides: caml_thread_initialize
function caml_thread_initialize(x) { return 0; }

//Provides: caml_thread_cleanup
function caml_thread_cleanup(x) { return 0; }

//Provides: caml_thread_self
function caml_thread_self(x) { return 0; }

//Provides: caml_thread_id
function caml_thread_id(x) { return 0; }

//Provides: caml_mutex_new
function caml_mutex_new(x) { return 0; }

//Provides: caml_mutex_lock
function caml_mutex_lock(x) { return 0; }

//Provides: caml_mutex_unlock
function caml_mutex_unlock(x) { return 0; }

//Provides: caml_mutex_try_lock
function caml_mutex_try_lock(x) { return 1; }

//Provides: caml_condition_new
function caml_condition_new(x) { return 0; }

//Provides: caml_condition_signal
function caml_condition_signal(x) { return 0; }

//Provides: caml_condition_broadcast
function caml_condition_broadcast(x) { return 0; }

//Provides: pcre2_version_stub
//Requires: caml_string_of_jsstring
function pcre2_version_stub(x) { return caml_string_of_jsstring("PCRE2 nativo indisponível no navegador"); }

//Provides: pcre2_compile_stub_bc
//Requires: caml_jsstring_of_string, caml_failwith
function pcre2_compile_stub_bc(flags,tables,pat) { var s=caml_jsstring_of_string(pat); if(s==="\\s+")return 0; caml_failwith("Regex PCRE2 em macro exige o laboratório."); }

//Provides: integers_uint32_of_string
//Requires: caml_jsstring_of_string
function integers_uint32_of_string(a,b) { return Number(caml_jsstring_of_string(a))>>>0; }

//Provides: integers_uint32_of_int
function integers_uint32_of_int(a,b) { return a>>>0; }

//Provides: integers_uint32_of_int32
function integers_uint32_of_int32(a,b) { return a>>>0; }

//Provides: integers_uint32_to_int
function integers_uint32_to_int(a,b) { return a|0; }

//Provides: integers_uint32_to_string
//Requires: caml_string_of_jsstring
function integers_uint32_to_string(a,b) { return caml_string_of_jsstring(String(a>>>0)); }

//Provides: integers_uint32_max
function integers_uint32_max(a,b) { return 4294967295; }

//Provides: integers_uint32_add
function integers_uint32_add(a,b) { return (a+b)>>>0; }

//Provides: integers_uint32_sub
function integers_uint32_sub(a,b) { return (a-b)>>>0; }

//Provides: integers_uint32_mul
function integers_uint32_mul(a,b) { return Math.imul(a,b)>>>0; }

//Provides: integers_uint32_div
function integers_uint32_div(a,b) { return ((a>>>0)/(b>>>0))>>>0; }

//Provides: integers_uint32_rem
function integers_uint32_rem(a,b) { return ((a>>>0)%(b>>>0))>>>0; }

//Provides: integers_uint32_logand
function integers_uint32_logand(a,b) { return (a&b)>>>0; }

//Provides: integers_uint32_logor
function integers_uint32_logor(a,b) { return (a|b)>>>0; }

//Provides: integers_uint32_logxor
function integers_uint32_logxor(a,b) { return (a^b)>>>0; }

//Provides: integers_uint32_shift_left
function integers_uint32_shift_left(a,b) { return (a<<b)>>>0; }

//Provides: integers_uint32_shift_right
function integers_uint32_shift_right(a,b) { return a>>>b; }

//Provides: integers_int32_of_uint32
function integers_int32_of_uint32(x) { return x|0; }

//Provides: integers_uint64_of_string
//Requires: caml_int64_of_string
function integers_uint64_of_string(x) { return caml_int64_of_string(x); }

//Provides: integers_uint64_max
//Requires: caml_int64_of_int32
function integers_uint64_max(x) { return caml_int64_of_int32(-1); }

//Provides: integers_uint64_of_int
//Requires: caml_int64_of_int32
function integers_uint64_of_int(x) { return caml_int64_of_int32(x); }

//Provides: integers_uint64_of_int64
function integers_uint64_of_int64(x) { return x; }

//Provides: integers_int64_of_uint64
function integers_int64_of_uint64(x) { return x; }

//Provides: stub_sha1_init
function stub_sha1_init(x) { return []; }

//Provides: stub_sha1_update
//Requires: caml_jsbytes_of_string
function stub_sha1_update(ctx,s,o,n) { ctx.push(caml_jsbytes_of_string(s).slice(o,o+n));return 0; }

//Provides: stub_sha1_finalize
function stub_sha1_finalize(ctx) { var s=ctx.join(""), a=[],w=new Int32Array(80), i,j;for(i=0;i<s.length;i++)a.push(s.charCodeAt(i)&255);a.push(128);while(a.length%64!==56)a.push(0);var hi=Math.floor(s.length/536870912),lo=(s.length*8)>>>0;for(i=3;i>=0;i--)a.push((hi>>>(i*8))&255);for(i=3;i>=0;i--)a.push((lo>>>(i*8))&255);var h=[0x67452301,0xefcdab89,0x98badcfe,0x10325476,0xc3d2e1f0];function rol(x,r){return (x<<r)|(x>>>(32-r));}for(var k=0;k<a.length;k+=64){for(i=0;i<16;i++)w[i]=(a[k+4*i]<<24)|(a[k+4*i+1]<<16)|(a[k+4*i+2]<<8)|a[k+4*i+3];for(;i<80;i++)w[i]=rol(w[i-3]^w[i-8]^w[i-14]^w[i-16],1);var aa=h[0],bb=h[1],cc=h[2],dd=h[3],ee=h[4];for(i=0;i<80;i++){var t=(rol(aa,5)+(i<20?((bb&cc)|(~bb&dd)):i<40?(bb^cc^dd):i<60?((bb&cc)|(bb&dd)|(cc&dd)):(bb^cc^dd))+ee+w[i]+(i<20?0x5a827999:i<40?0x6ed9eba1:i<60?0x8f1bbcdc:0xca62c1d6))|0;ee=dd;dd=cc;cc=rol(bb,30);bb=aa;aa=t;}var q=[aa,bb,cc,dd,ee];for(j=0;j<5;j++)h[j]=(h[j]+q[j])|0;}var bin="";for(j=0;j<5;j++)for(i=3;i>=0;i--)bin+=String.fromCharCode((h[j]>>>(8*i))&255);return bin; }

//Provides: stub_sha1_to_bin
//Requires: caml_string_of_jsbytes
function stub_sha1_to_bin(s) { return caml_string_of_jsbytes(s); }

//Provides: stub_sha1_to_hex
//Requires: caml_string_of_jsbytes
function stub_sha1_to_hex(s) { var r="";for(var i=0;i<s.length;i++)r+=("0"+s.charCodeAt(i).toString(16)).slice(-2);return caml_string_of_jsbytes(r); }

//Provides: unix_getcwd
//Requires: caml_sys_getcwd
function unix_getcwd(x) { return caml_sys_getcwd(x); }

//Provides: unix_chdir
//Requires: caml_sys_chdir
function unix_chdir(s) { return caml_sys_chdir(s); }

//Provides: unix_environment
function unix_environment(x) { return [0]; }

//Provides: unix_gethostname
//Requires: caml_string_of_jsbytes
function unix_gethostname(x) { return caml_string_of_jsbytes("navegador"); }

