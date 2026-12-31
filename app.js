const gifts=[
 ['Termoland','Day Pass','Termoland Day Pass','A full day of relaxation at Termoland.','M-36 4Q0 21 36 4Q31 30 0 30T-36 4M-20 1C-5-13-31-16-16-30M-2 2C14-13-13-19 2-36M16 1C31-13 5-16 20-30'],
 ['Climbing','Day Pass','Climbing Day Pass','A full day of indoor climbing.','M-42 27L-8-32L25 27ZM12 3L24-15L46 27H25M-23-6L-14-2L-6-10L4-3L9-4'],
 ['Wushu','4 Classes','4 Wushu Fan Classes','Four Wushu fan classes or four other classes of your choice.','M0 33L-44-11Q0-56 44-11ZM-25-24L0 33V-33M25-24L0 33M-33 0Q0-30 33 0'],
 ['Power Bank','20,000 mAh','20,000 mAh Power Bank','A portable charger with a capacity of 20,000 mAh.','M-22-31H22V33H-22ZM-8-36H8M5-21L-10 4H4L-3 21L12-5H0Z'],
 ['Make','a Wish','Make a Wish','Tell me what you would like to receive as a gift.','M-5-34Q-3-3 26 0Q-3 3-5 34Q-8 3-37 0Q-8-3-5-34ZM26-36V-16M16-26H36M27 15V31M19 23H35'],
 ['Mystery','Gift','Mystery Gift','A surprise clothing gift chosen for you.','M-34-12H34V1H-34ZM-29 1V31H29V1M0-12V31M0-12C-52-14-14-56 0-12C52-14 14-56 0-12']
]
const $=id=>document.getElementById(id)
const emblem=i=>`<path d="${gifts[i][4]}" stroke="currentColor" stroke-width="3" stroke-linejoin="round" stroke-linecap="round" fill="none"/>`
$('face').insertAdjacentHTML('beforeend',gifts.map(([a,b],i)=>`
<g transform="rotate(${i*60})" color="${i%2?'#432616':'#ffe1a9'}">
<path d="M0 0L-225 -389.711A450 450 0 0 1 225 -389.711Z" fill="url(#${i%2?'cream':'dark'})" stroke="#cd9a5d" stroke-width="4"/>
<g transform="translate(0 -340)">${emblem(i)}</g>
<text fill="currentColor" text-anchor="middle" font-family="Times New Roman,serif" font-size="48" y="-250">${a}<tspan x="0" dy="49" font-size="39">${b}</tspan></text>
<path fill="currentColor" d="M0-173L6-164L0-155L-6-164Z"/>
${Array.from({length:30},(_,j)=>`<path transform="rotate(${j*2})" d="M0-490v${j%5?12:23}" stroke="#dbb47c" stroke-width="${j%5?2:4}"/>`).join('')}
<circle transform="rotate(30)" cy="-477" r="13" fill="url(#stud)" stroke="#120805" stroke-width="3"/></g>`).join(''))
const key='roulette.v1', panel=$('panel'), spin=$('spin')
let state=JSON.parse(localStorage.getItem(key))||{draws:[],claimed:false}
let busy=false, muted=false, audio, angle=0
function save(){localStorage.setItem(key,JSON.stringify(state))}
function paint(a){$('rotor').style.transform='rotate('+a+'deg)'}
function update(){
 const left=6-state.draws.length
 $('count').textContent=state.claimed?'GIFT CLAIMED':left+' SPIN'+(left===1?'':'S')+' LEFT'
 spin.disabled=busy||!left||state.claimed
 $('historyBtn').disabled=busy
}
function show(html){
 $('body').innerHTML=html
 if(!panel.open)panel.showModal()
}
function result(){
 const i=state.draws.at(-1), done=state.claimed
 show(`<div class="over">${done?'GIFT CLAIMED':'YOUR GIFT'}</div>
 <svg class="emblem" viewBox="-50 -45 100 90">${emblem(i)}</svg>
 <h2 id="heading">${gifts[i][2]}</h2><p>${gifts[i][3]}</p>
 ${done?'<h2><i>Enjoy your gift!</i></h2>✦':`<button class="primary" id="claim">CLAIM MY GIFT</button><button class="secondary" id="again" ${state.draws.length===6?'disabled':''}>SPIN AGAIN</button><small>${6-state.draws.length} SPIN${state.draws.length===5?"":"S"} LEFT</small>`}<button class="secondary" id="past">SPIN HISTORY</button>`)
 $('past').onclick=showHistory
 if(!done){
 $('claim').onclick=()=>{state.claimed=true;save();update();result()}
 $('again').onclick=play
 }
 for(let n=0;n<45;n++){
 const el=document.createElement('span')
 el.className='spark'
 el.style.cssText=`left:${Math.random()*100}%;top:${30+70*Math.random()}%;animation-delay:${Math.random()}s`
 $('body').append(el)
 }
}
panel.oncancel=e=>{if(state.draws.length){e.preventDefault();if($('close'))result()}}
$('historyBtn').onclick=showHistory
function showHistory(){
 show('<h2 id="heading">Spin History</h2>'+(state.draws.map((i,n)=>`<p>${n+1}. ${gifts[i][2]}</p>`).join('')||'<p>No spins yet.</p>')+'<button class="secondary" id="close">CLOSE</button>')
 $('close').onclick=()=>state.draws.length?result():panel.close()
}
$('sound').onclick=()=>{
 muted=!muted
 $('sound').setAttribute('aria-pressed',!muted)
 $('waves').setAttribute('d',muted?'M16 9l6 6m0-6l-6 6':'M16 8q4 4 0 8M19 5q7 7 0 14')
}
function tick(){
 $('pin').animate([{transform:'rotate(0)'},{transform:'rotate(-10deg)'},{transform:'rotate(3deg)'},{transform:'rotate(0)'}],105)
 if(muted||!audio)return
 const wave=audio.createOscillator(), gain=audio.createGain(), t=audio.currentTime
 wave.type='triangle'
 wave.frequency.setValueAtTime(1650,t)
 wave.frequency.exponentialRampToValueAtTime(320,t+.024)
 gain.gain.setValueAtTime(.085,t)
 gain.gain.exponentialRampToValueAtTime(.0001,t+.045)
 wave.connect(gain).connect(audio.destination)
 wave.start();wave.stop(t+.05)
}
function play(){
 if(busy||state.claimed||state.draws.length>=6)return
 busy=true
 panel.close()
 const pool=gifts.map((_,i)=>i).filter(i=>!state.draws.includes(i))
 const winner=pool[Math.floor(Math.random()*pool.length)]
 state.draws.push(winner)
 save();update()
 try{audio??=new AudioContext();audio.resume()}catch{}
 const start=performance.now(), travel=1440+(360-winner*60-angle+360)%360
 let boundary=Math.floor((angle+30)/60)
 function frame(now){
 const t=Math.max(0,Math.min(1,(now-start)/5100))
 // Integral of a velocity profile proportional to t(1-t)^3.
 const a=angle+travel*(1-(1+4*t)*(1-t)**4)
 const next=Math.floor((a+30)/60)
 if(next!==boundary){tick();boundary=next}
 paint(a)
 if(t<1)requestAnimationFrame(frame)
 else{
 angle=(angle+travel)%360
 setTimeout(()=>{busy=false;update();result()},300)
 }
 }
 requestAnimationFrame(frame)
}
spin.onclick=play
update()
if(state.draws.length){angle=(360-state.draws.at(-1)*60)%360;paint(angle);result()}
addEventListener('storage',e=>{if(e.key===key)location.reload()})
if('serviceWorker' in navigator && location.protocol!=='file:')navigator.serviceWorker.register('./sw.js')
