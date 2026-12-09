{
/* ======================= OUTILS ======================= */
const fr=(x,d=2,trim=true)=>{let s=(+x).toFixed(d);if(trim&&s.includes('.'))s=s.replace(/0+$/,'').replace(/\.$/,'');let [i,f]=s.split('.');if(Math.abs(+i)>=10000)i=i.replace(/\B(?=(\d{3})+(?!\d))/g,' ');return f?i+','+f:i};
const money=x=>(+x).toFixed(2).replace('.',',')+' $';
const r2=x=>Math.round(x*100+1e-9)/100, r1=x=>Math.round(x*10+1e-9)/10;
const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a);
const frac=(a,b)=>{const g=gcd(a,b);return (a/g)+'/'+(b/g)};
function RNG(seed){let a=seed>>>0;const f=()=>{a=(a+0x6D2B79F5)>>>0;let t=a;t=Math.imul(t^(t>>>15),t|1);t^=t+Math.imul(t^(t>>>7),t|61);return((t^(t>>>14))>>>0)/4294967296};
 return {f,int:(lo,hi)=>lo+Math.floor(f()*(hi-lo+1)),pick:a=>a[Math.floor(f()*a.length)],shuffle:a=>{const b=a.slice();for(let i=b.length-1;i>0;i--){const j=Math.floor(f()*(i+1));[b[i],b[j]]=[b[j],b[i]]}return b}}}

/* ======================= ILLUSTRATIONS ORIGINALES — THÈME CANADA ======================= */
const S=(inner,label,bg)=>`<svg viewBox="0 0 400 250" role="img" aria-label="${label}"><rect width="400" height="250" fill="${bg||'url(#gSky)'}"/><rect width="400" height="250" fill="url(#gShine)"/>${inner}</svg>`;
const stars=(n,seed)=>{let s='',x=seed||7;for(let i=0;i<n;i++){x=(x*9301+49297)%233280;const a=x/233280;x=(x*9301+49297)%233280;const b=x/233280;s+=`<circle cx="${(a*400).toFixed(1)}" cy="${(b*90).toFixed(1)}" r="${(0.8+a*1.3).toFixed(1)}" fill="#fff" opacity="${(0.4+b*0.5).toFixed(2)}"/>`}return s};
const snow=(n,seed)=>{let s='',x=seed||3;for(let i=0;i<n;i++){x=(x*9301+49297)%233280;const a=x/233280;x=(x*9301+49297)%233280;const b=x/233280;s+=`<circle cx="${(a*400).toFixed(1)}" cy="${(b*230).toFixed(1)}" r="${(1+b*1.8).toFixed(1)}" fill="#fff" opacity=".85"/>`}return s};
const leaves=(arr)=>arr.map(([x,y,r,c])=>`<use href="#leaf" x="${x}" y="${y}" width="16" height="16" fill="${c||'#e5313b'}" transform="rotate(${r} ${x+8} ${y+8})"/>`).join('');
const shadow=(cx,cy,rx,ry)=>`<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="#1d2b4f" opacity=".25" filter="url(#fShadow)"/>`;
const pines=(y,arr)=>arr.map(([x,h])=>`<g transform="translate(${x} ${y})"><rect x="-3" y="-8" width="6" height="10" fill="#6b4226"/><path d="M0 ${-h} L${h*.32} ${-h*.55} L${h*.18} ${-h*.55} L${h*.42} ${-h*.18} L-${h*.42} ${-h*.18} L-${h*.18} ${-h*.55} L-${h*.32} ${-h*.55}Z" fill="#1f6f4a"/><path d="M0 ${-h} L${h*.32} ${-h*.55} L0 ${-h*.62}Z" fill="#fff" opacity=".7"/></g>`).join('');
const mountains=()=>`<path d="M0 170 L70 95 L110 135 L170 70 L240 150 L300 90 L400 165 V250 H0Z" fill="#8fa7d6" opacity=".55"/><path d="M150 92 L170 70 L190 92 L180 88 L170 96 L160 88Z" fill="#fff"/><path d="M285 105 L300 90 L316 105 L306 101 L300 108 L293 101Z" fill="#fff"/>`;
const ground=`<rect x="0" y="232" width="400" height="18" fill="#fff" opacity=".7"/>`;
const aurora=()=>`<path d="M-10 60 C80 20 140 80 220 40 S360 30 410 55 L410 75 C330 55 290 90 220 70 S90 50 -10 85Z" fill="url(#gAurora)" opacity=".55" filter="url(#fGlow)"/>`;
const T=(x,y,t,c='#fff',sz=15,anchor='start')=>`<text x="${x}" y="${y}" fill="${c}" font-size="${sz}" font-weight="900" text-anchor="${anchor}" paint-order="stroke" stroke="#1d2b4f" stroke-width="3" stroke-linejoin="round">${t}</text>`;

/* Personnages originaux, inclusifs, style illustration moderne */
function kid(o){
 const {x=0,y=0,s=1,skin='#f1c9a5',hair='#4a2c1a',style='short',coat='#e5313b',scarf='#ffffff',hat=null,hijab='#2a9d8f',mood='happy'}=o;
 let g=`<g transform="translate(${x} ${y}) scale(${s})"><ellipse cx="50" cy="128" rx="30" ry="6" fill="#1d2b4f" opacity=".2"/>`;
 g+=`<path d="M26 126 Q26 88 50 84 Q74 88 74 126Z" fill="${coat}" stroke="#1d2b4f" stroke-width="2"/><path d="M50 90 V126" stroke="#1d2b4f" stroke-width="1.5" opacity=".5"/>`;
 if(style==='hijab'){g+=`<path d="M18 52 Q18 12 50 12 Q82 12 82 52 Q82 86 60 92 L40 92 Q18 86 18 52Z" fill="${hijab}" stroke="#1d2b4f" stroke-width="2"/><circle cx="50" cy="52" r="25" fill="${skin}"/>`}
 else{ if(style==='braids')g+=`<rect x="16" y="44" width="9" height="40" rx="4.5" fill="${hair}"/><rect x="75" y="44" width="9" height="40" rx="4.5" fill="${hair}"/>`;
  if(style==='long')g+=`<path d="M20 46 Q18 86 32 92 L68 92 Q82 86 80 46Z" fill="${hair}"/>`;
  g+=`<path d="M40 82 h20 v8 h-20z" fill="${skin}"/><circle cx="50" cy="50" r="28" fill="${skin}" stroke="#1d2b4f" stroke-width="1.5"/>`;
  if(style==='curly')g+=[[26,36],[34,26],[45,21],[56,21],[67,26],[75,36],[28,47],[72,47]].map(([a,b])=>`<circle cx="${a}" cy="${b}" r="9" fill="${hair}"/>`).join('');
  else if(style==='short'||style==='braids'||style==='long')g+=`<path d="M22 50 Q22 20 50 20 Q78 20 78 50 Q70 36 56 34 Q44 40 30 38 Q24 44 22 50Z" fill="${hair}"/>`;
 }
 if(hat==='tuque')g+=`<path d="M22 44 Q22 14 50 14 Q78 14 78 44Z" fill="#e5313b" stroke="#1d2b4f" stroke-width="2"/><rect x="20" y="38" width="60" height="10" rx="5" fill="#fff" stroke="#1d2b4f" stroke-width="1.5"/><circle cx="50" cy="12" r="7" fill="#fff" stroke="#1d2b4f" stroke-width="1.5"/>`;
 const ey=style==='hijab'?52:52;
 g+=`<path d="M36 ${ey-9} q5 -3 10 0 M54 ${ey-9} q5 -3 10 0" stroke="#3a2416" stroke-width="2" fill="none" stroke-linecap="round"/>`;
 g+=`<ellipse cx="41" cy="${ey}" rx="3.4" ry="4" fill="#1d2b4f"/><ellipse cx="59" cy="${ey}" rx="3.4" ry="4" fill="#1d2b4f"/><circle cx="42.2" cy="${ey-1.5}" r="1.1" fill="#fff"/><circle cx="60.2" cy="${ey-1.5}" r="1.1" fill="#fff"/>`;
 g+=`<ellipse cx="34" cy="${ey+8}" rx="4" ry="2.4" fill="#e8737a" opacity=".35"/><ellipse cx="66" cy="${ey+8}" rx="4" ry="2.4" fill="#e8737a" opacity=".35"/>`;
 g+= mood==='wow'?`<ellipse cx="50" cy="${ey+12}" rx="3.5" ry="4.2" fill="#7a2230"/>`:`<path d="M43 ${ey+10} Q50 ${ey+17} 57 ${ey+10}" stroke="#7a2230" stroke-width="2.5" fill="none" stroke-linecap="round"/>`;
 g+=`<path d="M30 86 Q50 96 70 86 L70 94 Q50 103 30 94Z" fill="${scarf}" stroke="#1d2b4f" stroke-width="1.5"/>`;
 return g+`</g>`;
}
function castor(x=0,y=0,s=1){return `<g transform="translate(${x} ${y}) scale(${s})"><ellipse cx="50" cy="128" rx="32" ry="6" fill="#1d2b4f" opacity=".2"/>
<path d="M60 112 Q98 118 96 96 Q90 84 70 98Z" fill="#7a4a2a" stroke="#1d2b4f" stroke-width="2"/><path d="M72 100 l16 10 M78 96 l14 10 M70 106 l18 2" stroke="#5a341c" stroke-width="1.5"/>
<rect x="28" y="70" width="44" height="54" rx="18" fill="url(#gBronze)" stroke="#1d2b4f" stroke-width="2"/><circle cx="50" cy="96" r="7" fill="#3be3ff" filter="url(#fGlow)"/>
<circle cx="26" cy="28" r="9" fill="#9a6338" stroke="#1d2b4f" stroke-width="2"/><circle cx="74" cy="28" r="9" fill="#9a6338" stroke="#1d2b4f" stroke-width="2"/>
<rect x="16" y="22" width="68" height="54" rx="26" fill="url(#gBronze)" stroke="#1d2b4f" stroke-width="2.5"/><rect x="26" y="34" width="48" height="20" rx="10" fill="#16213e"/>
<circle cx="40" cy="44" r="4.5" fill="#3be3ff"/><circle cx="60" cy="44" r="4.5" fill="#3be3ff"/><ellipse cx="50" cy="60" rx="7" ry="4" fill="#3a2416"/>
<rect x="44" y="63" width="5" height="8" rx="1" fill="#fff" stroke="#1d2b4f"/><rect x="51" y="63" width="5" height="8" rx="1" fill="#fff" stroke="#1d2b4f"/></g>`}
const AMINA=(x,y,s,m)=>kid({x,y,s,skin:'#c68c62',style:'hijab',hijab:'#2a9d8f',coat:'#ffb703',scarf:'#fff',mood:m});
const LEO=(x,y,s,m)=>kid({x,y,s,skin:'#f3cfb3',hair:'#8b5a2b',style:'short',coat:'#e5313b',hat:'tuque',mood:m});
const MAYA=(x,y,s,m)=>kid({x,y,s,skin:'#7a4a2a',hair:'#1a1a1a',style:'curly',coat:'#4361ee',scarf:'#ffd166',mood:m});
const CASTOR=(x,y,s)=>castor(x,y,s);
const face=(who)=>`<svg viewBox="0 0 100 100" aria-hidden="true">${who==='leo'?LEO(0,-2,1):who==='maya'?MAYA(0,-2,1):who==='castor'?CASTOR(0,2,1):AMINA(0,-2,1)}</svg>`;
const poly=(cx,cy,r,n,rot=0)=>Array.from({length:n},(_,i)=>{const a=rot+2*Math.PI*i/n;return (cx+r*Math.cos(a)).toFixed(1)+','+(cy+r*Math.sin(a)).toFixed(1)}).join(' ');
const gearPath=(cx,cy,r,n)=>{let p='';for(let i=0;i<n*2;i++){const a=i*Math.PI/n,rr=i%2?r:r+9;p+=(i?'L':'M')+(cx+rr*Math.cos(a)).toFixed(1)+' '+(cy+rr*Math.sin(a)).toFixed(1)}return p+'Z'};
function athlete(c='#e5313b'){return `<g><circle cx="35" cy="10" r="10" fill="#c68c62" stroke="#1d2b4f" stroke-width="2"/><path d="M24 6 Q35 -8 46 6Z" fill="#1d2b4f"/><path d="M18 22 h34 l-4 40 h-26z" fill="${c}" stroke="#1d2b4f" stroke-width="2"/><path d="M27 30 h16" stroke="#fff" stroke-width="3"/><rect x="22" y="62" width="11" height="34" rx="3" fill="#1d2b4f"/><rect x="37" y="62" width="11" height="34" rx="3" fill="#1d2b4f"/><path d="M16 96 h20 M34 96 h20" stroke="#c4ccd8" stroke-width="4"/><path d="M52 30 L74 84 L88 84" stroke="#c98b3c" stroke-width="4" fill="none" stroke-linecap="round"/></g>`}

