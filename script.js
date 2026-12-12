var MOVES=['rock','paper','scissors'];
var BEATS={rock:'scissors',paper:'rock',scissors:'paper'};
function icon(m,size){size=size||90;
if(m==='rock')return '<svg width="'+size+'" height="'+size+'" viewBox="0 0 100 100"><path d="M18 68 L30 30 L58 18 L84 38 L78 74 L44 84 Z" fill="#9aa5b1" stroke="#5d6874" stroke-width="4"/></svg>';
if(m==='paper')return '<svg width="'+size+'" height="'+size+'" viewBox="0 0 100 100"><rect x="26" y="12" width="50" height="76" rx="5" fill="#ffffff" stroke="#b9c2cc" stroke-width="4"/><path d="M36 32h30M36 47h30M36 62h20" stroke="#8b95a3" stroke-width="5" stroke-linecap="round"/></svg>';
return '<svg width="'+size+'" height="'+size+'" viewBox="0 0 100 100"><circle cx="30" cy="76" r="13" fill="none" stroke="#f2b705" stroke-width="7"/><circle cx="66" cy="80" r="13" fill="none" stroke="#f2b705" stroke-width="7"/><path d="M38 66 L78 16M60 70 L24 18" stroke="#dfe5ec" stroke-width="7" stroke-linecap="round"/></svg>';}
var match={you:0,cpu:0,draws:0,over:false};
var saved;try{saved=JSON.parse(localStorage.getItem('rps_stats'))||{streak:0,best:0,history:[]}}catch(e){saved={streak:0,best:0,history:[]}}
function persist(){localStorage.setItem('rps_stats',JSON.stringify(saved));renderStats();}
function renderStats(){document.getElementById('youScore').textContent=match.you;
document.getElementById('cpuScore').textContent=match.cpu;document.getElementById('draws').textContent=match.draws;
document.getElementById('streak').textContent=saved.streak;document.getElementById('best').textContent=saved.best;
document.getElementById('history').innerHTML=saved.history.slice(0,10).map(function(h){return '<li>'+h+'</li>'}).join('')||'<li>No rounds yet.</li>';}
var choices=document.getElementById('choices');
MOVES.forEach(function(m){var b=document.createElement('button');b.className='choice';b.id='btn-'+m;
b.innerHTML=icon(m,54)+'<br>'+m.charAt(0).toUpperCase()+m.slice(1);
b.onclick=function(){play(m)};choices.appendChild(b);});
function setButtons(dis){MOVES.forEach(function(m){document.getElementById('btn-'+m).disabled=dis});}
function play(you){if(match.over)return;
var cpu=MOVES[Math.floor(Math.random()*3)];
document.getElementById('youIcon').innerHTML=icon(you);document.getElementById('cpuIcon').innerHTML=icon(cpu);
document.getElementById('youHand').textContent=you;document.getElementById('cpuHand').textContent=cpu;
var result;
if(you===cpu){match.draws++;result='Draw — both picked '+you+'.';}
else if(BEATS[you]===cpu){match.you++;saved.streak++;saved.best=Math.max(saved.best,saved.streak);result='You win — '+you+' beats '+cpu+'.';}
else{match.cpu++;saved.streak=0;result='Computer wins — '+cpu+' beats '+you+'.';}
saved.history.unshift('You: '+you+' vs Computer: '+cpu+' — '+result);saved.history=saved.history.slice(0,30);
var target=+document.getElementById('mode').value,need=target?Math.ceil(target/2):0;
if(need&&(match.you>=need||match.cpu>=need)){match.over=true;setButtons(true);
result+=' Match over: '+(match.you>match.cpu?'you take the series '+match.you+'-'+match.cpu+'.':'computer takes the series '+match.cpu+'-'+match.you+'.')+' Press Reset match to play again.';}
document.getElementById('status').textContent=result;persist();}
function resetMatch(){match={you:0,cpu:0,draws:0,over:false};setButtons(false);
document.getElementById('youIcon').innerHTML='';document.getElementById('cpuIcon').innerHTML='';
document.getElementById('youHand').textContent='Pick below';document.getElementById('cpuHand').textContent='Waiting';
document.getElementById('status').textContent='New match. Make your pick.';renderStats();}
document.getElementById('resetBtn').onclick=resetMatch;
document.getElementById('mode').onchange=resetMatch;
document.getElementById('clearBtn').onclick=function(){saved={streak:0,best:0,history:[]};persist();};
renderStats();
