/* =========================================================
   ENGLISH SUDOKU — núcleo (gerador, validação e solução única)
   Tabuleiro 9×9 com nove quadros 3×3. Os números 1–9 viram 9 letras diferentes, escolhidas para que
   cada quadro 3×3 esconda palavras de 3 letras em inglês (na linha →, na coluna ↓ ou na diagonal).
   Células: índice 0–80 (linha*9+coluna). Valor 0 = vazio; 1–9 = posição da letra na palavra.
   ========================================================= */
const SDK_PEERS = (()=>{ const P=[]; for(let i=0;i<81;i++){ const r=i/9|0, c=i%9, br=r-r%3, bc=c-c%3, s=new Set();
  for(let k=0;k<9;k++){ s.add(r*9+k); s.add(k*9+c); } for(let a=0;a<3;a++) for(let b=0;b<3;b++) s.add((br+a)*9+bc+b);
  s.delete(i); P.push([...s]); } return P; })();

/* conta soluções (para no limite). Retorna {count, sol} */
function sdkSolve(grid, limit=2){
  const g=grid.slice(); let count=0, sol=null;
  const cand=i=>{ let m=0x3FE; for(const p of SDK_PEERS[i]) m&=~(1<<g[p]); return m; };
  const rec=()=>{
    let best=-1, bm=0, bn=10;
    for(let i=0;i<81;i++) if(!g[i]){ const m=cand(i), n=popc(m); if(n<bn){ bn=n; best=i; bm=m; if(n<=1) break; } }
    if(best<0){ count++; if(!sol) sol=g.slice(); return count>=limit; }
    if(!bn) return false;
    for(let v=1;v<=9;v++) if(bm&(1<<v)){ g[best]=v; if(rec()) return true; }
    g[best]=0; return false;
  };
  rec(); return {count, sol};
}
const popc = m => { let n=0; while(m){ m&=m-1; n++; } return n; };

/* tabuleiro completo aleatório */
function sdkFull(rand=Math.random){
  const g=Array(81).fill(0);
  const rec=i=>{ if(i===81) return true; if(g[i]) return rec(i+1);
    const vs=[1,2,3,4,5,6,7,8,9].sort(()=>rand()-.5);
    for(const v of vs){ if(SDK_PEERS[i].every(p=>g[p]!==v)){ g[i]=v; if(rec(i+1)) return true; } }
    g[i]=0; return false; };
  rec(0); return g;
}
/* quantas letras começam preenchidas em cada nível */
const SDK_CLUES = {easy:50, medium:42, hard:34};
/* gera uma partida: tira letras uma a uma, só se a solução continuar única */
function sdkMake(lv, rand=Math.random){
  const target=SDK_CLUES[lv]||40, sol=sdkFull(rand), puz=sol.slice();
  const order=[...Array(81).keys()].sort(()=>rand()-.5); let clues=81;
  for(const i of order){ if(clues<=target) break;
    const v=puz[i]; puz[i]=0;
    if(sdkSolve(puz,2).count!==1) puz[i]=v; else clues--; }
  /* letras: escolhe as 9 que formam mais palavras de 3 letras nos quadros */
  const L=sdkLetters(sol, rand), words=[];
  SDK_BOXL.forEach(cells=>{ const w=cells.map(i=>L[sol[i]-1]).join(""); if(SDK_W3.has(w)) words.push({w, cells}); });
  return {sol, puz, letters:L.map(x=>x.toUpperCase()), words, clues};
}
/* 8 leituras por quadro 3×3, sempre no sentido normal: 3 linhas (→), 3 colunas (↓) e 2 diagonais (↘ e ↙, de cima para baixo) */
const SDK_BOXL = (()=>{ const out=[]; for(let b=0;b<9;b++){ const r0=(b/3|0)*3, c0=(b%3)*3, cell=(r,c)=>(r0+r)*9+c0+c;
  for(let k=0;k<3;k++){ out.push([cell(k,0),cell(k,1),cell(k,2)]); out.push([cell(0,k),cell(1,k),cell(2,k)]); }
  out.push([cell(0,0),cell(1,1),cell(2,2)]); out.push([cell(0,2),cell(1,1),cell(2,0)]); } return out; })();
const SDK_W3 = new Set(WORDS_EN.filter(w=>w.length===3));
function sdkLetters(sol, rand=Math.random){
  const score=L=>{ let n=0; for(const t of SDK_BOXL) if(SDK_W3.has(L[sol[t[0]]-1]+L[sol[t[1]]-1]+L[sol[t[2]]-1])) n++; return n; };
  const pick=()=>{ const v=[..."aeiou"].sort(()=>rand()-.5).slice(0, rand()<.5?3:4), c=[..."tnsrhldcmpgbwyfk"].sort(()=>rand()-.5).slice(0,9-v.length); return v.concat(c).sort(()=>rand()-.5); };
  let best=null, bs=-1;
  for(let t=0;t<30;t++){ const L=pick(); let s=score(L);
    for(let it=0;it<300;it++){ const a=rand()*9|0, b=rand()*9|0; [L[a],L[b]]=[L[b],L[a]]; const s2=score(L); if(s2>=s) s=s2; else [L[a],L[b]]=[L[b],L[a]]; }
    if(s>bs){ bs=s; best=L.slice(); } }
  return best;
}
/* células que quebram a regra (mesma letra na linha, coluna ou quadro) */
function sdkConflicts(g){ const bad=new Set(); for(let i=0;i<81;i++) if(g[i]) for(const p of SDK_PEERS[i]) if(g[p]===g[i]){ bad.add(i); bad.add(p); } return bad; }
