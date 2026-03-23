import React, { useState } from 'react';
import { Shield, Smartphone, Code, Copy, Check, Lock, Terminal, ShieldAlert, Zap, Activity, LockKeyhole, XCircle, Gamepad2, Type } from 'lucide-react';

export default function App() {
  const [targetHwid, setTargetHwid] = useState('');
  const [gameVersion, setGameVersion] = useState('1.122.25');
  const [headlineName, setHeadlineName] = useState('REPLAY COPIADO HEADLINE CHE');
  const [generatedScript, setGeneratedScript] = useState('');
  const [copied, setCopied] = useState(false);

  // Função matemática para esconder o HWID no código
  const getOffset = (key) => {
    let sum = 0;
    for (let i = 0; i < key.length; i++) sum += key.charCodeAt(i);
    return (sum % 40) + 5; 
  };

  const generateSecureScript = () => {
    if (!targetHwid || !gameVersion || !headlineName) return;

    // Lógica do sincronizador usando as variáveis customizáveis
    const coreLogic = `SRC="/sdcard/Android/data/com.dts.freefiremax/files/MReplays"; DST="/sdcard/Android/data/com.dts.freefireth/files/MReplays"; VERSION="${gameVersion}"; MARKER="$DST/.transfer_interna"; [ -d "$SRC" ] && mkdir -p "$DST" && touch "$MARKER" && RECENT_BIN=$(ls -t "$SRC"/*.bin 2>/dev/null | head -1) && RECENT_JSON=$(ls -t "$SRC"/*.json 2>/dev/null | head -1) && [ -n "$RECENT_BIN" ] && cp -f "$RECENT_BIN" "$DST/" && cp -f "$RECENT_JSON" "$DST/" && BIN_NAME=$(basename "$RECENT_BIN") && JSON_NAME=$(basename "$RECENT_JSON") && chmod 666 "$DST/$BIN_NAME" "$DST/$JSON_NAME" && sed -i "s/\\"[Vv]ersion\\":\\"[^\\"]*\\"/\\"Version\\":\\"${gameVersion}\\"/g" "$DST/$JSON_NAME" && touch -r "$RECENT_BIN" "$DST/$BIN_NAME" && touch -r "$RECENT_JSON" "$DST/$JSON_NAME" && rm -f "$MARKER" && echo "=======================================" && echo "      ${headlineName.toUpperCase()}      " && echo "======================================="`.trim();

    const alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=";
    const offset = getOffset(targetHwid);
    const shiftedAlphabet = alphabet.split('').map((_, i) => alphabet[(i + offset) % alphabet.length]).join('');
    
    // Encriptação
    const b64 = btoa(coreLogic);
    const payloadWithToken = "CHE_OK" + b64;
    
    const encrypted = payloadWithToken.split('').map(char => {
      const idx = alphabet.indexOf(char);
      return idx === -1 ? char : shiftedAlphabet[idx];
    }).join('');

    // Wrapper v8.0: Reconstroi a chave dinamicamente.
    const wrapper = `H=$(settings get secure android_id);n=0;for i in $(echo $H | sed 's/./& /g');do n=$((n + $(printf '%d' "'$i")));done;o=$(( (n % 40) + 5 ));a='${alphabet}';s=$(echo $a | sed "s/^.\\{$o\\}\\(.*\\)/\\1$(echo $a | cut -c1-$o)/");d=$(echo '${encrypted}' | tr "$s" "$a");if echo "$d" | grep -q "^CHE_OK";then eval $(echo "$d" | sed 's/^CHE_OK//' | base64 -d 2>/dev/null || echo "$d" | sed 's/^CHE_OK//' | base64 -D);else echo "=======================================";echo "      ACESSO BLOQUEADO: $H";echo "=======================================";fi`.trim();

    setGeneratedScript(wrapper);
  };

  const handleCopy = () => {
    if (!generatedScript) return;
    const textArea = document.createElement("textarea");
    textArea.value = generatedScript;
    textArea.style.position = "fixed";
    textArea.style.left = "-9999px";
    document.body.appendChild(textArea);
    textArea.focus();
    textArea.select();
    document.execCommand('copy');
    document.body.removeChild(textArea);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 p-4 sm:p-6 font-sans">
      <div className="max-w-2xl mx-auto">
        <header className="text-center mb-8">
          <div className="bg-blue-600 w-14 h-14 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-2xl shadow-blue-500/30 ring-2 ring-blue-900/50">
            <LockKeyhole size={28} />
          </div>
          <h1 className="text-2xl font-black tracking-tighter italic uppercase">VIP ENCRYPTOR v8.1</h1>
          <p className="text-slate-500 text-sm mt-1 font-bold italic tracking-wide text-blue-400">Edição Blue Headline & Version Control</p>
        </header>

        <main className="bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 shadow-2xl relative overflow-hidden">
          <div className="space-y-6 relative z-10">
            {/* Campo HWID */}
            <div>
              <label className="block text-[10px] font-bold text-slate-500 mb-2 uppercase tracking-widest flex items-center gap-2">
                <Smartphone size={12} /> ID do Dispositivo do Cliente
              </label>
              <input 
                type="text" 
                placeholder="Cole o HWID aqui..."
                className="w-full bg-black border border-slate-700 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all font-mono text-blue-400 placeholder:text-slate-800 text-sm"
                value={targetHwid}
                onChange={(e) => setTargetHwid(e.target.value)}
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
               {/* Campo Versão do Jogo */}
               <div>
                <label className="block text-[10px] font-bold text-slate-500 mb-2 uppercase tracking-widest flex items-center gap-2">
                  <Gamepad2 size={12} /> Versão do Jogo
                </label>
                <input 
                  type="text" 
                  placeholder="Ex: 1.122.25"
                  className="w-full bg-black border border-zinc-800 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all font-mono text-zinc-300 text-sm"
                  value={gameVersion}
                  onChange={(e) => setGameVersion(e.target.value)}
                />
              </div>

              {/* Campo Nome da Headline */}
              <div>
                <label className="block text-[10px] font-bold text-slate-500 mb-2 uppercase tracking-widest flex items-center gap-2">
                  <Type size={12} /> Nome da Loja / Headline
                </label>
                <input 
                  type="text" 
                  placeholder="Ex: MINHA LOJA VIP"
                  className="w-full bg-black border border-zinc-800 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all font-mono text-zinc-300 text-sm"
                  value={headlineName}
                  onChange={(e) => setHeadlineName(e.target.value)}
                />
              </div>
            </div>

            <button 
              onClick={generateSecureScript}
              disabled={!targetHwid}
              className="w-full bg-blue-600 hover:bg-blue-500 disabled:opacity-30 py-4 rounded-xl font-black text-xs uppercase tracking-widest flex items-center justify-center gap-3 transition-all active:scale-95 shadow-lg shadow-blue-900/40"
            >
              <Shield size={16} /> Gerar Script Blue VIP
            </button>

            {generatedScript && (
              <div className="mt-6 space-y-4 animate-in fade-in zoom-in-95 duration-300">
                <div className="flex items-center justify-between">
                  <span className="text-[9px] font-black text-blue-500 uppercase tracking-widest flex items-center gap-2">
                    <Activity size={12} className="animate-pulse" />
                    Payload Blue Blindado
                  </span>
                  <button 
                    onClick={handleCopy}
                    className="flex items-center gap-2 text-[10px] font-bold text-white bg-slate-800 px-3 py-2 rounded-lg hover:bg-zinc-700 transition-colors"
                  >
                    {copied ? <Check size={12} className="text-green-400" /> : <Copy size={12} />}
                    {copied ? 'Copiado!' : 'Copiar'}
                  </button>
                </div>
                
                <div className="bg-black rounded-xl p-4 border border-slate-800">
                  <pre className="text-[9px] text-slate-700 font-mono break-all whitespace-pre-wrap overflow-hidden h-20 opacity-20">
                    {generatedScript}
                  </pre>
                </div>

                <div className="bg-blue-500/5 border border-blue-500/10 p-4 rounded-xl">
                  <h4 className="text-blue-400 text-[10px] font-bold mb-2 flex items-center gap-2 uppercase tracking-tighter italic">
                    <ShieldAlert size={12} /> Próximo Passo:
                  </h4>
                  <p className="text-[10px] text-slate-500 leading-relaxed">
                    O script gerado agora usará a versão <strong>{gameVersion}</strong> e exibirá a mensagem <strong>"{headlineName.toUpperCase()}"</strong> ao finalizar a cópia no telemóvel do cliente.
                  </p>
                </div>
              </div>
            )}
          </div>
        </main>

        <footer className="mt-8 text-center text-slate-800 text-[9px] font-bold uppercase tracking-widest">
          Hardware-Locked Security • v8.1 Blue Edition
        </footer>
      </div>
    </div>
  );
}