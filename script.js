
const pots=[
["🇦🇷 Argentina","🇧🇷 Brazil","🇫🇷 France","🏴 England","🇪🇸 Spain","🇵🇹 Portugal","🇩🇪 Germany","🇳🇱 Netherlands","🇧🇪 Belgium","🇭🇷 Croatia","🇺🇾 Uruguay","🇲🇦 Morocco"],
["🇨🇴 Colombia","🇯🇵 Japan","🇺🇸 USA","🇲🇽 Mexico","🇨🇭 Switzerland","🇦🇹 Austria","🇸🇪 Sweden","🇸🇳 Senegal","🇰🇷 South Korea","🇳🇴 Norway","🇪🇨 Ecuador","🇹🇷 Türkiye"],
["🇩🇿 Algeria","🇦🇺 Australia","🇨🇦 Canada","🇨🇮 Côte d'Ivoire","🇨🇿 Czechia","🇪🇬 Egypt","🇮🇷 Iran","🇵🇾 Paraguay","🏴 Scotland","🇧🇦 Bosnia & Herzegovina","🇬🇭 Ghana","🇶🇦 Qatar"],
["🇭🇹 Haiti","🇨🇼 Curaçao","🇹🇳 Tunisia","🇳🇿 New Zealand","🇨🇻 Cabo Verde","🇸🇦 Saudi Arabia","🇮🇶 Iraq","🇯🇴 Jordan","🇨🇩 Congo DR","🇺🇿 Uzbekistan","🇵🇦 Panama","🇿🇦 South Africa"]
];

let cards=[],idx=0,auto=null,sound=true,current=[];

function shuffle(a){
 let x=[...a];
 for(let i=x.length-1;i>0;i--){
  const j=Math.floor(Math.random()*(i+1));
  [x[i],x[j]]=[x[j],x[i]];
 }
 return x;
}

function generateDraw(){
 const names=document.getElementById('participants').value.split('\n').filter(Boolean);
 const seed=Math.floor(Math.random()*1000000000);
 const draw=names.map(n=>({name:n,teams:[]}));

 pots.forEach(p=>{
  const s=shuffle(p);
  draw.forEach((d,i)=>d.teams.push(s[i]));
 });

 current=draw;

 document.getElementById('meta').innerText=
 `Draw ID: ${Date.now()} | Seed: ${seed}`;

 const results=document.getElementById('results');
 results.innerHTML='';

 draw.forEach(d=>{
   const card=document.createElement('div');
   card.className='card';
   card.innerHTML=`<h3>👓 ${d.name}</h3>`+
   d.teams.map(t=>`<div class="team">${t}</div>`).join('');
   results.appendChild(card);
 });

 cards=[...document.querySelectorAll('.card')];
 idx=0;
}

function revealNext(){
 if(idx<cards.length){
   cards[idx].classList.add('show');
   if(sound){try{document.getElementById('beep').play()}catch(e){}}
   idx++;
 }
 if(idx===cards.length && cards.length){
   setTimeout(()=>{
     const c=document.createElement('div');
     c.className='complete';
     c.innerHTML='🎉🏆⚽ DRAW COMPLETE ⚽🏆🎉';
     document.body.appendChild(c);
   },500);
 }
}

function toggleAuto(){
 if(auto){clearInterval(auto);auto=null;return;}
 auto=setInterval(()=>{
  if(idx<cards.length) revealNext();
  else {clearInterval(auto);auto=null;}
 },1500);
}

function toggleSound(){sound=!sound;}

function saveDraw(){
 localStorage.setItem('wc2026draw',JSON.stringify(current));
}

function loadDraw(){
 const d=JSON.parse(localStorage.getItem('wc2026draw')||'[]');
 if(!d.length) return;
 current=d;
 const results=document.getElementById('results');
 results.innerHTML='';
 d.forEach(x=>{
   const card=document.createElement('div');
   card.className='card show';
   card.innerHTML=`<h3>👓 ${x.name}</h3>`+x.teams.map(t=>`<div class="team">${t}</div>`).join('');
   results.appendChild(card);
 });
}

function exportCanvas(type){
 html2canvas(document.getElementById('results'),{scale:2}).then(canvas=>{
   const a=document.createElement('a');
   a.download='world-cup-sweepstake.'+type;
   a.href=canvas.toDataURL('image/'+(type==='jpg'?'jpeg':'png'));
   a.click();
 });
}

function downloadJPG(){exportCanvas('jpg');}
function downloadPNG(){exportCanvas('png');}
