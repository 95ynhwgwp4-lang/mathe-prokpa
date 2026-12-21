// Bewertung Version 6 – gleiche Logik wie Werkzeug_Version6/bewertung.py
const LANG = 8;
const WEISS_NICHT = ["weiss nicht","weis nicht","keine ahnung","kein plan","vergessen","kp"];
const VERNEINUNG = ["nicht","nich","nichts","uicht","nlcht","niht","nicth","nihct","kein","keine","keinen","keiner","keines","nie","niemals"];
function norm(s){
  s = s.toLowerCase().replace(/ä/g,"ae").replace(/ö/g,"oe").replace(/ü/g,"ue").replace(/ß/g,"ss");
  s = s.replace(/[^a-z0-9]+/g," ").replace(/([0-9])([a-z])/g,"$1 $2").replace(/([a-z])([0-9])/g,"$1 $2").replace(/([a-z])\1+/g,"$1");
  return " " + s.trim() + " ";
}
function lev(a,b){
  if (Math.abs(a.length-b.length)>2) return 9;
  const d=[]; for(let i=0;i<=a.length;i++){ d.push(new Array(b.length+1).fill(0)); d[i][0]=i; }
  for(let j=0;j<=b.length;j++) d[0][j]=j;
  for(let i=1;i<=a.length;i++) for(let j=1;j<=b.length;j++){
    d[i][j]=Math.min(d[i-1][j]+1,d[i][j-1]+1,d[i-1][j-1]+(a[i-1]!==b[j-1]?1:0));
    if(i>1&&j>1&&a[i-1]===b[j-2]&&a[i-2]===b[j-1]) d[i][j]=Math.min(d[i][j],d[i-2][j-2]+1); }
  return d[a.length][b.length];
}
function hat(ans, alt){
  const a = norm(alt).trim();
  if (!a) return false;
  if (a.length<=3){
    if (alt.toLowerCase().replace(/[^a-z0-9]/g,"").length>3) return ans.includes(" "+a);
    return ans.includes(" "+a+" ");
  }
  if (ans.includes(a)) return true;
  if (a.length>=7 && ans.split(" ").join("").includes(a.split(" ").join(""))) return true;
  if (a.length<5) return false;
  const tol = a.length<10?1:2, n=a.split(" ").length, w=ans.trim().split(" ");
  if (a.length<7){
    if (n!==1) return false;
    return w.some(x=>x.length>=a.length && Math.min(...[a.length-1,a.length,a.length+1].map(L=>lev(a,x.slice(0,L))))<=1);
  }
  for (const k of [n,n+1]) for(let i=0;i<=w.length-k;i++){
    const win = k===n ? w.slice(i,i+k).join(" ") : w.slice(i,i+k).join("");
    for(let L=a.length-1;L<a.length+3;L++) if (lev(a,win.slice(0,L))<=tol) return true; }
  return false;
}
function gruppeOk(ans,g){ return g.split(" / ").some(x=>hat(ans,x)); }
function bewerte(v, antwort){
  let ans = norm(antwort);
  if (!v.begriff.startsWith("Teilbarkeitsregel")){
    const b = norm(v.begriff).trim();
    ans = ans.split(" "+b+" ").join(" ").split(" "+b).join(" ");
  }
  if (!ans.trim()) return ["falsch","leer"];
  if (ans.trim().split(" ").length<=4 && WEISS_NICHT.some(x=>ans.includes(" "+norm(x).trim()+" "))) return ["falsch","weiß nicht"];
  for (const z of v.zweifel) if (hat(ans,z)) return ["Zweifel","enthält „"+z+"“"];
  const erl = v.verneinung_ok||[];
  for (const z of VERNEINUNG) if (!erl.includes(z) && ans.includes(" "+z+" ")) return ["Zweifel","Verneinung „"+z+"“"];
  if (ans.includes(" nicht")) return ["Zweifel","Verneinung „nicht…“"];
  for (const a of v.auch) if (ans.includes(norm(a).trim())) return ["richtig","Auch richtig: "+a];
  const fehl = v.m.filter(g=>!gruppeOk(ans,g));
  if (!fehl.length) return ["richtig","alle Merkmale"];
  const n=v.m.length, noetig=Math.ceil(2*n/3);
  if (ans.trim().split(" ").length>=LANG && n-fehl.length>=noetig) return ["richtig","lange Antwort, "+(n-fehl.length)+" von "+n+" Merkmalen"];
  if (v.m2.length && v.m2.every(g=>gruppeOk(ans,g))) return ["richtig","andere Lösung"];
  const zahlen = (ans.match(/\b\d+\b/g)||[]).length;
  if (zahlen>=3 && ans.trim().split(" ").length<=12) return ["Zweifel","nur Zahlenbeispiel"];
  return ["falsch","fehlt: "+fehl.map(g=>g.split(" / ")[0]+" …").join(" | ")];
}