const ART={
hero:()=>`<svg viewBox="0 0 400 300" role="img" aria-label="Amina, Léo, Maya et Castor-bot devant un paysage canadien d'hiver avec une aurore boréale"><rect width="400" height="300" rx="26" fill="url(#gSky)"/>${aurora()}${stars(26,3)}${mountains()}${pines(248,[[30,70],[70,52],[350,74],[385,56],[318,46]])}<path d="M0 250 Q200 225 400 250 V300 H0Z" fill="#fff" opacity=".85"/>${snow(24,5)}
${T(118,70,'π','#fff',22)}${T(272,62,'H₂O','#fff',16)}${T(200,40,'E = mc²','#ffd166',15,'middle')}
${AMINA(36,128,1.15)}${LEO(146,124,1.2)}${MAYA(256,128,1.15,'happy')}${CASTOR(196,196,.62)}${leaves([[20,40,20],[360,120,70,'#ff8c42'],[300,24,140],[110,200,210,'#ffb703'],[380,210,40]])}</svg>`,

m1:(P={})=>S(`${stars(10,11)}${mountains()}${pines(232,[[40,60],[360,66]])}${shadow(200,222,120,14)}
<rect x="110" y="70" width="180" height="20" rx="8" fill="#8b5a2b"/><path d="M120 70 L200 30 L280 70Z" fill="#a0522d" stroke="#1d2b4f" stroke-width="2"/><rect x="130" y="90" width="140" height="70" fill="#c98b3c" stroke="#1d2b4f" stroke-width="2"/><rect x="186" y="118" width="28" height="42" fill="#5a341c"/><path d="M150 40 q-6 -14 0 -24 M162 34 q-6 -14 0 -24" stroke="#fff" stroke-width="4" fill="none" opacity=".8"/>
<ellipse cx="200" cy="200" rx="90" ry="20" fill="#fff" stroke="#1d2b4f" stroke-width="2"/>${[0,1,2,3].map(i=>`<ellipse cx="200" cy="${196-i*9}" rx="${66-i*3}" ry="12" fill="#f4c67a" stroke="#c98b3c" stroke-width="2"/>`).join('')}<path d="M160 165 q20 18 40 4 q20 14 40 -2" stroke="#b5651d" stroke-width="5" fill="none" stroke-linecap="round"/>
${AMINA(4,118,.95)}${T(312,40,'× '+(P.n||22)+' ?','#fff',17)}`,'Cabane à sucre et pile de crêpes au sirop d’érable'),

m2:(P={})=>S(`${stars(10,5)}${shadow(210,222,120,12)}<g transform="translate(130 50)"><path d="M10 20 L40 0 h40 l30 20 l-14 26 l-14 -8 v104 h-64 v-104 l-14 8z" fill="#e5313b" stroke="#1d2b4f" stroke-width="2.5"/><path d="M26 90 h68" stroke="#fff" stroke-width="10"/><path d="M26 110 h68" stroke="#1d2b4f" stroke-width="3"/>${T(60,70,'2','#fff',34,'middle')}</g>
<g transform="translate(262 150)"><path d="M0 0 h40 q14 0 14 16 v8 h-54z" fill="#1d2b4f"/><path d="M-4 32 h66" stroke="#c4ccd8" stroke-width="5"/></g>
<g transform="rotate(-12 80 82)"><circle cx="80" cy="82" r="46" fill="#ffb703" stroke="#fff" stroke-width="4" filter="url(#fGlow)"/><text x="80" y="80" text-anchor="middle" font-size="26" font-weight="900" fill="#1d2b4f">−${P.d||25} %</text><text x="80" y="101" text-anchor="middle" font-size="12" font-weight="900" fill="#1d2b4f">SOLDE</text></g>
<rect x="292" y="30" width="96" height="46" rx="8" fill="#fff"/><text x="340" y="50" text-anchor="middle" font-size="12" fill="#333">Prix affiché</text><text x="340" y="68" text-anchor="middle" font-size="17" font-weight="900" fill="#111">${money(P.p||89.99)}</text>`,'Chandail et patins de hockey en solde'),

m3:()=>S(`${stars(8,8)}${[[85,.75,'S'],[200,.95,'M'],[315,1.18,'L']].map(([x,k,l])=>`<g transform="translate(${x} 222) scale(${k})">${shadow(0,0,44,9)}<path d="M-34 -120 Q-36 -140 -16 -144 L-16 -160 h32 v16 Q36 -140 34 -120 V-6 Q34 0 28 0 H-28 Q-34 0 -34 -6Z" fill="url(#gSyrup)" stroke="#1d2b4f" stroke-width="2"/><rect x="-18" y="-172" width="36" height="14" rx="4" fill="#e5313b" stroke="#1d2b4f" stroke-width="2"/><rect x="-28" y="-96" width="56" height="54" rx="6" fill="#fff" opacity=".95"/><use href="#leaf" x="-12" y="-92" width="24" height="24" fill="#e5313b"/><text x="0" y="-50" text-anchor="middle" font-size="20" font-weight="900" fill="#1d2b4f">${l}</text></g>`).join('')}`,'Trois formats de sirop d’érable : petit, moyen, grand'),

m4:()=>S(`${stars(12,2)}${[[60,'#e5313b','CLUB BORÉAL'],[230,'#4361ee','CLUB AURORE']].map(([x,c,t])=>`<g transform="translate(${x} 40)">${shadow(55,190,60,10)}<rect x="0" y="0" width="110" height="180" rx="18" fill="#16213e" stroke="${c}" stroke-width="3"/><rect x="8" y="16" width="94" height="148" rx="8" fill="#fff"/><text x="55" y="40" text-anchor="middle" fill="${c}" font-size="11.5" font-weight="900">${t}</text><path d="M30 110 l25 -40 l25 40z" fill="#8fa7d6"/><path d="M48 80 l7 -10 l7 10z" fill="#fff"/><path d="M34 120 q20 -8 42 0" stroke="${c}" stroke-width="4" fill="none"/><text x="55" y="148" text-anchor="middle" fill="#1d2b4f" font-size="11">forfait de ski</text></g>`).join('')}
${T(200,135,'VS','#ffd166',30,'middle')}${CASTOR(165,160,.55)}`,'Deux forfaits de ski de deux clubs'),

m5:(P={})=>{const c=P.c||6,r=18,step=r*1.7;const fig=(n,x0,y)=>Array.from({length:n},(_,i)=>`<polygon points="${poly(x0+i*step,y,r,c,-Math.PI/2)}" fill="none" stroke="#ffd166" stroke-width="4" stroke-linejoin="round" filter="url(#fGlow)"/>`).join('');
 return S(`${aurora()}${stars(16,4)}${fig(1,40,80)}${T(40,128,'Rang 1','#fff',13,'middle')}${fig(2,135,80)}${T(150,128,'Rang 2','#fff',13,'middle')}${fig(3,250,80)}${T(280,128,'Rang 3','#fff',13,'middle')}${T(355,92,'…','#ffd166',24)}${LEO(150,135,.8)}${T(250,205,'Rang n = ?','#fff',15)}${snow(14,9)}`,'Guirlandes lumineuses en polygones pour la Fête des neiges')},

m6:(P={})=>{const ang=P.ang||120,d=P.d||56,nc=P.c||42;let cab='';for(let i=0;i<nc;i++){const a=i*2*Math.PI/nc;cab+=`<rect x="${(200+88*Math.cos(a)-4).toFixed(1)}" y="${(120+88*Math.sin(a)-4).toFixed(1)}" width="8" height="9" rx="2" fill="${i%3?'#4361ee':'#e5313b'}"/>`}
 const a1=-Math.PI/2+ang*Math.PI/180,x1=(200+88*Math.cos(a1)).toFixed(1),y1=(120+88*Math.sin(a1)).toFixed(1);
 return S(`${stars(14,9)}<rect x="0" y="205" width="400" height="45" fill="#3b6fb6" opacity=".6"/><path d="M200 120 L120 240 M200 120 L280 240" stroke="#e8ecf5" stroke-width="7"/><path d="M200 120 L200 32 A88 88 0 ${ang>180?1:0} 1 ${x1} ${y1} Z" fill="#ffd166" opacity=".5"/><circle cx="200" cy="120" r="88" fill="none" stroke="#fff" stroke-width="4"/>${Array.from({length:21},(_,i)=>{const a=i*Math.PI/21*2;return `<line x1="200" y1="120" x2="${(200+88*Math.cos(a)).toFixed(1)}" y2="${(120+88*Math.sin(a)).toFixed(1)}" stroke="#fff" stroke-width="1" opacity=".7"/>`}).join('')}${cab}<circle cx="200" cy="120" r="9" fill="url(#gMetal)"/>${T(214,90,ang+'°','#ffd166',16)}<path d="M200 120 h88" stroke="#e5313b" stroke-width="3" stroke-dasharray="6 4"/>${T(296,124,'d = '+d+' m','#fff',13)}`,'Grande roue au bord du fleuve avec un secteur coloré')},

m7:(P={})=>S(`${stars(10,6)}${shadow(200,224,90,14)}<path d="M120 60 L120 200 A80 22 0 0 0 280 200 L280 60" fill="url(#gMetal)" stroke="#1d2b4f" stroke-width="2.5"/><path d="M124 90 L124 170 A76 20 0 0 0 276 170 L276 90 A76 20 0 0 1 124 90" fill="#b5172e" opacity=".92"/><text x="200" y="135" text-anchor="middle" font-size="20" font-weight="900" fill="#fff">CANNEBERGE</text><text x="200" y="157" text-anchor="middle" font-size="12" fill="#fff">jus du Québec</text>${[[150,172],[250,172],[200,176]].map(([a,b])=>`<circle cx="${a}" cy="${b}" r="6" fill="#ff4d6d"/>`).join('')}
<ellipse cx="200" cy="60" rx="80" ry="22" fill="#e3e8ef" stroke="#1d2b4f" stroke-width="2.5"/><ellipse cx="200" cy="60" rx="64" ry="16" fill="#c4ccd8"/><rect x="190" y="50" width="26" height="10" rx="5" fill="#8f99a8"/>
<path d="M300 60 V200 M294 60 h12 M294 200 h12" stroke="#fff" stroke-width="2.5"/>${T(306,135,'h = '+fr(P.h||12.2,1)+' cm','#fff',15)}<path d="M200 60 h80" stroke="#ffd166" stroke-width="2.5" stroke-dasharray="5 4"/>${T(214,40,'r = '+fr(P.r||3.3,1)+' cm','#ffd166',15)}`,'Canette cylindrique de jus de canneberge avec son rayon et sa hauteur'),

m8:(P={})=>S(`${stars(12,12)}${mountains()}<rect x="0" y="212" width="400" height="38" fill="#fff" opacity=".85"/>${shadow(200,214,150,12)}<path d="M200 40 L60 200 L240 220Z" fill="url(#gGlass)" stroke="#fff" stroke-width="2.5"/><path d="M200 40 L240 220 L340 190Z" fill="#3b8cff" opacity=".55" stroke="#fff" stroke-width="2.5"/>${[1,2,3,4,5,6].map(i=>`<path d="M${200-140*i/7} ${40+160*i/7} L${200+40*i/7} ${40+180*i/7} L${200+140*i/7} ${40+150*i/7}" stroke="#fff" stroke-width="1" fill="none" opacity=".6"/>`).join('')}<path d="M200 40 L150 210" stroke="#ffd166" stroke-width="3" stroke-dasharray="7 5"/>${T(96,130,'a = '+(P.a||25)+' m','#ffd166',15)}${T(120,242,'c = '+(P.c||30)+' m','#1d2b4f',15)}<path d="M60 200 L240 220" stroke="#e5313b" stroke-width="3"/>${MAYA(318,40,.55,'wow')}`,'Pavillon de verre en forme de pyramide dans un paysage enneigé'),

m9:(P={})=>{const cols=[].concat(Array(P.D||5).fill('#e5313b'),Array(P.R||4).fill('#f4f1ea'),Array(P.C||3).fill('#8b5a2b'));const pos=[];for(let i=0;i<cols.length;i++){const ring=i<6?0:1,k=ring?i-6:i,n=ring?Math.max(1,cols.length-6):Math.min(6,cols.length),a=2*Math.PI*k/n+ring*.4,rr=ring?50:22;pos.push([200+rr*Math.cos(a),118+rr*Math.sin(a)*.8])}
 return S(`${stars(10,13)}${shadow(200,226,110,12)}<path d="M80 80 h240 l-20 140 h-200z" fill="#c98b3c" stroke="#1d2b4f" stroke-width="3"/><path d="M80 80 h240" stroke="#8b5a2b" stroke-width="8"/>
${cols.map((c,i)=>{const [x,y]=pos[i];return `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="12" fill="${c}" stroke="#1d2b4f" stroke-width="1.5"/>${c==='#e5313b'?`<use href="#leaf" x="${(x-7).toFixed(1)}" y="${(y-7).toFixed(1)}" width="14" height="14" fill="#fff"/>`:''}`}).join('')}${T(200,50,'Boîte d’épinglettes · 2 tirages','#fff',14,'middle')}${LEO(310,110,.8,'wow')}`,'Boîte d’épinglettes de trois sortes')},

m10:(P={})=>{const d=P.d||[['Hockey',14],['Patin',8],['Ski',10],['Raquette',6],['Glissade',2]],cs=['#e5313b','#4361ee','#ffb703','#2a9d8f','#8a5cff'],mx=Math.max(...d.map(x=>x[1]));
 return S(`${stars(8,14)}${d.map(([n,v],i)=>{const x=40+i*70,h=Math.round(v/mx*140),c=cs[i];return `<g><path d="M${x} ${210-h} l16 -10 h40 l-16 10z" fill="#fff" opacity=".7"/><rect x="${x}" y="${210-h}" width="40" height="${h}" fill="${c}"/><path d="M${x+40} ${210-h} l16 -10 v${h} l-16 10z" fill="${c}" opacity=".6"/>${T(x+20,202-h,v,'#fff',15,'middle')}${T(x+24,232,n,'#fff',11,'middle')}</g>`}).join('')}${T(20,36,'Sondage : sport d’hiver préféré ('+(P.N||40)+' élèves)','#fff',15)}`,'Diagramme à bandes en 3D du sondage sur les sports d’hiver')},

m11:(P={})=>S(`${stars(12,15)}${ground}<g transform="translate(240 22) scale(1.9)">${athlete()}</g><g transform="translate(64 168) scale(.5)">${athlete()}</g>${T(48,160,'figurine 1 : '+(P.e||8),'#fff',13)}${T(222,20,'statue géante','#ffd166',13)}<path d="M120 200 C170 140 200 120 236 110" stroke="#fff" stroke-width="3" fill="none" stroke-dasharray="8 5"/>${T(140,150,'× '+(P.k||12),'#ffd166',14)}`,'Une petite figurine d’athlète et une grande statue semblables'),

m12:(P={})=>S(`${stars(10,16)}<rect x="40" y="60" width="320" height="110" rx="14" fill="#fffdf7" stroke="#1d2b4f" stroke-width="3"/><text x="200" y="125" text-anchor="middle" font-size="26" font-weight="900" fill="#1d2b4f">${P.e||'3(2x − 4) − 2(x − 5)'}</text>${CASTOR(300,140,.7)}`,'Expression algébrique à réduire'),

m13:()=>S(`${stars(10,17)}<circle cx="60" cy="200" r="5" fill="#ffd166"/>${T(40,225,'O','#ffd166',15)}<polygon points="140,170 200,170 170,120" fill="#4361ee" opacity=".85" stroke="#fff" stroke-width="2"/><polygon points="220,140 340,140 280,40" fill="#e5313b" opacity=".8" stroke="#fff" stroke-width="2"/><path d="M60 200 L340 140 M60 200 L280 40 M60 200 L220 140" stroke="#fff" stroke-dasharray="5 5" opacity=".8"/>`,'Deux triangles liés par une homothétie de centre O'),

s1:(P={})=>{const w0=P.w0||50,w1=P.w1||70;return S(`${stars(8,21)}${shadow(250,226,60,10)}<rect x="215" y="30" width="70" height="190" rx="6" fill="url(#gGlass)" stroke="#fff" stroke-width="2.5"/><rect x="219" y="${200-w1*1.6}" width="62" height="${w1*1.6+16}" fill="#3be3ff" opacity=".55"/>${Array.from({length:11},(_,i)=>`<path d="M215 ${200-i*16} h${i%2?10:18}" stroke="#fff" stroke-width="1.5"/>${T(290,204-i*16,i*10,'#fff',10)}`).join('')}${T(40,50,'Après : '+fr(w1,1)+' mL','#ffd166',15)}${T(40,74,'Avant : '+fr(w0,1)+' mL','#fff',14)}
<g transform="translate(250 190)"><circle r="14" fill="url(#gGold)" stroke="#1d2b4f"/><use href="#leaf" x="-8" y="-8" width="16" height="16" fill="#b5172e"/></g>${shadow(100,220,60,9)}<rect x="40" y="190" width="120" height="30" rx="6" fill="#16213e" stroke="#fff" stroke-width="2"/><rect x="60" y="198" width="80" height="14" rx="3" fill="#a6ffcf"/><text x="100" y="209" text-anchor="middle" font-size="12" font-weight="900" fill="#0b2a1a">${fr(P.m||157.4,1)} g</text><g transform="translate(100 150)"><circle r="30" fill="url(#gGold)" stroke="#1d2b4f" stroke-width="2"/><use href="#leaf" x="-16" y="-16" width="32" height="32" fill="#b5172e"/></g><rect x="160" y="100" width="12" height="60" rx="3" fill="#ff4d6d" stroke="#1d2b4f"/><rect x="160" y="100" width="12" height="26" rx="3" fill="#4361ee"/>`,'Médaille, balance, éprouvette graduée et papier tournesol')},

s2:()=>{let fw='';[[90,70,'#e5313b'],[300,60,'#ffd166'],[200,40,'#fff']].forEach(([x,y,c])=>{for(let i=0;i<16;i++){const a=i*Math.PI/8;fw+=`<line x1="${x}" y1="${y}" x2="${(x+38*Math.cos(a)).toFixed(1)}" y2="${(y+38*Math.sin(a)).toFixed(1)}" stroke="${c}" stroke-width="3" stroke-linecap="round" filter="url(#fGlow)"/>`}});
 return S(`${stars(18,22)}${fw}<rect x="0" y="180" width="400" height="70" fill="#3b6fb6" opacity=".7"/><path d="M120 196 q40 14 80 0 l-8 10 h-64z" fill="#c0392b" stroke="#1d2b4f" stroke-width="2"/><path d="M160 196 v-30" stroke="#1d2b4f" stroke-width="3"/>${pines(182,[[20,50],[50,38],[370,52]])}${AMINA(300,140,.6,'wow')}`,'Feux d’artifice au-dessus d’un lac avec un canot')},

s3:()=>S(`${stars(6,23)}${shadow(170,226,80,10)}<path d="M100 40 L100 210 Q100 222 112 222 L228 222 Q240 222 240 210 L240 40" fill="url(#gGlass)" stroke="#fff" stroke-width="3"/><rect x="103" y="70" width="134" height="30" fill="#ffd166" opacity=".9"/><text x="170" y="90" text-anchor="middle" font-size="13" font-weight="900" fill="#3a2a00">huile</text><rect x="103" y="100" width="134" height="80" fill="#3be3ff" opacity=".6"/><text x="170" y="140" text-anchor="middle" font-size="13" font-weight="900" fill="#06303a">eau salée</text><path d="M103 180 h134 v30 q0 9 -9 9 h-116 q-9 0 -9 -9z" fill="#c9a36b"/>${Array.from({length:22},(_,i)=>`<circle cx="${110+(i*37)%124}" cy="${188+(i*13)%26}" r="2" fill="${i%3?'#7a5a2b':'#555'}"/>`).join('')}<text x="170" y="206" text-anchor="middle" font-size="12" font-weight="900" fill="#3a2a00">sable + limaille de fer</text>
<g transform="translate(300 120) rotate(20)"><path d="M-30 -40 v50 a30 30 0 0 0 60 0 v-50 h-18 v50 a12 12 0 0 1 -24 0 v-50z" fill="#e5313b" stroke="#1d2b4f" stroke-width="2"/><rect x="-30" y="-52" width="18" height="12" fill="#ddd"/><rect x="12" y="-52" width="18" height="12" fill="#ddd"/></g>`,'Bécher contenant un mélange de huile, eau salée, sable et fer, avec un aimant'),

s4:(P={})=>S(`${stars(6,24)}${shadow(110,226,70,10)}<rect x="60" y="205" width="110" height="18" rx="6" fill="#2a2a44"/><path d="M140 205 V120 Q140 90 110 80" stroke="#3a3a5c" stroke-width="16" fill="none" stroke-linecap="round"/><rect x="70" y="150" width="70" height="8" fill="#555"/><rect x="88" y="40" width="22" height="70" rx="6" fill="url(#gMetal)" transform="rotate(-20 99 75)"/><rect x="92" y="112" width="12" height="28" fill="#888"/><circle cx="99" cy="190" r="8" fill="#ffd166" filter="url(#fGlow)"/>
<circle cx="290" cy="120" r="88" fill="#d9ffe9" stroke="#fff" stroke-width="5"/><clipPath id="cl4"><circle cx="290" cy="120" r="85"/></clipPath><g clip-path="url(#cl4)">${[0,1,2].map(r=>[0,1,2,3].map(c=>`<rect x="${200+c*52}" y="${36+r*58+(c%2)*10}" width="50" height="56" rx="6" fill="#bff5c9" stroke="#2c8a3c" stroke-width="3"/>${[0,1,2,3].map(k=>`<ellipse cx="${210+c*52+(k%2)*24}" cy="${50+r*58+(c%2)*10+Math.floor(k/2)*28}" rx="6" ry="4" fill="#2c9a3c"/>`).join('')}<circle cx="${236+c*52}" cy="${64+r*58+(c%2)*10}" r="6" fill="#8a5cff"/>`).join('')).join('')}</g>${T(290,240,'vue au microscope ('+(P.g||400)+'×)','#fff',13,'middle')}`,'Microscope et cellules observées'),

s5:()=>S(`${stars(6,25)}${ground}<g transform="translate(60 120)"><path d="M0 -40 L40 -20 L40 20 L0 40Z" fill="#ffd166" filter="url(#fGlow)"/><rect x="-40" y="-20" width="40" height="40" rx="6" fill="#333"/><rect x="-20" y="20" width="6" height="70" fill="#333"/></g>${[0,1,2,3,4].map(i=>`<path d="M100 120 L180 ${70+i*25}" stroke="#ffd166" stroke-width="2" opacity=".6"/>`).join('')}
<path d="M220 30 V200 Q220 218 238 218 H302 Q320 218 320 200 V30" fill="url(#gGlass)" stroke="#fff" stroke-width="3"/><rect x="223" y="50" width="94" height="165" fill="#3be3ff" opacity=".45"/><path d="M270 210 C262 170 280 140 268 100 C262 80 272 70 270 60" stroke="#2c8a3c" stroke-width="5" fill="none"/>${[[262,180],[280,160],[258,140],[282,120],[262,100],[278,82]].map(([x,y])=>`<ellipse cx="${x}" cy="${y}" rx="10" ry="4" fill="#4ec04e" transform="rotate(${x>270?-30:30} ${x} ${y})"/>`).join('')}${[[272,52],[266,40],[275,30],[268,64]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="4" fill="none" stroke="#fff" stroke-width="1.6"/>`).join('')}${T(130,40,'distance d','#fff',13)}<path d="M100 50 H215" stroke="#ffd166" stroke-width="2.5"/>${MAYA(330,130,.6)}`,'Plante aquatique élodée éclairée par une lampe, qui produit des bulles'),

s6:()=>S(`<rect x="0" y="170" width="400" height="80" fill="#8a5a32"/><rect x="0" y="160" width="400" height="14" fill="#4ea84a"/>${stars(6,26)}<g transform="translate(110 160)"><path d="M0 0 C-10 -30 -30 -50 -40 -60 M0 0 C5 -40 10 -60 20 -70 M0 0 C20 -20 40 -40 50 -45" stroke="#2c8a3c" stroke-width="4" fill="none"/>${[[-40,-60],[20,-70],[50,-45]].map(([x,y])=>`<ellipse cx="${x}" cy="${y}" rx="18" ry="11" fill="url(#gGreen)"/>`).join('')}<path d="M-10 -20 q-8 14 0 24 q8 -10 0 -24" fill="#e0262f"/><path d="M14 -24 q-9 16 0 27 q9 -11 0 -27" fill="#ff3b3b"/></g><path d="M110 160 C170 140 210 140 260 160" stroke="#2c8a3c" stroke-width="3" fill="none"/><g transform="translate(262 160)"><ellipse cx="-10" cy="-20" rx="14" ry="8" fill="url(#gGreen)"/><ellipse cx="10" cy="-24" rx="14" ry="8" fill="url(#gGreen)"/><path d="M0 0 v18 M0 0 l-8 14 M0 0 l8 14" stroke="#f4e3c0" stroke-width="2"/></g>${T(160,132,'stolon','#ffd166',14)}${T(222,205,'nouveau plant (racines)','#fff',12)}${AMINA(310,40,.6)}`,'Fraisier qui produit un stolon et un nouveau plant'),

s7:(P={})=>S(`<rect width="400" height="250" fill="url(#gGreen)"/><path d="M0 60 L400 40 L400 250 L0 250Z" fill="#3f9a45"/>${[[40,90],[150,150],[260,80],[320,170],[90,190]].map(([x,y],i)=>`<rect x="${x}" y="${y}" width="56" height="46" fill="none" stroke="#fff" stroke-width="3" stroke-dasharray="6 3"/>${T(x+2,y-4,'Q'+(i+1),'#fff',11)}`).join('')}${[[52,100],[70,118],[80,104],[160,160],[180,175],[195,162],[168,182],[186,150],[270,95],[290,110],[330,180],[350,195],[338,200],[362,182],[345,172],[100,200],[120,220],[112,208],[134,200]].map(([x,y])=>`<g transform="translate(${x} ${y})"><ellipse rx="6" ry="5" fill="#e0262f" stroke="#111" stroke-width="1"/><circle cx="-2" cy="-1" r="1.3" fill="#111"/><circle cx="2" cy="1" r="1.3" fill="#111"/></g>`).join('')}${T(12,30,'Champ : '+(P.L||50)+' m × '+(P.W||40)+' m — quadrats de 1 m²','#fff',15)}`,'Champ avec cinq quadrats et des coccinelles'),

s8:()=>S(`<path d="M0 150 L90 150 L170 60 Q180 52 190 60 L260 150 L400 150 V250 H0Z" fill="url(#gRock)"/><path d="M156 76 L170 60 Q180 52 190 60 L204 76 L194 72 L186 80 L178 70 L170 80Z" fill="#fff"/>${pines(150,[[40,40],[70,30],[300,44],[340,36]])}<rect x="280" y="150" width="120" height="24" fill="#1f6fd1" opacity=".7"/><path d="M0 200 L200 196 L400 200" stroke="#ff8a00" stroke-width="4" fill="none"/><path d="M400 214 L240 206 L180 248" stroke="#e5313b" stroke-width="5" fill="none"/><path d="M180 150 V205" stroke="#ff5a00" stroke-width="8"/>${T(250,236,'↙ plaque Juan de Fuca','#fff',12)}${T(16,192,'plaque nord-américaine','#fff',12)}${T(286,166,'océan Pacifique','#fff',11)}`,'Coupe d’un volcan de la côte ouest au-dessus d’une zone de subduction','url(#gDay)'),

s9:()=>S(`${stars(24,27)}<ellipse cx="200" cy="125" rx="170" ry="70" fill="none" stroke="#fff" stroke-dasharray="4 6" opacity=".8"/><circle cx="200" cy="125" r="34" fill="url(#gSun)" filter="url(#fGlow)"/>${[[30,125],[370,125]].map(([x,y])=>`<g transform="translate(${x} ${y})"><circle r="20" fill="url(#gEarth)"/><circle r="20" fill="url(#gBall)"/><line x1="12" y1="-28" x2="-12" y2="28" stroke="#fff" stroke-width="2.5"/></g>`).join('')}${T(280,215,'axe incliné de 23,5°','#ffd166',14)}`,'La Terre sur son orbite autour du Soleil, avec un axe incliné'),

s10:(P={})=>S(`${stars(8,28)}${ground}${snow(12,4)}<polygon points="230,210 260,160 290,210" fill="url(#gGold)" stroke="#1d2b4f" stroke-width="2"/><rect x="40" y="148" width="320" height="14" rx="6" fill="url(#gMetal)" stroke="#1d2b4f" stroke-width="2" transform="rotate(-3 260 155)"/><g transform="translate(292 96)"><rect width="56" height="50" rx="6" fill="#e8f4ff" stroke="#1d2b4f" stroke-width="2"/><text x="28" y="31" text-anchor="middle" fill="#1d2b4f" font-weight="900" font-size="13">${P.F||600} N</text></g><path d="M70 60 V140" stroke="#e5313b" stroke-width="6"/><path d="M58 128 L70 146 L82 128" fill="#e5313b"/>${T(84,80,'force motrice','#fff',14)}${CASTOR(130,150,.55)}`,'Levier qui soulève un bloc de glace, avec un point d’appui'),

s11:(P={})=>{const n=P.n||3,sp=Math.min(100,330/n),x0=200-sp*(n-1)/2,r=sp*.45,cs=['url(#gGold)','url(#gMetal)','url(#gRed)','url(#gBlue)','url(#gGold)'];
 return S(`${stars(10,29)}${Array.from({length:n},(_,i)=>`<path d="${gearPath(x0+i*sp,125,r,Math.round(r/3))}" fill="${cs[i]}" stroke="#1d2b4f" stroke-width="2"/><circle cx="${x0+i*sp}" cy="125" r="${(r*.3).toFixed(1)}" fill="#1d2b4f"/>${T(x0+i*sp,215,String.fromCharCode(65+i),'#fff',15,'middle')}`).join('')}<path d="M${x0-30} 60 A40 40 0 0 1 ${x0+30} 60" stroke="#fff" stroke-width="3" fill="none"/>${T(x0-24,44,P.dir||'horaire','#fff',12)}`,'Engrenages en contact')},

s12:()=>S(`${stars(30,30)}<rect width="400" height="250" fill="#16213e" opacity=".55"/><circle cx="200" cy="120" r="70" fill="#fff6d0" filter="url(#fGlow)" opacity=".95"/><circle cx="200" cy="120" r="62" fill="#090616"/><circle cx="200" cy="120" r="64" fill="none" stroke="#fff" stroke-width="2" opacity=".8"/>${MAYA(20,130,.7,'wow')}`,'Éclipse : un disque noir devant un anneau lumineux')
};

/* ======================= MISSIONS — MATHÉMATIQUES (nombres renouvelés) ======================= */
const tbl=(rows)=>`<table class="t">${rows.map((r,i)=>`<tr>${r.map((c,j)=>j===0?`<th>${c}</th>`:`<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const MATH=[
{id:'m1',who:'amina',title:'Les crêpes de la cabane à sucre',lvl:2,rap:'prop',pfeq:'Arithmétique — proportionnalité : rapports, taux unitaire, situations de proportionnalité',
gen:R=>{const b=R.pick([4,5,6]),g=R.pick([80,85,90,95,100]),n=R.pick([18,22,26,27,31,34]),pk=R.pick([1000,1500,2000]),pr=R.pick([3.49,4.29,4.99,5.79]),ml=R.pick([150,180,200,220]);
 const tot=g*n,raw=tot/pk,np=Math.ceil(raw),cost=r2(np*pr),L=ml*n/1000;
 return {P:{n},story:`La classe organise une sortie à la cabane à sucre pour <b>${n} personnes</b>. La recette de crêpes d’Amina est prévue pour <b>${b} portions</b> :`,
 data:tbl([['Ingrédient ('+b+' portions)','Quantité'],['Farine',g*b+' g'],['Lait',ml*b+' mL']])+`La farine est vendue en sacs de <b>${pk} g</b> à <b>${money(pr)}</b> le sac (on ne peut pas acheter une partie de sac).`,
 parts:[{q:`a) Quelle masse de farine faut-il pour ${n} personnes ?`,t:'num',a:tot,tol:1,u:'g',err:[[g*b*b,'Tu as multiplié par '+b+'. Trouve d’abord la quantité pour UNE portion.']]},
  {q:'b) Combien de sacs de farine faut-il acheter ?',t:'num',a:np,tol:0,u:'sacs',err:raw%1&&Math.floor(raw)>0?[[r2(raw),'On ne peut pas acheter '+fr(raw)+' sac(s) : arrondis à l’entier supérieur.'],[Math.floor(raw),'Avec '+Math.floor(raw)+' sac(s), il manque de la farine !']]:[]},
  {q:'c) Combien coûte la farine ?',t:'num',a:cost,tol:0.01,u:'$',err:raw%1?[[r2(raw*pr),'Tu as payé une partie de sac : on paie des sacs entiers.']]:[]},
  {q:'d) Quel volume de lait faut-il, en litres ?',t:'num',a:L,tol:0.01,u:'L',err:[[ml*n,'C’est juste en mL, mais on demande des litres : 1 L = 1000 mL.']]}],
 steps:[{d:`Taux unitaire : ${g*b} g ÷ ${b} = ${g} g par portion`,v:[g],tip:'Commence par la quantité pour UNE portion (taux unitaire).'},
  {d:`${g} × ${n} = ${tot} g`,v:[tot],tip:'Multiplie le taux unitaire par le nombre de personnes.'},
  {d:`${tot} ÷ ${pk} = ${fr(raw)} → ${np} sacs`,v:[r2(raw)],tip:'Combien de fois un sac entre-t-il dans la masse totale ?'},
  {d:`Coût : ${np} × ${money(pr)} = ${money(cost)}`,v:[cost],tip:'Multiplie le nombre de sacs ENTIERS par le prix.'},
  {d:`Lait : ${ml} mL × ${n} = ${ml*n} mL = ${fr(L)} L`,v:[ml,ml*n],tip:'Même raisonnement pour le lait, puis convertis en litres.'}],
 sol:[`Taux unitaire : ${g*b} g ÷ ${b} = <b>${g} g/portion</b>.`,`Pour ${n} personnes : ${g} × ${n} = <b>${tot} g</b>.`,`Sacs : ${tot} ÷ ${pk} = ${fr(raw)} → <b>${np} sacs</b> (on arrondit à l’entier supérieur).`,`Coût : ${np} × ${money(pr)} = <b>${money(cost)}</b>.`,`Lait : ${ml*b} mL ÷ ${b} = ${ml} mL/portion ; ${ml} × ${n} = ${ml*n} mL = <b>${fr(L)} L</b>.`]}},
units:['g','$','ml','l'],hints:['Une recette est une situation de proportionnalité : tout est multiplié par le même facteur.','Trouve d’abord la quantité pour une seule portion.'],
life:'Les cuisiniers de restaurant ajustent chaque jour leurs recettes selon le nombre de clients : c’est de la proportionnalité pure.',
ind:'En usine alimentaire, les recettes sont programmées en « grammes par portion » puis multipliées automatiquement pour des milliers de portions.',
exp:'Prends une recette et recalcule-la pour toute ta famille. Vérifie avec une tasse à mesurer.',
quote:{t:'Léonard de Vinci a étudié les proportions du corps humain dans son célèbre dessin de l’Homme de Vitruve (vers 1490).',a:'Le saviez-vous ?'}},

{id:'m2',who:'leo',title:'Le chandail de hockey en solde',lvl:2,rap:'pct',pfeq:'Arithmétique — pourcentage (calcul d’un pourcentage, rabais, taxes)',
gen:R=>{const p=R.pick([59.99,74.99,89.99,99.99,119.99]),d=R.pick([15,20,25,30,40]);const a=r2(p*(1-d/100)),tx=r2(a*0.14975),tps=r2(a*0.05),tvq=r2(a*0.09975),tot=r2(a+tx),bud=Math.ceil(tot)+R.int(1,9),rest=r2(bud-tot);
 return {P:{p,d},story:`Léo veut un chandail de hockey affiché à <b>${money(p)}</b>. Le magasin offre un rabais de <b>${d} %</b>. Au Québec, on ajoute ensuite la <b>TPS (5 %)</b> et la <b>TVQ (9,975 %)</b>, calculées sur le prix après rabais. Léo a <b>${bud} $</b>.`,data:'',
 parts:[{q:'a) Quel est le prix après le rabais (arrondi au cent) ?',t:'num',a,tol:0.01,u:'$',err:[[r2(p*d/100),'Tu as calculé le montant du rabais. Il faut le soustraire du prix affiché.'],[r2(p-d),'Un rabais de '+d+' % n’est pas '+d+' $ ! Calcule '+d+' % du prix.']]},
  {q:'b) Quel est le montant total des taxes (TPS + TVQ) ?',t:'num',a:tx,tol:0.02,u:'$',err:[[r2(p*0.14975),'Les taxes se calculent sur le prix APRÈS le rabais.'],[tps,'Ceci est seulement la TPS. Ajoute la TVQ.']]},
  {q:'c) Quel est le prix final payé ?',t:'num',a:tot,tol:0.02,u:'$',err:[[r2(p*(1-d/100+0.14975)),'On ne peut pas additionner rabais et taxes : ils ne s’appliquent pas sur le même montant.']]},
  {q:`d) Combien d’argent restera-t-il à Léo ?`,t:'num',a:rest,tol:0.02,u:'$'}],
 steps:[{d:`Rabais : ${d} % de ${money(p)} = ${money(r2(p*d/100))} (ou × ${fr(1-d/100)})`,v:[r2(p*d/100),1-d/100,100-d],tip:`Transforme ${d} % en ${fr(d/100)} ou pense que tu paies ${100-d} % du prix.`},
  {d:`Prix après rabais : ${money(a)}`,v:[a],tip:'Soustrais le rabais du prix affiché.'},
  {d:`Taxes : ${money(a)} × 14,975 % ≈ ${money(tx)} (ou TPS ${money(tps)} + TVQ ${money(tvq)})`,v:[14.975,0.14975,1.14975,tps,tvq,tx],tip:'Calcule la TPS et la TVQ sur le prix réduit.'},
  {d:`Prix final : ${money(tot)}`,v:[tot,r2(a+tps+tvq)],tip:'Additionne le prix réduit et les taxes.'},
  {d:`Monnaie : ${bud} − ${fr(tot)} = ${money(rest)}`,v:[rest],tip:'Termine en répondant à la question de Léo.'}],
 sol:[`Rabais : ${money(p)} × ${fr(d/100)} ≈ ${money(r2(p*d/100))}.`,`Prix réduit : ${money(p)} × ${fr(1-d/100)} ≈ <b>${money(a)}</b>.`,`Taxes : ${money(a)} × 0,14975 ≈ <b>${money(tx)}</b> (TPS ${money(tps)} + TVQ ${money(tvq)} séparément est aussi accepté).`,`Prix final : ${fr(a)} + ${fr(tx)} = <b>${money(tot)}</b>.`,`Il reste à Léo : ${bud} − ${fr(tot)} = <b>${money(rest)}</b>.`]}},
units:['$'],hints:['Payer avec un rabais de d %, c’est payer (100 − d) % du prix.','Multiplier par 1,14975 ajoute les deux taxes d’un coup.'],
life:'Au Québec, le prix affiché n’inclut presque jamais les taxes : savoir calculer évite les mauvaises surprises à la caisse.',
ind:'Les caisses enregistreuses et les boutiques en ligne programment exactement ces calculs, avec des règles d’arrondi au cent.',
exp:'Lors d’un achat, estime mentalement le prix taxé (environ +15 %), puis vérifie sur le reçu.',
quote:{t:'Katherine Johnson, mathématicienne de la NASA, a vérifié à la main les calculs de trajectoire du vol orbital de John Glenn (1962). La précision au centième, ça compte !',a:'Le saviez-vous ?'}},

{id:'m3',who:'amina',title:'Le meilleur format de sirop d’érable',lvl:1,rap:'prop',pfeq:'Arithmétique — taux et taux unitaire, comparaison de rapports',
gen:R=>{let F,ok=false,T,cS,cB,nb,nw,best,worst;for(let k=0;k<40&&!ok;k++){const vols=[R.pick([250,300,375]),R.pick([500,540]),R.pick([750,1000])];const us=R.shuffle([R.int(168,176),R.int(180,188),R.int(192,205)].map(x=>x/100));
  F=['S','M','L'].map((n,i)=>({n,v:vols[i],p:r2(us[i]*vols[i]/100)}));F.forEach(f=>f.u=f.p/(f.v/100));best=F.reduce((a,b)=>a.u<b.u?a:b);worst=F.reduce((a,b)=>a.u>b.u?a:b);T=R.pick([2100,2800,3500,4200]);nb=Math.ceil(T/best.v);nw=Math.ceil(T/worst.v);cB=r2(nb*best.p);cS=r2(nw*worst.p);ok=cS>cB&&r2(best.u)<r2(worst.u)&&new Set(F.map(f=>r2(f.u))).size===3}
 const bi=F.indexOf(best),sav=r2(cS-cB);
 return {P:{},story:`À l’érablière du village, le sirop d’érable est offert en trois formats. Amina veut savoir lequel est le plus avantageux.`,data:tbl([['Format',...F.map(f=>f.n)],['Volume',...F.map(f=>f.v+' mL')],['Prix',...F.map(f=>money(f.p))]]),
 parts:[{q:'a) Quel est le prix pour 100 mL du format le plus avantageux (arrondi au cent) ?',t:'num',a:r2(best.u),tol:0.01,u:'$ / 100 mL',err:[[r2(worst.u),'C’est le format le MOINS avantageux.']]},
  {q:'b) Quel format est le plus avantageux ?',t:'ch',o:['Le format S','Le format M','Le format L'],a:bi},
  {q:`c) La classe a besoin d’au moins ${fr(T/1000,1)} L de sirop pour la fête d’hiver. Combien économise-t-elle en achetant le format le plus avantageux plutôt que le moins avantageux ?`,t:'num',a:sav,tol:0.02,u:'$'}],
 steps:[...F.map(f=>({d:`Format ${f.n} : ${money(f.p)} ÷ ${fr(f.v/100)} ≈ ${fr(r2(f.u))} $ / 100 mL`,v:[r2(f.u),r2(f.u/100)],tip:`Divise le prix du format ${f.n} par le nombre de « 100 mL ».`})),
  {d:`Verres : ${T} ÷ ${best.v} → ${nb} ; ${T} ÷ ${worst.v} → ${nw}`,v:[nb,nw],tip:`Combien de verres de chaque format pour ${T} mL (arrondis à l’entier supérieur) ?`},
  {d:`Coûts : ${money(cB)} et ${money(cS)} ; économie ${money(sav)}`,v:[cB,cS,sav],tip:'Compare le coût total des deux options.'}],
 sol:[...F.map(f=>`${f.n} : ${money(f.p)} ÷ ${fr(f.v/100)} ≈ ${fr(r2(f.u))} $ par 100 mL.`),`Le plus avantageux : <b>format ${best.n}</b> (${fr(r2(best.u))} $ / 100 mL).`,`${T} mL : ${nb} verre(s) ${best.n} → ${money(cB)} ; ${nw} verre(s) ${worst.n} → ${money(cS)}.`,`Économie : ${fr(cS)} − ${fr(cB)} = <b>${money(sav)}</b>.`]}},
units:['$','ml'],hints:['Pour comparer, ramène tous les prix à la même quantité (100 mL).','1 L = 1000 mL.'],
life:'À l’épicerie, l’étiquette indique souvent le « prix unitaire » (par 100 g ou 100 mL) : c’est exactement ce calcul.',
ind:'Les entreprises fixent leurs formats pour que le grand format paraisse avantageux : c’est le « prix dégressif ».',
exp:'À l’épicerie, compare le prix unitaire de deux formats du même produit. Le plus gros format est-il toujours le moins cher ?',
quote:{t:'« La philosophie est écrite dans ce grand livre qu’est l’Univers… et il est écrit en langue mathématique. »',a:'Galilée, Il Saggiatore (1623), traduction libre'}},

{id:'m4',who:'leo',title:'Duel de forfaits de ski : Club Boréal contre Club Aurore',lvl:3,rap:'eq',pfeq:'Algèbre — traduire une situation par une équation du 1er degré (ax + b = cx + d), résoudre et valider',
gen:R=>{const mA=R.pick([5.5,6,6.5,7]),dd=R.pick([1,1.5,2]),x=R.int(4,9),fB=R.int(0,5),fA=fB+x*dd,mB=mA+dd,cost=fA+mA*x,yA=fA+12*mA,yB=fB+12*mB,diff=r2(Math.abs(yA-yB));
 const ks=(f,m)=>{const F=[String(f),String(f).replace('.',',')],M=[String(m),String(m).replace('.',',')],o=[];F.forEach(a=>M.forEach(b=>o.push(a+'+'+b+'x',b+'x+'+a)));return o};
 return {P:{},story:`Deux clubs de ski offrent un forfait : <b>Club Boréal</b> demande <b>${fr(fA)} $</b> de frais d’inscription puis <b>${money(mA)} par mois</b>. <b>Club Aurore</b> demande <b>${fr(fB)} $</b> d’inscription puis <b>${money(mB)} par mois</b>. Soit <i>x</i> le nombre de mois.`,data:'',
 parts:[{q:'a) Écris l’équation qui permet de trouver après combien de mois les deux coûts sont égaux.',t:'txt',g:[{l:`${fr(fA)} + ${fr(mA)}x`,k:ks(fA,mA)},{l:`${fr(fB)} + ${fr(mB)}x`,k:fB?ks(fB,mB):[String(mB)+'x',String(mB).replace('.',',')+'x']}],need:2},
  {q:'b) Résous l’équation : après combien de mois les coûts sont-ils égaux ?',t:'num',a:x,tol:0,u:'mois',err:[[fA-fB,`${fr(fA-fB)} est la différence des frais d’inscription. Il faut encore diviser par ${fr(dd)}.`]]},
  {q:'c) Quel est alors le coût total (identique pour les deux) ?',t:'num',a:cost,tol:0.01,u:'$'},
  {q:'d) Pour un abonnement d’un an (12 mois), de combien la plateforme la moins chère fait-elle économiser ?',t:'num',a:diff,tol:0.01,u:'$'}],
 steps:[{d:`Équation : ${fr(fA)} + ${fr(mA)}x = ${fr(fB)} + ${fr(mB)}x`,k:[String(mA)+'x',String(mA).replace('.',',')+'x',String(mB)+'x',String(mB).replace('.',',')+'x'],v:[],tip:'Chaque coût = frais fixes + (prix par mois × x). Égalise les deux expressions.'},
  {d:`Regrouper : ${fr(fA-fB)} = ${fr(dd)}x`,v:[fA-fB,dd],tip:'Mets les termes en x du même côté et les constantes de l’autre.'},
  {d:`Isoler x : x = ${fr(fA-fB)} ÷ ${fr(dd)} = ${x}`,v:[x],tip:'Divise les deux membres par le coefficient de x.'},
  {d:`Valider : ${fr(fA)} + ${fr(mA)} × ${x} = ${fr(cost)} et ${fr(fB)} + ${fr(mB)} × ${x} = ${fr(cost)}`,v:[cost],tip:'Un prof vérifie toujours sa solution en la remplaçant dans l’équation !'},
  {d:`Pour 12 mois : Club Boréal ${money(yA)}, Club Aurore ${money(yB)}`,v:[yA,yB],tip:'Calcule les deux coûts pour x = 12.'}],
 sol:[`Coût Club Boréal : ${fr(fA)} + ${fr(mA)}x ; coût Club Aurore : ${fr(fB)} + ${fr(mB)}x.`,`Équation : <b>${fr(fA)} + ${fr(mA)}x = ${fr(fB)} + ${fr(mB)}x</b>.`,`${fr(fA)} − ${fr(fB)} = ${fr(mB)}x − ${fr(mA)}x → ${fr(fA-fB)} = ${fr(dd)}x → <b>x = ${x} mois</b>.`,`Validation : ${fr(fA)} + ${fr(mA)} × ${x} = ${fr(cost)} $ et ${fr(fB)} + ${fr(mB)} × ${x} = ${fr(cost)} $ ✔ → coût : <b>${money(cost)}</b>.`,`Pour 12 mois : Club Boréal = ${money(yA)} ; Club Aurore = ${money(yB)} → économie de <b>${money(diff)}</b> avec ${yA<yB?'Club Boréal':'Club Aurore'}.`]}},
units:['$','mois'],hints:['Coût = frais d’inscription + prix par mois × x.','Soustrais le plus petit terme en x des deux côtés.'],
life:'Comparer des forfaits de ski, de cellulaire ou de transport en commun, c’est résoudre ce type d’équation.',
ind:'Les entreprises calculent un « seuil de rentabilité » : le moment où les revenus égalent les coûts.',
exp:'Trouve deux vrais forfaits (téléphone, transport) et détermine à partir de quand l’un devient plus avantageux.',
quote:{t:'Le mot « algèbre » vient du livre d’al-Khwârizmî (IXe siècle), « al-jabr ». Le mot « algorithme » vient de son nom.',a:'Le saviez-vous ?'}},

{id:'m5',who:'castor',title:'Les guirlandes de la Fête des neiges',lvl:3,rap:'reg',pfeq:'Algèbre — régularités, règle d’une suite, valeur numérique, équation du 1er degré',
gen:R=>{const c=R.pick([4,5,6]),nm={4:'carré',5:'pentagone',6:'hexagone'}[c],a=c-1,q=R.pick([10,12,15,20]),n2=R.int(30,60),T2=a*n2+1;let M;do{M=R.int(200,400)}while((M-1)%a===0);const nx=Math.floor((M-1)/a);
 return {P:{c},story:`Castor-bot construit une guirlande lumineuse en tubes de DEL. Le rang 1 est un <b>${nm}</b> (${c} tubes). À chaque rang, on ajoute un ${nm} collé au précédent : ils partagent un côté, donc on ajoute <b>${a} tubes</b>.`,
 data:tbl([['Rang n',1,2,3,4],['Nombre de tubes',c,c+a,c+2*a,c+3*a]]),
 parts:[{q:'a) Écris la règle qui donne le nombre de tubes t selon le rang n.',t:'txt',g:[{l:a+'n',k:[a+'n',a+'×n',a+'*n']},{l:'+ 1',k:['+1']}],need:2},
  {q:`b) Combien de tubes au rang ${q} ?`,t:'num',a:a*q+1,tol:0,u:'tubes',err:[[c*q,`${c} × ${q} compte deux fois les côtés partagés.`],[a*q,'N’oublie pas le +1 de la règle.']]},
  {q:`c) Quel rang utilise exactement ${T2} tubes ?`,t:'num',a:n2,tol:0},
  {q:`d) Avec ${M} tubes au maximum, quel est le plus grand rang complet possible ?`,t:'num',a:nx,tol:0,err:[[r2((M-1)/a),'Le rang doit être un nombre entier.'],[nx+1,`Le rang ${nx+1} demande ${a*(nx+1)+1} tubes : c’est trop !`]]}],
 steps:[{d:`Régularité : +${a} à chaque rang`,v:[a],tip:'De combien augmente le nombre de tubes d’un rang à l’autre ?'},
  {d:`Règle : t = ${a}n + 1`,k:[a+'n+1',a+'n + 1'],v:[],tip:`La règle a la forme t = ${a}n + b. Pour n = 1, on doit trouver ${c}.`},
  {d:`Rang ${q} : ${a} × ${q} + 1 = ${a*q+1}`,v:[a*q+1],tip:`Remplace n par ${q}.`},
  {d:`${a}n + 1 = ${T2} → ${a}n = ${T2-1} → n = ${n2}`,v:[T2-1,n2],tip:'Pose une équation avec la règle.'},
  {d:`${a}n + 1 ≤ ${M} → n ≤ ${fr((M-1)/a)} → rang ${nx}`,v:[M-1,r2((M-1)/a),nx],tip:'Trouve n, puis garde l’entier qui ne dépasse pas le maximum.'}],
 sol:[`À chaque rang, on ajoute ${a} tubes. Valeur « avant le rang 1 » : ${c} − ${a} = 1.`,`Règle : <b>t = ${a}n + 1</b>. Vérification : n = 2 → ${c+a} ✔.`,`Rang ${q} : ${a} × ${q} + 1 = <b>${a*q+1} tubes</b>.`,`${a}n + 1 = ${T2} → ${a}n = ${T2-1} → <b>n = ${n2}</b>.`,`${a}n + 1 ≤ ${M} → n ≤ ${fr((M-1)/a)} → <b>rang ${nx}</b> (${a*nx+1} tubes).`]}},
units:[],hints:['La règle a la forme t = an + b, où a est l’augmentation à chaque rang.','Vérifie ta règle avec le rang 2.'],
life:'Les régularités aident à prévoir : économies qui augmentent chaque semaine, places dans un stade, carrelage.',
ind:'Les fabricants de structures (treillis, panneaux solaires) prévoient le nombre de pièces avec ce genre de règle.',
exp:'Construis les 4 premiers rangs avec des cure-dents. Compte et vérifie ta règle !',
quote:{t:'« Tout est nombre. »',a:'Devise attribuée à l’école de Pythagore (VIe siècle av. J.-C.)'}},

{id:'m6',who:'maya',title:'La grande roue du Vieux-Port',lvl:2,rap:'cercle',pfeq:'Géométrie — cercle : circonférence, longueur d’arc, aire de secteur',
gen:R=>{const d=R.pick([40,48,56,60,64,72]),c=R.pick([24,30,36,40,42,48]),ang=R.pick([60,90,120,150,240]),r=d/2,C=Math.PI*d,arc=C/c,arcA=C*ang/360,A=Math.PI*r*r,sec=A*ang/360;
 return {P:{d,c,ang},story:`Une grande roue a un <b>diamètre de ${d} m</b> et porte <b>${c} cabines</b> également espacées. Un secteur de <b>${ang}°</b> de la roue est couvert de lumières DEL. Utilise la touche π et arrondis au centième.`,data:'',
 parts:[{q:'a) Quelle est la circonférence de la roue ?',t:'num',a:r2(C),tol:0.06,u:'m',err:[[r2(Math.PI*r),'Tu as utilisé le rayon dans C = π × d.'],[r2(A),'Ceci est l’aire du disque, pas la circonférence.']]},
  {q:'b) Quelle est la longueur de l’arc entre deux cabines voisines ?',t:'num',a:r2(arc),tol:0.02,u:'m'},
  {q:`c) Quelle distance parcourt une cabine quand la roue tourne de ${ang}° ?`,t:'num',a:r2(arcA),tol:0.06,u:'m'},
  {q:`d) Quelle est l’aire du secteur de ${ang}° couvert de DEL ?`,t:'num',a:r2(sec),tol:0.6,u:'m²',err:[[r2(A),`C’est l’aire du disque complet ; il faut en prendre ${ang}/360.`],[r2(Math.PI*d*d*ang/360),'Tu as utilisé le diamètre au lieu du rayon.']]}],
 steps:[{d:`Rayon : ${d} ÷ 2 = ${r} m`,v:[r],tip:'L’aire utilise le rayon, pas le diamètre.'},
  {d:`Circonférence : π × ${d} ≈ ${fr(C)} m`,v:[r2(C)],tip:'C = π × d.'},
  {d:`Arc entre cabines : ${fr(C)} ÷ ${c} ≈ ${fr(arc)} m`,v:[r2(arc)],tip:`Divise la circonférence en ${c} parts égales.`},
  {d:`Arc de ${ang}° : ${ang}/360 × ${fr(C)} ≈ ${fr(arcA)} m`,v:[r2(arcA),ang/360],tip:'Un arc est une fraction de la circonférence : angle ÷ 360°.'},
  {d:`Aire du disque : π × ${r}² ≈ ${fr(A)} m², puis × ${ang}/360 ≈ ${fr(sec)} m²`,v:[r2(A),r*r,r2(sec)],tip:'Aire du secteur = (angle ÷ 360°) × πr².'}],
 sol:[`Rayon : r = ${d} ÷ 2 = ${r} m.`,`Circonférence : C = π × ${d} ≈ <b>${fr(C)} m</b>.`,`Arc entre cabines : ${fr(C)} ÷ ${c} ≈ <b>${fr(arc)} m</b>.`,`Arc de ${ang}° : (${ang} ÷ 360) × ${fr(C)} ≈ <b>${fr(arcA)} m</b>.`,`Aire du disque : π × ${r}² ≈ ${fr(A)} m² ; secteur : (${ang} ÷ 360) × ${fr(A)} ≈ <b>${fr(sec)} m²</b>.`]}},
units:['m'],hints:['Un tour complet = 360°.','Aire du disque = π × r × r.'],
life:'Mesurer un arc sert à calculer la distance parcourue par une roue de vélo.',
ind:'Les ingénieurs des manèges calculent la vitesse des cabines à partir de la longueur d’arc parcourue par seconde.',
exp:'Mesure le tour d’une assiette avec une ficelle, puis son diamètre. Divise : tu obtiens environ 3,14… c’est π !',
quote:{t:'Archimède (IIIe siècle av. J.-C.) a encadré π entre 3 10/71 et 3 1/7 à l’aide de polygones à 96 côtés.',a:'Le saviez-vous ?'}},

{id:'m7',who:'leo',title:'L’usine de canettes de jus de canneberge',lvl:3,rap:'solides',pfeq:'Géométrie — aire latérale et aire totale d’un cylindre droit, unités d’aire (cm² → m²)',
gen:R=>{const r=R.pick([2.6,2.8,3,3.3,3.5]),h=R.pick([10.5,11.6,12.2,13.4,15]),N=R.pick([20000,40000,50000,60000]);const B=r2(Math.PI*r*r),b2=r2(2*Math.PI*r*r),L=r2(2*Math.PI*r*h),At=r2(b2+L),cm=At*N,m2=cm/10000;
 return {P:{r,h},story:`Une usine fabrique des canettes cylindriques de <b>rayon ${fr(r,1)} cm</b> et de <b>hauteur ${fr(h,1)} cm</b>. Elle en produit <b>${fr(N,0)} par heure</b>. La canette est un cylindre fermé. Arrondis au centième.`,data:'',
 parts:[{q:'a) Quelle est l’aire des deux bases ensemble ?',t:'num',a:b2,tol:0.05,u:'cm²',err:[[B,'Ceci est une seule base. Le cylindre en a deux.']]},
  {q:'b) Quelle est l’aire latérale ?',t:'num',a:L,tol:0.1,u:'cm²',err:[[r2(Math.PI*r*h),'La longueur du rectangle est 2πr (la circonférence), pas πr.']]},
  {q:'c) Quelle est l’aire totale d’une canette ?',t:'num',a:At,tol:0.15,u:'cm²'},
  {q:'d) Combien de m² d’aluminium faut-il par heure (sans les pertes) ?',t:'num',a:r2(m2),tol:Math.max(1,m2*0.002),u:'m²',err:[[cm,'Ta réponse est en cm². Divise par 10 000 pour obtenir des m².'],[cm/100,'Attention : 1 m² = 10 000 cm², pas 100 cm².']]}],
 steps:[{d:`Une base : π × ${fr(r,1)}² ≈ ${fr(B)} cm²`,v:[B,r2(r*r)],tip:'Une base est un disque : πr².'},
  {d:`Deux bases : ≈ ${fr(b2)} cm²`,v:[b2],tip:'Un cylindre fermé a deux bases.'},
  {d:`Aire latérale : 2π × ${fr(r,1)} × ${fr(h,1)} ≈ ${fr(L)} cm²`,v:[L,r2(2*Math.PI*r)],tip:'Déroule le cylindre : rectangle de longueur 2πr et de largeur h.'},
  {d:`Aire totale : ${fr(b2)} + ${fr(L)} ≈ ${fr(At)} cm²`,v:[At],tip:'Additionne bases et aire latérale.'},
  {d:`Production : ${fr(At)} × ${fr(N,0)} = ${fr(cm,1)} cm² ÷ 10 000 ≈ ${fr(m2,1)} m²`,v:[cm,10000,r1(m2)],tip:'Multiplie par la production, puis convertis : 1 m² = 10 000 cm².'}],
 sol:[`Base : π × ${fr(r,1)}² ≈ ${fr(B)} cm² ; deux bases ≈ <b>${fr(b2)} cm²</b>.`,`Aire latérale : 2π × ${fr(r,1)} × ${fr(h,1)} ≈ <b>${fr(L)} cm²</b>.`,`Aire totale : ${fr(b2)} + ${fr(L)} ≈ <b>${fr(At)} cm²</b>.`,`Par heure : ${fr(At)} × ${fr(N,0)} = ${fr(cm,1)} cm².`,`Conversion : ÷ 10 000 → <b>≈ ${fr(m2,1)} m²</b> d’aluminium par heure.`]}},
units:['cm','m'],hints:['Développement d’un cylindre : 2 disques + 1 rectangle.','Longueur du rectangle = 2 × π × r.'],
life:'L’aire d’un cylindre sert à savoir combien de papier il faut pour emballer un cadeau rond.',
ind:'Réduire de quelques cm² l’aire d’une canette économise des tonnes d’aluminium par année.',
exp:'Découpe l’étiquette d’une conserve (avec l’aide d’un adulte) : déroulée, c’est un rectangle ! Compare avec 2πr × h.',
quote:{t:'Le physicien danois Hans Christian Ørsted a été l’un des premiers à isoler l’aluminium, en 1825. Le Québec est aujourd’hui un grand producteur d’aluminium.',a:'Le saviez-vous ?'}},

{id:'m8',who:'amina',title:'Le pavillon de verre du festival d’hiver',lvl:2,rap:'solides',pfeq:'Géométrie — aire latérale d’une pyramide droite à base carrée (apothème)',
gen:R=>{const c=R.pick([20,24,30,36,40]),a=R.pick([18,20,25,30]),pr=R.pick([350,420,480,500]),pan=R.pick([1.2,1.5,2]),f=c*a/2,lat=4*f,cost=lat*pr,np=Math.ceil(lat/pan-1e-9);
 return {P:{c,a},story:`Un pavillon en forme de <b>pyramide droite à base carrée</b> : côté de la base <b>${c} m</b>, apothème <b>${a} m</b>. Les 4 faces sont en verre (pas le plancher). Le verre coûte <b>${pr} $ le m²</b>, en panneaux de <b>${fr(pan,1)} m²</b> (arrondis à l’entier supérieur).`,data:'',
 parts:[{q:'a) Quelle est l’aire d’une face triangulaire ?',t:'num',a:f,tol:0,u:'m²',err:[[c*a,'Aire d’un triangle = base × hauteur ÷ 2.']]},
  {q:'b) Quelle est l’aire latérale (surface de verre) ?',t:'num',a:lat,tol:0,u:'m²',err:[[lat+c*c,`Le plancher (${c*c} m²) n’est pas en verre.`],[2*lat,'Divise par 2 l’aire de chaque triangle.']]},
  {q:'c) Combien coûte le verre ?',t:'num',a:cost,tol:0,u:'$'},
  {q:'d) Combien de panneaux faut-il ?',t:'num',a:np,tol:0,u:'panneaux'}],
 steps:[{d:`Une face : ${c} × ${a} ÷ 2 = ${fr(f)} m²`,v:[f,c*a],tip:'Chaque face est un triangle de base c et de hauteur a (l’apothème).'},
  {d:`Aire latérale : 4 × ${fr(f)} = ${fr(lat)} m²`,v:[lat],tip:'Une pyramide à base carrée a 4 faces latérales.'},
  {d:`Coût : ${fr(lat)} × ${pr} = ${fr(cost,0)} $`,v:[cost],tip:'Multiplie l’aire par le prix au m².'},
  {d:`Panneaux : ${fr(lat)} ÷ ${fr(pan,1)} ≈ ${fr(lat/pan)} → ${np}`,v:[r2(lat/pan),np],tip:'Divise l’aire de verre par l’aire d’un panneau.'}],
 sol:[`Face : (${c} × ${a}) ÷ 2 = <b>${fr(f)} m²</b>.`,`Aire latérale : 4 × ${fr(f)} = <b>${fr(lat)} m²</b>.`,`Coût : ${fr(lat)} × ${pr} $ = <b>${fr(cost,0)} $</b>.`,`Panneaux : ${fr(lat)} ÷ ${fr(pan,1)} ≈ ${fr(lat/pan)} → <b>${np} panneaux</b>.`]}},
units:['m','$'],hints:['Développement : un carré entouré de 4 triangles.','L’apothème est la hauteur de chaque triangle.'],
life:'Les couvreurs calculent les aires de toits en pente pour commander les bardeaux.',
ind:'Le Musée des beaux-arts du Canada, à Ottawa, conçu par l’architecte Moshe Safdie et inauguré en 1988, possède un grand hall de verre : il a fallu calculer précisément l’aire de chaque paroi vitrée.',
exp:'Construis une petite pyramide en carton à partir de son développement et calcule son aire latérale.',
quote:{t:'« Il n’y a pas de voie royale en géométrie. »',a:'Euclide, au roi Ptolémée (rapporté par Proclus)'}},

{id:'m9',who:'leo',title:'La boîte d’épinglettes',lvl:3,rap:'proba',pfeq:'Probabilité — expérience aléatoire à deux étapes, sans remise et avec remise, diagramme en arbre',
gen:R=>{const D=R.int(3,6),Rn=R.int(2,5),C=R.int(2,4),T=D+Rn+C,den=T*(T-1),same=D*(D-1)+Rn*(Rn-1)+C*(C-1);
 return {P:{D,R:Rn,C},story:`Une boîte contient <b>${T} épinglettes</b> : <b>${D} Feuille d’érable</b> (rouges), <b>${Rn} Harfang</b> (blanches) et <b>${C} Castor</b> (brunes). Léo en tire <b>2, l’une après l’autre, sans remise</b>. Réponds en fraction ou en décimal (au millième).`,data:'',
 parts:[{q:'a) Quelle est la probabilité d’obtenir 2 épinglettes Feuille d’érable ?',t:'num',a:D*(D-1)/den,tol:0.002,pct:true,err:[[D*D/(T*T),`Ceci serait AVEC remise. Au 2e tirage, il ne reste que ${T-1} épinglettes dont ${D-1} Feuille d’érable.`]]},
  {q:'b) Quelle est la probabilité d’obtenir 2 épinglettes DIFFÉRENTES ?',t:'num',a:1-same/den,tol:0.002,pct:true,err:[[same/den,'Tu as trouvé la probabilité de 2 épinglettes identiques. Fais 1 moins ce résultat.']]},
  {q:'c) Avec remise, quelle serait la probabilité d’obtenir 2 Feuille d’érable ?',t:'num',a:D*D/(T*T),tol:0.002,pct:true},
  {q:'d) Le tirage avec remise rend-il « 2 Feuille d’érable » plus ou moins probable que sans remise ?',t:'ch',o:['Plus probable','Moins probable','Également probable'],a:0}],
 steps:[{d:`Arbre : 1er tirage sur ${T}, 2e sur ${T-1}`,v:[T-1],k:['arbre'],tip:'Sans remise, le total diminue de 1 au 2e tirage.'},
  {d:`P(F,F) = ${D}/${T} × ${D-1}/${T-1} = ${frac(D*(D-1),den)}`,v:[D*(D-1)/den,den],tip:'Multiplie les probabilités le long d’une branche.'},
  {d:`P(identiques) = ${same}/${den}`,v:[same,same/den],tip:'Additionne les branches FF, HH et CC.'},
  {d:`P(différentes) = 1 − ${same}/${den} = ${frac(den-same,den)}`,v:[den-same,1-same/den],tip:'Utilise l’événement contraire.'},
  {d:`Avec remise : ${D}/${T} × ${D}/${T} = ${frac(D*D,T*T)}`,v:[D*D/(T*T),T*T],tip:'Avec remise, le 2e tirage se fait encore sur toutes les épinglettes.'}],
 sol:[`Arbre : 1er tirage sur ${T} épinglettes, 2e sur ${T-1}.`,`P(F puis F) = ${D}/${T} × ${D-1}/${T-1} = ${D*(D-1)}/${den} = <b>${frac(D*(D-1),den)} ≈ ${fr(D*(D-1)/den,3)}</b>.`,`P(H,H) = ${Rn*(Rn-1)}/${den} ; P(C,C) = ${C*(C-1)}/${den}.`,`P(identiques) = ${same}/${den} ; P(différentes) = 1 − ${same}/${den} = <b>${frac(den-same,den)} ≈ ${fr(1-same/den,3)}</b>.`,`Avec remise : ${D}/${T} × ${D}/${T} = <b>${frac(D*D,T*T)} ≈ ${fr(D*D/(T*T),3)}</b> → <b>plus probable</b>, car l’épinglette tirée est remise.`]}},
units:[],hints:['Dessine l’arbre : 3 branches, puis 3 branches à partir de chacune.','Sans remise, le dénominateur du 2e tirage diminue de 1.'],
life:'Les probabilités aident à comprendre les jeux de hasard et à prendre de meilleures décisions.',
ind:'Les loteries publiques et les compagnies d’assurance calculent et publient des probabilités pour chaque situation.',
exp:'Mets des jetons de couleur dans un sac. Fais 30 tirages de 2 jetons sans remise et compare avec la théorie (essaie aussi le Labo 3D).',
quote:{t:'En 1654, Blaise Pascal et Pierre de Fermat ont fondé le calcul des probabilités en s’écrivant des lettres sur un problème de jeu de dés.',a:'Le saviez-vous ?'}},

{id:'m10',who:'maya',title:'Le grand sondage des sports d’hiver',lvl:2,rap:'stats',pfeq:'Statistique — diagramme circulaire (angles), pourcentage, moyenne arithmétique, étendue',
gen:R=>{const N=R.pick([40,36,30,45,24]),G=['Hockey','Patin','Ski','Raquette','Glissade'];let cs;do{cs=G.map(()=>R.int(1,Math.ceil(N/3)));const s=cs.reduce((a,b)=>a+b);cs[0]+=N-s}while(cs[0]<1||cs[0]>N*0.5);
 const hrs=Array.from({length:8},()=>R.int(1,10)),sum=hrs.reduce((a,b)=>a+b),mean=sum/8,rng=Math.max(...hrs)-Math.min(...hrs),u=360/N;
 return {P:{N,d:G.map((g,i)=>[g,cs[i]])},story:`Maya a sondé <b>${N} élèves</b> sur leur sport d’hiver préféré. Elle veut construire un diagramme circulaire. Elle a aussi noté les heures d’activité physique par semaine de 8 amis : <b>${hrs.join(' ; ')}</b>.`,
 data:tbl([['Genre',...G],['Effectif',...cs]]),
 parts:[{q:'a) Quel est l’angle au centre du secteur « Hockey » ?',t:'num',a:r1(cs[0]*u),tol:0.1,u:'°',err:[[r1(cs[0]/N*100),'C’est le pourcentage. Pour l’angle, prends ce pourcentage de 360°.']]},
  {q:'b) Quel est l’angle du secteur « Ski » ?',t:'num',a:r1(cs[2]*u),tol:0.1,u:'°'},
  {q:'c) Quel pourcentage des élèves préfèrent le patin (au dixième) ?',t:'num',a:r1(cs[1]/N*100),tol:0.1,u:'%'},
  {q:'d) Quelle est la moyenne d’heures d’activité physique des 8 amis (au centième) ?',t:'num',a:r2(mean),tol:0.01,u:'h'},
  {q:'e) Quelle est l’étendue de ces données ?',t:'num',a:rng,tol:0,u:'h'}],
 steps:[{d:`Chaque élève vaut 360° ÷ ${N} = ${fr(u)}°`,v:[r2(u),r2(cs[0]/N)],tip:`Le cercle complet (360°) représente les ${N} élèves.`},
  {d:`Hockey : ${cs[0]} × ${fr(u)}° = ${fr(cs[0]*u,1)}°`,v:[r1(cs[0]*u)],tip:'Multiplie l’effectif par la valeur d’un élève.'},
  {d:`Ski : ${cs[2]} × ${fr(u)}° = ${fr(cs[2]*u,1)}°`,v:[r1(cs[2]*u)],tip:'Même méthode.'},
  {d:`Patin : ${cs[1]} ÷ ${N} ≈ ${fr(cs[1]/N*100,1)} %`,v:[r1(cs[1]/N*100),r2(cs[1]/N)],tip:'Divise l’effectif par le total.'},
  {d:`Moyenne : ${sum} ÷ 8 = ${fr(mean)} h`,v:[sum,r2(mean)],tip:'Additionne toutes les données puis divise par leur nombre.'},
  {d:`Étendue : ${Math.max(...hrs)} − ${Math.min(...hrs)} = ${rng} h`,v:[rng],tip:'Étendue = maximum − minimum.'}],
 sol:[`Un élève = 360° ÷ ${N} = ${fr(u)}°.`,`Hockey : ${cs[0]} × ${fr(u)} = <b>${fr(cs[0]*u,1)}°</b>.`,`Ski : ${cs[2]} × ${fr(u)} = <b>${fr(cs[2]*u,1)}°</b>.`,`Patin : ${cs[1]} ÷ ${N} × 100 ≈ <b>${fr(cs[1]/N*100,1)} %</b>.`,`Moyenne : ${hrs.join(' + ')} = ${sum} ; ${sum} ÷ 8 = <b>${fr(mean)} h</b>.`,`Étendue : ${Math.max(...hrs)} − ${Math.min(...hrs)} = <b>${rng} h</b>.`]}},
units:['°','%','h'],hints:['Un élève correspond à 360° ÷ (nombre d’élèves).','La somme de tous les angles doit donner 360°.'],
life:'Les diagrammes circulaires sont partout dans les médias : budgets, élections, parts de marché.',
ind:'Les municipalités sondent la population pour décider quelles patinoires et quels sentiers entretenir l’hiver.',
exp:'Fais ton propre sondage en classe et trace le diagramme circulaire avec un rapporteur.',
quote:{t:'Florence Nightingale (1820-1910) a inventé un diagramme circulaire spécial pour convaincre le gouvernement britannique d’améliorer l’hygiène des hôpitaux.',a:'Le saviez-vous ?'}},

{id:'m11',who:'leo',title:'Figurine et statue géante',lvl:2,rap:'homo',pfeq:'Géométrie — figures semblables, homothétie de rapport positif, rapport de similitude',
gen:R=>{const H=R.pick([1.6,1.68,1.76,1.84]),e=R.pick([4,8,10]),k=R.pick([6,10,12,15]),sw=R.pick([9,12.5,13.5,15]),hc=Math.round(H*100),fg=hc/e,st=fg*k,ratio=k/e;
 return {P:{e,k},story:`Sam, une athlète olympique imaginaire, mesure <b>${fr(H)} m</b>. Une figurine la représente à l’échelle <b>1 : ${e}</b>. Une statue géante est l’image de la figurine par une homothétie de rapport <b>k = ${k}</b>.`,data:'',
 parts:[{q:'a) Quelle est la hauteur de la figurine, en cm ?',t:'num',a:r1(fg),tol:0.05,u:'cm',err:[[hc*e,`Tu as multiplié par ${e} : la figurine est ${e} fois PLUS PETITE.`],[r2(H/e),'Cette valeur est en mètres. On demande des cm.']]},
  {q:`b) Le bâton de hockey de la figurine mesure ${fr(sw,1)} cm. Quelle est la longueur réelle du bâton de Sam, en cm ?`,t:'num',a:r1(sw*e),tol:0.05,u:'cm'},
  {q:'c) Quelle est la hauteur de la statue géante, en cm ?',t:'num',a:r1(st),tol:0.5,u:'cm'},
  {q:'d) Quel est le rapport de similitude entre la statue et la vraie Sam (statue ÷ Sam) ?',t:'num',a:ratio,tol:0.001,err:[[k*e,`Le rapport n’est pas ${k} × ${e}. La figurine est ${e} fois plus petite, puis la statue ${k} fois plus grande : ${k} ÷ ${e}.`]]}],
 steps:[{d:`${fr(H)} m = ${hc} cm`,v:[hc],tip:'Travaille dans une seule unité (cm).'},
  {d:`Figurine : ${hc} ÷ ${e} = ${fr(fg,1)} cm`,v:[r1(fg),1/e],tip:`Échelle 1 : ${e} → on divise les mesures réelles par ${e}.`},
  {d:`Bâton réel : ${fr(sw,1)} × ${e} = ${fr(sw*e,1)} cm`,v:[r1(sw*e)],tip:`Pour revenir à la taille réelle, multiplie par ${e}.`},
  {d:`Statue : ${fr(fg,1)} × ${k} = ${fr(st,1)} cm`,v:[r1(st)],tip:`Homothétie de rapport ${k} : multiplie les longueurs par ${k}.`},
  {d:`Rapport : ${k} ÷ ${e} = ${fr(ratio,3)}`,v:[ratio],tip:'Compare la statue directement au vrai Sam.'}],
 sol:[`${fr(H)} m = ${hc} cm.`,`Figurine : ${hc} ÷ ${e} = <b>${fr(fg,1)} cm</b>.`,`Bâton réel : ${fr(sw,1)} × ${e} = <b>${fr(sw*e,1)} cm</b>.`,`Statue : ${fr(fg,1)} × ${k} = <b>${fr(st,1)} cm</b>.`,`Rapport statue/Sam : ${k} × 1/${e} = <b>${fr(ratio,3)}</b>.`]}},
units:['cm','m'],hints:[`Échelle 1 : n signifie que 1 cm sur la figurine = n cm dans la réalité.`,'Rapport total = k × (1/n).'],
life:'Plans de maison, cartes et maquettes utilisent des échelles : ce sont des figures semblables.',
ind:'Au Carnaval de Québec, les sculpteurs de neige partent souvent d’une petite maquette qu’ils agrandissent pour créer une sculpture géante.',
exp:'Mesure ta chaise et dessine-la à l’échelle 1 : 10. Vérifie que les angles restent identiques.',
quote:{t:'Selon la légende, Thalès de Milet aurait mesuré la hauteur d’une pyramide grâce à son ombre, avec des triangles semblables.',a:'Le saviez-vous ?'}},

{id:'m12',who:'castor',title:'Défi éclair : réduire une expression',lvl:1,mcq:true,rap:'expr',pfeq:'Algèbre — distributivité, réduction d’expressions algébriques',
gen:R=>{let a,b,c,d,e,X;do{a=R.int(2,5);b=R.int(2,4);c=R.int(1,6);d=R.int(2,4);e=R.int(1,7);X=a*b-d}while(X===0||(-a*c+d*e)===0||(-a*c-d*e)===(-a*c+d*e));
 const K=-a*c+d*e,fmt=(x,k)=>`${x}x ${k<0?'−':'+'} ${Math.abs(k)}`;const good=fmt(X,K);const bads=[fmt(X,-a*c-d*e),fmt(a*b+d,K),fmt(X,-a*c+e)].filter(s=>s!==good);const opts=R.shuffle([good,...new Set(bads)]);const ex=`${a}(${b}x − ${c}) − ${d}(x − ${e})`;
 return {P:{e:ex},story:`Castor-bot a besoin de cette expression réduite pour programmer la surfaceuse de la patinoire. Choisis la bonne réponse, puis montre ta démarche.`,data:'',
 parts:[{q:`${ex} = ?`,t:'ch',o:opts,a:opts.indexOf(good)}],
 steps:[{d:`Distribuer : ${a*b}x − ${a*c}`,v:[a*c],k:[a*b+'x'],tip:`Multiplie ${a} par chaque terme de la parenthèse.`},
  {d:`Distribuer le −${d} : −${d}x + ${d*e} (attention au signe !)`,v:[d*e],tip:`−${d} × −${e} = +${d*e}.`},
  {d:`Regrouper : ${good}`,k:[X+'x'],v:[],tip:'Additionne les termes en x, puis les constantes.'}],
 sol:[`${a}(${b}x − ${c}) = ${a*b}x − ${a*c}.`,`−${d}(x − ${e}) = −${d}x + ${d*e}.`,`${a*b}x − ${a*c} − ${d}x + ${d*e} = <b>${good}</b>.`]}},
units:[],hints:['Le piège : moins fois moins donne plus.'],
life:'Simplifier une expression, c’est comme ranger sa chambre : on regroupe ce qui va ensemble.',
ind:'Les programmeurs simplifient les formules pour que les jeux vidéo calculent plus vite.',
exp:'Remplace x par 3 dans l’expression de départ et dans ta réponse : tu dois obtenir le même nombre.',
quote:{t:'René Descartes, dans La Géométrie (1637), a popularisé l’usage de x, y, z pour les inconnues.',a:'Le saviez-vous ?'}},

{id:'m13',who:'amina',title:'Défi éclair : l’homothétie mystère',lvl:1,mcq:true,rap:'homo',pfeq:'Géométrie — homothétie de rapport positif, propriétés des figures semblables',
gen:R=>{const k=R.pick([2,3,0.5]),P=R.pick([12,15,18,24]),t=R.pick([40,50,65,70]),np=P*k;const good=`Son périmètre est ${fr(np)} cm et il a un angle de ${t}°`;
 const opts=R.shuffle([good,`Son périmètre est ${fr(np)} cm et il a un angle de ${fr(t*k)}°`,`Son périmètre est ${fr(P+k)} cm et il a un angle de ${t}°`,`Son périmètre est ${P} cm et il a un angle de ${fr(t*k)}°`]);
 return {P:{},story:`Le triangle rose est l’image du triangle bleu par une homothétie de centre O et de rapport <b>k = ${fr(k)}</b>. Le triangle bleu a un périmètre de <b>${P} cm</b> et un angle de <b>${t}°</b>.`,data:'',
 parts:[{q:'Quelle affirmation est vraie pour le triangle image ?',t:'ch',o:opts,a:opts.indexOf(good)}],
 steps:[{d:`Longueurs × ${fr(k)} : ${P} × ${fr(k)} = ${fr(np)} cm`,v:[np],tip:'Une homothétie multiplie toutes les longueurs par k.'},
  {d:`Les angles sont conservés : ${t}°`,v:[],k:['conserv','meme angle','memes angles','ne change'],tip:'Des figures semblables ont les mêmes angles.'}],
 sol:[`Les longueurs sont multipliées par ${fr(k)} : périmètre = ${P} × ${fr(k)} = <b>${fr(np)} cm</b>.`,`Les angles ne changent pas (conservés) : <b>${t}°</b>.`]}},
units:['cm'],hints:['Une homothétie agrandit ou réduit, mais ne déforme pas.'],
life:'Quand tu zoomes une photo sur ton cellulaire, tu appliques une homothétie.',
ind:'Les projecteurs agrandissent l’image par homothétie, de la puce jusqu’à l’écran géant.',
exp:'Avec une lampe de poche, projette l’ombre d’un carton triangulaire sur un mur. Mesure les angles.',
quote:{t:'Maryam Mirzakhani est devenue en 2014 la première femme à recevoir la médaille Fields.',a:'Le saviez-vous ?'}}
];

/* ======================= MISSIONS — SCIENCES ET TECHNOLOGIE ======================= */
const SCI=[
{id:'s1',who:'maya',title:'Les objets mystères du grenier',lvl:2,rap:'mat',pfeq:'Univers matériel — propriétés de la matière : masse, volume, acidité/basicité, propriétés caractéristiques ; technique : mesure du volume par déplacement d’eau',
gen:R=>{const w0=R.pick([40,50,60]),V1=R.pick([12,15,18,20,25]),V2=R.pick([1.5,2.5,3.5,4]),mt=R.pick([95.3,120.6,157.4]);
 const MET=R.shuffle([['aluminium',5.4],['fer',15.7],['cuivre',17.9]]).slice(0,2),hi=MET[0][1]>MET[1][1]?0:1,ratio=r1(Math.max(MET[0][1],MET[1][1])/Math.min(MET[0][1],MET[1][1]));
 const SUB=R.pick([['du jus de citron',0],['du vinaigre',0],['une boisson gazeuse',0],['du lait de magnésie',1],['un produit nettoyant à l’ammoniaque',1]]),acid=SUB[1]===0;
 return {P:{m:mt,w0,w1:w0+V1},story:`Maya examine des objets trouvés dans le grenier de son grand-père, comme au laboratoire. Une vieille médaille a une masse de <b>${fr(mt,1)} g</b>. Plongée dans une éprouvette graduée, elle fait monter l’eau de <b>${fr(w0,1)} mL</b> à <b>${fr(w0+V1,1)} mL</b>. Une petite perle fait monter l’eau d’une autre éprouvette de <b>${fr(w0,1)} mL</b> à <b>${fr(w0+V2,1)} mL</b>.`,
 data:tbl([['Cube de 2 cm³',...MET.map(x=>x[0])],['Masse mesurée',...MET.map(x=>fr(x[1],1)+' g')]])+`Elle teste aussi ${SUB[0]} avec du papier tournesol : ${acid?'le papier tournesol <b>bleu devient rouge</b>':'le papier tournesol <b>rouge devient bleu</b>'}.`,
 parts:[{q:'a) Quel est le volume de la médaille, en cm³ ?',t:'num',a:V1,tol:0,u:'cm³',err:[[w0+V1,`${fr(w0+V1,1)} mL est le volume final (eau + objet). Fais la différence.`]]},
  {q:'b) Quel est le volume de la perle, en mL ?',t:'num',a:V2,tol:0.01,u:'mL'},
  {q:'c) Les deux cubes ont le même volume. Lequel a la plus grande masse ?',t:'ch',o:MET.map(x=>'Le cube de '+x[0]),a:hi},
  {q:'d) Combien de fois la masse du cube le plus lourd est-elle plus grande que celle de l’autre (au dixième) ?',t:'num',a:ratio,tol:0.1},
  {q:`e) Selon le test au tournesol, ${SUB[0]} est…`,t:'ch',o:['Acide','Basique','Neutre'],a:acid?0:1},
  {q:'f) Pourquoi la masse seule ne permet-elle pas d’identifier le métal de la médaille ? Qu’est-ce qu’une propriété caractéristique ?',t:'txt',g:[{l:'la masse dépend de la quantité de matière (taille de l’objet)',k:['quantite','taille','grosseur','depend','plus gros','plus grand']},{l:'une propriété caractéristique aide à identifier une substance',k:['identifi','reconnaitre','propre a']}],need:2}],
 steps:[{d:`Volume de la médaille : ${fr(w0+V1,1)} − ${fr(w0,1)} = ${V1} mL = ${V1} cm³`,v:[V1],tip:'Volume d’eau déplacé = volume de l’objet. 1 mL = 1 cm³.'},
  {d:`Volume de la perle : ${fr(w0+V2,1)} − ${fr(w0,1)} = ${fr(V2,1)} mL`,v:[V2],tip:'Même technique pour la perle.'},
  {d:`Comparer : ${fr(Math.max(MET[0][1],MET[1][1]),1)} ÷ ${fr(Math.min(MET[0][1],MET[1][1]),1)} ≈ ${fr(ratio,1)}`,v:[ratio],tip:'Pour comparer deux masses, divise la plus grande par la plus petite.'},
  {d:`Tournesol : ${acid?'bleu → rouge = acide':'rouge → bleu = basique'}`,k:[acid?'acide':'basique',acid?'rouge':'bleu'],v:[],tip:'Le papier tournesol bleu rougit dans un acide ; le rouge bleuit dans une base.'},
  {d:'Propriété caractéristique : elle aide à identifier une substance, peu importe la quantité',k:['identifi','caracteristique'],v:[],tip:'Explique la différence entre une propriété qui dépend de la quantité et une propriété caractéristique.'}],
 sol:[`a) Volume de la médaille : ${fr(w0+V1,1)} mL − ${fr(w0,1)} mL = <b>${V1} cm³</b> (1 mL = 1 cm³).`,`b) Volume de la perle : ${fr(w0+V2,1)} − ${fr(w0,1)} = <b>${fr(V2,1)} mL</b>.`,`c) Pour un même volume, le cube de <b>${MET[hi][0]}</b> a la plus grande masse.`,`d) ${fr(Math.max(MET[0][1],MET[1][1]),1)} g ÷ ${fr(Math.min(MET[0][1],MET[1][1]),1)} g ≈ <b>${fr(ratio,1)} fois</b> plus grande.`,`e) Tournesol ${acid?'bleu devenu rouge : substance <b>acide</b>':'rouge devenu bleu : substance <b>basique</b>'}.`,'f) La masse <b>dépend de la quantité de matière</b> (un gros objet en fer est plus lourd qu’un petit) : elle n’identifie pas une substance. Une <b>propriété caractéristique</b> est une propriété qui <b>aide à identifier</b> une substance ou un groupe de substances (ex. : l’acidité). Le calcul de la masse volumique, une propriété caractéristique importante, sera vu en 3e secondaire.']}},
units:['g','ml','cm'],hints:['1 mL d’eau occupe 1 cm³.','Tournesol bleu → rouge : acide. Tournesol rouge → bleu : base.'],
life:'On utilise l’acidité tous les jours : le jus de citron empêche les pommes de brunir, le vinaigre détartre la bouilloire.',
ind:'Les laboratoires de contrôle de qualité mesurent masse, volume et acidité pour vérifier les aliments, les cosmétiques et l’eau potable.',
exp:'Fais un indicateur maison avec du jus de chou rouge (avec un adulte) : teste le vinaigre et le bicarbonate de soude. Quelles couleurs obtiens-tu ?',
quote:{t:'Selon la légende, Archimède aurait crié « Eurêka ! » en comprenant, dans son bain, qu’un objet plongé dans l’eau déplace un volume d’eau égal à son propre volume.',a:'Le saviez-vous ?'}},

{id:'s2',who:'amina',title:'Les feux d’artifice au bord du lac',lvl:2,rap:'chg',pfeq:'Univers matériel — changements physiques et chimiques, indices d’un changement chimique',
gen:R=>{const POOL=[['Les glaçons fondent dans le thé glacé.',0,'changement d’état, c’est toujours de l’eau'],['Le sucre se dissout dans la limonade.',0,'le sucre est toujours présent, dissous'],['La vapeur se condense sur la fenêtre du stand.',0,'changement d’état'],['On coupe des légumes en dés pour la soupe.',0,'seule la forme change'],['Le sel est broyé en poudre fine.',0,'seule la forme change'],['L’œuf cuit dans l’eau bouillante.',1,'les protéines se transforment, c’est irréversible'],['Le charbon du barbecue brûle.',1,'combustion : nouvelles substances, chaleur, lumière'],['Une pomme coupée brunit à l’air.',1,'oxydation : changement de couleur'],['Le vélo laissé sous la pluie rouille.',1,'oxydation : nouvelle substance (rouille)'],['Le gâteau gonfle et dore au four.',1,'cuisson : gaz et changement de couleur']];
 const pick=R.shuffle(POOL).slice(0,4);
 return {P:{},story:`À la fête d’été au bord du lac, Amina observe plusieurs transformations. Pour chacune, indique s’il s’agit d’un changement <b>physique</b> ou <b>chimique</b>, puis explique.`,data:'',
 parts:[...pick.map((p,i)=>({q:`${'abcd'[i]}) ${p[0]}`,t:'ch',o:['Changement physique','Changement chimique'],a:p[1]})),
  {q:'e) Nomme au moins TROIS indices qui montrent que le feu d’artifice est un changement chimique.',t:'txt',g:[{l:'dégagement de lumière',k:['lumiere','lumineux','brill']},{l:'dégagement de chaleur',k:['chaleur','chaud','temperature']},{l:'dégagement de gaz ou de fumée',k:['gaz','fumee']},{l:'changement de couleur',k:['couleur','colore']}],need:3}],
 steps:[{d:'Changement physique : la nature de la substance ne change pas (forme, état)',k:['nature','meme substance','ne change pas','etat','forme'],v:[],tip:'Explique la différence entre les deux types de changements.'},
  {d:'Changement chimique : de nouvelles substances se forment',k:['nouvelle','nouvelles','autre substance','produit'],v:[],tip:'Dans un changement chimique, la matière devient une autre substance.'},
  {d:'Justifier chaque cas avec un indice ou la réversibilité',k:['irreversible','reversible','indice','redevenir','toujours'],v:[],tip:'Pour chaque situation, donne une raison.'}],
 sol:[...pick.map((p,i)=>`${'abcd'[i]}) ${p[0]} → <b>${p[1]?'chimique':'physique'}</b> (${p[2]}).`),'Physique : la nature de la substance ne change pas, elle reste la même (forme ou état). Chimique : de nouvelles substances se forment, souvent irréversible.','e) Indices : <b>dégagement de lumière, de chaleur, de gaz (fumée), changement de couleur</b>.']}},
units:[],hints:['Indices d’un changement chimique : gaz, chaleur, lumière, changement de couleur, précipité.','Changement d’état, dissolution, découpage = changements physiques.'],
life:'Cuisiner, c’est faire de la chimie : cuisson, caramélisation et fermentation sont des changements chimiques.',
ind:'Les artificiers ajoutent des sels métalliques pour colorer les feux : le strontium donne le rouge, le cuivre le bleu.',
exp:'Mélange du bicarbonate de soude et du vinaigre dans un verre (au-dessus de l’évier). Quel indice observes-tu ?',
quote:{t:'« Rien ne se perd, rien ne se crée, tout se transforme. »',a:'Formule célèbre résumant la loi de conservation de la masse d’Antoine Lavoisier (XVIIIe siècle)'}},

{id:'s3',who:'leo',title:'Le mélange mystère de Léo',rap:'mel',lvl:3,pfeq:'Univers matériel — mélanges : techniques de séparation (aimantation, décantation, filtration, évaporation, distillation)',
story:`Léo a renversé dans un même bécher : de l’<b>huile</b>, de l’<b>eau salée</b>, du <b>sable</b> et de la <b>limaille de fer</b>. Le prof lui demande de récupérer chaque constituant séparément, et le sel aussi !`,
data:'',
parts:[
 {q:'a) Ce mélange est-il homogène ou hétérogène ?',t:'ch',o:['Homogène','Hétérogène'],a:1},
 {q:'b) Décris, dans l’ordre, les étapes et les techniques de séparation à utiliser. Pour chaque technique, nomme ce qu’elle sépare.',t:'txt',g:[{l:'aimantation (aimant) pour le fer',k:['aimant']},{l:'décantation pour l’huile',k:['decant','ampoule']},{l:'filtration pour le sable',k:['filtr']},{l:'évaporation ou distillation pour le sel',k:['evapor','distill']}],need:4,order:[['filtr'],['evapor','distill']]},
 {q:'c) Pourquoi l’huile reste-t-elle au-dessus de l’eau ?',t:'txt',g:[{l:'masse volumique plus petite (moins dense)',k:['masse volumique','dense','densite','plus leger','plus legere']},{l:'non miscible (ne se mélange pas)',k:['miscible','melange pas','se melangent pas','ne se dissout pas','insoluble']}],need:1}
],
steps:[
 {d:'Utiliser un aimant pour retirer la limaille de fer (propriété magnétique)',k:['aimant','magnet'],v:[],tip:'Quel constituant est attiré par un aimant ?'},
 {d:'Décanter l’huile (ampoule à décanter)',k:['decant','ampoule'],v:[],tip:'Deux liquides non miscibles se séparent par décantation.'},
 {d:'Filtrer le sable (filtre + entonnoir)',k:['filtr'],v:[],tip:'Le sable ne passe pas à travers le papier filtre.'},
 {d:'Évaporer ou distiller l’eau salée pour récupérer le sel',k:['evapor','distill'],v:[],tip:'Le sel est dissous : seule l’évaporation ou la distillation le récupère.'},
 {d:'Justifier l’ordre : le sel doit être récupéré en dernier',k:['dernier','fin','ensuite','puis','enfin'],v:[],tip:'Utilise des mots d’ordre (d’abord, ensuite, enfin).'}
],units:[],
hints:['Commence par ce qui est le plus facile à retirer : le métal magnétique.','Le sel dissous passe à travers le filtre !'],
life:'Le tri des déchets, le filtre à café et le tamis de cuisine sont des techniques de séparation des mélanges.',
ind:'Les usines de dessalement transforment l’eau de mer en eau potable par distillation ou par filtration très fine (osmose inverse). Les centres de tri utilisent de gros aimants pour récupérer l’acier.',
exp:'Mélange du sable, du sel et de l’eau. Filtre avec un filtre à café, puis laisse l’eau s’évaporer quelques jours sur une assiette. Que reste-t-il ?',
quote:{t:'« Dans la vie, rien n’est à craindre, tout est à comprendre. » Marie Curie a traité des tonnes de minerai pour séparer quelques grammes de radium.',a:'Marie Curie, double prix Nobel (physique 1903, chimie 1911)'},
sol:['a) Le mélange est <b>hétérogène</b> : on distingue plusieurs phases.','1. <b>Aimantation</b> : un aimant retire la limaille de fer.','2. <b>Décantation</b> (ampoule à décanter) : on récupère l’huile, moins dense, au-dessus.','3. <b>Filtration</b> : le sable reste dans le filtre ; l’eau salée passe.','4. Enfin, <b>évaporation</b> (ou distillation pour récupérer aussi l’eau) : le sel reste au fond.','c) L’huile a une <b>masse volumique plus petite</b> que l’eau et ne se mélange pas avec elle (<b>non miscible</b>).']},

{id:'s4',who:'castor',title:'Mission microscope',lvl:2,rap:'cell',pfeq:'Univers vivant — la cellule : cellule animale et végétale, constituants visibles au microscope ; technique : microscope',
gen:R=>{const oc=R.pick([10,15]),ob=R.pick([10,40]),g=oc*ob,img=R.pick([12,15,18,20,24,30]),real=img/g,um=real*1000;
 return {P:{g},story:`Au laboratoire, Castor-bot observe une feuille d’élodée avec un oculaire de <b>${oc}×</b> et un objectif de <b>${ob}×</b>. Sur la photo prise au microscope, une cellule mesure <b>${img} mm</b> de long.`,data:'',
 parts:[{q:'a) Quel est le grossissement total ?',t:'num',a:g,tol:0,u:'×',err:[[oc+ob,'On ne fait pas une addition : on multiplie les grossissements.']]},
  {q:'b) Quelle est la longueur réelle de la cellule, en mm ?',t:'num',a:real,tol:real*0.01,u:'mm',err:[[img*g,'L’image est agrandie : il faut diviser, pas multiplier.']]},
  {q:'c) La même longueur en micromètres (1 mm = 1000 µm) ?',t:'num',a:r1(um),tol:0.1,u:'µm'},
  {q:'d) S’agit-il d’une cellule végétale ? Nomme DEUX constituants qui le prouvent.',t:'txt',g:[{l:'paroi cellulaire',k:['paroi']},{l:'chloroplastes',k:['chloroplaste','chlorophyll']},{l:'grande vacuole',k:['vacuole']}],need:2}],
 steps:[{d:`Grossissement = ${oc} × ${ob} = ${g}×`,v:[g],tip:'Multiplie le grossissement de l’oculaire par celui de l’objectif.'},
  {d:`Taille réelle = ${img} ÷ ${g} = ${fr(real,4)} mm`,v:[real],tip:'Divise la taille de l’image par le grossissement.'},
  {d:`Conversion : × 1000 = ${fr(um,1)} µm`,v:[r1(um)],tip:'Multiplie par 1000.'},
  {d:'Paroi, chloroplastes, grande vacuole → cellule végétale',k:['paroi','chloroplaste','vacuole'],v:[],tip:'Quels constituants sont absents de la cellule animale ?'}],
 sol:[`Grossissement total = ${oc} × ${ob} = <b>${g}×</b>.`,`Taille réelle = ${img} mm ÷ ${g} = <b>${fr(real,4)} mm</b>.`,`${fr(real,4)} mm × 1000 = <b>${fr(um,1)} µm</b>.`,'Oui, cellule <b>végétale</b> : <b>paroi cellulaire</b>, <b>chloroplastes</b> et <b>grande vacuole</b>.']}},
units:['mm','µm','um'],hints:['Grossissement total = oculaire × objectif.','Réel = image ÷ grossissement.'],
life:'Les analyses de sang à l’hôpital se font au microscope.',
ind:'Les biotechnologies utilisent des microscopes très puissants pour fabriquer des vaccins.',
exp:'Avec ton enseignant ou enseignante, observe une pellicule d’oignon colorée à l’iode et dessine une cellule.',
quote:{t:'En 1665, Robert Hooke a observé du liège au microscope et a nommé « cellules » les petites cases qu’il voyait.',a:'Le saviez-vous ?'}},

{id:'s5',who:'maya',title:'L’expérience de l’élodée lumineuse',lvl:3,rap:'photo',pfeq:'Univers vivant — photosynthèse et respiration (intrants, extrants) ; démarche expérimentale',
gen:R=>{const b0=R.int(36,48),b1=R.int(20,30),b2=R.int(9,16),b3=R.int(2,7),pct=(b0-b1)/b0*100;
 return {P:{},story:`Maya place une élodée (plante aquatique) dans de l’eau, puis une lampe à différentes distances. Il compte les bulles de gaz produites en une minute.`,
 data:tbl([['Distance de la lampe (cm)',10,20,30,40],['Bulles par minute',b0,b1,b2,b3]]),
 parts:[{q:'a) Quelle est la variable indépendante (celle que Maya modifie) ?',t:'txt',g:[{l:'la distance de la lampe (intensité lumineuse)',k:['distance','intensite','lumiere','lampe']}],need:1},
  {q:'b) Quel gaz forme les bulles ?',t:'ch',o:['Dioxyde de carbone','Oxygène (dioxygène)','Azote','Vapeur d’eau'],a:1},
  {q:'c) De quel pourcentage le nombre de bulles diminue-t-il entre 10 cm et 20 cm (au dixième) ?',t:'num',a:r1(pct),tol:0.1,u:'%',err:[[b0-b1,'C’est la diminution en nombre de bulles. Divise par la valeur de départ.'],[r1(100-pct),'C’est le pourcentage qui reste, pas la diminution.']]},
  {q:'d) Écris l’équation en mots de la photosynthèse.',t:'txt',g:[{l:'dioxyde de carbone',k:['dioxyde de carbone','co2']},{l:'eau',k:['eau','h2o']},{l:'glucose',k:['glucose','sucre']},{l:'oxygène',k:['oxygene','dioxygene','o2']},{l:'énergie lumineuse',k:['lumi','soleil','energie']}],need:4},
  {q:'e) Conclus : quel est l’effet de la lumière sur la photosynthèse ?',t:'txt',g:[{l:'plus de lumière (lampe proche)',k:['proche','plus de lumiere','intense','plus la lumiere','plus la lampe']},{l:'plus de photosynthèse / de bulles',k:['plus de bulles','augmente','plus de photosynthese','plus d oxygene','plus rapide']}],need:2}],
 steps:[{d:'Variables : indépendante (distance) et dépendante (nombre de bulles)',k:['independante','dependante'],v:[],tip:'Nomme les deux variables.'},
  {d:`Diminution : ${b0} − ${b1} = ${b0-b1} bulles`,v:[b0-b1],tip:'Commence par la différence.'},
  {d:`Pourcentage : ${b0-b1} ÷ ${b0} × 100 ≈ ${fr(pct,1)} %`,v:[r1(pct),r2(pct/100)],tip:'Divise la diminution par la valeur initiale.'},
  {d:'dioxyde de carbone + eau → (lumière) glucose + oxygène',k:['→','->','donne','produit'],v:[],tip:'Intrants à gauche, extrants à droite.'},
  {d:`Conclusion appuyée sur les résultats (${b0} bulles à 10 cm contre ${b3} à 40 cm)`,v:[b0,b3],tip:'Une bonne conclusion cite les résultats.'}],
 sol:['a) Variable indépendante : <b>la distance de la lampe</b> (l’intensité lumineuse) ; dépendante : le nombre de bulles.','b) Les bulles sont de l’<b>oxygène</b>.',`c) ${b0} − ${b1} = ${b0-b1} ; ${b0-b1} ÷ ${b0} × 100 ≈ <b>${fr(pct,1)} %</b>.`,'d) <b>dioxyde de carbone + eau → (énergie lumineuse) → glucose + oxygène</b>.',`e) Plus la lampe est proche (lumière intense), plus l’élodée produit d’oxygène : <b>la lumière augmente la photosynthèse</b> (${b0} bulles/min à 10 cm contre ${b3} à 40 cm).`]}},
units:['%'],hints:['Le gaz produit par la photosynthèse est rejeté par les feuilles.','% de diminution = (départ − arrivée) ÷ départ × 100.'],
life:'Les plantes d’intérieur poussent mieux près d’une fenêtre : plus de lumière, plus de photosynthèse.',
ind:'Les serres du Québec utilisent un éclairage DEL pour faire pousser des légumes même en hiver.',
exp:'Essaie la simulation « Photosynthèse » du Labo 3D, puis compare une plante près d’une fenêtre et une plante dans un coin sombre.',
quote:{t:'« Dans les champs de l’observation, le hasard ne favorise que les esprits préparés. »',a:'Louis Pasteur (1854)'}},

{id:'s6',who:'amina',title:'Les fraisiers de l’île d’Orléans',rap:'repro',lvl:2,pfeq:'Univers vivant — reproduction asexuée et sexuée chez les végétaux (stolons, bouturage, graines)',
story:`Une productrice de fraises de l’île d’Orléans multiplie ses plants de deux façons : en repiquant les <b>stolons</b> (tiges rampantes qui forment de nouveaux plants) et en semant des <b>graines</b> issues de fleurs pollinisées.`,
data:'',
parts:[
 {q:'a) La multiplication par stolons est une reproduction…',t:'ch',o:['Asexuée','Sexuée'],a:0},
 {q:'b) La reproduction par graines est une reproduction…',t:'ch',o:['Asexuée','Sexuée'],a:1},
 {q:'c) Donne UN avantage de la reproduction asexuée pour la productrice.',t:'txt',g:[{l:'plants identiques (mêmes caractères)',k:['identique','clone','meme','memes caracteres','pareil']},{l:'rapide / facile / un seul parent',k:['rapide','vite','facile','un seul parent','sans pollinisation','pas besoin']}],need:1},
 {q:'d) Donne UN inconvénient de la reproduction asexuée et explique-le.',t:'txt',g:[{l:'peu de diversité génétique',k:['diversite','variete','genetique','tous pareils','identiques']},{l:'une maladie peut tout détruire',k:['maladie','parasite','virus','champignon','tous vulnerables','vulnerab']}],need:2}
],
steps:[
 {d:'Définir la reproduction asexuée : un seul parent, descendants identiques',k:['un seul parent','identique','clone'],v:[],tip:'Combien de parents dans la reproduction asexuée ?'},
 {d:'Définir la reproduction sexuée : deux cellules reproductrices (pollen + ovule)',k:['pollen','ovule','fecondation','deux parents','gamete','reproductrice'],v:[],tip:'D’où vient la graine ? Pense à la fleur.'},
 {d:'Relier l’inconvénient à la diversité génétique',k:['diversite','genetique'],v:[],tip:'Pourquoi des plants tous identiques sont-ils fragiles face à une maladie ?'}
],units:[],
hints:['Un stolon produit un clone du plant parent.','La graine vient de la fécondation dans la fleur.'],
life:'Le bouturage d’une plante d’intérieur (pothos, coléus) dans un verre d’eau est une reproduction asexuée que tu peux faire chez toi.',
ind:'Les pépinières produisent des milliers de plants identiques par bouturage et par culture de tissus en laboratoire.',
exp:'Coupe une tige de pothos sous un nœud et place-la dans l’eau. Note l’apparition des racines chaque jour pendant 2 semaines.',
quote:{t:'Gregor Mendel, en croisant des milliers de plants de pois (1856-1863), a découvert les lois de l’hérédité.',a:'Le saviez-vous ?'},
sol:['a) Stolons : reproduction <b>asexuée</b> (un seul parent).','b) Graines : reproduction <b>sexuée</b> (fécondation de l’ovule par le pollen).','c) Avantage : c’est <b>rapide</b> et les plants sont <b>identiques</b> au parent (on garde les meilleures fraises).','d) Inconvénient : <b>pas de diversité génétique</b> ; si une <b>maladie</b> attaque un plant, tous les plants identiques risquent d’être touchés.']},

{id:'s7',who:'castor',title:'Opération coccinelles',lvl:2,rap:'pop',pfeq:'Univers vivant — population : estimer le nombre d’individus sur un territoire (quadrats)',
gen:R=>{const L=R.pick([40,50,60,80]),W=R.pick([25,30,40]),q=Array.from({length:5},()=>R.int(1,8)),s=q.reduce((a,b)=>a+b),m=s/5,A=L*W,pop=Math.round(m*A);
 return {P:{L,W},story:`Pour protéger un champ biologique, on estime la population de coccinelles. Le champ mesure <b>${L} m × ${W} m</b>. On place au hasard <b>5 quadrats de 1 m²</b> et on compte : <b>${q.join(' ; ')}</b> coccinelles.`,data:'',
 parts:[{q:'a) Quelle est l’aire du champ ?',t:'num',a:A,tol:0,u:'m²'},
  {q:'b) Quelle est la moyenne de coccinelles par m² ?',t:'num',a:m,tol:0.01,u:'coccinelles/m²'},
  {q:'c) Estime la population totale.',t:'num',a:pop,tol:1,u:'coccinelles',err:[[s*A,'Tu as utilisé le total compté au lieu de la moyenne par m².'],[s,'C’est le total compté dans les quadrats seulement.']]},
  {q:'d) Pourquoi place-t-on plusieurs quadrats au hasard plutôt qu’un seul ?',t:'txt',g:[{l:'éviter un biais / hasard',k:['hasard','aleatoire','biais']},{l:'résultat plus représentatif / précis',k:['represent','precis','fiable','moyenne','erreur','varier','different']}],need:2}],
 steps:[{d:`Aire : ${L} × ${W} = ${A} m²`,v:[A],tip:'Aire d’un rectangle.'},
  {d:`Somme : ${q.join(' + ')} = ${s}`,v:[s],tip:'Additionne les comptes.'},
  {d:`Moyenne : ${s} ÷ 5 = ${fr(m)} par m²`,v:[m],tip:'Divise par le nombre de quadrats.'},
  {d:`Population : ${fr(m)} × ${A} = ${fr(pop,0)}`,v:[pop],tip:'Multiplie la moyenne par l’aire.'}],
 sol:[`Aire : ${L} × ${W} = <b>${A} m²</b>.`,`Moyenne : ${s} ÷ 5 = <b>${fr(m)} coccinelles/m²</b>.`,`Population : ${fr(m)} × ${A} ≈ <b>${fr(pop,0)} coccinelles</b>.`,'d) Plusieurs quadrats placés <b>au hasard</b> évitent un <b>biais</b> : l’estimation est plus <b>représentative et précise</b> (moyenne).']}},
units:['m'],hints:['Moyenne par m² × aire totale = population estimée.'],
life:'Les biologistes comptent ainsi les plantes, les insectes et les oiseaux dans les parcs du Québec.',
ind:'En agriculture, les coccinelles mangent des pucerons : c’est la lutte biologique.',
exp:'Avec 4 bâtons et une ficelle, fais un quadrat de 1 m². Compte les pissenlits dans 3 quadrats et estime le total.',
quote:{t:'Le frère Marie-Victorin, botaniste québécois, a publié la Flore laurentienne (1935) et fondé le Jardin botanique de Montréal.',a:'Le saviez-vous ?'}},

{id:'s8',who:'leo',title:'La côte ouest canadienne : volcans et séismes',rap:'terre',lvl:3,pfeq:'Terre et espace — plaques tectoniques, volcans et tremblements de terre ; roches (ignées, sédimentaires, métamorphiques) et minéraux',
story:`En Colombie-Britannique, le mont Garibaldi est un volcan, et la côte subit parfois des tremblements de terre. Au Québec, les séismes sont généralement plus faibles. Léo veut comprendre pourquoi.`,
data:'',
parts:[
 {q:'a) Explique pourquoi la côte de la Colombie-Britannique a des volcans et des tremblements de terre.',t:'txt',g:[{l:'plaques tectoniques',k:['plaque']},{l:'frontière / rencontre / collision / subduction',k:['frontiere','limite','rencontre','collision','subduction','se touchent','convergen','frottent','glisse']},{l:'magma qui remonte',k:['magma','lave']}],need:2},
 {q:'b) La lave d’un volcan, en refroidissant, forme quel type de roche ?',t:'ch',o:['Roche ignée','Roche sédimentaire','Roche métamorphique'],a:0},
 {q:'c) Quelle est la différence entre une roche et un minéral ?',t:'txt',g:[{l:'une roche est un assemblage / mélange de minéraux',k:['assemblage','melange','plusieurs mineraux','compose de mineraux','formee de mineraux','faite de mineraux']},{l:'un minéral est une substance pure / un seul composé',k:['pure','un seul','cristal','composition definie']}],need:1}
],
steps:[
 {d:'Nommer les plaques tectoniques et leur mouvement',k:['plaque'],v:[],tip:'La lithosphère est découpée en plaques qui bougent.'},
 {d:'Décrire la zone de rencontre (subduction : une plaque s’enfonce sous l’autre)',k:['subduction','enfonce','rencontre','frontiere','collision'],v:[],tip:'Que se passe-t-il quand une plaque océanique plonge sous une plaque continentale ?'},
 {d:'Expliquer la formation du magma et des séismes',k:['magma','fond','friction','frott','seisme','tremblement'],v:[],tip:'Relie le frottement aux séismes et la fusion des roches au magma.'},
 {d:'Mentionner la ceinture de feu du Pacifique',k:['ceinture de feu','pacifique'],v:[],tip:'La côte ouest fait partie d’une grande zone autour de l’océan Pacifique…'}
],units:[],
hints:['Regarde l’illustration : deux plaques se rencontrent sous la côte ouest.','Roche ignée = « née du feu ».'],
life:'Dans les régions à risque, comme la côte ouest, les écoles pratiquent des exercices en cas de tremblement de terre : se baisser, s’abriter sous une table et s’y agripper.',
ind:'Les ingénieurs appliquent les exigences parasismiques du Code national du bâtiment du Canada pour construire en Colombie-Britannique ; la géothermie utilise la chaleur de la Terre.',
exp:'Pose deux biscuits graham sur du glaçage (le « manteau ») et pousse-les l’un contre l’autre : observe ce qui se passe à la frontière.',
quote:{t:'En 1912, Alfred Wegener a proposé que les continents se déplacent. Son idée, d’abord rejetée, a mené à la théorie des plaques tectoniques.',a:'Le saviez-vous ?'},
sol:['a) La côte de la Colombie-Britannique est à la <b>frontière de plaques tectoniques</b>, dans la <b>ceinture de feu du Pacifique</b>. La plaque océanique Juan de Fuca s’enfonce sous la plaque nord-américaine (<b>subduction</b>) : le frottement cause des <b>séismes</b>, et la roche qui fond forme du <b>magma</b> qui remonte et alimente les <b>volcans</b>.','b) La lave refroidie forme une <b>roche ignée</b> (ex. basalte).','c) Une <b>roche</b> est un <b>assemblage de minéraux</b> ; un <b>minéral</b> est une substance solide naturelle de composition définie (ex. quartz).']},

{id:'s9',who:'maya',title:'Pourquoi Noël est-il en été en Australie ?',rap:'saisons',lvl:2,pfeq:'Terre et espace — saisons : inclinaison de l’axe et révolution de la Terre ; cycle jour-nuit',
story:`L’amie de Maya vit à Sydney, en Australie. En décembre, elle se baigne à la plage pendant que Maya pellette la neige à Montréal ! Un camarade affirme : « C’est l’hiver parce que la Terre est loin du Soleil. »`,
data:'',
parts:[
 {q:'a) Explique la vraie cause des saisons.',t:'txt',g:[{l:'axe de la Terre incliné (23,5°)',k:['inclin','23']},{l:'révolution autour du Soleil (orbite, une année)',k:['revolution','orbite','tourne autour','autour du soleil']},{l:'rayons plus ou moins directs / durée du jour',k:['rayon','direct','oblique','duree du jour','jours plus longs','angle']}],need:2},
 {q:'b) En juillet, quelle saison est-ce à Sydney ?',t:'ch',o:['Été','Hiver','Printemps','Automne'],a:1},
 {q:'c) Pourquoi l’affirmation du camarade est-elle fausse ? Donne une preuve.',t:'txt',g:[{l:'saisons opposées dans les deux hémisphères au même moment',k:['hemisphere','oppose','en meme temps','australie','sydney']},{l:'la Terre est plus proche du Soleil en janvier',k:['plus proche','janvier','perihelie']}],need:1}
],
steps:[
 {d:'Nommer l’inclinaison de l’axe terrestre (23,5°)',v:[23.5],k:['inclin'],tip:'L’axe de rotation de la Terre n’est pas droit.'},
 {d:'Expliquer qu’un hémisphère penché vers le Soleil reçoit des rayons plus directs et des jours plus longs',k:['rayon','direct','jour','penche','vers le soleil'],v:[],tip:'Pense à une lampe de poche : rayon droit = lumière concentrée.'},
 {d:'Relier à la révolution : la position change pendant l’année',k:['revolution','orbite','annee','365'],v:[],tip:'La Terre fait le tour du Soleil en un an.'},
 {d:'Réfuter avec les hémisphères (été et hiver en même temps) ou la distance en janvier',k:['hemisphere','janvier','meme temps','oppose'],v:[],tip:'Si la distance était la cause, toute la Terre aurait la même saison.'}
],units:[],
hints:['Quand le Nord penche vers le Soleil, le Sud penche à l’opposé.','Début janvier, la Terre est à son point le plus proche du Soleil !'],
life:'La durée du jour change beaucoup au Québec : moins de 9 h de clarté en décembre et plus de 15 h en juin à Montréal.',
ind:'Les installations de panneaux solaires sont inclinées selon la latitude et les saisons pour capter le plus d’énergie possible.',
exp:'Dans une pièce sombre, éclaire une balle (la Terre) avec une lampe. Incline la balle et fais-la tourner autour de la lampe : observe quelle moitié est la plus éclairée.',
quote:{t:'L’astrophysicien québécois Hubert Reeves a fait aimer l’astronomie à des millions de lecteurs, notamment avec son livre Poussières d’étoiles (1984).',a:'Le saviez-vous ?'},
sol:['a) L’<b>axe de la Terre est incliné d’environ 23,5°</b>. Pendant sa <b>révolution</b> autour du Soleil, chaque hémisphère est tour à tour penché vers le Soleil : il reçoit des <b>rayons plus directs</b> et des <b>jours plus longs</b> → c’est l’été.','b) En juillet, c’est l’<b>hiver</b> à Sydney (hémisphère Sud).','c) Si la distance causait les saisons, les deux hémisphères auraient la même saison en même temps. Or elles sont <b>opposées</b>. De plus, la Terre est <b>plus proche du Soleil au début janvier</b>, en plein hiver québécois !']},

{id:'s10',who:'castor',title:'Le levier de Castor-bot',lvl:3,rap:'mach',pfeq:'Univers technologique — machines simples : levier, point d’appui, forces, avantage mécanique',
gen:R=>{const am=R.pick([2,3,4,5,6]),Fm=R.pick([100,120,150,200]),F=am*Fm;
 return {P:{F},story:`Castor-bot construit un fort de neige. Un <b>levier</b> soulève un bloc de glace de <b>${F} N</b> avec une force de seulement <b>${Fm} N</b>.`,data:'',
 parts:[{q:'a) Quel est l’avantage mécanique de ce levier ?',t:'num',a:am,tol:0.01,err:[[r2(Fm/F),'Tu as inversé : AM = force résistante ÷ force motrice.'],[F-Fm,'L’avantage mécanique est un quotient, pas une différence.']]},
  {q:'b) Nomme les trois éléments d’un levier.',t:'txt',g:[{l:'point d’appui (pivot)',k:['appui','pivot']},{l:'force motrice (effort)',k:['motrice','effort']},{l:'force résistante (charge)',k:['resistante','charge','resistance']}],need:3},
  {q:'c) Pour utiliser encore MOINS de force, Castor-bot doit placer le point d’appui…',t:'ch',o:['Plus près de la charge','Plus près de la force motrice','Exactement au milieu'],a:0},
  {q:'d) Explique pourquoi ta réponse en c) fonctionne.',t:'txt',g:[{l:'bras de levier moteur plus long',k:['plus long','long','distance','bras']},{l:'moins de force / plus grand avantage mécanique',k:['moins de force','avantage','plus facile','moins d effort']}],need:2}],
 steps:[{d:'AM = force résistante ÷ force motrice',k:['resistante','÷','/'],v:[],tip:'Écris la formule.'},
  {d:`${F} ÷ ${Fm} = ${am}`,v:[am],tip:'Remplace les valeurs (en newtons).'},
  {d:`La force est multipliée par ${am}`,k:['multipl','fois'],v:[],tip:'Interprète ton résultat.'}],
 sol:[`a) AM = force résistante ÷ force motrice = ${F} N ÷ ${Fm} N = <b>${am}</b> : la force est multipliée par ${am}.`,'b) <b>Point d’appui</b>, <b>force motrice</b> (effort), <b>force résistante</b> (charge).','c) <b>Plus près de la charge</b>.','d) Le bras de levier du côté de la force motrice devient <b>plus long</b> : l’avantage mécanique augmente, il faut <b>moins de force</b> (mais on pousse sur une plus grande distance).']}},
units:['n'],hints:['AM > 1 : le levier multiplie la force.','Plus le bras où l’on pousse est long, moins on force (essaie le Labo 3D).'],
life:'Pied-de-biche, décapsuleur, ciseaux, brouette : ce sont des leviers.',
ind:'Grues, pelles mécaniques et bras robotisés combinent leviers et vérins pour soulever des tonnes.',
exp:'Pose une règle sur un crayon et soulève une pile de pièces. Déplace le crayon : quand est-ce le plus facile ?',
quote:{t:'« Donnez-moi un point d’appui, et je soulèverai le monde. »',a:'Archimède (selon Pappus d’Alexandrie)'}},

{id:'s11',who:'leo',title:'Défi éclair : les engrenages',lvl:1,mcq:true,rap:'trans',pfeq:'Univers technologique — mécanismes de transmission du mouvement (engrenages)',
gen:R=>{const n=R.int(3,5),dir=R.pick(['horaire','antihoraire']),oth=dir==='horaire'?'antihoraire':'horaire',last=String.fromCharCode(64+n),same=n%2===1,ans=same?dir:oth;const opts=['Sens horaire','Sens antihoraire','Elle ne tourne pas'];
 return {P:{n,dir},story:`${n} roues dentées (A à ${last}) sont en contact, en ligne. La roue A tourne dans le sens <b>${dir}</b>.`,data:'',
 parts:[{q:`Dans quel sens tourne la roue ${last} ?`,t:'ch',o:opts,a:ans==='horaire'?0:1}],
 steps:[{d:'Deux roues en contact tournent en sens inverse',k:['inverse','contraire','oppose'],v:[],tip:'Que fait B quand A tourne ?'},
  {d:`Le sens alterne : A ${dir}, B ${oth}… donc ${last} ${ans}`,k:['altern',ans],v:[],tip:'Applique la règle de roue en roue.'}],
 sol:['Deux roues en contact tournent en sens <b>inverse</b> : le sens alterne d’une roue à l’autre.',`A (${dir}) → B (${oth})${n>2?` → C (${dir})`:''}${n>3?` → D (${oth})`:''}${n>4?` → E (${dir})`:''}.`,`Réponse : la roue ${last} tourne dans le sens <b>${ans}</b>.`]}},
units:[],hints:['Chaque contact inverse le sens de rotation.'],
life:'Le dérailleur d’un vélo et une vieille horloge utilisent des engrenages.',
ind:'Les boîtes de vitesses et les robots industriels transmettent le mouvement par engrenages.',
exp:'Observe la chaîne et les roues dentées d’un vélo : repère le sens de rotation de chaque roue.',
quote:{t:'Léonard de Vinci a rempli ses carnets de croquis d’engrenages et de machines.',a:'Le saviez-vous ?'}},

{id:'s12',who:'maya',title:'Défi éclair : l’éclipse de Soleil',rap:'eclipse',lvl:1,mcq:true,pfeq:'Terre et espace — système Soleil-Terre-Lune : éclipses et phases de la Lune',
story:`Le 8 avril 2024, une éclipse totale de Soleil a été visible dans le sud du Québec. Le ciel est devenu sombre en plein jour !`,
data:'',
parts:[{q:'Quelle est la position des astres lors d’une éclipse de Soleil ?',t:'ch',o:['La Terre est entre le Soleil et la Lune','La Lune est entre le Soleil et la Terre','Le Soleil est entre la Terre et la Lune'],a:1}],
steps:[
 {d:'La Lune passe devant le Soleil et cache sa lumière',k:['lune','cache','devant','ombre'],v:[],tip:'Quel astre fait de l’ombre à la Terre ?'},
 {d:'Cela se produit à la nouvelle lune (alignement Soleil-Lune-Terre)',k:['nouvelle lune','align'],v:[],tip:'À quelle phase la Lune est-elle entre nous et le Soleil ?'}
],units:[],
hints:['Une éclipse de Soleil se voit le jour… et la Lune devient un disque noir.'],
life:'On ne regarde JAMAIS le Soleil directement, même pendant une éclipse : il faut des lunettes certifiées.',
ind:'Les agences spatiales profitent des éclipses pour étudier la couronne solaire, invisible autrement.',
exp:'Avec une lampe (Soleil), une balle de tennis (Terre) et une bille (Lune), reproduis une éclipse de Soleil, puis une éclipse de Lune.',
quote:{t:'« L’imagination est plus importante que le savoir. »',a:'Albert Einstein (1929)'},
sol:['Lors d’une éclipse de Soleil, <b>la Lune est entre le Soleil et la Terre</b> : son ombre tombe sur la Terre.','Cela arrive seulement à la <b>nouvelle lune</b>, quand les trois astres sont alignés.']}
];

/* ======================= RAPPELS DE COURS ======================= */
const RAP=[
{id:'prop',r:[['M','Arithmétique — « Sens et analyse de situations de proportionnalité » : rapports et taux, reconnaître une situation de proportionnalité (table de valeurs).'],['AM','Concepts du 1er cycle : sens de la proportionnalité.']],s:'math',t:'Proportionnalité, rapports et taux',pts:['Un <b>rapport</b> compare deux quantités de même nature (3 : 5).','Un <b>taux</b> compare deux quantités de natures différentes (km/h, $/kg).','Le <b>taux unitaire</b> ramène à 1 unité : prix ÷ quantité.','Dans une situation de proportionnalité, tout est multiplié par le même facteur.'],f:['Proportion : a/b = c/d  ⇔  a × d = b × c (produit croisé)','Taux unitaire = valeur totale ÷ nombre d’unités'],ex:'4 portions → 360 g ; 1 portion → 90 g ; 22 portions → 90 × 22 = 1980 g.',pg:'Arrondir au bon moment : on achète des paquets ENTIERS (arrondi supérieur).'},
{id:'pct',r:[['M','Arithmétique — « Sens et analyse de situations de proportionnalité » : calculer le cent pour cent, pourcentage.'],['AM','Concepts du 1er cycle : pourcentage.']],s:'math',t:'Pourcentage',pts:['Un pourcentage est un rapport sur 100 : 25 % = 25/100 = 0,25.','Trouver x % d’un nombre : nombre × x ÷ 100.','Rabais de x % : on paie (100 − x) %.','Au Québec : TPS 5 % + TVQ 9,975 % = 14,975 %, calculées sur le prix après rabais.'],f:['Prix après rabais = prix × (1 − x/100)','Prix taxé = prix × 1,14975','% de variation = (nouvelle − ancienne) ÷ ancienne × 100'],ex:'80 $ avec 25 % de rabais : 80 × 0,75 = 60 $ ; taxé : 60 × 1,14975 ≈ 68,99 $.',pg:'On n’additionne pas rabais et taxes : ils ne s’appliquent pas sur le même montant.'},
{id:'eq',r:[['M','Algèbre — « Sens et manipulation des expressions algébriques » : résoudre une équation du premier degré à une inconnue et valider la solution.'],['AM','Concepts du 1er cycle : équation du premier degré à une inconnue.']],s:'math',t:'Équations du 1er degré',pts:['Une équation est une égalité qui contient une inconnue (x).','On garde l’égalité en faisant la MÊME opération des deux côtés.','But : isoler x (termes en x d’un côté, constantes de l’autre).','On valide en remplaçant x dans l’équation de départ.'],f:['ax + b = cx + d  →  (a − c)x = d − b  →  x = (d − b) ÷ (a − c)'],ex:'12 + 6,5x = 3 + 8x → 9 = 1,5x → x = 6. Validation : 51 = 51 ✔',pg:'Changer de côté change l’opération : +3 devient −3, ×2 devient ÷2.'},
{id:'expr',r:[['M','Algèbre — « Sens et manipulation des expressions algébriques » : construire une expression, calculer sa valeur numérique, effectuer des opérations sur des expressions (termes semblables, distributivité).']],s:'math',t:'Expressions algébriques',pts:['Terme : 5x ; coefficient : 5 ; variable : x ; constante : un nombre seul.','Termes semblables : même variable au même exposant (3x et −7x).','Distributivité : a(b + c) = ab + ac.','Réduire = additionner les termes semblables.'],f:['−(x − 5) = −x + 5','a(bx − c) = abx − ac'],ex:'3(2x − 4) − 2(x − 5) = 6x − 12 − 2x + 10 = 4x − 2',pg:'Moins × moins = plus : −2 × (−5) = +10.'},
{id:'reg',r:[['M','Algèbre — « Dégager des régularités » ; analyser une situation à l’aide de différents registres de représentation (table de valeurs, règle).'],['M','Algèbre — équation du premier degré à une inconnue (pour trouver un rang).']],s:'math',t:'Régularités et suites',pts:['Une suite suit une régularité : on ajoute toujours le même nombre (suite arithmétique).','La règle t = an + b donne le terme selon le rang n.','a = ce qu’on ajoute à chaque rang ; b = terme « au rang 0 ».','Pour trouver un rang, on résout an + b = valeur.'],f:['t = a × n + b','b = premier terme − a'],ex:'6, 11, 16, 21… : a = 5, b = 6 − 5 = 1 → t = 5n + 1.',pg:'Le rang est toujours un nombre entier positif.'},
{id:'cercle',r:[['M','Mesure — Longueurs : circonférence, « longueur d’un arc » ; Angles : angles au centre ; Aires : « aire de disques et de secteurs ».']],s:'math',t:'Cercle : circonférence, arc, disque, secteur',pts:['Diamètre d = 2 × rayon r.','π ≈ 3,1416 (rapport circonférence ÷ diamètre).','Un arc et un secteur sont des fractions du cercle : angle ÷ 360°.'],f:['C = π × d = 2πr','Longueur d’arc = (angle ÷ 360°) × C','A disque = π × r²','A secteur = (angle ÷ 360°) × π × r²'],ex:'r = 28 m, 120° : arc = 1/3 × 175,93 ≈ 58,64 m ; secteur ≈ 821 m².',pg:'L’aire utilise le RAYON, pas le diamètre.'},
{id:'solides',r:[['M','Mesure — Aires : « aire latérale ou totale de prismes droits, de cylindres droits ou de pyramides droites ».'],['M','Géométrie — Solides : développements de prismes, cylindres et pyramides droits.']],s:'math',t:'Aire des solides (prisme, pyramide, cylindre)',pts:['Aire latérale = somme des faces latérales.','Aire totale = aire latérale + aire des bases.','Dessiner le développement aide à ne rien oublier.','Apothème d’une pyramide = hauteur d’une face triangulaire.'],f:['Prisme droit : A latérale = périmètre de la base × hauteur','Pyramide droite : A latérale = (périmètre de la base × apothème) ÷ 2','Cylindre : A latérale = 2πr × h ; A totale = 2πr² + 2πrh','1 m² = 10 000 cm²'],ex:'Cylindre r = 3 cm, h = 10 cm : 2π(9) + 2π(3)(10) ≈ 56,55 + 188,50 = 245,04 cm².',pg:'Conversion d’aire : on divise par 10 000 (pas 100) pour passer des cm² aux m².'},
{id:'proba',r:[['M','Probabilités — « Réaliser ou simuler des expériences aléatoires à une ou plusieurs étapes (avec ou sans remise, avec ou sans ordre) » ; dénombrer à l’aide de tableaux et de diagrammes en arbre ; événements complémentaires.'],['AM','Concepts du 1er cycle : probabilités.']],s:'math',t:'Probabilités',pts:['Probabilité = cas favorables ÷ cas possibles (entre 0 et 1).','Diagramme en arbre : on multiplie le long d’une branche, on additionne les branches.','Sans remise : le total diminue au 2e tirage.','Événement contraire : P(non A) = 1 − P(A).'],f:['P(A puis B) = P(A) × P(B après A)','P(non A) = 1 − P(A)'],ex:'5 rouges sur 12, 2 tirages sans remise : 5/12 × 4/11 = 20/132 = 5/33.',pg:'Avec remise, le 2e tirage a exactement les mêmes chances que le 1er.'},
{id:'stats',r:[['M','Statistique — Distributions à un caractère : diagramme circulaire, moyenne arithmétique, étendue.'],['AM','Concepts du 1er cycle : diagrammes circulaires.']],s:'math',t:'Statistique',pts:['Moyenne = somme des données ÷ nombre de données.','Étendue = maximum − minimum.','Diagramme circulaire : chaque secteur est une fraction de 360°.','Un échantillon doit être choisi au hasard pour éviter un biais.'],f:['Angle = (effectif ÷ total) × 360°','% = effectif ÷ total × 100'],ex:'14 élèves sur 40 : 14/40 × 360° = 126°.',pg:'Vérifie : la somme des angles = 360° et la somme des % = 100 %.'},
{id:'homo',r:[['M','Géométrie — Constructions et transformations : « homothéties de rapport positif » ; figures isométriques ou semblables.'],['AM','Concepts du 1er cycle : similitudes, homothétie de rapport positif.']],s:'math',t:'Figures semblables et homothétie',pts:['Figures semblables : mêmes angles, longueurs proportionnelles.','Homothétie de centre O et de rapport k : chaque longueur est multipliée par k.','k > 1 : agrandissement ; 0 < k < 1 : réduction.','Une échelle 1 : n est un rapport de réduction de 1/n.'],f:['Longueur image = k × longueur initiale','k = longueur image ÷ longueur initiale'],ex:'Échelle 1 : 8 : 176 cm → 22 cm.',pg:'Les ANGLES ne changent jamais dans une homothétie.'},
{id:'mat',r:[['ST','Univers matériel A.1.a Masse, A.1.b Volume, A.1.e Acidité/basicité, A.1.f Propriétés caractéristiques (1er cycle).'],['ST','Techniques : mesure de volume. Masse volumique : A.2.c, Propriétés physiques caractéristiques (2e cycle).']],s:'sci',t:'Propriétés de la matière : masse, volume, acidité',pts:['La <b>masse</b> est la quantité de matière d’un objet (g, kg) ; on la mesure avec une balance.','Le <b>volume</b> est l’espace occupé (mL, L, cm³). Pour un solide irrégulier : déplacement d’eau.','Pour un même volume, des substances différentes ont des masses différentes.','<b>Acidité/basicité</b> : le papier tournesol bleu rougit dans un acide ; le rouge bleuit dans une base.','Une <b>propriété caractéristique</b> aide à identifier une substance ou un groupe de substances. La masse et le volume n’en sont pas : ils dépendent de la quantité.'],f:['Volume d’un objet = volume final − volume initial de l’eau','1 mL = 1 cm³ ;  1 L = 1000 mL'],ex:'L’eau passe de 50,0 mL à 70,0 mL : volume de l’objet = 20,0 cm³.',pg:'Ne pas confondre masse (quantité de matière) et volume (espace occupé). Le calcul de la masse volumique (ρ = m ÷ V) est une notion de 3e secondaire.'},
{id:'chg',r:[['ST','Univers matériel B.2.a Changement physique ; B.3.a Changement chimique (indices).']],s:'sci',t:'Changements physiques et chimiques',pts:['Physique : la substance reste la même (changement d’état, dissolution, forme).','Chimique : de nouvelles substances se forment.','Indices d’un changement chimique : gaz, chaleur, lumière, changement de couleur, précipité.','Loi de conservation de la masse : la masse totale ne change pas.'],f:['Fusion, solidification, vaporisation, condensation, sublimation = changements d’état (physiques)'],ex:'Glace qui fond : physique. Bois qui brûle : chimique.',pg:'La dissolution du sel dans l’eau est un changement PHYSIQUE.'},
{id:'mel',r:[['ST','Univers matériel B.1.b Mélanges ; B.1.d Techniques de séparation des mélanges.'],['ST','Techniques B.b — Techniques de séparation des mélanges.']],s:'sci',t:'Mélanges et techniques de séparation',pts:['Mélange homogène : une seule phase visible (eau salée). Hétérogène : plusieurs phases.','Solution = soluté dissous dans un solvant.','Choisir la technique selon la propriété du constituant.'],f:['Aimantation → métaux magnétiques','Décantation → liquides non miscibles ou solide qui se dépose','Filtration → solide non dissous','Évaporation / distillation → substance dissoute'],ex:'Sable + eau salée : filtration (sable), puis évaporation (sel).',pg:'Un solide DISSOUS passe à travers le filtre.'},
{id:'cell',r:[['ST','Univers vivant B.b Cellules végétales et animales ; B.c Constituants cellulaires visibles au microscope.'],['ST','Techniques B.e — Utilisation d’instruments d’observation (microscope).']],s:'sci',t:'La cellule et le microscope',pts:['La cellule est l’unité de base du vivant.','Animale et végétale : membrane, cytoplasme, noyau.','Seulement végétale : paroi cellulaire, chloroplastes, grande vacuole.','Microscope : grossissement total = oculaire × objectif.'],f:['Grossissement = oculaire × objectif','Taille réelle = taille de l’image ÷ grossissement','1 mm = 1000 µm'],ex:'10× × 40× = 400× ; 20 mm ÷ 400 = 0,05 mm = 50 µm.',pg:'On multiplie les grossissements, on ne les additionne pas.'},
{id:'photo',r:[['ST','Univers vivant B.f Photosynthèse et respiration.']],s:'sci',t:'Photosynthèse et respiration',pts:['Photosynthèse (chloroplastes, avec lumière) : fabrique du glucose et rejette de l’oxygène.','Respiration cellulaire (toutes les cellules) : utilise le glucose et l’oxygène pour libérer de l’énergie.','Les deux processus sont inverses.','Variable indépendante : ce qu’on modifie ; dépendante : ce qu’on mesure.'],f:['Photosynthèse : CO₂ + eau → (lumière) glucose + O₂','Respiration : glucose + O₂ → CO₂ + eau + énergie'],ex:'Plus de lumière → plus de bulles d’oxygène chez l’élodée.',pg:'Les plantes respirent aussi, jour et nuit !'},
{id:'repro',r:[['ST','Univers vivant E.1.a Reproduction asexuée ou sexuée.']],s:'sci',t:'Reproduction asexuée et sexuée',pts:['Asexuée : un seul parent, descendants identiques (clones).','Sexuée : union de deux cellules reproductrices (gamètes) → diversité.','Végétaux : stolons, bouturage, tubercules (asexuée) ; fleurs et graines (sexuée).'],f:['Asexuée : rapide, mais peu de diversité génétique','Sexuée : plus lente, mais grande diversité'],ex:'Fraisier : stolon (asexuée) ; graine (sexuée).',pg:'Peu de diversité = une maladie peut toucher tous les individus.'},
{id:'pop',r:[['ST','Univers vivant A.1.c Espèce ; A.1.d Population.']],s:'sci',t:'Espèce, population et quadrats',pts:['Espèce : individus semblables qui peuvent se reproduire et avoir des descendants fertiles.','Population : individus d’une même espèce dans un même territoire.','Méthode des quadrats : on compte dans quelques carrés placés au hasard, puis on généralise.'],f:['Moyenne par m² = total compté ÷ nombre de quadrats','Population ≈ moyenne par m² × aire du territoire'],ex:'Moyenne 4/m² × 2000 m² = 8000 individus.',pg:'Utiliser la moyenne par m², pas le total compté.'},
{id:'terre',r:[['ST','Terre et espace A.2.h Types de roches ; A.2.i Minéraux ; B.a Plaque tectonique ; B.c Volcan ; B.d Tremblement de terre.']],s:'sci',t:'Plaques tectoniques, volcans et roches',pts:['La lithosphère est découpée en plaques qui bougent lentement.','Aux frontières des plaques : séismes et volcans (ex. ceinture de feu du Pacifique).','Roches ignées (magma refroidi), sédimentaires (couches de sédiments), métamorphiques (transformées par chaleur et pression).','Une roche est un assemblage de minéraux.'],f:['Subduction : une plaque s’enfonce sous une autre → magma'],ex:'Basalte et granite : roches ignées. Calcaire : sédimentaire. Marbre : métamorphique.',pg:'Minéral ≠ roche : le quartz est un minéral, le granite est une roche.'},
{id:'saisons',r:[['ST','Terre et espace C.2.b Cycle du jour et de la nuit (rotation) ; C.2.e Saisons (inclinaison et révolution de la Terre).']],s:'sci',t:'Saisons et cycle jour-nuit',pts:['Rotation de la Terre sur elle-même (24 h) → jour et nuit.','Révolution autour du Soleil (365,25 jours) → année.','L’axe de la Terre est incliné d’environ 23,5° : c’est la cause des saisons.','Les hémisphères Nord et Sud ont des saisons opposées.'],f:['Hémisphère penché vers le Soleil → rayons directs + jours longs → été'],ex:'En juillet : été à Montréal, hiver à Sydney.',pg:'Les saisons ne viennent PAS de la distance Terre-Soleil.'},
{id:'eclipse',r:[['ST','Terre et espace C.2.c Phases de la Lune ; C.2.d Éclipses.']],s:'sci',t:'Lune, phases et éclipses',pts:['La Lune ne produit pas de lumière : elle réfléchit celle du Soleil.','Phases : nouvelle lune, premier quartier, pleine lune, dernier quartier (≈ 29,5 jours).','Éclipse de Soleil : la Lune passe entre le Soleil et la Terre (nouvelle lune).','Éclipse de Lune : la Terre est entre le Soleil et la Lune (pleine lune).'],f:['Éclipse solaire : Soleil – Lune – Terre','Éclipse lunaire : Soleil – Terre – Lune'],ex:'Le 8 avril 2024, une éclipse totale de Soleil a traversé le sud du Québec.',pg:'Ne jamais regarder le Soleil sans lunettes d’éclipse certifiées.'},
{id:'mach',r:[['ST','Univers technologique B.1.c Machines simples (avantage mécanique) ; B.1.b Effets d’une force.']],s:'sci',t:'Machines simples et forces',pts:['Une force est une action qui peut modifier le mouvement ou la forme d’un objet ; unité : newton (N).','Machines simples : levier, plan incliné, poulie, roue.','Levier : point d’appui, force motrice, force résistante.','Un avantage mécanique > 1 signifie que la machine multiplie la force.'],f:['Avantage mécanique = force résistante ÷ force motrice'],ex:'600 N soulevés avec 150 N : AM = 4.',pg:'Gagner en force fait perdre en distance : on pousse plus longtemps.'},
{id:'trans',r:[['ST','Univers technologique B.3.h Mécanismes de transmission du mouvement.']],s:'sci',t:'Transmission et transformation du mouvement',pts:['Transmission : le même type de mouvement passe d’une pièce à l’autre (engrenages, poulies et courroie, roues dentées et chaîne).','Transformation : le type de mouvement change (pignon-crémaillère : rotation → translation).','Deux engrenages en contact tournent en sens inverse.','Poulies avec courroie : même sens de rotation.'],f:['Petite roue entraînée par une grande → tourne plus vite'],ex:'A horaire → B antihoraire → C horaire.',pg:'Avec une chaîne (vélo), les roues tournent dans le MÊME sens.'}
];

/* ======================= DICTIONNAIRE ======================= */
const DICO=[
['Acidité','sci','Caractère d’une substance acide : le papier tournesol bleu y devient rouge (ex. : jus de citron).'],
['Aire','math','Mesure de la surface d’une figure, en unités carrées (cm², m²).'],
['Aire latérale','math','Somme des aires des faces latérales d’un solide (sans les bases).'],
['Aire totale','math','Aire latérale + aire des bases d’un solide.'],
['Angle au centre','math','Angle dont le sommet est au centre d’un cercle ; utilisé dans le diagramme circulaire.'],
['Apothème','math','Pyramide : hauteur d’une face triangulaire. Polygone régulier : segment du centre au milieu d’un côté.'],
['Arc de cercle','math','Partie de la circonférence comprise entre deux points du cercle.'],
['Base','math','Face d’un solide qui sert de référence (ex. les deux disques d’un cylindre).'],
['Circonférence','math','Longueur du contour d’un cercle : C = πd.'],
['Coefficient','math','Nombre qui multiplie la variable : dans 7x, le coefficient est 7.'],
['Constante','math','Terme sans variable dans une expression : dans 3x + 5, la constante est 5.'],
['Cylindre','math','Solide formé de deux disques parallèles et isométriques reliés par une surface courbe.'],
['Démarche','math','Suite des étapes écrites (formules, calculs, unités, phrase-réponse) qui mène à la solution.'],
['Diagramme circulaire','math','Diagramme en forme de disque divisé en secteurs proportionnels aux effectifs.'],
['Diagramme en arbre','math','Schéma en branches qui montre tous les résultats possibles d’une expérience aléatoire.'],
['Diamètre','math','Segment qui passe par le centre et relie deux points du cercle : d = 2r.'],
['Distributivité','math','Propriété : a(b + c) = ab + ac.'],
['Échantillon','math','Partie d’une population choisie pour faire un sondage.'],
['Échelle','math','Rapport entre une mesure sur un dessin (ou une maquette) et la mesure réelle.'],
['Équation','math','Égalité qui contient au moins une inconnue.'],
['Étendue','math','Différence entre la plus grande et la plus petite donnée.'],
['Événements complémentaires','math','Deux événements dont l’un se produit exactement quand l’autre ne se produit pas : P(non A) = 1 − P(A).'],
['Expérience aléatoire','math','Expérience dont on ne peut pas prédire le résultat avec certitude (lancer un dé).'],
['Figures semblables','math','Figures qui ont les mêmes angles et des longueurs proportionnelles.'],
['Homothétie','math','Transformation qui agrandit ou réduit une figure à partir d’un centre, selon un rapport k.'],
['Inconnue','math','Lettre qui représente un nombre à trouver dans une équation.'],
['Moyenne','math','Somme des données divisée par le nombre de données.'],
['Pi (π)','math','Nombre ≈ 3,1416 ; rapport entre la circonférence et le diamètre de tout cercle.'],
['Pourcentage','math','Rapport exprimé sur 100 (25 % = 25/100).'],
['Prisme','math','Solide formé de deux bases polygonales isométriques et parallèles reliées par des rectangles.'],
['Probabilité','math','Nombre entre 0 et 1 qui mesure la chance qu’un événement se produise.'],
['Proportion','math','Égalité entre deux rapports : a/b = c/d.'],
['Pyramide','math','Solide formé d’une base polygonale et de faces triangulaires qui se rejoignent à un sommet.'],
['Rapport','math','Comparaison de deux quantités de même nature par une division (a : b).'],
['Rapport de similitude','math','Nombre k qui multiplie les longueurs pour passer d’une figure à une figure semblable.'],
['Rayon','math','Segment qui relie le centre d’un cercle à un point du cercle.'],
['Règle (d’une suite)','math','Expression qui donne un terme selon son rang : t = an + b.'],
['Sans remise','math','Tirage où l’objet tiré n’est pas remis : le nombre total diminue.'],
['Secteur','math','Partie d’un disque limitée par deux rayons et un arc.'],
['Taux','math','Comparaison de deux quantités de natures différentes (ex. km/h).'],
['Taux unitaire','math','Taux ramené à une unité (ex. prix pour 1 kg).'],
['Termes semblables','math','Termes qui ont la même variable au même exposant (2x et −5x).'],
['Variable','math','Lettre qui peut prendre différentes valeurs.'],
['Basicité','sci','Caractère d’une substance basique : le papier tournesol rouge y devient bleu (ex. : lait de magnésie).'],
['Avantage mécanique','sci','Rapport force résistante ÷ force motrice d’une machine.'],
['Cellule','sci','Plus petite unité vivante ; tous les êtres vivants en sont formés.'],
['Changement chimique','sci','Transformation qui produit de nouvelles substances.'],
['Changement physique','sci','Transformation qui ne change pas la nature de la substance.'],
['Chloroplaste','sci','Constituant de la cellule végétale où se fait la photosynthèse.'],
['Concentration','sci','Quantité de soluté dans une quantité de solution (calcul vu au 2e cycle du secondaire).'],
['Décantation','sci','Séparation de liquides non miscibles ou d’un solide qui se dépose au fond.'],
['Distillation','sci','Séparation par ébullition puis condensation de la vapeur.'],
['Éclipse','sci','Disparition temporaire d’un astre caché par un autre ou par une ombre.'],
['Engrenage','sci','Ensemble de roues dentées qui transmettent un mouvement de rotation.'],
['Espèce','sci','Individus semblables qui peuvent se reproduire entre eux et avoir des descendants fertiles.'],
['Évaporation','sci','Passage lent de l’état liquide à l’état gazeux ; permet de récupérer un soluté.'],
['Filtration','sci','Séparation d’un solide non dissous à l’aide d’un filtre.'],
['Force','sci','Action capable de modifier le mouvement ou la forme d’un objet ; unité : newton (N).'],
['Glucose','sci','Sucre fabriqué par la photosynthèse ; source d’énergie des cellules.'],
['Grossissement','sci','Nombre de fois qu’un microscope agrandit l’image (oculaire × objectif).'],
['Hypothèse','sci','Réponse provisoire à une question, que l’on vérifie par une expérience.'],
['Levier','sci','Machine simple : une barre rigide qui pivote autour d’un point d’appui.'],
['Lithosphère','sci','Couche rigide de la Terre (croûte + haut du manteau), découpée en plaques.'],
['Magma','sci','Roche fondue sous la surface de la Terre ; appelée lave quand elle sort.'],
['Masse','sci','Quantité de matière d’un objet, en grammes (g) ou kilogrammes (kg).'],
['Masse volumique','sci','Masse d’une unité de volume d’une substance : ρ = m ÷ V (calcul vu en 3e secondaire).'],
['Mélange hétérogène','sci','Mélange dont on distingue au moins deux phases.'],
['Mélange homogène','sci','Mélange dont on ne distingue qu’une seule phase.'],
['Minéral','sci','Substance solide naturelle, de composition définie (ex. quartz).'],
['Miscible','sci','Se dit de liquides qui se mélangent complètement (eau et alcool).'],
['Noyau','sci','Constituant de la cellule qui contient l’information génétique.'],
['Paroi cellulaire','sci','Enveloppe rigide qui entoure la membrane de la cellule végétale.'],
['Photosynthèse','sci','Fabrication de glucose et d’oxygène par les végétaux, à partir de CO₂, d’eau et de lumière.'],
['Plaque tectonique','sci','Grand morceau de lithosphère qui se déplace lentement.'],
['Population','sci','Ensemble des individus d’une même espèce vivant dans un même territoire.'],
['Propriété caractéristique','sci','Propriété qui aide à identifier une substance ou un groupe de substances (ex. : acidité).'],
['Quadrat','sci','Carré de surface connue utilisé pour compter des êtres vivants.'],
['Reproduction asexuée','sci','Reproduction à partir d’un seul parent ; descendants identiques.'],
['Reproduction sexuée','sci','Reproduction par l’union de deux cellules reproductrices ; descendants variés.'],
['Respiration cellulaire','sci','Utilisation du glucose et de l’oxygène par les cellules pour produire de l’énergie.'],
['Révolution','sci','Mouvement d’un astre autour d’un autre (la Terre autour du Soleil : 1 an).'],
['Roche ignée','sci','Roche formée par le refroidissement du magma ou de la lave.'],
['Roche métamorphique','sci','Roche transformée par la chaleur et la pression.'],
['Roche sédimentaire','sci','Roche formée par l’accumulation et le tassement de sédiments.'],
['Rotation','sci','Mouvement d’un astre sur lui-même (la Terre : 24 h).'],
['Solubilité','sci','Quantité maximale de soluté qu’on peut dissoudre dans un solvant.'],
['Soluté','sci','Substance qui est dissoute dans une solution.'],
['Solvant','sci','Substance qui dissout le soluté (souvent l’eau).'],
['Stolon','sci','Tige rampante qui forme de nouveaux plants (reproduction asexuée).'],
['Subduction','sci','Enfoncement d’une plaque tectonique sous une autre.'],
['Vacuole','sci','Réservoir de la cellule ; très grande dans la cellule végétale.'],
['Variable dépendante','sci','Ce qu’on mesure dans une expérience (le résultat).'],
['Variable indépendante','sci','Ce qu’on modifie volontairement dans une expérience.'],
['Volume','sci','Espace occupé par un objet, en cm³, mL ou L.']
];

/* ======================= SOURCES OFFICIELLES ======================= */
const DOCS={M:['Ministère de l’Éducation du Québec (MEQ), Progression des apprentissages au secondaire — Mathématique (mise à jour 2016)','https://cdn-contenu.quebec.ca/cdn-contenu/education/pfeq/secondaire/progressions-apprentissages/PFEQ-progression-apprentissages-mathematique-secondaire.pdf'],
 ST:['Ministère de l’Éducation du Québec (MEQ), Progression des apprentissages au secondaire — Science et technologie','https://cdn-contenu.quebec.ca/cdn-contenu/education/pfeq/secondaire/progressions-apprentissages/PFEQ-progression-apprentissages-science-technologie-secondaire.pdf'],
 AM:['MEQ, Aide-mémoire du programme d’études de mathématique, 1er cycle du secondaire (PFEQ)','https://cdn-contenu.quebec.ca/cdn-contenu/education/pfeq/formations/Aide-memoire-math-secondaire-1er-cycle.pdf']};

/* ======================= SITES SÛRS (liens HTTPS vérifiés) ======================= */
const SAFE=[
['MEQ — Programme de formation de l’école québécoise : mathématique au secondaire','https://www.quebec.ca/education/prescolaire-primaire-et-secondaire/programmes-formations-evaluation/programme-formation-ecole-quebecoise/secondaire/mathematique','Page officielle du gouvernement du Québec (programme et aide-mémoire).'],
['Alloprof — Mathématiques','https://www.alloprof.qc.ca/fr/eleves/bv/mathematiques','Notes de cours et exercices du programme québécois.'],
['Alloprof — Sciences et technologies','https://www.alloprof.qc.ca/fr/eleves/bv/sciences','Fiches claires pour chaque notion de science.'],
['PhET — Masse volumique (simulation)','https://phet.colorado.edu/fr/simulations/density','Simulation gratuite de l’Université du Colorado, en français.'],
['PhET — Toutes les simulations','https://phet.colorado.edu/fr/','Simulations interactives de physique, chimie, biologie et mathématiques.'],
['L’École ouverte (gouvernement du Québec)','https://www.ecoleouverte.ca/','Ressources éducatives officielles du réseau scolaire québécois.'],
['Khan Academy en français','https://fr.khanacademy.org/','Vidéos et exercices gratuits de mathématiques et de sciences.']
];
const SAFE_HOSTS=['cdn-contenu.quebec.ca','www.quebec.ca','www.alloprof.qc.ca','phet.colorado.edu','www.ecoleouverte.ca','fr.khanacademy.org'];

/* ======================= DICTIONNAIRE : MOTS AJOUTÉS (v3) ======================= */
DICO.push(
['Arrondir','math','Remplacer un nombre par une valeur approchée à la position demandée (unité, dixième, centième).'],
['Avec remise','math','Tirage où l’objet tiré est remis avant le tirage suivant : les probabilités ne changent pas.'],
['Cas favorable','math','Résultat d’une expérience aléatoire qui réalise l’événement étudié.'],
['Corde','math','Segment qui relie deux points d’un cercle ; le diamètre est la plus grande corde.'],
['Dénombrement','math','Façon de compter tous les résultats possibles (diagramme en arbre, grille, produit).'],
['Disque','math','Surface délimitée par un cercle ; son aire vaut π × r².'],
['Événement','math','Ensemble de résultats d’une expérience aléatoire (ex. : « obtenir un nombre pair »).'],
['Expression algébrique','math','Écriture qui contient des nombres, des variables et des opérations (ex. : 3x + 5).'],
['Fraction irréductible','math','Fraction dont le numérateur et le dénominateur n’ont aucun diviseur commun autre que 1.'],
['Mesure de tendance centrale','math','Valeur qui résume un ensemble de données ; la moyenne en est un exemple.'],
['Développement d’un solide','math','Figure plane obtenue en dépliant toutes les faces d’un solide.'],
['Priorité des opérations','math','Ordre de calcul : parenthèses, exposants, multiplications et divisions, puis additions et soustractions.'],
['Proportionnalité','math','Situation où deux grandeurs varient selon un même rapport (le coefficient de proportionnalité).'],
['Suite','math','Liste ordonnée de nombres construite selon une régularité.'],
['Terme (d’une suite)','math','Chacun des nombres d’une suite ; son rang indique sa position.'],
['Validation','math','Vérification d’une solution : on remplace l’inconnue par la valeur trouvée pour voir si l’égalité est vraie.'],
['Condensation','sci','Passage de l’état gazeux à l’état liquide (condensation liquide) ou solide (condensation solide).'],
['Conductibilité électrique','sci','Capacité d’une substance à laisser passer le courant électrique (notion approfondie au 2e cycle).'],
['Croûte terrestre','sci','Couche rocheuse la plus externe de la Terre, sur laquelle nous vivons.'],
['Dorsale océanique','sci','Chaîne de montagnes sous-marine où deux plaques s’éloignent et où se forme une nouvelle croûte.'],
['Fusion','sci','Passage de l’état solide à l’état liquide.'],
['Habitat','sci','Milieu où vit une espèce et où elle trouve ce qu’il faut pour survivre.'],
['Indicateur','sci','Substance qui change de couleur selon que le milieu est acide, neutre ou basique (ex. : papier tournesol).'],
['Machine simple','sci','Dispositif qui facilite un travail : levier, plan incliné, poulie, roue, coin, vis.'],
['Membrane cellulaire','sci','Enveloppe souple qui entoure la cellule et contrôle les échanges avec l’extérieur.'],
['Neutralité','sci','Caractère d’une substance ni acide ni basique : le papier tournesol ne change pas de couleur.'],
['Plan incliné','sci','Surface en pente qui permet de soulever une charge avec moins de force, sur une plus grande distance.'],
['Point d’ébullition','sci','Température à laquelle une substance passe de l’état liquide à l’état gazeux ; propriété caractéristique.'],
['Point de fusion','sci','Température à laquelle une substance passe de l’état solide à l’état liquide ; propriété caractéristique.'],
['Poulie','sci','Roue à gorge sur laquelle passe une corde ; elle change la direction d’une force.'],
['Séisme','sci','Tremblement de terre causé par un mouvement brusque des roches, souvent le long d’une faille.'],
['Solidification','sci','Passage de l’état liquide à l’état solide.'],
['Sublimation','sci','Passage direct de l’état solide à l’état gazeux.'],
['Transformation du mouvement','sci','Système qui change le type de mouvement (ex. : rotation → translation avec pignon et crémaillère).'],
['Transmission du mouvement','sci','Système qui communique le même type de mouvement d’une pièce à une autre (engrenages, chaîne, courroie).'],
['Vaporisation','sci','Passage de l’état liquide à l’état gazeux (évaporation ou ébullition).'],
['Volcan','sci','Ouverture de la croûte terrestre par laquelle s’échappent de la lave, des gaz et des cendres.']
);

/* Dictionnaires externes : sites publics, HTTPS, sans compte. Le jeu ne leur envoie RIEN : un clic copie le mot (presse-papiers local) et ouvre la page d’accueil du site, où l’élève colle le mot. */
const DICO_EXT=[
['Vitrine linguistique (Office québécois de la langue française)','https://vitrinelinguistique.oqlf.gouv.qc.ca/','Grand dictionnaire terminologique et Banque de dépannage linguistique, gouvernement du Québec.'],
['TERMIUM Plus (Bureau de la traduction, gouvernement du Canada)','https://www.btb.termiumplus.gc.ca/tpv2alpha/alpha-fra.html?lang=fra','Banque de terminologie officielle du gouvernement du Canada, français et anglais.'],
['Alloprof — Bibliothèque virtuelle','https://www.alloprof.qc.ca/fr/eleves/bv','Fiches de notions du programme québécois, rédigées par des enseignantes et enseignants.']
];

/* ======================= RESPECT ET ÉGALITÉ ======================= */
const RESPECT_RULES=[
'Toutes les personnes sont égales en valeur et en dignité, quelles que soient leur couleur de peau, leur origine, leur religion ou leur absence de religion, leur langue, leur sexe ou leur handicap.',
'On respecte les croyances et les convictions de chacun : on peut ne pas être d’accord avec une idée, jamais mépriser une personne.',
'Aucun propos haineux, raciste ou discriminatoire, ni en classe, ni en ligne, ni en blague.',
'On s’entraide : une erreur est une étape pour apprendre, pas une raison de se moquer.',
'Si on est témoin de discrimination ou d’intimidation, on en parle à un adulte de confiance (enseignante, enseignant, direction, parent).'
];
const RESPECT_DAILY=[
'La science avance grâce à des personnes de toutes les origines : les découvertes appartiennent à toute l’humanité.',
'Au Canada, la loi garantit à chaque personne le même droit à l’égalité, sans discrimination fondée sur la race, l’origine, la couleur ou la religion.',
'Respecter les autres, c’est aussi respecter leurs idées pendant un travail d’équipe en sciences.',
'Une classe où chacun se sent respecté est une classe où tout le monde apprend mieux.',
'Les nombres et les lois de la nature sont les mêmes pour tout le monde : en sciences, chaque voix compte.',
'Le mot juste, le ton juste : on critique une démarche, jamais une personne.',
'La diversité des points de vue rend les équipes plus créatives pour résoudre des problèmes.'
];
const LAWS=[
['Charte des droits et libertés de la personne du Québec (RLRQ, c. C-12), préambule et article 10','https://www.legisquebec.gouv.qc.ca/fr/document/lc/C-12','Le préambule affirme que tous les êtres humains sont égaux en valeur et en dignité ; l’article 10 interdit la discrimination fondée notamment sur la race, la couleur, la religion, la langue ou l’origine ethnique ou nationale.'],
['Charte canadienne des droits et libertés, article 15 — Droit à l’égalité','https://justice.gc.ca/fra/sjc-csj/dlc-rfc/ccdl-ccrf/check/art15.html','La loi s’applique également à tous, indépendamment de toute discrimination, notamment fondée sur la race, l’origine nationale ou ethnique, la couleur ou la religion.'],
['Commission des droits de la personne et des droits de la jeunesse (CDPDJ)','https://cdpdj.qc.ca/','Organisme public québécois qui fait connaître la Charte et reçoit les plaintes de discrimination.']
];
const PRIV_SRC=[
['Gouvernement du Québec — Consentement d’une personne mineure de moins de 14 ans','https://www.quebec.ca/gouvernement/travailler-gouvernement/normes-gouvernance-pratiques-internes/protection-des-renseignements-personnels/consentement/personnes-autorisees-a-consentir'],
['Commission d’accès à l’information du Québec','https://www.cai.gouv.qc.ca/']
];
SAFE_HOSTS.push('vitrinelinguistique.oqlf.gouv.qc.ca','www.btb.termiumplus.gc.ca','www.legisquebec.gouv.qc.ca','justice.gc.ca','cdpdj.qc.ca','www.cai.gouv.qc.ca');

/* ======================= LABO 3D : SIMULATIONS ======================= */
let RAF=[];const stopAnims=()=>{RAF.forEach(cancelAnimationFrame);RAF=[]};
const loop=fn=>{const step=t=>{fn(t);RAF.push(requestAnimationFrame(step))};RAF.push(requestAnimationFrame(step))};
const rng=(id,lab,min,max,val,stp)=>`<label class="sl"><span>${lab} <b id="${id}-v">${val}</b></span><input type="range" id="${id}" min="${min}" max="${max}" value="${val}" step="${stp||1}"></label>`;
const SIMS=[
{id:'sc',s:'math',t:'Le cercle vivant : arc et secteur',d:'Bouge les curseurs : l’arc et le secteur se calculent en direct.',
 h:()=>`<svg viewBox="0 0 300 220" class="simsvg"><defs><radialGradient id="sg1" cx=".4" cy=".35"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#ffd1e8"/></radialGradient></defs><circle id="sc-c" cx="150" cy="110" r="80" fill="url(#sg1)" stroke="#2f6fd1" stroke-width="3"/><path id="sc-s" fill="#ff5fa2" opacity=".75"/><path id="sc-a" fill="none" stroke="#ffb300" stroke-width="7" stroke-linecap="round"/><circle cx="150" cy="110" r="4" fill="#2b2750"/></svg>${rng('sc-ang','Angle (°)',0,360,120)}${rng('sc-r','Rayon (m)',5,40,28)}<div class="out" id="sc-o"></div>`,
 init:()=>{const up=()=>{const a=+$('sc-ang').value,r=+$('sc-r').value,R=30+r*1.6,ra=a*Math.PI/180;$('sc-ang-v').textContent=a;$('sc-r-v').textContent=r;$('sc-c').setAttribute('r',R);
  const x=150+R*Math.sin(ra),y=110-R*Math.cos(ra),lg=a>180?1:0;const p=a>=360?`M150 ${110-R} A${R} ${R} 0 1 1 149.9 ${110-R}Z`:`M150 110 L150 ${110-R} A${R} ${R} 0 ${lg} 1 ${x.toFixed(1)} ${y.toFixed(1)}Z`;$('sc-s').setAttribute('d',a?p:'');$('sc-a').setAttribute('d',a?(a>=360?`M150 ${110-R} A${R} ${R} 0 1 1 149.9 ${110-R}`:`M150 ${110-R} A${R} ${R} 0 ${lg} 1 ${x.toFixed(1)} ${y.toFixed(1)}`):'');
  const C=2*Math.PI*r;$('sc-o').innerHTML=`Circonférence = 2π × ${r} ≈ <b>${fr(C)} m</b><br>Arc = ${a}/360 × ${fr(C)} ≈ <b>${fr(C*a/360)} m</b><br>Secteur = ${a}/360 × π × ${r}² ≈ <b>${fr(Math.PI*r*r*a/360)} m²</b>`};['sc-ang','sc-r'].forEach(i=>$(i).oninput=up);up()}},

{id:'sh',s:'math',t:'Homothétie en direct',d:'Change le rapport k : les longueurs sont multipliées, les angles restent les mêmes.',
 h:()=>`<svg viewBox="0 0 300 220" class="simsvg"><circle cx="40" cy="190" r="5" fill="#ffb300"/><text x="28" y="212" font-weight="900" fill="#2b2750">O</text><polygon id="sh-a" points="80,170 120,170 100,140" fill="#3be3ff" opacity=".8" stroke="#1192c7" stroke-width="2"/><polygon id="sh-b" fill="#ff5fa2" opacity=".55" stroke="#e0337e" stroke-width="2"/><g id="sh-l" stroke="#2f6fd1" stroke-dasharray="4 4"></g></svg>${rng('sh-k','Rapport k',0.25,3,2,0.25)}<div class="out" id="sh-o"></div>`,
 init:()=>{const A=[[80,170],[120,170],[100,140]],O=[40,190];const up=()=>{const k=+$('sh-k').value;$('sh-k-v').textContent=fr(k);const B=A.map(([x,y])=>[O[0]+k*(x-O[0]),O[1]+k*(y-O[1])]);$('sh-b').setAttribute('points',B.map(p=>p.map(v=>v.toFixed(1)).join(',')).join(' '));$('sh-l').innerHTML=B.map(p=>`<line x1="40" y1="190" x2="${p[0].toFixed(1)}" y2="${p[1].toFixed(1)}"/>`).join('');
  const P0=40+2*Math.hypot(20,30);$('sh-o').innerHTML=`Périmètre du triangle bleu ≈ <b>${fr(P0,1)} u</b> → image : <b>${fr(k*P0,1)} u</b> (× ${fr(k)})<br>Angles : <b>identiques</b> dans les deux triangles. ${k>1?'Agrandissement':k<1?'Réduction':'Même taille'}.`};$('sh-k').oninput=up;up()}},

{id:'sp',s:'math',t:'Boîte d’épinglettes : 1000 tirages',d:'Compare la probabilité théorique de « 2 Feuille d’érable sans remise » avec une vraie simulation.',
 h:()=>`${rng('sp-d','Épinglettes Feuille d’érable',1,8,5)}${rng('sp-r','Autres épinglettes',2,12,7)}<div class="actions"><button class="btn b1" id="sp-go">Lancer 1000 tirages</button></div><div class="bars" id="sp-b"></div><div class="out" id="sp-o"></div>`,
 init:()=>{const show=(exp)=>{const D=+$('sp-d').value,O=+$('sp-r').value,T=D+O,th=D*(D-1)/(T*(T-1));$('sp-d-v').textContent=D;$('sp-r-v').textContent=O;
  $('sp-b').innerHTML=`<div class="bar"><span>Théorie</span><i style="width:${th*100}%"></i><b>${fr(th*100,1)} %</b></div>`+(exp!=null?`<div class="bar"><span>Simulation</span><i class="e" style="width:${exp*100}%"></i><b>${fr(exp*100,1)} %</b></div>`:'');
  $('sp-o').innerHTML=`P(2 Feuille d’érable) = ${D}/${T} × ${D-1}/${T-1} = <b>${frac(D*(D-1),T*(T-1))}</b>`+(exp!=null?`<br>Plus on fait de tirages, plus la simulation se rapproche de la théorie (loi des grands nombres).`:'')};
  ['sp-d','sp-r'].forEach(i=>$(i).oninput=()=>show(null));$('sp-go').onclick=()=>{const D=+$('sp-d').value,O=+$('sp-r').value;let ok=0;for(let n=0;n<1000;n++){const bag=Array(D).fill(1).concat(Array(O).fill(0));const i=Math.floor(Math.random()*bag.length),a=bag.splice(i,1)[0],b=bag[Math.floor(Math.random()*bag.length)];if(a&&b)ok++}show(ok/1000);flash()};show(null)}},

{id:'sm',s:'sci',t:'Flotte ou coule ? (aperçu de 3e secondaire)',d:'Rappel du primaire et avant-goût de la 3e secondaire : un objet flotte s’il est moins dense que l’eau (1 g/cm³). Le calcul de la masse volumique n’est pas évalué en 2e secondaire.',
 h:()=>`<svg viewBox="0 0 300 220" class="simsvg"><rect x="40" y="40" width="220" height="165" rx="10" fill="#e8f8ff" stroke="#2b2750" stroke-width="2"/><rect x="42" y="80" width="216" height="123" fill="#3be3ff" opacity=".45"/><path d="M42 80 q27 -6 54 0 t54 0 t54 0 t54 0" fill="none" stroke="#1192c7" stroke-width="2"/><g id="sm-obj"><rect id="sm-box" x="0" y="0" width="50" height="40" rx="6"/></g></svg>
 <label class="sl"><span>Matériau</span><select id="sm-m"><option value="0.6|#c98b3c">Bois d’érable (0,6)</option><option value="0.92|#d9f3ff">Glace (0,92)</option><option value="0.9|#ff5fa2">Plastique PP (0,9)</option><option value="1.05|#2f6fd1">Plastique PS (1,05)</option><option value="2.7|#c4ccd8">Aluminium (2,70)</option><option value="7.87|#7b8496">Fer (7,87)</option></select></label>${rng('sm-v','Volume (cm³)',10,200,80,10)}<div class="out" id="sm-o"></div>`,
 init:()=>{let y=60,tgt=60;const up=()=>{const [r,c]=$('sm-m').value.split('|'),rho=+r,V=+$('sm-v').value;$('sm-v-v').textContent=V;$('sm-box').setAttribute('fill',c);$('sm-box').setAttribute('stroke','#2b2750');$('sm-box').setAttribute('stroke-width','2');const s=0.6+V/200;$('sm-box').setAttribute('width',(50*s).toFixed(0));$('sm-box').setAttribute('height',(40*s).toFixed(0));
  tgt=rho<1?80-40*s*rho:203-40*s;$('sm-o').innerHTML=`m = ρ × V = ${fr(rho)} × ${V} = <b>${fr(rho*V,1)} g</b><br>${rho<1?'<b>Flotte</b> : moins dense que l’eau. Fraction immergée ≈ '+fr(rho*100,0)+' %':'<b>Coule</b> : plus dense que l’eau.'}`};
  $('sm-m').onchange=up;$('sm-v').oninput=up;up();loop(()=>{y+=(tgt-y)*0.06;$('sm-obj').setAttribute('transform',`translate(${150-(+$('sm-box').getAttribute('width'))/2} ${y.toFixed(1)})`)})}},

{id:'sf',s:'sci',t:'Photosynthèse : l’élodée et la lampe',d:'Rapproche la lampe : plus de lumière, plus de bulles d’oxygène.',
 h:()=>`<svg viewBox="0 0 300 220" class="simsvg"><g id="sf-lamp"><path d="M0 -24 L30 -12 L30 12 L0 24Z" fill="#ffd34d" filter="url(#fGlow)"/><rect x="-26" y="-14" width="26" height="28" rx="5" fill="#2b2750"/></g><rect x="200" y="40" width="70" height="165" rx="10" fill="#e8f8ff" stroke="#2b2750" stroke-width="2"/><rect x="202" y="60" width="66" height="143" fill="#3be3ff" opacity=".4"/><path d="M235 200 C228 170 244 140 233 100 C228 85 238 75 235 70" stroke="#2c8a3c" stroke-width="5" fill="none"/><g id="sf-bub"></g></svg>${rng('sf-d','Distance de la lampe (cm)',5,50,20)}<div class="out" id="sf-o"></div>`,
 init:()=>{let bubs=[],acc=0,last=0;const rate=()=>{const d=+$('sf-d').value;return Math.min(80,Math.round(4200/(d*d)+2))};const up=()=>{const d=+$('sf-d').value;$('sf-d-v').textContent=d;$('sf-lamp').setAttribute('transform',`translate(${190-d*3.2} 120)`);$('sf-o').innerHTML=`Environ <b>${rate()} bulles d’oxygène par minute</b>. La lumière fournit l’énergie de la photosynthèse : CO₂ + eau → glucose + O₂.`};$('sf-d').oninput=up;up();
  loop(t=>{const dt=last?Math.min(100,t-last):16;last=t;acc+=dt*rate()/6000;while(acc>=1){acc--;bubs.push({x:233+Math.random()*6-3,y:75,r:2+Math.random()*2.5})}bubs.forEach(b=>b.y-=dt*0.04);bubs=bubs.filter(b=>b.y>58);$('sf-bub').innerHTML=bubs.map(b=>`<circle cx="${b.x.toFixed(1)}" cy="${b.y.toFixed(1)}" r="${b.r.toFixed(1)}" fill="#fff" stroke="#1192c7"/>`).join('')})}},

{id:'ss',s:'sci',t:'Les saisons en 3D',d:'Fais tourner la Terre autour du Soleil : observe quel hémisphère est éclairé et la durée du jour à Montréal.',
 h:()=>`<svg viewBox="0 0 300 220" class="simsvg"><ellipse cx="150" cy="110" rx="120" ry="55" fill="none" stroke="#2f6fd1" stroke-dasharray="4 5"/><circle cx="150" cy="110" r="24" fill="url(#gSun)" filter="url(#fGlow)"/><g id="ss-e"><circle r="15" fill="url(#gEarth)"/><path id="ss-sh" fill="#1b1145" opacity=".55"/><line x1="8" y1="-20" x2="-8" y2="20" stroke="#2b2750" stroke-width="2"/><text x="9" y="-23" text-anchor="middle" font-size="9" font-weight="900" fill="#2b2750">N</text></g></svg>${rng('ss-m','Mois',1,12,6)}<div class="out" id="ss-o"></div>`,
 init:()=>{const M=['janvier','février','mars','avril','mai','juin','juillet','août','septembre','octobre','novembre','décembre'];const up=()=>{const m=+$('ss-m').value;$('ss-m-v').textContent=M[m-1];const a=(m-6.7)/12*2*Math.PI,x=150-120*Math.cos(a),y=110+55*Math.sin(a);$('ss-e').setAttribute('transform',`translate(${x.toFixed(1)} ${y.toFixed(1)})`);
  const toSun=Math.atan2(110-y,150-x),dx=Math.cos(toSun+Math.PI),dy=Math.sin(toSun+Math.PI);$('ss-sh').setAttribute('d',`M${(-dy*15).toFixed(1)} ${(dx*15).toFixed(1)} A15 15 0 0 1 ${(dy*15).toFixed(1)} ${(-dx*15).toFixed(1)} Z`);
  const day=(m-1)*30.4+15,h=12+3.45*Math.sin(2*Math.PI*(day-80)/365),S=['hiver','hiver','printemps','printemps','printemps','été','été','été','automne','automne','automne','hiver'][m-1],opp={hiver:'été','été':'hiver',printemps:'automne',automne:'printemps'}[S];
  $('ss-o').innerHTML=`Montréal : <b>${S}</b>, environ <b>${fr(h,1)} h</b> de clarté par jour.<br>Sydney (hémisphère Sud) : <b>${opp}</b>. L’axe reste incliné de 23,5° dans la même direction toute l’année.`};$('ss-m').oninput=up;up()}},

{id:'sl',s:'sci',t:'Le levier de Castor-bot',d:'Déplace le point d’appui : observe la force motrice nécessaire pour soulever 600 N.',
 h:()=>`<svg viewBox="0 0 300 220" class="simsvg"><rect x="0" y="200" width="300" height="20" fill="#e3eef8"/><polygon id="sl-f" points="0,200 14,170 28,200" fill="url(#gGold)" stroke="#2b2750" stroke-width="2"/><rect x="20" y="164" width="260" height="8" rx="4" fill="url(#gMetal)" stroke="#2b2750"/><rect x="244" y="128" width="36" height="36" rx="5" fill="#2f6fd1"/><text x="262" y="151" text-anchor="middle" font-size="10" font-weight="900" fill="#fff">600 N</text><g id="sl-arr"><path d="M30 80 V160" stroke="#ff5fa2" stroke-width="6"/><path d="M20 148 L30 164 L40 148" fill="#ff5fa2"/></g></svg>${rng('sl-p','Position du point d’appui (cm depuis la charge)',10,120,40,5)}<div class="out" id="sl-o"></div>`,
 init:()=>{const up=()=>{const dR=+$('sl-p').value;const xf=262-dR*1.8;$('sl-p-v').textContent=dR;$('sl-f').setAttribute('points',`${xf-14},200 ${xf},170 ${xf+14},200`);const bm=(xf-30)/1.8,F=600*dR/bm,am=600/F;$('sl-arr').setAttribute('transform',`translate(0 ${Math.max(-40,Math.min(40,(F-300)/12)).toFixed(0)})`);
  $('sl-o').innerHTML=`Bras de la charge : <b>${dR} cm</b> ; bras de la force motrice : <b>${fr(bm,0)} cm</b><br>Force motrice ≈ <b>${fr(F,0)} N</b> → avantage mécanique ≈ <b>${fr(am,1)}</b>${am>1?' (la force est multipliée)':' (on perd en force)'}`};$('sl-p').oninput=up;up()}},

{id:'sg',s:'sci',t:'Engrenages en mouvement',d:'Choisis le nombre de roues et observe le sens de rotation de chacune.',
 h:()=>`<svg viewBox="0 0 300 160" class="simsvg"><g id="sg-g"></g></svg>${rng('sg-n','Nombre de roues',2,5,3)}<div class="out" id="sg-o"></div>`,
 init:()=>{let n=3;const draw=()=>{n=+$('sg-n').value;$('sg-n-v').textContent=n;const sp=Math.min(70,260/n),x0=150-sp*(n-1)/2,r=sp*.42;$('sg-g').innerHTML=Array.from({length:n},(_,i)=>`<g transform="translate(${x0+i*sp} 80)"><g class="gr" data-d="${i%2?-1:1}"><path d="${gearPath(0,0,r,Math.max(6,Math.round(r/3)))}" fill="${['url(#gGold)','url(#gMetal)','url(#gRed)','url(#gBlue)','url(#gGold)'][i]}" stroke="#2b2750" stroke-width="2"/><circle r="${(r*.3).toFixed(1)}" fill="#2b2750"/><rect x="-2" y="${-r}" width="4" height="${r*.6}" fill="#2b2750"/></g><text y="${r+26}" text-anchor="middle" font-weight="900" fill="#2b2750">${String.fromCharCode(65+i)} ${i%2?'↺':'↻'}</text></g>`).join('');
  $('sg-o').innerHTML=`A tourne dans le sens horaire. Chaque contact inverse le sens : ${Array.from({length:n},(_,i)=>String.fromCharCode(65+i)+' '+(i%2?'antihoraire':'horaire')).join(' → ')}.`};$('sg-n').oninput=draw;draw();
  loop(t=>{document.querySelectorAll('#sg-g .gr').forEach(g=>g.setAttribute('transform',`rotate(${(t/20*g.dataset.d)%360})`))})}}
];

/* ======================= BANQUE DE QUESTIONS GÉNÉRÉES (entraînement et défi du jour) ======================= */
const NOMS=['Amina','Léo','Maya','Samir','Mei','Jacob','Fatou','Gabriel','Inès','Arjun','Chloé','Noah','Aïcha','Thomas','Yasmine','Olivier'];
const VILLES=['Montréal','Québec','Gatineau','Sherbrooke','Trois-Rivières','Rimouski','Saguenay','Laval'];
const Q=(q,a,o)=>Object.assign({q,t:'num',a,tol:0},o||{});
function CH(R,q,good,bad,ex,o){const opts=R.shuffle([good,...bad.filter((b,i,arr)=>b!==good&&arr.indexOf(b)===i)].slice(0,4));return Object.assign({q,t:'ch',o:opts,a:opts.indexOf(good),ex},o||{})}
const POOL={
 chg:[['La glace d’une patinoire fond au printemps.',0],['Le sucre se dissout dans le chocolat chaud.',0],['La vapeur se condense sur une fenêtre froide.',0],['On scie une bûche en deux.',0],['On broie du poivre en poudre.',0],['L’eau d’un lac gèle en hiver.',0],['Le sel de déglaçage se dissout dans la neige fondante.',0],['Le givre se forme sur un pare-brise.',0],['Une flaque d’eau s’évapore au soleil.',0],['On plie une feuille de papier.',0],['Le beurre fond dans une poêle tiède.',0],['On découpe une sculpture de glace.',0],['Une bûche brûle dans le foyer.',1],['Une pomme coupée brunit à l’air.',1],['Un clou rouille sous la pluie.',1],['Un gâteau cuit et dore au four.',1],['Du lait surit et devient aigre.',1],['Du bicarbonate de soude mousse dans du vinaigre.',1],['Un œuf cuit dans l’eau bouillante.',1],['Des feuilles mortes se décomposent dans le compost.',1],['Une allumette s’enflamme.',1],['Le pain grille et noircit.',1],['Une feuille d’arbre change de couleur à l’automne.',1],['Le cuivre d’une toiture devient vert avec les années.',1]],
 ab:[['du jus de citron','acide'],['du vinaigre','acide'],['une boisson gazeuse','acide'],['du jus d’orange','acide'],['du jus de tomate','acide'],['du lait de magnésie','basique'],['un nettoyant à l’ammoniaque','basique'],['de l’eau savonneuse','basique'],['du bicarbonate de soude dissous','basique'],['un déboucheur de tuyaux','basique'],['de l’eau distillée','neutre'],['de l’eau sucrée','neutre'],['de l’eau salée','neutre']],
 sep:[['du sable mélangé à de l’eau','la filtration'],['de l’huile et de l’eau','la décantation'],['de la limaille de fer et du sable','l’aimantation'],['du sel dissous dans l’eau (on veut le sel)','l’évaporation'],['de l’eau salée (on veut récupérer l’eau pure)','la distillation'],['des cailloux et du sable fin','le tamisage'],['de la boue qui se dépose au fond d’un seau d’eau','la décantation'],['des feuilles de thé dans l’eau chaude','la filtration'],['des trombones en acier mêlés à des billes de verre','l’aimantation'],['du sirop d’érable dont on veut retirer de l’eau','l’évaporation']],
 hom:[['de l’eau salée',0],['du jus de pomme filtré',0],['de l’air',0],['du thé sucré',0],['du vinaigre',0],['du sable et de l’eau',1],['une vinaigrette (huile et vinaigre)',1],['de la soupe aux légumes',1],['du granite',1],['du lait au chocolat avec des grumeaux',1],['de l’eau boueuse',1],['un bol de céréales avec du lait',1]],
 etat:[['solide → liquide','la fusion'],['liquide → solide','la solidification'],['liquide → gaz','la vaporisation'],['gaz → liquide','la condensation liquide'],['solide → gaz','la sublimation'],['gaz → solide','la condensation solide']],
 cellule:[['la paroi cellulaire','seulement végétale'],['les chloroplastes','seulement végétale'],['une grande vacuole centrale','seulement végétale'],['le noyau','végétale et animale'],['la membrane cellulaire','végétale et animale'],['le cytoplasme','végétale et animale']],
 photo:[['le dioxyde de carbone','un intrant (réactif)'],['l’eau','un intrant (réactif)'],['l’énergie lumineuse','un intrant (réactif)'],['le glucose','un extrant (produit)'],['l’oxygène (dioxygène)','un extrant (produit)']],
 repro:[['un fraisier forme un stolon','asexuée'],['on plante une bouture de pothos','asexuée'],['une pomme de terre germe et donne un nouveau plant','asexuée'],['une étoile de mer régénère un bras devenu un nouvel individu','asexuée'],['une bactérie se divise en deux','asexuée'],['un bulbe de tulipe produit des bulbilles','asexuée'],['une graine d’érable germe','sexuée'],['un saumon femelle pond des œufs fécondés par le mâle','sexuée'],['une fleur de pommier est pollinisée par une abeille','sexuée'],['un caribou naît de ses deux parents','sexuée'],['un gland de chêne pousse','sexuée'],['un poussin éclot d’un œuf fécondé','sexuée']],
 roche:[['le granite (magma refroidi en profondeur)','ignée'],['le basalte (lave refroidie)','ignée'],['la pierre ponce (lave refroidie très vite)','ignée'],['l’obsidienne (verre volcanique)','ignée'],['le calcaire (couches de coquillages tassées)','sédimentaire'],['le grès (grains de sable cimentés)','sédimentaire'],['le schiste argileux (boue compactée)','sédimentaire'],['le conglomérat (cailloux cimentés)','sédimentaire'],['le marbre (calcaire transformé par la chaleur)','métamorphique'],['l’ardoise (schiste transformé par la pression)','métamorphique'],['le gneiss (granite transformé)','métamorphique'],['le quartzite (grès transformé)','métamorphique']],
 mach:[['un pied-de-biche','un levier'],['une brouette','un levier'],['des ciseaux','un levier'],['un décapsuleur','un levier'],['une rampe d’accès pour fauteuil roulant','un plan incliné'],['une route en lacets dans la montagne','un plan incliné'],['une glissoire de quai pour bateau','un plan incliné'],['un mât de drapeau avec une corde','une poulie'],['un store qu’on monte avec une corde','une poulie'],['une grue qui soulève une charge par un câble','une poulie']],
 trans:[['les roues dentées d’une horloge','transmission'],['la chaîne et les roues dentées d’un vélo','transmission'],['deux poulies reliées par une courroie','transmission'],['un engrenage de batteur à œufs','transmission'],['un pignon et une crémaillère (rotation → translation)','transformation'],['une manivelle qui fait monter une fenêtre de voiture','transformation'],['la came d’un jouet qui fait monter et descendre une pièce','transformation'],['une vis qui avance quand on la tourne','transformation']],
 vars:[['On change la quantité d’engrais et on mesure la hauteur des plants.','la quantité d’engrais','la hauteur des plants'],['On change la température de l’eau et on mesure le temps de dissolution du sucre.','la température de l’eau','le temps de dissolution'],['On change la hauteur d’une rampe et on mesure la distance parcourue par une bille.','la hauteur de la rampe','la distance parcourue'],['On change la distance d’une lampe et on compte les bulles d’oxygène.','la distance de la lampe','le nombre de bulles'],['On change la masse sur un ressort et on mesure son allongement.','la masse suspendue','l’allongement du ressort'],['On change la quantité d’eau d’arrosage et on mesure la masse des tomates récoltées.','la quantité d’eau','la masse des tomates']],
 car:[['la masse',0],['le volume',0],['la forme',0],['la longueur',0],['la température d’un objet',0],['le caractère acide ou basique',1],['le point de fusion',1],['le point d’ébullition',1],['la couleur d’un indicateur au contact de la substance',1]],
 sol:[['du sel dissous dans l’eau','le sel','l’eau'],['du sucre dissous dans le thé','le sucre','l’eau du thé'],['du cacao en poudre dissous dans du lait chaud','le cacao en poudre','le lait'],['du sirop d’érable dilué dans l’eau','le sirop d’érable','l’eau'],['du colorant alimentaire dissous dans l’eau','le colorant','l’eau'],['du sel de déglaçage dissous dans l’eau de fonte','le sel de déglaçage','l’eau de fonte']],
 front:[['deux plaques qui s’éloignent (dorsale océanique)','formation de nouvelle croûte et volcanisme'],['une plaque océanique qui s’enfonce sous une autre','séismes, volcans et fosse océanique'],['deux plaques continentales qui se heurtent','formation de montagnes et séismes'],['deux plaques qui glissent côte à côte','séismes (faille)']]
};
const NIV={'ch':'Choix','num':'Calcul'};
const BANK=[
/* ---------- MATHÉMATIQUES ---------- */
{id:'b-tu',s:'math',f:'Proportionnalité',rap:'prop',g:R=>{const n=R.pick(NOMS),a=R.pick([250,300,400,500]),pa=r2(R.int(180,420)/100),b=R.pick([750,900,1000,1200]),pb=r2(R.int(450,1100)/100);const ua=pa/a*100,ub=pb/b*100;if(Math.abs(r2(ua)-r2(ub))<0.02)return null;return Q(`${n} compare deux formats de jus : ${a} mL à ${money(pa)} ou ${b} mL à ${money(pb)}. Quel est le prix pour 100 mL du format le plus avantageux (au cent près) ?`,r2(Math.min(ua,ub)),{tol:0.01,u:'$ / 100 mL',ex:`${money(pa)} ÷ ${fr(a/100)} ≈ ${fr(ua)} $ ; ${money(pb)} ÷ ${fr(b/100)} ≈ ${fr(ub)} $. Le plus avantageux : ${fr(Math.min(ua,ub))} $ par 100 mL.`})}},
{id:'b-rec',s:'math',f:'Proportionnalité',rap:'prop',g:R=>{const p=R.pick([4,5,6,8]),q=R.int(2,6)*50,n=R.pick([10,12,15,18,20,24,30]);return Q(`Une recette de pouding chômeur pour ${p} personnes demande ${q} mL de sirop d’érable. Combien de mL faut-il pour ${n} personnes ?`,r2(q/p*n),{tol:0.5,u:'mL',ex:`${q} ÷ ${p} = ${fr(q/p)} mL par personne ; × ${n} = ${fr(q/p*n)} mL.`})}},
{id:'b-vit',s:'math',f:'Proportionnalité',rap:'prop',g:R=>{const v=R.pick([60,70,80,90,100]),t=R.pick([1.5,2,2.5,3,3.5,4]);const v2=R.pick(VILLES);return Q(`Un autobus roule à vitesse constante de ${v} km/h vers ${v2}. Quelle distance parcourt-il en ${fr(t)} h ?`,v*t,{u:'km',ex:`Taux : ${v} km par heure ; ${v} × ${fr(t)} = ${fr(v*t)} km.`})}},
{id:'b-ech',s:'math',f:'Proportionnalité',rap:'prop',g:R=>{const e=R.pick([25000,50000,100000,250000]),c=R.int(2,15);return Q(`Sur une carte à l’échelle 1 : ${fr(e,0)}, deux villages sont à ${c} cm l’un de l’autre. Quelle est la distance réelle en km ?`,c*e/100000,{tol:0.01,u:'km',ex:`${c} cm × ${fr(e,0)} = ${fr(c*e,0)} cm = ${fr(c*e/100000)} km (1 km = 100 000 cm).`})}},
{id:'b-rap',s:'math',f:'Proportionnalité',rap:'prop',g:R=>{const k=R.int(2,9),a=R.int(1,7),b=R.int(2,9);if(gcd(a,b)!==1||a===b)return null;const good=`${a} : ${b}`;return CH(R,`Dans une équipe de ringuette, il y a ${a*k} filles qui jouent à l’attaque et ${b*k} à la défense. Quel est le rapport attaque : défense sous forme irréductible ?`,good,[`${b} : ${a}`,`${a*k} : ${b}`,`${a+1} : ${b}`,`${a} : ${b+1}`],`On divise ${a*k} et ${b*k} par leur PGCD, ${k} : ${a} : ${b}.`)}},
{id:'b-pct',s:'math',f:'Pourcentage',rap:'pct',g:R=>{const p=R.pick([5,10,12,15,20,25,30,35,40,45,60,75]),n=R.int(4,60)*10;return Q(`Combien vaut ${p} % de ${n} ?`,p*n/100,{tol:0.01,ex:`${p} % = ${fr(p/100)} ; ${fr(p/100)} × ${n} = ${fr(p*n/100)}.`})}},
{id:'b-rab',s:'math',f:'Pourcentage',rap:'pct',g:R=>{const p=r2(R.int(20,180)+0.99),d=R.pick([10,15,20,25,30,40,50]);return Q(`Des raquettes à neige coûtent ${money(p)}. Elles sont en solde à ${d} % de rabais. Quel est le prix avant taxes (au cent) ?`,r2(p*(1-d/100)),{tol:0.01,u:'$',ex:`On paie ${100-d} % du prix : ${money(p)} × ${fr(1-d/100)} ≈ ${money(r2(p*(1-d/100)))}.`})}},
{id:'b-tax',s:'math',f:'Pourcentage',rap:'pct',g:R=>{const p=r2(R.int(8,150)+R.pick([0.25,0.5,0.99,0])) ;return Q(`Un livre coûte ${money(p)} avant taxes. Au Québec, on ajoute la TPS (5 %) et la TVQ (9,975 %). Quel est le prix taxé (au cent) ?`,r2(p*1.14975),{tol:0.02,u:'$',ex:`${money(p)} × 1,14975 ≈ ${money(r2(p*1.14975))} (calculer la TPS et la TVQ séparément donne le même résultat à 1 ¢ près).`})}},
{id:'b-var',s:'math',f:'Pourcentage',rap:'pct',g:R=>{const a=R.int(20,200),up=R.f()<.5,p=R.pick([5,10,15,20,25,30,40,50]),b=up?a*(1+p/100):a*(1-p/100);if(Math.abs(b-Math.round(b))>1e-9)return null;return Q(`Le nombre de personnes inscrites au club de plein air passe de ${a} à ${b}. Quel est le pourcentage ${up?'d’augmentation':'de diminution'} ?`,p,{u:'%',ex:`Variation : ${fr(Math.abs(b-a))} ; ${fr(Math.abs(b-a))} ÷ ${a} × 100 = ${p} %.`})}},
{id:'b-100',s:'math',f:'Pourcentage',rap:'pct',g:R=>{const p=R.pick([10,20,25,40,50,75]),tot=R.int(4,40)*20,part=tot*p/100;if(part%1)return null;return Q(`${part} élèves de l’école ont participé à la course du Défi santé, ce qui représente ${p} % des élèves. Combien d’élèves compte l’école ?`,tot,{u:'élèves',ex:`${p} % → ${part} ; 1 % → ${fr(part/p)} ; 100 % → ${tot}.`})}},
{id:'b-val',s:'math',f:'Algèbre',rap:'expr',g:R=>{const a=R.int(2,9),b=R.int(-9,9),c=R.int(1,5),x=R.int(-5,6);const v=a*x*x>=0?a*x+b-c*x*x:0;return Q(`Calcule la valeur numérique de ${a}x ${b<0?'−':'+'} ${Math.abs(b)} − ${c}x² lorsque x = ${x}.`,a*x+b-c*x*x,{ex:`${a} × (${x}) ${b<0?'−':'+'} ${Math.abs(b)} − ${c} × (${x})² = ${a*x} ${b<0?'−':'+'} ${Math.abs(b)} − ${c*x*x} = ${a*x+b-c*x*x}.`})}},
{id:'b-red',s:'math',f:'Algèbre',rap:'expr',g:R=>{const a=R.int(2,6),b=R.int(1,8),c=R.int(1,7),d=R.int(1,9);if(a===c)return null;const X=a-c,K=a*b+d;const t=(x,k)=>`${x===1?'':x===-1?'−':x}x ${k<0?'−':'+'} ${Math.abs(k)}`;return CH(R,`Réduis l’expression : ${a}(x + ${b}) − ${c}x + ${d}`,t(X,K),[t(a+c,K),t(X,a+b+d),t(X,a*b-d),t(a-c+1,K)],`Distributivité : ${a}x + ${a*b} − ${c}x + ${d} ; termes semblables : ${t(X,K)}.`)}},
{id:'b-eq1',s:'math',f:'Algèbre',rap:'eq',g:R=>{const a=R.int(2,12),x=R.int(-10,15),b=R.int(-30,30),c=a*x+b;return Q(`Résous l’équation : ${a}x ${b<0?'−':'+'} ${Math.abs(b)} = ${c}`,x,{u:'x =',ex:`${a}x = ${c} ${b<0?'+':'−'} ${Math.abs(b)} = ${c-b} ; x = ${c-b} ÷ ${a} = ${x}.`})}},
{id:'b-eq2',s:'math',f:'Algèbre',rap:'eq',g:R=>{const a=R.int(3,12),c=R.int(1,11),x=R.int(-8,12),b=R.int(-20,20);if(a===c)return null;const d=a*x+b-c*x;return Q(`Résous l’équation : ${a}x ${b<0?'−':'+'} ${Math.abs(b)} = ${c}x ${d<0?'−':'+'} ${Math.abs(d)}`,x,{u:'x =',ex:`${a}x − ${c}x = ${d} ${b<0?'+':'−'} ${Math.abs(b)} → ${a-c}x = ${d-b} → x = ${x}. Validation : ${a*x+b} = ${c*x+d} ✔`})}},
{id:'b-eqp',s:'math',f:'Algèbre',rap:'eq',g:R=>{const n=R.pick(NOMS),f=R.int(10,40),m=R.int(3,9),tot=f+m*R.int(4,15),x=(tot-f)/m;return Q(`La location d’un kayak coûte ${f} $ de frais fixes plus ${m} $ par heure. ${n} a payé ${tot} $. Pendant combien d’heures a-t-elle ou a-t-il loué le kayak ?`,x,{u:'h',ex:`Équation : ${f} + ${m}h = ${tot} → ${m}h = ${tot-f} → h = ${x}.`})}},
{id:'b-cons',s:'math',f:'Algèbre',rap:'eq',g:R=>{const n=R.int(5,80),k=R.pick([3,4]);const S=k===3?3*n+3:4*n+6;return Q(`La somme de ${k} nombres entiers consécutifs est ${S}. Quel est le plus petit de ces nombres ?`,n,{ex:`n + (n+1) + … = ${k}n + ${k===3?3:6} = ${S} → ${k}n = ${S-(k===3?3:6)} → n = ${n}.`})}},
{id:'b-reg',s:'math',f:'Algèbre',rap:'reg',g:R=>{const a=R.int(2,9),b=R.int(-5,12),n=R.int(8,60);const t=[1,2,3,4].map(i=>a*i+b);return Q(`Voici une suite : ${t.join(' ; ')} ; … Quel est le terme de rang ${n} ?`,a*n+b,{ex:`On ajoute ${a} à chaque rang : règle t = ${a}n ${b<0?'−':'+'} ${Math.abs(b)}. Rang ${n} : ${a} × ${n} ${b<0?'−':'+'} ${Math.abs(b)} = ${a*n+b}.`})}},
{id:'b-rang',s:'math',f:'Algèbre',rap:'reg',g:R=>{const a=R.int(2,9),b=R.int(-5,12),n=R.int(12,90),v=a*n+b;return Q(`La règle d’une suite est t = ${a}n ${b<0?'−':'+'} ${Math.abs(b)}. Quel rang n donne le terme ${v} ?`,n,{u:'n =',ex:`${a}n ${b<0?'−':'+'} ${Math.abs(b)} = ${v} → ${a}n = ${v-b} → n = ${n}.`})}},
{id:'b-circ',s:'math',f:'Géométrie',rap:'cercle',g:R=>{const d=R.int(8,120),useR=R.f()<.5;return Q(`Une patinoire circulaire a un ${useR?'rayon de '+fr(d/2):'diamètre de '+d} m. Quelle est sa circonférence (au centième) ?`,r2(Math.PI*d),{tol:0.05,u:'m',ex:`C = π × d = π × ${d} ≈ ${fr(Math.PI*d)} m.`})}},
{id:'b-disq',s:'math',f:'Géométrie',rap:'cercle',g:R=>{const r=R.int(2,40);return Q(`Quelle est l’aire d’un disque de rayon ${r} cm (au centième) ?`,r2(Math.PI*r*r),{tol:Math.max(0.05,Math.PI*r*r*0.0005),u:'cm²',ex:`A = π × r² = π × ${r*r} ≈ ${fr(Math.PI*r*r)} cm².`})}},
{id:'b-arc',s:'math',f:'Géométrie',rap:'cercle',g:R=>{const r=R.int(3,30),a=R.pick([30,45,60,72,90,120,135,150,180,210,240,270,300]);return Q(`Dans un cercle de rayon ${r} cm, quelle est la longueur de l’arc intercepté par un angle au centre de ${a}° (au centième) ?`,r2(2*Math.PI*r*a/360),{tol:0.05,u:'cm',ex:`Arc = (${a} ÷ 360) × 2π × ${r} ≈ ${fr(2*Math.PI*r*a/360)} cm.`})}},
{id:'b-sec',s:'math',f:'Géométrie',rap:'cercle',g:R=>{const r=R.int(3,25),a=R.pick([30,40,45,60,72,90,120,135,150,180,240,300]);return Q(`Une pointe de tarte au sucre a un angle au centre de ${a}° dans une tarte de rayon ${r} cm. Quelle est l’aire de la pointe (au centième) ?`,r2(Math.PI*r*r*a/360),{tol:Math.max(0.05,Math.PI*r*r*a/360*0.0005),u:'cm²',ex:`A = (${a} ÷ 360) × π × ${r}² ≈ ${fr(Math.PI*r*r*a/360)} cm².`})}},
{id:'b-ang',s:'math',f:'Géométrie',rap:'cercle',g:R=>{const d=R.pick([2,3,4,5,6,8,9,10,12,15,18,20,24,36]),k=R.int(1,d-1);if(gcd(k,d)!==1)return null;return Q(`Un arc représente ${k}/${d} de la circonférence d’un cercle. Quelle est la mesure de l’angle au centre correspondant ?`,r2(360*k/d),{tol:0.01,u:'°',ex:`${k}/${d} × 360° = ${fr(360*k/d)}°.`})}},
{id:'b-prl',s:'math',f:'Géométrie',rap:'solides',g:R=>{const L=R.int(3,30),l=R.int(2,20),h=R.int(2,25);return Q(`Une boîte de céréales a la forme d’un prisme droit à base rectangulaire de ${L} cm sur ${l} cm et de hauteur ${h} cm. Quelle est son aire totale ?`,2*(L*l+L*h+l*h),{u:'cm²',ex:`2 × (${L}×${l} + ${L}×${h} + ${l}×${h}) = 2 × ${L*l+L*h+l*h} = ${2*(L*l+L*h+l*h)} cm².`})}},
{id:'b-prlat',s:'math',f:'Géométrie',rap:'solides',g:R=>{const n=R.pick([3,4,5,6,8]),c=R.int(2,15),h=R.int(3,30),nm={3:'triangulaire',4:'carrée',5:'pentagonale',6:'hexagonale',8:'octogonale'}[n];return Q(`Un prisme droit à base ${nm} régulière a des côtés de base de ${c} cm et une hauteur de ${h} cm. Quelle est son aire latérale ?`,n*c*h,{u:'cm²',ex:`Périmètre de la base = ${n} × ${c} = ${n*c} cm ; aire latérale = ${n*c} × ${h} = ${n*c*h} cm².`})}},
{id:'b-pyr',s:'math',f:'Géométrie',rap:'solides',g:R=>{const c=R.int(2,30),a=R.int(Math.ceil(c/2)+1,40);return Q(`Une pyramide droite à base carrée a des côtés de base de ${c} m et un apothème de ${a} m. Quelle est son aire totale ?`,2*c*a+c*c,{u:'m²',ex:`Aire latérale = (4 × ${c} × ${a}) ÷ 2 = ${2*c*a} m² ; base = ${c*c} m² ; total = ${2*c*a+c*c} m².`})}},
{id:'b-cyl',s:'math',f:'Géométrie',rap:'solides',g:R=>{const r=R.int(2,15),h=R.int(3,40),lat=R.f()<.5;const A=lat?2*Math.PI*r*h:2*Math.PI*r*r+2*Math.PI*r*h;return Q(`Un tuyau de poêle cylindrique ${lat?'(ouvert aux deux bouts)':'fermé'} a un rayon de ${r} cm et une hauteur de ${h} cm. Quelle est son aire ${lat?'latérale':'totale'} (au centième) ?`,r2(A),{tol:Math.max(0.1,A*0.0005),u:'cm²',ex:lat?`2π × ${r} × ${h} ≈ ${fr(A)} cm².`:`2π × ${r}² + 2π × ${r} × ${h} ≈ ${fr(A)} cm².`})}},
{id:'b-conv',s:'math',f:'Géométrie',rap:'solides',g:R=>{const m=R.int(1,500)/10,to=R.f()<.5;return to?Q(`Convertis ${fr(m)} m² en cm².`,m*10000,{tol:0.5,u:'cm²',ex:`1 m² = 10 000 cm² ; ${fr(m)} × 10 000 = ${fr(m*10000,0)} cm².`}):Q(`Convertis ${fr(m*10000,0)} cm² en m².`,m,{tol:0.001,u:'m²',ex:`${fr(m*10000,0)} ÷ 10 000 = ${fr(m)} m².`})}},
{id:'b-p1',s:'math',f:'Probabilités',rap:'proba',g:R=>{const r=R.int(1,9),b=R.int(1,9),j=R.int(0,6),T=r+b+j,c=R.pick(['rouge','bleue','jaune']),k={rouge:r,bleue:b,jaune:j}[c];if(!k)return null;return Q(`Un sac contient ${r} tuques rouges, ${b} bleues et ${j} jaunes. On en tire une au hasard. Quelle est la probabilité qu’elle soit ${c} ?`,k/T,{tol:0.002,pct:true,ex:`Cas favorables : ${k} ; cas possibles : ${T} ; P = ${frac(k,T)} ≈ ${fr(k/T,3)}.`})}},
{id:'b-p2',s:'math',f:'Probabilités',rap:'proba',g:R=>{const f=R.pick([4,6,8,10,12]),v=R.int(1,f),w=R.int(1,f);return Q(`On lance deux fois un dé équilibré à ${f} faces numérotées de 1 à ${f}. Quelle est la probabilité d’obtenir ${v} puis ${w} ?`,1/(f*f),{tol:0.0005,pct:true,ex:`Les deux lancers sont indépendants (avec remise) : 1/${f} × 1/${f} = 1/${f*f} ≈ ${fr(1/(f*f),4)}.`})}},
{id:'b-p3',s:'math',f:'Probabilités',rap:'proba',g:R=>{const a=R.int(2,8),b=R.int(2,8),T=a+b;return Q(`Une boîte contient ${a} billets gagnants et ${b} billets perdants. On tire 2 billets, sans remise. Quelle est la probabilité que les deux soient gagnants ?`,a*(a-1)/(T*(T-1)),{tol:0.002,pct:true,ex:`${a}/${T} × ${a-1}/${T-1} = ${frac(a*(a-1),T*(T-1))} ≈ ${fr(a*(a-1)/(T*(T-1)),3)}.`})}},
{id:'b-p4',s:'math',f:'Probabilités',rap:'proba',g:R=>{const n=R.int(3,40),d=R.int(n+1,100);if(gcd(n,d)!==1)return null;return Q(`La probabilité qu’il neige demain à ${R.pick(VILLES)} est de ${n}/${d}. Quelle est la probabilité qu’il ne neige pas (événement complémentaire) ?`,(d-n)/d,{tol:0.002,pct:true,ex:`P(non A) = 1 − ${n}/${d} = ${d-n}/${d} ≈ ${fr((d-n)/d,3)}.`})}},
{id:'b-p5',s:'math',f:'Probabilités',rap:'proba',g:R=>{const c=R.int(2,5),m=R.int(2,4),d=R.int(1,3);return Q(`Au casse-croûte, on choisit ${c} sortes de sandwichs, ${m} breuvages et ${d} desserts (un de chaque). Combien de menus différents peut-on composer (pense au diagramme en arbre) ?`,c*m*d,{u:'menus',ex:`Diagramme en arbre : ${c} × ${m} × ${d} = ${c*m*d} menus.`})}},
{id:'b-moy',s:'math',f:'Statistique',rap:'stats',g:R=>{const n=R.int(5,9),d=Array.from({length:n},()=>R.int(2,30)),s=d.reduce((a,b)=>a+b);return Q(`Voici les minutes de lecture de ${n} élèves : ${d.join(' ; ')}. Quelle est la moyenne (au centième) ?`,r2(s/n),{tol:0.01,u:'min',ex:`Somme = ${s} ; ${s} ÷ ${n} ≈ ${fr(s/n)} min.`})}},
{id:'b-et',s:'math',f:'Statistique',rap:'stats',g:R=>{const n=R.int(6,10),d=Array.from({length:n},()=>R.int(-25,10));return Q(`Températures maximales (°C) d’une semaine d’hiver à ${R.pick(VILLES)} : ${d.join(' ; ')}. Quelle est l’étendue ?`,Math.max(...d)-Math.min(...d),{u:'°C',ex:`Étendue = maximum − minimum = ${Math.max(...d)} − (${Math.min(...d)}) = ${Math.max(...d)-Math.min(...d)} °C.`})}},
{id:'b-circd',s:'math',f:'Statistique',rap:'stats',g:R=>{const N=R.pick([20,24,30,36,40,45,60,72,90,120]),k=R.int(1,N-1);return Q(`Dans un sondage auprès de ${N} personnes, ${k} préfèrent la raquette. Quel est l’angle du secteur « raquette » dans un diagramme circulaire (au dixième) ?`,r1(k/N*360),{tol:0.1,u:'°',ex:`${k}/${N} × 360° = ${fr(k/N*360,1)}°.`})}},
{id:'b-moym',s:'math',f:'Statistique',rap:'stats',g:R=>{const n=R.int(3,5),d=Array.from({length:n},()=>R.int(60,95)),m=R.int(70,90),x=m*(n+1)-d.reduce((a,b)=>a+b);if(x<0||x>100)return null;return Q(`${R.pick(NOMS)} a obtenu ${d.join(' %, ')} % à ses ${n} premiers examens. Quelle note doit-elle ou doit-il obtenir au prochain examen pour avoir une moyenne de ${m} % ?`,x,{u:'%',ex:`Total visé : ${m} × ${n+1} = ${m*(n+1)} ; déjà obtenu : ${d.reduce((a,b)=>a+b)} ; il faut ${x} %.`})}},
{id:'b-hom',s:'math',f:'Géométrie',rap:'homo',g:R=>{const k=R.pick([0.25,0.5,1.5,2,2.5,3,4]),L=R.int(2,30);return Q(`On applique une homothétie de rapport ${fr(k)} à un segment de ${L} cm. Quelle est la longueur du segment image ?`,k*L,{tol:0.01,u:'cm',ex:`Longueur image = ${fr(k)} × ${L} = ${fr(k*L)} cm.`})}},
{id:'b-homk',s:'math',f:'Géométrie',rap:'homo',g:R=>{const k=R.pick([0.25,0.5,0.75,1.5,2,2.5,3,4,5]),L=R.int(2,20)*4;return Q(`Un côté mesure ${L} cm ; son image par une homothétie mesure ${fr(k*L)} cm. Quel est le rapport d’homothétie k ?`,k,{tol:0.001,u:'k =',ex:`k = ${fr(k*L)} ÷ ${L} = ${fr(k)}.`})}},
{id:'b-semb',s:'math',f:'Géométrie',rap:'homo',g:R=>{const a=R.int(2,12),b=R.int(2,12),k=R.pick([1.5,2,2.5,3,4]);return Q(`Deux triangles sont semblables. Le petit a des côtés de ${a} cm et ${b} cm ; le côté du grand qui correspond à ${a} cm mesure ${fr(a*k)} cm. Combien mesure le côté du grand qui correspond à ${b} cm ?`,b*k,{tol:0.01,u:'cm',ex:`Rapport de similitude : ${fr(a*k)} ÷ ${a} = ${fr(k)} ; ${b} × ${fr(k)} = ${fr(b*k)} cm.`})}},
{id:'b-ang2',s:'math',f:'Géométrie',rap:'homo',g:R=>{const t=R.int(20,140),k=R.pick([0.5,2,3]);return CH(R,`Un triangle a un angle de ${t}°. Quelle est la mesure de l’angle correspondant de son image par une homothétie de rapport ${fr(k)} ?`,`${t}°`,[`${fr(t*k)}°`,`${fr(t/k)}°`,`${t+k*10}°`],'Une homothétie conserve la mesure des angles.')}},
{id:'b-prio',s:'math',f:'Arithmétique',rap:'expr',g:R=>{const a=R.int(-9,9),b=R.int(2,6),c=R.int(-8,8),d=R.int(1,5);return Q(`Calcule en respectant la priorité des opérations : ${a} + ${b} × (${c} − ${d})`,a+b*(c-d),{ex:`Parenthèses : ${c} − ${d} = ${c-d} ; multiplication : ${b} × ${c-d} = ${b*(c-d)} ; addition : ${a} + ${b*(c-d)} = ${a+b*(c-d)}.`})}},
{id:'b-fra',s:'math',f:'Arithmétique',rap:'prop',g:R=>{const a=R.int(1,7),b=R.pick([2,3,4,5,6,8]),c=R.int(1,7),d=R.pick([2,3,4,5,6,8]);if(a%b===0||c%d===0||gcd(a,b)!==1||gcd(c,d)!==1)return null;return Q(`Calcule ${a}/${b} + ${c}/${d}. Donne ta réponse en fraction ou en décimal (au millième).`,a/b+c/d,{tol:0.001,ex:`Dénominateur commun ${b*d} : ${a*d}/${b*d} + ${c*b}/${b*d} = ${frac(a*d+c*b,b*d)} ≈ ${fr(a/b+c/d,3)}.`})}},
/* ---------- SCIENCES ET TECHNOLOGIE ---------- */
{id:'b-chg',s:'sci',f:'Univers matériel',rap:'chg',g:R=>{const [t,v]=R.pick(POOL.chg);return CH(R,`${t} Est-ce un changement physique ou chimique ?`,v?'Changement chimique':'Changement physique',[v?'Changement physique':'Changement chimique'],v?'De nouvelles substances se forment (indices : gaz, chaleur, lumière, couleur, précipité).':'La substance garde sa nature : seuls sa forme, son état ou son mélange changent.')}},
{id:'b-ind',s:'sci',f:'Univers matériel',rap:'chg',g:R=>{const ok=R.pick(['un dégagement de gaz','un dégagement de chaleur ou de lumière','un changement de couleur','la formation d’un précipité']);return CH(R,'Lequel de ces indices révèle un changement chimique ?',ok,['un changement de forme','la fonte d’un solide','la dissolution d’un solide dans l’eau','un changement de taille'],`Les indices d’un changement chimique sont : dégagement de gaz, de chaleur ou de lumière, changement de couleur, formation d’un précipité.`)}},
{id:'b-ab',s:'sci',f:'Univers matériel',rap:'mat',g:R=>{const [s,v]=R.pick(POOL.ab);const q=v==='acide'?`Le papier tournesol bleu devient rouge dans ${s}. Cette substance est…`:v==='basique'?`Le papier tournesol rouge devient bleu dans ${s}. Cette substance est…`:`Ni le papier tournesol bleu ni le rouge ne changent de couleur dans ${s}. Cette substance est…`;return CH(R,q,v[0].toUpperCase()+v.slice(1),['Acide','Basique','Neutre'],'Tournesol bleu → rouge : acide. Tournesol rouge → bleu : basique. Aucun changement : neutre.')}},
{id:'b-sep',s:'sci',f:'Univers matériel',rap:'mel',g:R=>{const [m,t]=R.pick(POOL.sep);return CH(R,`Quelle technique permet de séparer ${m} ?`,t[0].toUpperCase()+t.slice(1),['La filtration','La décantation','L’aimantation','L’évaporation','La distillation','Le tamisage'],`On choisit la technique selon la propriété du constituant : ${t}.`)}},
{id:'b-hh',s:'sci',f:'Univers matériel',rap:'mel',g:R=>{const [m,v]=R.pick(POOL.hom);return CH(R,`${m[0].toUpperCase()+m.slice(1)} : mélange homogène ou hétérogène ?`,v?'Hétérogène':'Homogène',[v?'Homogène':'Hétérogène'],v?'On distingue au moins deux phases : hétérogène.':'On ne distingue qu’une seule phase : homogène.')}},
{id:'b-sol',s:'sci',f:'Univers matériel',rap:'mel',g:R=>{const [m,so,sv]=R.pick(POOL.sol);const ask=R.f()<.5;return CH(R,`Dans ${m}, quel est le ${ask?'soluté':'solvant'} ?`,ask?so:sv,[ask?sv:so,'la solution','le mélange hétérogène'],`Le soluté est la substance dissoute (${so}) ; le solvant est la substance qui dissout (${sv}).`)}},
{id:'b-dep',s:'sci',f:'Univers matériel',rap:'mat',g:R=>{const w0=R.pick([20,30,40,50,60,70]),v=R.int(3,40)/(R.f()<.5?1:2);return Q(`On plonge une roche dans une éprouvette : l’eau passe de ${fr(w0,1)} mL à ${fr(w0+v,1)} mL. Quel est le volume de la roche en cm³ ?`,v,{tol:0.01,u:'cm³',ex:`${fr(w0+v,1)} − ${fr(w0,1)} = ${fr(v,1)} mL = ${fr(v,1)} cm³ (1 mL = 1 cm³).`})}},
{id:'b-cvol',s:'sci',f:'Univers matériel',rap:'mat',g:R=>{const L=R.int(1,90)/10*(R.f()<.5?1:10);return R.f()<.5?Q(`Convertis ${fr(L)} L en mL.`,L*1000,{tol:0.5,u:'mL',ex:`1 L = 1000 mL ; ${fr(L)} × 1000 = ${fr(L*1000,0)} mL.`}):Q(`Convertis ${fr(L*1000,0)} mL en L.`,L,{tol:0.001,u:'L',ex:`${fr(L*1000,0)} ÷ 1000 = ${fr(L)} L.`})}},
{id:'b-etat',s:'sci',f:'Univers matériel',rap:'chg',g:R=>{const [c,n]=R.pick(POOL.etat);return CH(R,`Comment appelle-t-on le changement d’état ${c} ?`,n[0].toUpperCase()+n.slice(1),POOL.etat.map(x=>x[1][0].toUpperCase()+x[1].slice(1)),`${c} : ${n}. C’est un changement physique.`)}},
{id:'b-car',s:'sci',f:'Univers matériel',rap:'mat',g:R=>{const [p,v]=R.pick(POOL.car);return CH(R,`« ${p[0].toUpperCase()+p.slice(1)} » est-elle une propriété caractéristique (qui aide à identifier une substance) ?`,v?'Oui':'Non',[v?'Non':'Oui'],v?'Elle ne dépend pas de la quantité et aide à identifier une substance.':'Elle dépend de l’objet ou de la quantité : elle n’identifie pas une substance.')}},
{id:'b-cel',s:'sci',f:'Univers vivant',rap:'cell',g:R=>{const [c,v]=R.pick(POOL.cellule);return CH(R,`Où trouve-t-on ${c} ?`,v[0].toUpperCase()+v.slice(1),['Seulement végétale','Végétale et animale','Seulement animale'],`${c[0].toUpperCase()+c.slice(1)} : ${v}.`)}},
{id:'b-gro',s:'sci',f:'Univers vivant',rap:'cell',g:R=>{const o=R.pick([5,10,15]),b=R.pick([4,10,40,100]);return Q(`Un microscope a un oculaire de ${o}× et un objectif de ${b}×. Quel est le grossissement total ?`,o*b,{u:'×',ex:`${o} × ${b} = ${o*b}×.`})}},
{id:'b-tr',s:'sci',f:'Univers vivant',rap:'cell',g:R=>{const g=R.pick([40,100,400,1000]),img=R.int(4,60);return Q(`Au grossissement ${g}×, l’image d’une cellule mesure ${img} mm. Quelle est sa taille réelle en µm (1 mm = 1000 µm) ?`,r2(img/g*1000),{tol:0.05,u:'µm',ex:`${img} ÷ ${g} = ${fr(img/g,4)} mm = ${fr(img/g*1000)} µm.`})}},
{id:'b-pho',s:'sci',f:'Univers vivant',rap:'photo',g:R=>{const [c,v]=R.pick(POOL.photo);return CH(R,`Dans la photosynthèse, ${c} est…`,v[0].toUpperCase()+v.slice(1),['Un intrant (réactif)','Un extrant (produit)','Ni l’un ni l’autre'],'Photosynthèse : dioxyde de carbone + eau → (énergie lumineuse) → glucose + oxygène.')}},
{id:'b-resp',s:'sci',f:'Univers vivant',rap:'photo',g:R=>{const which=R.pick(['la respiration cellulaire','la photosynthèse']);return CH(R,`Quel processus produit du dioxyde de carbone et de l’énergie à partir du glucose et de l’oxygène ?`,'La respiration cellulaire',['La photosynthèse','La digestion','L’évaporation'],'Respiration cellulaire : glucose + oxygène → dioxyde de carbone + eau + énergie (inverse de la photosynthèse).')}},
{id:'b-rep',s:'sci',f:'Univers vivant',rap:'repro',g:R=>{const [c,v]=R.pick(POOL.repro);return CH(R,`Quand ${c}, il s’agit d’une reproduction…`,v[0].toUpperCase()+v.slice(1),['Asexuée','Sexuée'],v==='asexuée'?'Un seul parent, descendants identiques.':'Union de deux cellules reproductrices : descendants variés.')}},
{id:'b-pop',s:'sci',f:'Univers vivant',rap:'pop',g:R=>{const L=R.int(10,80),W=R.int(10,60),q=Array.from({length:4},()=>R.int(0,9)),s=q.reduce((a,b)=>a+b);if(!s)return null;return Q(`Dans un parc de ${L} m × ${W} m, on compte des pissenlits dans 4 quadrats de 1 m² : ${q.join(' ; ')}. Estime la population totale (arrondie à l’unité).`,Math.round(s/4*L*W),{tol:1,u:'pissenlits',ex:`Moyenne : ${s} ÷ 4 = ${fr(s/4)} par m² ; aire : ${L*W} m² ; ${fr(s/4)} × ${L*W} ≈ ${fr(Math.round(s/4*L*W),0)}.`})}},
{id:'b-eco',s:'sci',f:'Univers vivant',rap:'pop',g:R=>{const it=R.pick([['les orignaux d’une même réserve faunique','une population'],['l’ensemble des orignaux du monde capables de se reproduire entre eux','une espèce'],['le lieu où vit un castor (étang, rivière, forêt)','un habitat'],['les bélugas qui vivent dans l’estuaire du Saint-Laurent','une population']]);return CH(R,`Que désigne l’expression « ${it[0]} » ?`,it[1][0].toUpperCase()+it[1].slice(1),['Une population','Une espèce','Un habitat'],'Espèce : individus semblables pouvant se reproduire entre eux ; population : individus d’une même espèce dans un même territoire ; habitat : milieu de vie.')}},
{id:'b-vi',s:'sci',f:'Univers vivant',rap:'photo',g:R=>{const [e,i,d]=R.pick(POOL.vars);const ask=R.f()<.5;return CH(R,`${e} Quelle est la variable ${ask?'indépendante':'dépendante'} ?`,ask?i[0].toUpperCase()+i.slice(1):d[0].toUpperCase()+d.slice(1),[ask?d[0].toUpperCase()+d.slice(1):i[0].toUpperCase()+i.slice(1),'Le matériel utilisé','La durée de l’année'],'Variable indépendante : ce qu’on modifie volontairement ; variable dépendante : ce qu’on mesure.')}},
{id:'b-roc',s:'sci',f:'Terre et espace',rap:'terre',g:R=>{const [r,t]=R.pick(POOL.roche);return CH(R,`À quel type appartient ${r} ?`,'Roche '+t,['Roche ignée','Roche sédimentaire','Roche métamorphique'],`Ignée : magma ou lave refroidis ; sédimentaire : sédiments tassés ; métamorphique : transformée par la chaleur et la pression.`)}},
{id:'b-min',s:'sci',f:'Terre et espace',rap:'terre',g:R=>{const it=R.pick([['le quartz','un minéral'],['le granite','une roche'],['le feldspath','un minéral'],['le calcaire','une roche'],['la calcite','un minéral'],['le basalte','une roche'],['le mica','un minéral'],['le gneiss','une roche']]);return CH(R,`${it[0][0].toUpperCase()+it[0].slice(1)} est-il un minéral ou une roche ?`,it[1][0].toUpperCase()+it[1].slice(1),['Un minéral','Une roche'],'Un minéral est une substance solide naturelle de composition définie ; une roche est un assemblage de minéraux.')}},
{id:'b-fro',s:'sci',f:'Terre et espace',rap:'terre',g:R=>{const [f,p]=R.pick(POOL.front);return CH(R,`Que provoque la présence de ${f} ?`,p[0].toUpperCase()+p.slice(1),POOL.front.map(x=>x[1][0].toUpperCase()+x[1].slice(1)),`${f} → ${p}.`)}},
{id:'b-sai',s:'sci',f:'Terre et espace',rap:'saisons',g:R=>{const M=['janvier','avril','juillet','octobre'],m=R.int(0,3),nord=['l’hiver','le printemps','l’été','l’automne'][m],sud=['l’été','l’automne','l’hiver','le printemps'][m],ville=R.pick(['Sydney (Australie)','Buenos Aires (Argentine)','Le Cap (Afrique du Sud)','Santiago (Chili)']);return CH(R,`En ${M[m]}, c’est ${nord} à ${R.pick(VILLES)}. Quelle saison est-ce à ${ville}, dans l’hémisphère Sud ?`,sud[0].toUpperCase()+sud.slice(1),['L’hiver','Le printemps','L’été','L’automne'],'À cause de l’inclinaison de l’axe de la Terre (23,5°), les saisons sont inversées entre les hémisphères.')}},
{id:'b-mvt',s:'sci',f:'Terre et espace',rap:'saisons',g:R=>{const it=R.pick([['Quel mouvement de la Terre cause le cycle du jour et de la nuit ?','Sa rotation sur elle-même',['Sa révolution autour du Soleil','La rotation de la Lune','L’inclinaison de l’orbite de la Lune'],'La rotation de la Terre sur elle-même dure environ 24 h.'],['Combien de temps dure une révolution de la Terre autour du Soleil ?','Environ 365,25 jours',['Environ 24 heures','Environ 29,5 jours','Environ 7 jours'],'Une révolution complète dure environ 365,25 jours : c’est une année.'],['Quelle est la cause principale des saisons ?','L’inclinaison de l’axe de la Terre',['La distance entre la Terre et le Soleil','La rotation de la Lune','Les nuages'],'L’axe incliné de 23,5° change l’angle des rayons et la durée du jour.']]);return CH(R,it[0],it[1],it[2],it[3])}},
{id:'b-ecl',s:'sci',f:'Terre et espace',rap:'eclipse',g:R=>{const sol=R.f()<.5;return CH(R,`Lors d’une éclipse de ${sol?'Soleil':'Lune'}, quel astre se trouve au milieu de l’alignement ?`,sol?'La Lune':'La Terre',[sol?'La Terre':'La Lune','Le Soleil'],sol?'Éclipse solaire : Soleil – Lune – Terre (à la nouvelle lune).':'Éclipse lunaire : Soleil – Terre – Lune (à la pleine lune).')}},
{id:'b-pha',s:'sci',f:'Terre et espace',rap:'eclipse',g:R=>{const it=R.pick([['nouvelle lune','pleine lune'],['premier quartier','dernier quartier'],['pleine lune','nouvelle lune']]);return CH(R,`Environ deux semaines après la ${it[0]}, quelle phase de la Lune observe-t-on ?`,it[1][0].toUpperCase()+it[1].slice(1),['Nouvelle lune','Premier quartier','Pleine lune','Dernier quartier'],'Le cycle des phases dure environ 29,5 jours : une demi-lunaison (≈ 2 semaines) mène à la phase opposée.')}},
{id:'b-am',s:'sci',f:'Univers technologique',rap:'mach',g:R=>{const am=R.pick([1.5,2,2.5,3,4,5,6,8]),fm=R.int(4,40)*10,fr2=am*fm;return Q(`Avec un levier, une force motrice de ${fm} N soulève une charge de ${fr(fr2)} N. Quel est l’avantage mécanique ?`,am,{tol:0.01,ex:`AM = force résistante ÷ force motrice = ${fr(fr2)} ÷ ${fm} = ${fr(am)}.`})}},
{id:'b-ms',s:'sci',f:'Univers technologique',rap:'mach',g:R=>{const [o,t]=R.pick(POOL.mach);return CH(R,`Quelle machine simple est ${o} ?`,t[0].toUpperCase()+t.slice(1),['Un levier','Un plan incliné','Une poulie','Une roue'],`${o[0].toUpperCase()+o.slice(1)} : ${t}.`)}},
{id:'b-tm',s:'sci',f:'Univers technologique',rap:'trans',g:R=>{const [o,t]=R.pick(POOL.trans);return CH(R,`${o[0].toUpperCase()+o.slice(1)} : système de transmission ou de transformation du mouvement ?`,t==='transmission'?'Transmission du mouvement':'Transformation du mouvement',[t==='transmission'?'Transformation du mouvement':'Transmission du mouvement'],'Transmission : le même type de mouvement est communiqué ; transformation : le type de mouvement change.')}},
{id:'b-eng',s:'sci',f:'Univers technologique',rap:'trans',g:R=>{const n=R.int(2,7),d=R.pick(['horaire','antihoraire']),o=d==='horaire'?'antihoraire':'horaire',ans=n%2?d:o;return CH(R,`${n} engrenages sont en contact, en ligne. Le premier tourne dans le sens ${d}. Dans quel sens tourne le dernier ?`,'Sens '+ans,['Sens horaire','Sens antihoraire'],`Chaque contact inverse le sens : avec ${n} roues, le dernier tourne dans le sens ${ans}.`)}},
{id:'b-for',s:'sci',f:'Univers technologique',rap:'mach',g:R=>{const it=R.pick([['Quelle est l’unité de mesure d’une force ?','Le newton (N)',['Le kilogramme (kg)','Le joule (J)','Le mètre (m)']],['Une force peut…','modifier le mouvement ou la forme d’un objet',['seulement changer la couleur d’un objet','seulement faire fondre un objet','créer de la matière']]]);return CH(R,it[0],it[1],it[2],'Une force est une action capable de modifier le mouvement ou la forme d’un objet ; elle se mesure en newtons (N).')}}
];

/* ======================= MOTEUR DU JEU ======================= */
const ALL=[...MATH,...SCI];
const THEME={m1:'Proportionnalité · Taux unitaire',m2:'Pourcentage · Rabais et taxes',m3:'Proportionnalité · Taux et rapports',m4:'Algèbre · Équations du 1er degré',m5:'Algèbre · Régularités et suites',m6:'Géométrie · Cercle (arc, secteur)',m7:'Géométrie · Aire des solides (cylindre)',m8:'Géométrie · Aire des solides (pyramide)',m9:'Probabilités',m10:'Statistique · Diagramme circulaire, moyenne',m11:'Géométrie · Figures semblables et homothétie',m12:'Algèbre · Expressions algébriques',m13:'Géométrie · Homothétie',
s1:'Univers matériel · Propriétés de la matière',s2:'Univers matériel · Changements physiques et chimiques',s3:'Univers matériel · Mélanges et séparation',s4:'Univers vivant · Cellule et microscope',s5:'Univers vivant · Photosynthèse et respiration',s6:'Univers vivant · Reproduction',s7:'Univers vivant · Population',s8:'Terre et espace · Plaques tectoniques, volcans, roches',s9:'Terre et espace · Saisons',s10:'Univers technologique · Machines simples (levier)',s11:'Univers technologique · Transmission du mouvement',s12:'Terre et espace · Éclipses'};
const fam=id=>(THEME[id]||'Défi du jour').split(' · ')[0];
const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const strip=s=>String(s).replace(/<[^>]+>/g,'');
const norm=s=>String(s||'').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/[’‘`']/g,' ').replace(/\s+/g,' ');
const pf=x=>parseFloat(String(x).replace(',','.'));
function numsIn(t){t=String(t||'').replace(/(\d)[\s  ](?=\d{3}(?!\d))/g,'$1');const out=[];
 t.replace(/(\d+(?:[.,]\d+)?)\s*\/\s*(\d+(?:[.,]\d+)?)/g,(m,a,b)=>{const d=pf(b);if(d)out.push(pf(a)/d);return m});(t.match(/\d+(?:[.,]\d+)?/g)||[]).forEach(m=>out.push(pf(m)));return out}
const near=(n,v)=>Math.abs(n-v)<=(Math.abs(v)<1?Math.max(0.0015,Math.abs(v)*0.01):Math.max(0.011,Math.abs(v)*0.003));
const has=(hay,k)=>{const h=norm(hay),kk=norm(k);return h.includes(kk)||h.replace(/ /g,'').includes(kk.replace(/ /g,''))};
const reU=u=>new RegExp('(\\d|\\s)'+u.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+'(?![a-z])','i');

/* ---------- mémoire locale (ce navigateur seulement) ---------- */
const KEY='academieErable.v3';
let st={name:'',skin:'erable',agreed:false,best:{},drafts:{},ver:{},hist:[],daily:null,train:{n:0,ok:0,byF:{}},terr:[]};
try{const r=localStorage.getItem(KEY);if(r){const o=JSON.parse(r);if(o&&typeof o==='object')st=Object.assign(st,o)}}catch(e){}
if(!Array.isArray(st.hist))st.hist=[];if(!st.train||typeof st.train!=='object')st.train={n:0,ok:0,byF:{}};if(!st.train.byF)st.train.byF={};if(!Array.isArray(st.terr))st.terr=[];
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(st))}catch(e){}};

/* ---------- renouvellement des exercices ---------- */
const today=()=>{const d=new Date();return Math.floor((d-new Date(2026,0,1))/864e5)};
const hash=s=>{let h=2166136261;for(const c of s)h=Math.imul(h^c.charCodeAt(0),16777619);return h>>>0};
const seedOf=id=>(hash(id)+today()*977+(st.ver[id]||0)*7919)>>>0;
function build(m,seed){let o;if(!m.gen)o=Object.assign({seed:0,P:{}},m);else{const sd=seed??seedOf(m.id);o=Object.assign({},m,m.gen(RNG(sd)),{seed:sd})}
 o.parts=o.parts.map(p=>p.err?Object.assign({},p,{err:p.err.filter(([e])=>Math.abs(e-p.a)>(p.tol||0)+Math.max(0.011,Math.abs(e)*0.002))}):p);return o}

/* ---------- rangs, XP, effets ---------- */
const RANKS=[[0,'Niveau 1 · Bourgeon d’érable'],[400,'Niveau 2 · Jeune pousse'],[900,'Niveau 3 · Érable argenté'],[1500,'Niveau 4 · Grand érable'],[2400,'Niveau 5 · Aurore boréale']];
const totalXP=()=>Object.values(st.best).reduce((a,b)=>a+(b.xp||0),0);
function refreshXP(){const x=totalXP();let r=RANKS[0],n=null;for(let i=0;i<RANKS.length;i++)if(x>=RANKS[i][0]){r=RANKS[i];n=RANKS[i+1]||null}
 $('rank').textContent=r[1];$('xpbar').style.width=(n?Math.min(100,(x-r[0])/(n[0]-r[0])*100):100)+'%';$('xptxt').textContent=x+' XP'+(n?' · niveau suivant à '+n[0]:' · niveau maximal !')}
const who=()=>st.name?esc(st.name):'championne';
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
function flash(){if(RM)return;const f=document.createElement('div');f.className='flash';document.body.appendChild(f);setTimeout(()=>f.remove(),950);
 const cs=['#d52b1e','#1f5fbf','#e8a400','#ffffff','#2f8a3e'];for(let i=0;i<26;i++){const s=document.createElement('span');s.className='spark';const a=Math.random()*Math.PI*2,d=120+Math.random()*260;s.style.left='50%';s.style.top='45%';s.style.background=cs[i%5];s.style.setProperty('--dx',(Math.cos(a)*d).toFixed(0)+'px');s.style.setProperty('--dy',(Math.sin(a)*d).toFixed(0)+'px');document.body.appendChild(s);setTimeout(()=>s.remove(),1050)}}
function setSkin(k){if(!['erable','aurore','foret'].includes(k))k='erable';document.documentElement.dataset.skin=k;st.skin=k;save();document.querySelectorAll('.skins button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.skin===k)))}

/* ---------- navigation ---------- */
let tab='math',chip='Tous';const TABS=['math','sci','defi','train','rap','dico','labo','carnet','respect','info'];
const starTxt=l=>'★'.repeat(l)+'☆'.repeat(3-l),LV=['','Moyen','Complexe','Expert'];
function show(id){['list','pg','mission'].forEach(k=>$(k).classList.toggle('on',k===id))}
function setTab(t){tab=t;stopAnims();TABS.forEach(k=>$('t-'+k).setAttribute('aria-selected',String(k===t)));
 if(t==='math'||t==='sci'){chip='Tous';renderGrid();show('list')}else{show('pg');({defi:renderDefi,train:renderTrain,rap:renderRap,dico:renderDico,labo:renderLabo,carnet:renderCarnet,respect:renderRespect,info:renderInfo})[t]()}}
function renderGrid(){
 const list=tab==='math'?MATH:SCI,fams=['Tous',...new Set(list.map(m=>fam(m.id)))];
 $('chips').innerHTML=fams.map(f=>`<button class="chip" aria-pressed="${f===chip}" data-f="${esc(f)}">${esc(f)}</button>`).join('');
 $('grid').innerHTML=list.filter(m=>chip==='Tous'||fam(m.id)===chip).map(m0=>{const m=build(m0),i=list.indexOf(m0),b=st.best[m.id];return `<button class="ch" data-id="${m.id}"><span class="th">${ART[m.id](m.P)}</span><span class="bd"><small>Mission ${i+1}${m.mcq?' · défi éclair':''}${m.gen?' · nombres du jour':''}</small><span class="theme">${THEME[m.id]}</span><strong>${m.title}</strong><span class="lvl">${m.mcq?'⚡ choix multiple':starTxt(m.lvl)+' '+LV[m.lvl]}</span>${b?`<span class="done">Meilleur score : ${b.pct} % · ${b.xp} XP</span>`:''}</span></button>`}).join('');
}

/* ---------- page mission ---------- */
let cur=null,hintsUsed=0;
const dkey=m=>m.id+':'+m.seed;
function partHTML(p,i,m){const id=m.id+'-'+i,d=(st.drafts[dkey(m)]||{})['p'+i]??'';let h=`<div class="part"><div class="q">${p.q}</div>`;
 if(p.t==='num')h+=`<div class="ansrow"><input class="num" id="${id}" inputmode="decimal" autocomplete="off" aria-label="Réponse ${i+1}" value="${esc(d)}">${p.u?`<span class="unit">${esc(p.u)}</span>`:''}</div>`;
 else if(p.t==='ch')h+=`<div class="opts" role="radiogroup">${p.o.map((o,j)=>`<label class="opt" id="${id}-o${j}"><input type="radio" name="${id}" value="${j}" ${String(d)===String(j)?'checked':''}> <span>${o}</span></label>`).join('')}</div>`;
 else h+=`<textarea class="short" id="${id}" aria-label="Réponse ${i+1}" spellcheck="true">${esc(d)}</textarea>`;
 return h+`</div>`}
const docLink=k=>{const d=DOCS[k];return d?`<a href="${esc(d[1])}" target="_blank" rel="noopener noreferrer">${esc(d[0])}</a>`:''};
const refHTML=r=>`<div class="refs"><b>Références — programme du ministère :</b><ol>${(r.r||[]).map(([k,t])=>`<li>${t}<br><small>Source : ${docLink(k)}</small></li>`).join('')}</ol></div>`;
const rapHTML=r=>`<h3>${r.t}</h3><ul>${r.pts.map(x=>`<li>${x}</li>`).join('')}</ul><div class="form">${r.f.map(x=>`<div>${x}</div>`).join('')}</div><div class="ex"><b>Exemple :</b> ${r.ex}</div><div class="pg"><b>Piège fréquent :</b> ${r.pg}</div>${refHTML(r)}`;
function openMission(id,seed){
 const base=ALL.find(x=>x.id===id);if(!base)return;const m=build(base,seed);cur=m;hintsUsed=0;stopAnims();
 const dem=(st.drafts[dkey(m)]||{}).dem||'',R=RAP.find(r=>r.id===m.rap);
 const el=$('mission');show('mission');
 el.innerHTML=`<button class="back" id="back">← Retour aux missions</button>
 <div class="mhead"><div class="bigart">${ART[m.id](m.P)}</div><div>
  <span class="tag">${m.id[0]==='m'?'Mathématiques':'Sciences et technologie'} · ${m.mcq?'Défi éclair':LV[m.lvl]}</span><br><span class="theme big">Thème : ${THEME[m.id]}</span>
  <h2 style="margin-top:10px">${m.title}</h2>
  <p class="pfeq">Programme du Québec, 2e secondaire : ${m.pfeq}</p>${R?`<p class="refline">Référence : ${R.r.map(x=>x[1]).join(' ')} <small>(${R.r[0][0]==='ST'?'PDA Science et technologie':'PDA Mathématique'}, MEQ)</small></p>`:''}
  <div class="speaker">${face(m.who)}<div class="bubble">${m.story}</div></div>
  ${m.data?`<div class="data">${m.data}</div>`:''}
  ${m.gen?`<p class="newv">Version du jour : les nombres changent automatiquement chaque jour.</p>`:''}
 </div></div>
 <div class="panel"><div class="facts">
  <div class="fact"><h4>Dans la vie de tous les jours</h4><p>${m.life}</p></div>
  <div class="fact"><h4>Dans l’industrie</h4><p>${m.ind}</p></div>
  <div class="fact"><h4>Expérience à faire</h4><p>${m.exp}</p></div>
  <div class="fact q"><h4>${m.quote.a==='Le saviez-vous ?'?'Le saviez-vous ?':'Citation'}</h4><p>${m.quote.t}${m.quote.a!=='Le saviez-vous ?'?`<br><i>— ${m.quote.a}</i>`:''}</p></div>
 </div></div>
 <div class="panel"><div class="actions" style="margin-top:0"><button class="btn b4" id="brap">Rappel de cours : ${R?R.t:''}</button>${m.gen?'<button class="btn b4" id="bnew">Nouvelle version (autres nombres)</button>':''}</div><div id="rapbox"></div>
  <h3 style="margin-top:16px">Tes réponses</h3>${m.parts.map((p,i)=>partHTML(p,i,m)).join('')}
  <label class="demlbl" for="dem">Ta démarche <small>— formules, calculs, unités et phrase-réponse. Castor-bot corrige chaque étape et surligne tes erreurs.</small></label>
  <textarea id="dem" class="${m.mcq?'short':''}" spellcheck="true" placeholder="Ex. : Taux unitaire = ... ÷ ... = ...">${esc(dem)}</textarea>
  <div class="actions"><button class="btn b3" id="bh">Indice (−5 XP)</button><button class="btn b1" id="bc">Faire corriger</button><button class="btn b2" id="bs" disabled>Voir le corrigé détaillé</button></div>
  <div id="hint"></div><div class="fb" id="fb" aria-live="polite"></div><div id="sol"></div>
 </div>`;
 window.scrollTo({top:el.offsetTop-70,behavior:RM?'auto':'smooth'});
 $('back').onclick=()=>{saveDraft();setTab(m.id[0]==='m'?'math':'sci')};
 $('brap').onclick=()=>{const b=$('rapbox');b.innerHTML=b.innerHTML?'':(R?`<div class="rapbox">${rapHTML(R)}</div>`:'')};
 if($('bnew'))$('bnew').onclick=()=>{saveDraft();st.ver[m.id]=(st.ver[m.id]||0)+1;save();openMission(m.id)};
 $('bh').onclick=()=>{if(hintsUsed<m.hints.length){$('hint').insertAdjacentHTML('beforeend',`<div class="hint"><b>Indice ${hintsUsed+1} :</b> ${m.hints[hintsUsed]}</div>`);hintsUsed++}if(hintsUsed>=m.hints.length)$('bh').disabled=true};
 $('bc').onclick=()=>correct(m);
 $('bs').onclick=()=>{$('sol').innerHTML=`<div class="sol"><h3>Corrigé détaillé</h3>${m.sol.map(l=>`<div class="ln">${l}</div>`).join('')}<p><i>Compare ligne par ligne avec ta démarche : c’est comme ça qu’on progresse.</i></p></div>`};
 el.oninput=saveDraft;el.onchange=saveDraft;
}
function readPart(p,i,m){const id=m.id+'-'+i;if(p.t==='ch'){const c=document.querySelector(`input[name="${id}"]:checked`);return c?c.value:''}const e=$(id);return e?e.value:''}
function saveDraft(){if(!cur||!$('dem'))return;const d={dem:$('dem').value||''};cur.parts.forEach((p,i)=>d['p'+i]=readPart(p,i,cur));st.drafts[dkey(cur)]=d;const ks=Object.keys(st.drafts);if(ks.length>60)delete st.drafts[ks[0]];save()}

/* ---------- correction ---------- */
function gradeNum(p,raw){const t=String(raw).trim();if(!t)return {ok:false,empty:true};
 const ns=numsIn(t);if(!ns.length)return {ok:false,msg:'Ta réponse doit être un nombre.'};
 let c=[ns[0]];if(p.pct&&(t.includes('%')||ns[0]>1))c.push(ns[0]/100);const tol=p.tol||0;
 if(c.some(v=>Math.abs(v-p.a)<=tol+1e-9))return {ok:true,v:ns[0]};
 for(const [e,msg] of (p.err||[]))if(c.some(v=>Math.abs(v-e)<=Math.max(0.011,Math.abs(e)*0.002)))return {ok:false,msg,v:ns[0],known:true};
 return {ok:false,v:ns[0],msg:'Ce n’est pas la bonne valeur. Reprends ce calcul dans ta démarche : ordre des opérations, formule, unités.'}}
function gradeTxt(p,raw,dem){const hay=raw+' '+dem,found=p.g.map(g=>g.k.some(k=>has(hay,k))),n=found.filter(Boolean).length,ratio=Math.min(n,p.need)/p.need;let msg='',bad=false;
 if(p.order){const pos=p.order.map(ks=>Math.min(...ks.map(k=>{const i=norm(hay).indexOf(norm(k));return i<0?1e9:i})));if(pos.every(x=>x<1e9)&&pos[0]>pos[1]){bad=true;msg+='Attention à l’ordre : la filtration doit se faire AVANT l’évaporation. '}}
 if(ratio<1)msg+=`Il manque ${p.need-Math.min(n,p.need)} idée(s) clé(s). Pense à : ${p.g.filter((g,i)=>!found[i]).map(g=>g.l).slice(0,3).join(' ; ')}.`;
 return {ratio:bad?Math.max(0,ratio-0.25):ratio,msg,ok:ratio===1&&!bad,empty:!String(raw).trim()}}
function annotate(text,bad,good,exp){exp=exp||[];let out='',last=0;const re=/\d+(?:[.,]\d+)?/g;let mm;while((mm=re.exec(text))){const v=pf(mm[0]),tk=esc(mm[0]),before=text.slice(Math.max(0,mm.index-4),mm.index);out+=esc(text.slice(last,mm.index));
  if(good.some(g=>near(v,g)))out+=`<mark class="good">${tk}</mark>`;
  else if(bad.some(b=>Math.abs(v-b)<=Math.max(0.011,Math.abs(b)*0.002)))out+=`<mark class="bad" title="Valeur erronée">${tk}</mark>`;
  else if(/[=≈]/.test(before)&&!/^[a-zA-Zπ(√]/.test(text.slice(mm.index+mm[0].length,mm.index+mm[0].length+2))&&!exp.some(e=>near(v,e)))out+=`<mark class="chk" title="Résultat à vérifier">${tk}</mark>`;
  else out+=tk;last=mm.index+mm[0].length}
 return out+esc(text.slice(last))}
const LEG='<p class="legend"><mark class="bad">rouge</mark> = valeur erronée · <mark class="chk">orange</mark> = résultat à vérifier · <mark class="good">vert</mark> = étape juste</p>';
function correct(m){
 saveDraft();const dem=$('dem').value||'',dn=numsIn(dem);let pts=0,max=0;const rp=[],rs=[],bad=[],good=[],rec=[];
 m.parts.forEach((p,i)=>{const raw=readPart(p,i,m),L=strip(p.q).split(')')[0];max+=2;const qtxt=strip(p.q);
  if(p.t==='ch'){const ok=raw!==''&&+raw===p.a;if(ok)pts+=2;p.o.forEach((o,j)=>{const e=$(m.id+'-'+i+'-o'+j);if(e)e.className='opt'+(raw!==''&&+raw===j?(ok?' right':' wrong'):'')});
   const msg=raw===''?'aucun choix.':ok?'bonne réponse.':'ce n’est pas le bon choix. Relis la situation et le rappel de cours.';rp.push([ok?'y':'n',`${qtxt.length<80?esc(qtxt):'Question '+L+')'} : ${msg}`]);rec.push({q:qtxt,g:raw===''?'—':strip(p.o[+raw]),ok,msg})}
  else if(p.t==='num'){const r=gradeNum(p,raw);if(r.ok){pts+=2;good.push(p.a)}else{(p.err||[]).forEach(e=>bad.push(e[0]));if(r.v!=null&&!r.empty)bad.push(r.v)}const e=$(m.id+'-'+i);if(e)e.className='num'+(r.empty?'':r.ok?' right':' wrong');
   const msg=r.empty?'vide.':r.ok?'exacte !':r.msg;rp.push([r.ok?'y':'n',`Réponse ${L}) : ${msg}`]);rec.push({q:qtxt,g:String(raw).trim()||'—',ok:r.ok,msg})}
  else{const r=gradeTxt(p,raw,dem);pts+=2*r.ratio;const msg=r.empty&&r.ratio===0?'vide.':r.ok?'complète et précise.':r.msg;rp.push([r.ok?'y':r.ratio>0?'p':'n',`Réponse ${L}) : ${msg}`]);rec.push({q:qtxt,g:String(raw).trim()||'—',ok:r.ok,part:!r.ok&&r.ratio>0,msg})}});
 m.steps.forEach(s=>{max+=1;const okv=(s.v||[]).some(v=>dn.some(n=>near(n,v)));const ok=okv||(s.k||[]).some(k=>has(dem,k));if(ok){pts+=1;(s.v||[]).forEach(v=>good.push(v))}rs.push([ok?'y':'m',ok?s.d:'Étape manquante — '+s.tip])});
 const longEnough=norm(dem).replace(/ /g,'').length>=25,unitOk=!m.units.length||m.units.some(u=>reU(u).test(' '+dem.toLowerCase())),com=longEnough&&unitOk;
 const comMsg=!longEnough?'Ta démarche est trop courte : écris tes calculs et une phrase-réponse.':!unitOk?'N’oublie pas les unités de mesure dans ta démarche.':'Communication claire, avec les unités. (Rétroaction seulement : la communication n’est pas comptée dans la note.)';
 const goodF=[...new Set(good)];const expv=[...new Set([...m.steps.flatMap(s=>s.v||[]),...m.parts.filter(p=>p.t==='num').map(p=>p.a),...numsIn(strip(m.story+' '+(m.data||'')+' '+m.parts.map(p=>p.q).join(' ')))])].slice(0,150);
 const pct=Math.round(pts/max*100),xp=Math.max(0,Math.round(pct*(0.8+0.2*(m.mcq?1:m.lvl)))-5*hintsUsed);
 const prev=st.best[m.id];st.best[m.id]={pct:Math.max(pct,prev?prev.pct:0),xp:Math.max(xp,prev?prev.xp:0)};
 st.hist.push({ts:Date.now(),id:m.id,seed:m.seed,title:m.title,pct,xp,hints:hintsUsed,parts:rec,steps:rs.map(([c,t])=>[c==='y',t]),com:[com,comMsg],dem:dem.slice(0,4000),bad,good:goodF,exp:expv});
 if(st.hist.length>300)st.hist.splice(0,st.hist.length-300);save();refreshXP();
 const label=pct>=90?'Parfait':pct>=75?'Très bien':pct>=50?'En route':'À reprendre',allAns=rp.every(r=>r[0]==='y'),miss=rs.filter(r=>r[0]!=='y').length;
 const talk=pct>=90?`Magnifique, ${who()} ! Ta démarche est digne d’une vraie scientifique.`:allAns&&miss?`Tes réponses sont justes, ${who()}, mais un prof veut voir COMMENT tu les as trouvées. Complète les étapes surlignées en jaune.`:pct>=50?`Bon travail, ${who()} ! Corrige les erreurs surlignées en rouge et orange et fais-moi corriger de nouveau.`:`Ne lâche pas, ${who()} ! Ouvre le rappel de cours, utilise un indice, puis réessaie.`;
 $('fb').innerHTML=`<div class="panel" style="margin:16px 0 0"><div class="stamp ${pct>=75?'ok':''}">${pct} %<small>${label}</small></div><div class="speaker">${face('castor')}<div class="bubble"><b>Castor-bot :</b> ${talk}<br><small>+${xp} XP pour cette tentative (meilleur score conservé). Tentative enregistrée dans « Mon carnet ». Note : réponses (2 points chacune) + étapes de la démarche (1 point chacune), selon les normes de correction.</small></div></div>
 <h3 style="margin-top:16px">Tes réponses</h3><ul>${rp.map(([c,t])=>`<li class="${c}">${t}</li>`).join('')}</ul>
 <h3>Ta démarche, étape par étape</h3><ul>${rs.map(([c,t])=>`<li class="${c}">${t}</li>`).join('')}<li class="${com?'y':'n'}">${comMsg}</li></ul>
 ${dem.trim()?`<h3>Ta démarche annotée</h3>${LEG}<div class="anno">${annotate(dem,bad,goodF,expv)}</div>`:''}</div>`;
 $('bs').disabled=false;if(pct>=75)flash();
}

/* ---------- rappels de cours ---------- */
let rapS='math';
const safeLink=([t,u,d])=>{try{const x=new URL(u);if(x.protocol!=='https:'||!SAFE_HOSTS.includes(x.host))return ''}catch(e){return ''}return `<li><a href="${esc(u)}" target="_blank" rel="noopener noreferrer">${esc(t)}</a> — ${esc(d)}</li>`};
function renderRap(){$('pg').innerHTML=`<div class="panel"><h2>Rappels de cours</h2><p>Toutes les notions de 2e secondaire utilisées dans les missions : l’essentiel, les formules, un exemple, le piège à éviter et les références au programme du ministère.</p><details class="srcs"><summary>Sources officielles et façon de lire les références</summary><ol>${Object.keys(DOCS).map(k=>`<li>${docLink(k)}</li>`).join('')}</ol><p class="legend">Les codes en sciences (ex. « Univers vivant B.f ») suivent la structure de la Progression des apprentissages : univers, section, connaissance. En mathématique, la référence nomme la section et reprend le libellé de la connaissance visée. Les notions marquées « 3e secondaire » ou « 2e cycle » sont seulement mentionnées pour situer l’élève : elles ne sont pas évaluées dans le jeu.</p></details><div class="chips"><button class="chip" data-r="math" aria-pressed="${rapS==='math'}">Mathématiques</button><button class="chip" data-r="sci" aria-pressed="${rapS==='sci'}">Sciences et technologie</button></div></div>
 <div class="cards">${RAP.filter(r=>r.s===rapS).map(r=>`<div class="rap" id="rap-${r.id}">${rapHTML(r)}</div>`).join('')}</div>
 <div class="panel safe"><h3>Pour aller plus loin : sites sûrs</h3><p>Liens HTTPS vers des sites éducatifs reconnus. Ils s’ouvrent dans un nouvel onglet ; le jeu ne leur transmet aucune information.</p><ul>${SAFE.map(safeLink).join('')}</ul></div>`;
 $('pg').querySelectorAll('[data-r]').forEach(b=>b.onclick=()=>{rapS=b.dataset.r;renderRap()})}

/* ---------- dictionnaire ---------- */
let dq='',dS='all',dL='',dSel='';
const extLinks=w=>`<div class="ext">${DICO_EXT.map(([t,u])=>{try{const x=new URL(u);if(x.protocol!=='https:'||!SAFE_HOSTS.includes(x.host))return ''}catch(e){return ''}return `<a href="${esc(u)}" target="_blank" rel="noopener noreferrer" data-copy="${esc(w)}">${esc(t.split(' (')[0].split(' — ')[0])}</a>`}).join('')}</div>`;
function renderDico(){const letters=[...new Set(DICO.map(d=>norm(d[0])[0].toUpperCase()))].sort();
 $('pg').innerHTML=`<div class="panel"><h2>Dictionnaire</h2><p>${DICO.length} mots essentiels de mathématiques et de sciences de 2e secondaire. Cherche un mot ou une idée (les accents ne comptent pas).</p>
 <div class="dsearch"><input type="search" id="dq" placeholder="Rechercher : aire, soluté, probabilité…" value="${esc(dq)}" aria-label="Rechercher dans le dictionnaire" autocomplete="off"><div class="chips" style="margin:0"><button class="chip" data-s="all" aria-pressed="${dS==='all'}">Tous</button><button class="chip" data-s="math" aria-pressed="${dS==='math'}">Maths</button><button class="chip" data-s="sci" aria-pressed="${dS==='sci'}">Sciences</button></div></div>
 <div class="letters">${['',...letters].map(l=>`<button data-l="${l}" aria-pressed="${dL===l}">${l||'Tout'}</button>`).join('')}</div><p id="dc" class="legend"></p>
 <div class="law" id="dsel"></div></div><div class="dl" id="dl"></div>
 <div class="panel safe"><h3>Dictionnaires externes sûrs et fiables</h3><p>Sites publics, en HTTPS, sans compte ni inscription. Le jeu ne leur envoie <b>rien</b> : quand tu cliques, le mot est seulement copié dans ton presse-papiers, puis la page d’accueil du site s’ouvre dans un nouvel onglet. Tu colles le mot dans la recherche du site.</p><ul>${DICO_EXT.map(safeLink).join('')}</ul></div>`;
 const selBox=()=>{const w=dSel||dq.trim();$('dsel').innerHTML=w?`<b>Chercher « ${esc(w)} » dans un dictionnaire externe :</b>${extLinks(w)}<p class="legend" id="dcp">Le mot est copié au clic ; colle-le (Ctrl+V) dans la recherche du site.</p>`:'<span class="legend">Clique sur un mot pour le chercher aussi dans la Vitrine linguistique, TERMIUM Plus ou Alloprof.</span>'};
 const list=()=>{const q=norm(dq).trim();const res=DICO.filter(([t,s,d])=>(dS==='all'||s===dS)&&(!dL||norm(t)[0].toUpperCase()===dL)&&(!q||norm(t).includes(q)||norm(d).includes(q))).sort((a,b)=>{const at=norm(a[0]).includes(q),bt=norm(b[0]).includes(q);return at===bt?norm(a[0]).localeCompare(norm(b[0])):at?-1:1});
  const hl=s=>{if(!q)return esc(s);const n=norm(s);let out='',i=0,p;while((p=n.indexOf(q,i))>=0){out+=esc(s.slice(i,p))+'<mark>'+esc(s.slice(p,p+q.length))+'</mark>';i=p+q.length}return out+esc(s.slice(i))};
  $('dc').textContent=res.length+' résultat(s)';$('dl').innerHTML=res.length?res.map(([t,s,d])=>`<div class="term${t===dSel?' sel':''}" data-t="${esc(t)}" tabindex="0" role="button"><span class="sb">${s==='math'?'Maths':'Sciences'}${/3e secondaire|2e cycle/.test(d)?' · hors 2e sec.':''}</span><b>${hl(t)}</b><br>${hl(d)}</div>`).join(''):`<div class="term">Aucun mot trouvé dans le dictionnaire du jeu. Vérifie l’orthographe ou cherche « ${esc(dq)} » dans un dictionnaire externe ci-dessus.</div>`;selBox()};
 $('dq').oninput=e=>{dq=e.target.value.slice(0,60);dSel='';list()};
 $('dl').onclick=e=>{const c=e.target.closest('[data-t]');if(c){dSel=c.dataset.t;list()}};
 $('dl').onkeydown=e=>{if(e.key==='Enter'){const c=e.target.closest('[data-t]');if(c){dSel=c.dataset.t;list()}}};
 $('pg').addEventListener('click',e=>{const a=e.target.closest('a[data-copy]');if(a){try{navigator.clipboard.writeText(a.dataset.copy).catch(()=>{})}catch(x){}}});
 $('pg').querySelectorAll('[data-s]').forEach(b=>b.onclick=()=>{dS=b.dataset.s;renderDico();$('dq').focus()});
 $('pg').querySelectorAll('[data-l]').forEach(b=>b.onclick=()=>{dL=b.dataset.l;renderDico()});list()}

/* ---------- labo 3D ---------- */
function renderLabo(){stopAnims();$('pg').innerHTML=`<div class="panel"><h2>Labo 3D : simulations</h2><p>Manipule les curseurs et observe. Chaque simulation est liée à une mission du jeu.</p></div>
 <div class="cards">${SIMS.map(s=>`<div class="sim"><span class="theme">${s.s==='math'?'Maths':'Sciences'}</span><h3 style="margin-top:6px">${s.t}</h3><p class="ex">${s.d}</p>${s.h()}</div>`).join('')}</div>
 <div class="panel safe"><h3>Encore plus de simulations</h3><ul>${SAFE.filter(x=>x[1].includes('phet')).map(safeLink).join('')}</ul></div>`;
 SIMS.forEach(s=>{try{s.init()}catch(e){}})}

/* ---------- carnet : historique et erreurs ---------- */
let onlyErr=false;
const fmtDate=ts=>{const d=new Date(ts),p=n=>String(n).padStart(2,'0');return `${d.getFullYear()}-${p(d.getMonth()+1)}-${p(d.getDate())} ${p(d.getHours())} h ${p(d.getMinutes())}`};
function report(){return `Carnet — Ma 2ème année au secondaire — ${st.name||'élève'}\n${st.hist.length} tentative(s), ${totalXP()} XP\n\n`+st.hist.slice().reverse().map(h=>`${fmtDate(h.ts)} · ${h.title} (${THEME[h.id]||'Défi du jour'}) · ${h.pct} %\n`+h.parts.map(p=>`  ${p.ok?'[OK]':'[ERREUR]'} ${p.q} → ${p.g}${p.ok?'':' — '+p.msg}`).join('\n')+'\n'+h.steps.filter(s=>!s[0]).map(s=>'  [ÉTAPE] '+s[1]).join('\n')+(h.dem?'\n  Démarche : '+h.dem.replace(/\n/g,' / '):'')).join('\n\n')}
function renderCarnet(){
 const H=st.hist,n=H.length,avg=n?Math.round(H.reduce((a,h)=>a+h.pct,0)/n):0,byT={};H.forEach(h=>{if(h.kind==='bank')h.parts.forEach(p=>{if(p.f)(byT[p.f]=byT[p.f]||[]).push(p.ok?100:0)});else{const f=fam(h.id);(byT[f]=byT[f]||[]).push(h.pct)}});Object.entries(st.train.byF).forEach(([f,[n,ok]])=>{const m=Math.min(n,30),k=Math.round(ok/n*m);for(let i=0;i<m;i++)(byT[f]=byT[f]||[]).push(i<k?100:0)});
 const mast=Object.entries(byT).map(([f,a])=>[f,Math.round(a.reduce((x,y)=>x+y,0)/a.length),a.length]).sort((a,b)=>a[1]-b[1]);
 const errs=H.reduce((a,h)=>a+h.parts.filter(p=>!p.ok).length,0);
 const list=H.slice().reverse().filter(h=>!onlyErr||h.pct<100);
 $('pg').innerHTML=`<div class="panel"><h2>Mon carnet</h2><p>${n} tentative(s) enregistrée(s) · moyenne ${avg} % · ${errs} réponse(s) à corriger · ${totalXP()} XP.</p>
 <div class="actions"><button class="btn b2" id="copy">Copier le rapport pour l’enseignante</button><button class="btn b4" id="oe" aria-pressed="${onlyErr}">${onlyErr?'Afficher tout':'Seulement les tentatives avec erreurs'}</button><button class="btn b4" id="reset">Effacer l’historique</button></div><p id="cmsg" class="legend"></p></div>
 ${mast.length?`<div class="panel"><h3>Maîtrise par thème</h3><p class="legend">Les thèmes les plus faibles sont en haut : ce sont les points à retravailler.</p>${mast.map(([f,p,c])=>`<div class="mast"><span>${esc(f)} <small>(${c})</small></span><i><span style="width:${p}%"></span></i><b>${p} %</b></div>`).join('')}</div>`:''}
 <div class="panel hist"><h3>Historique des travaux</h3>${list.length?list.map(h=>{const cls=h.pct>=75?'g':h.pct>=50?'o':'r';return `<details><summary><span class="pill ${cls}">${h.pct} %</span><span>${esc(h.title)}</span><span class="theme">${esc(THEME[h.id]||'Défi du jour')}</span><small style="color:var(--mut)">${fmtDate(h.ts)}${h.hints?' · '+h.hints+' indice(s)':''}</small></summary><div class="body fb">
  <ul>${h.parts.map(p=>`<li class="${p.ok?'y':p.part?'p':'n'}"><b>${esc(p.q)}</b><br>Réponse donnée : ${esc(p.g)}${p.ok?'':'<br><i>'+esc(p.msg)+'</i>'}</li>`).join('')}</ul>
  <ul>${h.steps.filter(s=>!s[0]).map(s=>`<li class="m">${esc(s[1])}</li>`).join('')}${h.com&&!h.com[0]?`<li class="n">${esc(h.com[1])}</li>`:''}</ul>
  ${h.dem?`${LEG}<div class="anno">${annotate(h.dem,h.bad||[],h.good||[],h.exp||[])}</div>`:'<p class="legend">Aucune démarche écrite.</p>'}
  ${ALL.some(x=>x.id===h.id)?`<div class="actions"><button class="btn b1" data-redo="${esc(h.id)}" data-seed="${h.seed}">Refaire cet exercice</button></div>`:''}</div></details>`}).join(''):'<p>Aucune tentative pour le moment. Fais une mission et clique sur « Faire corriger », ou relève le défi du jour.</p>'}</div>
 <div class="panel"><h3>Entraînement : ${st.train.n} question(s), ${st.train.ok} réussie(s)</h3>${st.terr.length?`<p class="legend">Dernières erreurs à retravailler (les plus récentes en haut) :</p><div class="fb"><ul>${st.terr.slice().reverse().slice(0,25).map(e=>`<li class="n"><b>${esc(e.f)}</b> · ${fmtDate(e.ts)}<br>${esc(e.q)}<br>Ta réponse : ${esc(e.g)} — attendu : ${esc(e.a)}<br><i>${esc(e.ex)}</i></li>`).join('')}</ul></div>`:'<p class="legend">Aucune erreur d’entraînement enregistrée.</p>'}</div>
 <div class="panel"><h3>Vie privée</h3><p>Ce carnet reste seulement sur cet appareil. Rien n’est envoyé sur Internet. Pour tout effacer, va dans l’onglet « Vie privée et normes ».</p></div>`;
 $('copy').onclick=async()=>{try{await navigator.clipboard.writeText(report());$('cmsg').textContent='Rapport copié : colle-le dans un courriel ou un document.'}catch(e){$('cmsg').textContent='La copie a été refusée par le navigateur.'}};
 $('oe').onclick=()=>{onlyErr=!onlyErr;renderCarnet()};
 $('reset').onclick=function(){if(this.dataset.c){st.hist=[];st.best={};st.daily=null;st.train={n:0,ok:0,byF:{}};st.terr=[];save();refreshXP();renderCarnet()}else{this.dataset.c='1';this.textContent='Confirmer : tout effacer';$('cmsg').textContent='Clique encore pour confirmer. Cette action efface l’historique et les scores.'}};
 $('pg').querySelectorAll('[data-redo]').forEach(b=>b.onclick=()=>{const id=b.dataset.redo;if(!ALL.some(x=>x.id===id))return;$('t-'+(id[0]==='m'?'math':'sci')).click();openMission(id,+b.dataset.seed||undefined)});
}

/* ---------- banque de questions : génération, validation, correction ---------- */
function parseAns(t){t=String(t||'').replace(/−/g,'-').replace(/(\d)[\s  ](?=\d{3}(?!\d))/g,'$1');const m=t.match(/(-\s*)?(\d+(?:[.,]\d+)?)(?:\s*\/\s*(\d+(?:[.,]\d+)?))?\s*(%)?/);if(!m)return null;let v=pf(m[2]);if(m[3]){const d=pf(m[3]);if(!d)return null;v=v/d}if(m[1])v=-v;return {v,pct:!!m[4]}}
const validQ=q=>q&&typeof q.q==='string'&&q.q.length>8&&(q.t==='num'?Number.isFinite(q.a):(Array.isArray(q.o)&&q.o.length>=2&&q.a>=0&&q.a<q.o.length&&new Set(q.o).size===q.o.length));
function bankQ(t,seed){for(let k=0;k<30;k++){let q=null;try{q=t.g(RNG((seed+k*104729)>>>0))}catch(e){q=null}if(validQ(q))return Object.assign(q,{tid:t.id,s:t.s,f:t.f,rap:t.rap,seed})}return null}
const decs=t=>!t?4:t>=0.5?0:t>=0.05?1:t>=0.005?2:t>=0.0005?3:4;
const showA=q=>q.t==='ch'?q.o[q.a]:fr(q.a,decs(q.tol))+(q.u&&q.u!=='x ='&&q.u!=='n ='&&q.u!=='k ='?' '+q.u:'');
function gradeQ(q,raw){if(q.t==='ch'){if(raw===''||raw==null)return {ok:false,empty:true};return {ok:+raw===q.a}}
 if(!String(raw).trim())return {ok:false,empty:true};const p=parseAns(raw);if(!p)return {ok:false,msg:'Écris un nombre.'};
 const c=[p.v];if(q.pct&&(p.pct||Math.abs(p.v)>1))c.push(p.v/100);const tol=(q.tol||0)+1e-9;return {ok:c.some(v=>Math.abs(v-q.a)<=tol)}}
let BANKN=null;
function bankCount(){if(BANKN)return BANKN;let tot=0;const per={};BANK.forEach(t=>{const S=new Set();for(let sd=1;sd<=260;sd++){const q=bankQ(t,sd*2654435761>>>0);if(q)S.add(q.q+'|'+showA(q))}per[t.id]=S.size;tot+=S.size});BANKN={tot,per,tpl:BANK.length};return BANKN}
const qInput=(q,id,val)=>q.t==='ch'?`<div class="opts" role="radiogroup">${q.o.map((o,j)=>`<label class="opt" id="${id}-o${j}"><input type="radio" name="${id}" value="${j}" ${String(val)===String(j)?'checked':''}> <span>${esc(o)}</span></label>`).join('')}</div>`:`<div class="ansrow"><input class="num" id="${id}" inputmode="decimal" autocomplete="off" aria-label="Ta réponse" value="${esc(val||'')}">${q.u?`<span class="unit">${esc(q.u)}</span>`:''}</div>${q.pct?'<small class="legend">Fraction, décimal au millième ou pourcentage.</small>':''}`;
const readQ=(q,id)=>{if(q.t==='ch'){const c=document.querySelector(`input[name="${id}"]:checked`);return c?c.value:''}const e=$(id);return e?e.value:''};
function markQ(q,id,raw,ok){if(q.t==='ch')q.o.forEach((o,j)=>{const e=$(id+'-o'+j);if(e)e.className='opt'+(j===q.a?' right':raw!==''&&+raw===j?' wrong':'')});else{const e=$(id);if(e)e.className='num '+(ok?'right':'wrong')}}

/* ---------- défi du jour ---------- */
const dayStr=()=>{const d=new Date(),p=n=>String(n).padStart(2,'0');return `${d.getFullYear()}-${p(d.getMonth()+1)}-${p(d.getDate())}`};
function dayQs(){const d=today(),R=RNG((hash('defi-erable')+d*31)>>>0),pick=s=>R.shuffle(BANK.filter(t=>t.s===s)).slice(0,5);
 return [...pick('math'),...pick('sci')].map(t=>bankQ(t,(hash(t.id)+d*7717)>>>0)).filter(Boolean)}
function renderDefi(){const Q=dayQs(),d=today(),D=st.daily&&st.daily.d===d?st.daily:null;
 $('pg').innerHTML=`<div class="panel"><h2>Défi du jour · ${dayStr()}</h2><p>10 questions tirées au hasard dans la banque (5 en mathématiques, 5 en sciences). Un nouveau défi est généré automatiquement chaque jour. Réponds à tout, puis clique sur « Valider mes réponses ». Chaque réponse est vérifiée et expliquée.</p>${D&&D.done?`<p class="big">${D.score} / ${Q.length}</p><p>Défi d’aujourd’hui terminé. Reviens demain pour un nouveau défi, ou continue dans l’onglet « Entraînement ».</p>`:''}</div>
 <div id="dq-list">${Q.map((q,i)=>`<div class="qcard" id="dqc${i}"><div class="qh"><span class="pill ${q.s==='math'?'g':'o'}">${q.s==='math'?'Maths':'Sciences'}</span><span class="theme">${esc(q.f)}</span><small class="legend">Question ${i+1}</small></div><div class="q">${esc(q.q)}</div>${qInput(q,'dq'+i,D?D.ans[i]:'')}<div id="dqe${i}"></div></div>`).join('')}</div>
 <div class="panel"><div class="actions" style="margin-top:0"><button class="btn b1" id="dgo"${D&&D.done?' disabled':''}>Valider mes réponses</button></div><div id="dres" aria-live="polite"></div></div>`;
 const reveal=(ans)=>{let sc=0;const rec=[];Q.forEach((q,i)=>{const raw=ans[i]??'',r=gradeQ(q,raw);if(r.ok)sc++;markQ(q,'dq'+i,raw,r.ok);$('dqc'+i).classList.add(r.ok?'ok':'ko');
  $('dqe'+i).innerHTML=`<div class="expl"><b>${r.ok?'✓ Bonne réponse':r.empty?'✗ Sans réponse':'✗ Pas tout à fait'}</b> — réponse attendue : <b>${esc(showA(q))}</b><br>${esc(q.ex)}</div>`;
  rec.push({q:q.q,g:q.t==='ch'?(raw===''?'—':q.o[+raw]):String(raw).trim()||'—',ok:r.ok,msg:'Attendu : '+showA(q)+'. '+q.ex,f:q.f})});return [sc,rec]};
 if(D&&D.done){reveal(D.ans);document.querySelectorAll('#dq-list input').forEach(e=>e.disabled=true)}
 $('pg').oninput=()=>{if(st.daily&&st.daily.d===d&&st.daily.done)return;st.daily={d,ans:Q.map((q,i)=>readQ(q,'dq'+i)),done:false};save()};
 $('dgo').onclick=()=>{const ans=Q.map((q,i)=>readQ(q,'dq'+i));const [sc,rec]=reveal(ans);const pct=Math.round(sc/Q.length*100),xp=sc*10;
  st.daily={d,ans,done:true,score:sc};st.best['defi:'+d]={pct,xp};st.hist.push({kind:'bank',ts:Date.now(),id:'defi',seed:d,title:'Défi du jour du '+dayStr(),pct,xp,hints:0,parts:rec,steps:[],com:null,dem:'',bad:[],good:[],exp:[]});
  if(st.hist.length>300)st.hist.splice(0,st.hist.length-300);save();refreshXP();document.querySelectorAll('#dq-list input').forEach(e=>e.disabled=true);$('dgo').disabled=true;
  $('dres').innerHTML=`<p class="big">${sc} / ${Q.length}</p><p>${sc>=8?`Bravo, ${who()} ! Excellent défi.`:sc>=5?'Bon travail ! Relis les explications des questions manquées.':'Ne lâche pas ! Relis les explications, puis entraîne-toi sur ces thèmes.'} +${xp} XP · résultat enregistré dans « Mon carnet ».</p>`;if(pct>=80)flash()}}

/* ---------- entraînement libre ---------- */
let trS='math',trF='Tous',trQ=null;
function nextTrain(){const pool=BANK.filter(t=>t.s===trS&&(trF==='Tous'||t.f===trF));const R=RNG((Math.random()*4294967296)>>>0);let q=null;for(let k=0;k<10&&!q;k++)q=bankQ(R.pick(pool),(Math.random()*4294967296)>>>0);trQ=q}
function renderTrain(){const N=bankCount(),fams=['Tous',...new Set(BANK.filter(t=>t.s===trS).map(t=>t.f))];if(!trQ||trQ.s!==trS||(trF!=='Tous'&&trQ.f!==trF))nextTrain();const q=trQ,T=st.train;
 $('pg').innerHTML=`<div class="panel"><h2>Entraînement</h2><p>La banque contient <b>${fr(N.tot,0)} questions différentes</b> (${N.tpl} modèles de questions, tous liés à la Progression des apprentissages de 2e secondaire). Les nombres et les situations sont générés au hasard : tu ne fais presque jamais deux fois la même question.</p>
 <div class="chips"><button class="chip" data-ts="math" aria-pressed="${trS==='math'}">Mathématiques</button><button class="chip" data-ts="sci" aria-pressed="${trS==='sci'}">Sciences et technologie</button></div>
 <div class="chips">${fams.map(f=>`<button class="chip" data-tf="${esc(f)}" aria-pressed="${f===trF}">${esc(f)}</button>`).join('')}</div>
 <p class="legend">Ton bilan : ${T.n} question(s), ${T.ok} réussie(s)${T.n?' ('+Math.round(T.ok/T.n*100)+' %)':''}.</p></div>
 ${q?`<div class="qcard" id="tqc"><div class="qh"><span class="theme">${esc(q.f)}</span>${RAP.find(r=>r.id===q.rap)?`<small class="legend">Rappel : ${esc(strip(RAP.find(r=>r.id===q.rap).t))}</small>`:''}</div><div class="q">${esc(q.q)}</div>${qInput(q,'tq','')}<div id="tqe"></div>
 <div class="actions"><button class="btn b1" id="tgo">Vérifier</button><button class="btn b4" id="tnx">Question suivante</button></div></div>`:'<p>Aucune question disponible.</p>'}`;
 $('pg').querySelectorAll('[data-ts]').forEach(b=>b.onclick=()=>{trS=b.dataset.ts;trF='Tous';trQ=null;renderTrain()});
 $('pg').querySelectorAll('[data-tf]').forEach(b=>b.onclick=()=>{trF=b.dataset.tf;trQ=null;renderTrain()});
 if(!q)return;
 $('tnx').onclick=()=>{nextTrain();renderTrain()};
 $('tgo').onclick=()=>{const raw=readQ(q,'tq'),r=gradeQ(q,raw);if(r.empty){$('tqe').innerHTML='<div class="expl">Écris ou choisis une réponse avant de vérifier.</div>';return}
  markQ(q,'tq',raw,r.ok);$('tqc').classList.add(r.ok?'ok':'ko');$('tgo').disabled=true;
  $('tqe').innerHTML=`<div class="expl"><b>${r.ok?'✓ Bonne réponse !':'✗ Pas tout à fait'}</b> — réponse attendue : <b>${esc(showA(q))}</b><br>${esc(q.ex)}</div>`;
  T.n++;if(r.ok)T.ok++;const b=T.byF[q.f]||[0,0];b[0]++;if(r.ok)b[1]++;T.byF[q.f]=b;
  if(!r.ok){st.terr.push({ts:Date.now(),f:q.f,q:q.q,g:q.t==='ch'?q.o[+raw]:String(raw).trim(),a:showA(q),ex:q.ex});if(st.terr.length>60)st.terr.splice(0,st.terr.length-60)}
  st.best.train={pct:Math.round(T.ok/T.n*100),xp:Math.min(600,T.ok*3)};save();refreshXP();if(r.ok&&T.ok%10===0)flash()}}

/* ---------- respect et égalité ---------- */
function renderRespect(){
 $('pg').innerHTML=`<div class="panel"><h2>Respect et égalité</h2><p>« Ma 2ème année au secondaire » est un espace où chaque personne est respectée. Ici, aucune discrimination, aucun propos haineux et aucun racisme ne sont acceptés.</p>
 <h3>Nos règles</h3><ol>${RESPECT_RULES.map(r=>`<li>${esc(r)}</li>`).join('')}</ol></div>
 <div class="panel"><h3>Ce que dit la loi</h3>${LAWS.map(([t,u,d])=>`<div class="law"><b>${esc(t)}</b><br>${esc(d)}<ul class="safe" style="margin:6px 0 0">${safeLink([ 'Lire le texte officiel',u,'site gouvernemental, HTTPS'])}</ul></div>`).join('')}</div>
 <div class="panel"><h3>La diversité dans le jeu</h3><p>Les personnages (Amina, Léo, Maya et Castor-bot) et les prénoms des questions représentent des jeunes de différentes origines, couleurs de peau et traditions, comme dans les écoles du Québec. Aucun personnage n’est associé à un stéréotype : tout le monde réussit, se trompe, recommence et apprend.</p>
 <p>Les scientifiques cités viennent de plusieurs pays et époques : la science est un héritage commun de toute l’humanité.</p></div>
 <div class="panel"><h3>Si quelque chose te dérange</h3><p>Si un contenu du jeu te semble blessant ou injuste, ou si tu vis ou observes de la discrimination ou de l’intimidation, parles-en à un adulte de confiance : ton enseignante ou ton enseignant, la direction ou tes parents. Le jeu n’envoie aucun message : c’est à toi d’en parler, et tu as raison de le faire.</p>
 <div class="actions"><button class="btn b4" id="rsee">Relire mon engagement</button></div></div>`;
 $('rsee').onclick=()=>openCharte(true)}

/* ---------- vie privée, conformité et normes de correction ---------- */
function renderInfo(){const N=bankCount();
 $('pg').innerHTML=`<div class="panel"><h2>Vie privée et confidentialité</h2><ul>
 <li><b>Aucune collecte de renseignements personnels.</b> Le jeu ne demande ni nom réel, ni courriel, ni âge, ni école. Le pseudo est facultatif et reste sur l’appareil.</li>
 <li><b>Rien n’est envoyé sur Internet.</b> Une règle de sécurité du navigateur (Content-Security-Policy : <code>connect-src 'none'</code>) bloque toute connexion sortante. Aucun témoin (cookie), aucune publicité, aucun outil de mesure d’audience, aucune intelligence artificielle.</li>
 <li><b>Stockage local seulement.</b> Les scores, brouillons et l’historique sont gardés dans le stockage local du navigateur, sur cet appareil. Personne d’autre n’y a accès par le jeu.</li>
 <li><b>Élève de moins de 14 ans.</b> Au Québec, seule la personne titulaire de l’autorité parentale peut consentir à la collecte des renseignements personnels d’un jeune de moins de 14 ans. Comme le jeu ne recueille aucun renseignement personnel, aucun consentement n’est demandé ; un parent peut tout effacer en tout temps.</li>
 <li><b>Confidentialité par défaut.</b> Aucun réglage n’est nécessaire : le niveau de confidentialité le plus élevé s’applique dès l’ouverture.</li>
 <li><b>Utilisation en classe.</b> Avant d’utiliser le jeu avec un groupe, l’école peut consulter la personne responsable de la protection des renseignements personnels de son centre de services scolaire.</li></ul>
 <ul class="safe">${PRIV_SRC.map(([t,u])=>safeLink([t,u,'site officiel'])).join('')}</ul>
 <div class="actions"><button class="btn b4" id="wipe">Effacer toutes mes données sur cet appareil</button></div><p class="legend" id="wmsg"></p></div>
 <div class="panel"><h2>Sécurité</h2><ul><li>Aucun code n’est téléchargé : tout le programme est inclus dans l’application (exigence des boutiques Microsoft et Chrome).</li><li>Les liens externes sont filtrés : HTTPS seulement, vers une liste fermée de sites gouvernementaux ou éducatifs reconnus, ouverts dans un nouvel onglet sans transmission d’information (<code>noopener noreferrer</code>).</li><li>Tout ce que l’élève écrit est affiché comme du texte, jamais exécuté.</li><li>L’extension Chrome et Edge ne demande aucune permission.</li></ul></div>
 <div class="panel"><h2>Conformité au programme du ministère</h2><ul><li>Toutes les missions, les ${fr(N.tot,0)} questions de la banque (${N.tpl} modèles) et les rappels de cours portent sur des connaissances du 1er cycle du secondaire, selon le Programme de formation de l’école québécoise (PFEQ) et la Progression des apprentissages (PDA) en mathématique et en science et technologie.</li><li>Chaque mission et chaque rappel cite sa référence précise dans la PDA (ex. « Univers vivant B.f »).</li><li>Les rares notions d’autres niveaux (masse volumique, concentration) sont signalées « 3e secondaire » ou « 2e cycle » et ne sont jamais évaluées.</li></ul><ol class="safe">${Object.keys(DOCS).map(k=>`<li>${docLink(k)}</li>`).join('')}</ol></div>
 <div class="panel"><h2>Normes de correction</h2><p>Les normes suivent l’esprit des cadres d’évaluation des apprentissages du 1er cycle : en mathématique, la note porte sur la résolution de situations-problèmes et sur le raisonnement (concepts et processus, démarche justifiée) ; en science et technologie, sur la maîtrise des connaissances et le respect de la terminologie, des règles et des conventions.</p>
 <h3>Missions (problèmes longs)</h3><ul><li><b>Réponses :</b> 2 points par réponse exacte.</li><li><b>Démarche :</b> 1 point par étape attendue (formule, calcul intermédiaire, concept nommé), détectée dans la démarche écrite.</li><li><b>Communication</b> (longueur, unités, phrase-réponse) : rétroaction seulement, elle n’est pas comptée, comme dans les cadres d’évaluation.</li><li>Erreurs surlignées : <mark class="bad">rouge</mark> = valeur erronée connue ; <mark class="chk">orange</mark> = résultat à vérifier ; <mark class="good">vert</mark> = étape juste.</li></ul>
 <h3>Réponses numériques</h3><ul><li>Une seule valeur exacte est attendue. La tolérance est indiquée par la consigne : « au centième » accepte ±0,01 environ ; les montants d’argent ±1 ¢ ; π peut être arrondi à 3,1416 ou utilisé avec la calculatrice.</li><li>Formes acceptées : décimal avec virgule ou point, fraction (3/8), nombre négatif (−4 ou -4), pourcentage pour les probabilités (37,5 %).</li></ul>
 <h3>Choix multiples</h3><ul><li>Une seule bonne réponse par question ; les autres choix sont des erreurs fréquentes réelles. Chaque question est vérifiée automatiquement pour qu’aucun choix ne soit répété.</li></ul>
 <h3>Réponses rédigées (sciences)</h3><ul><li>Correction par idées clés : chaque idée attendue (concept et terme scientifique juste) vaut sa part des points. Les accents et les majuscules ne comptent pas ; le vocabulaire scientifique, oui.</li></ul>
 <h3>Vérification des réponses</h3><p>Avant chaque publication, un programme de test génère des milliers de versions de chaque question et vérifie que : la bonne réponse est acceptée, les mauvaises réponses typiques sont refusées, chaque choix multiple a exactement une bonne réponse et chaque explication mène au résultat attendu.</p></div>`;
 $('wipe').onclick=function(){if(this.dataset.c){try{localStorage.removeItem(KEY)}catch(e){}st={name:'',skin:'erable',agreed:true,best:{},drafts:{},ver:{},hist:[],daily:null,train:{n:0,ok:0,byF:{}},terr:[]};save();$('pname').value='';refreshXP();$('wmsg').textContent='Toutes les données ont été effacées de cet appareil.';this.textContent='Effacé';this.disabled=true}else{this.dataset.c='1';this.textContent='Confirmer : tout effacer';$('wmsg').textContent='Clique encore pour confirmer. Pseudo, scores, brouillons et historique seront effacés.'}}}

/* ---------- engagement de respect (premier lancement) et bandeau quotidien ---------- */
function openCharte(again){const m=$('charte');m.innerHTML=`<div class="box"><h2 id="charteT">Bienvenue dans « Ma 2ème année au secondaire »</h2><p>Avant de commencer, lis nos règles de respect et d’égalité. Elles s’appliquent à toutes les personnes, de toutes les couleurs et de toutes les confessions.</p><ol>${RESPECT_RULES.map(r=>`<li>${esc(r)}</li>`).join('')}</ol><p class="legend">Confidentialité : le jeu ne recueille aucun renseignement personnel et n’envoie rien sur Internet. Ta progression reste sur cet appareil.</p><div class="actions"><button class="btn b1" id="agree">${again?'Fermer':'Je m’engage à respecter ces règles'}</button></div></div>`;
 m.hidden=false;const b=$('agree');b.focus();b.onclick=()=>{st.agreed=true;save();m.hidden=true;m.innerHTML=''};m.onkeydown=e=>{if(e.key==='Escape'&&(again||st.agreed)){m.hidden=true}}}
function banner(){$('rbanner').innerHTML=`<span aria-hidden="true">🍁</span><span><b>Respect au quotidien :</b> ${esc(RESPECT_DAILY[today()%RESPECT_DAILY.length])}</span><button id="rbgo">Nos règles</button>`;$('rbgo').onclick=()=>{setTab('respect')}}

/* ---------- démarrage ---------- */
setSkin(st.skin);
$('heroart').insertAdjacentHTML('beforeend',ART.hero());
$('pname').value=st.name||'';$('pname').addEventListener('input',e=>{st.name=e.target.value.slice(0,24);save()});
document.querySelectorAll('.skins button').forEach(b=>b.onclick=()=>setSkin(b.dataset.skin));
TABS.forEach(k=>$('t-'+k).onclick=()=>setTab(k));
$('chips').addEventListener('click',e=>{const b=e.target.closest('.chip');if(b){chip=b.dataset.f;renderGrid()}});
$('grid').addEventListener('click',e=>{const b=e.target.closest('.ch');if(b)openMission(b.dataset.id)});
if(!RM){$('grid').addEventListener('pointermove',e=>{const c=e.target.closest('.ch');if(!c)return;const r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;c.style.transform=`rotateY(${(x*10).toFixed(1)}deg) rotateX(${(-y*10).toFixed(1)}deg) translateZ(8px)`});
 $('grid').addEventListener('pointerout',e=>{const c=e.target.closest('.ch');if(c&&!c.contains(e.relatedTarget))c.style.transform=''});
 const LC=['#d52b1e','#e8641e','#e8a400','#b3261e'];for(let i=0;i<9;i++){const p=document.createElementNS('http://www.w3.org/2000/svg','svg');p.setAttribute('class','leaff');p.setAttribute('viewBox','0 0 20 20');p.innerHTML=`<use href="#leaf" fill="${LC[i%4]}"/>`;p.style.left=(8+i*11)+'vw';p.style.animationDuration=(10+i%4*3)+'s';p.style.animationDelay=(-i*2.3)+'s';document.body.appendChild(p)}}
banner();renderGrid();refreshXP();if(!st.agreed)openCharte(false);
}
