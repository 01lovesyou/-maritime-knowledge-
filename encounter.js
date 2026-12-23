// Two idealised points on perpendicular tracks. Distances are in nautical miles.
function encounter(t,v){
 const relative=[3,-2.5],delta=[-12,v];
 const hour=-(relative[0]*delta[0]+relative[1]*delta[1])/(144+v*v);
 const at=h=>Math.hypot(3-12*h,-2.5+v*h)
 return {a:12*t/60-3,b:v*t/60-2.5,d:at(t/60),nearest:at(hour),minute:hour*60}
}
function plot(t,v,mini=false){
 const a=encounter(t,v),x=359+78*a.a,y=194-78*a.b;
 const hull=(dx,dy,angle,tone)=>`<g transform="translate(${dx} ${dy}) rotate(${angle})"><circle r="20" stroke="${tone}" fill="${tone}" fill-opacity=".11" stroke-opacity=".48"/><path d="M0-15Q6-10 6-4V11H-6V-4Q-6-10 0-15Z" fill="${tone}" stroke="#042f40" stroke-width="1.5"/><path d="M-4 3H4V8H-4Z" fill="#052e43"/></g>`;
 return `<svg viewBox="0 0 610 450" role="img" aria-label="甲船向东，乙船向北，两条航迹垂直相交">
 <defs><pattern id="mesh" width="39" height="39" patternUnits="userSpaceOnUse" x="359" y="194"><path d="M0 39V0H39" stroke="#99d8e6" stroke-width="1.5" opacity=".16" fill="none"/></pattern></defs>
 <rect width="610" height="450" fill="url(#mesh)"/>
 <g stroke="#76d9dd" fill="none" opacity=".25">${[78,156,234].map(r=>`<circle cx="359" cy="194" r="${r}"/>`).join('')}
 <path d="m166 0 386 388m0-388L166 388" stroke-dasharray="4 10"/></g>
 <g fill="#d1ecec" font-size="17" font-weight="600"><text x="33" y="38">北</text><path d="m40 46-7 27 7-6 7 6Z" fill="#d1ecec"/><path d="M36 374v8h78v-8" stroke="#d1ecec" fill="none"/><text x="45" y="410">1 海里</text></g>
 <path d="M125 194H557" fill="none" stroke-dasharray="6 8" stroke="#55ffde" stroke-width="2.5"/>
 <path d="M359 389V26" fill="none" stroke-dasharray="6 8" stroke="#ffba69" stroke-width="2.5"/>
 <path d="M125 194H${x}" stroke="#55ffde" stroke-width="3"/><path d="M359 389V${y}" stroke="#ffba69" stroke-width="3"/>
 <path d="M${x} 194 359 ${y}" stroke="#e2f0ff" stroke-opacity=".8" stroke-width="2" stroke-dasharray="3 6"/>
 ${hull(x,194,90,'#55ffde')}${hull(359,y,0,'#ffba69')}
 <g font-size="20" font-weight="650"><text x="${x-25}" y="162" fill="#74ffdc" text-anchor="end">甲船</text><text x="393" y="${y+7}" fill="#ffbf76">乙船</text></g></svg>`
}
function simTeaser(){
 return `<a class="demoBanner" href="#/sim"><div class="demoCopy"><span>${icon('compass',18)} 互动课堂</span><h2>航线相交，两船就会相撞吗？</h2><p>试着改变一艘船的速度，观察它们相距最近的那一刻。</p><strong>${icon('play',17)} 开始演示</strong></div><div class="demoThumb" aria-hidden="true">${plot(6,7,true)}</div></a>`
}
function simulator(){
 frame('航线相交，两船就会相撞吗？','甲船向东，乙船向北。试着改变乙船的速度，看看两船何时靠得最近。',`<section class="experiment">
 <div id="scope">${plot(0,10)}</div>
 <div class="controls">
 <div class="readout"><span>最近间距<strong id="nearest"></strong></span><span>最近时刻<strong id="when"></strong></span></div>
 <div class="rangeLabel"><label for="speed">乙船航速</label><output id="kn" for="speed"></output></div>
 <input type="range" id="speed" min="6" max="14" step="0.5" value="10">
 <div class="rangeLabel"><label for="clock">经过时间</label><output id="mins" for="clock"></output></div>
 <input type="range" min="0" max="18" step="0.01" value="0" id="clock">
 <div class="controlsRow"><button id="watch" class="primary">播放</button><button id="jump" class="tiny">最近时刻</button><button id="rewind" class="tiny">重置</button></div>
 <p id="distance"></p><p id="remark" aria-live="polite"></p>
 </div></section>
 <div class="box text simText"><h2>读图方法</h2><p>图上每个大圆环的间隔是 1 海里。起点处，甲船离交点 3 海里，速度固定为 12 节，15 分钟后到达。乙船离交点 2.5 海里，只有保持 10 节，两船才会同时到达交点。</p><p>两条实线是已经走过的航迹，虚线延伸到两艘船各自的前方。连接两船的白色点线表示此刻间距。这里的最近时刻从演示开始算起。</p>
 <div class="keywords"><button class="keyword" data-explain="term-cpa">什么是 CPA？</button><button class="keyword" data-explain="term-tcpa">什么是 TCPA？</button><a href="#/law/colregs">国际海上避碰规则</a><a href="#/case/fitzgerald">交叉相遇事故</a></div>
 <p class="muted">本图仅演示匀速直线运动。两船视作质点，未考虑船长、转向、风流等影响。图中距离不是安全距离建议，请勿用于实际航行决策。</p></div>`)
 const speed=$('#speed'),clock=$('#clock'),play=$('#watch')
 let timer=0,t=0,last=0,desc=''
 function pause(){cancelAnimationFrame(timer);timer=0;play.innerHTML=icon('play',17)+'播放'}
 function draw(){
  const v=+speed.value,a=encounter(t,v)
  $('#scope').innerHTML=plot(t,v)
  $('#nearest').textContent=a.nearest.toFixed(2)+' 海里'
  $('#when').textContent=a.minute.toFixed(1)+' 分钟'
  $('#kn').value=v+' 节';$('#mins').value=t.toFixed(1)+' 分钟'
  $('#distance').textContent='此刻相距 '+a.d.toFixed(2)+' 海里'
  const note=Math.abs(a.minute-t)<.03?(v===10?'两船同时到达交点，演示已停止。':'这就是两船最接近的时刻。'):t<a.minute?'两船正在接近。试试将乙船设为 8 节或 12 节。':'最接近的时刻已经过去，两船间距正在增大。'
  if(note!==desc){$('#remark').textContent=note;desc=note}
 }
 function tick(ms){
  t+=Math.min(ms-last,100)/800;last=ms
  const stop=+clock.max
  t=Math.min(t,stop);clock.value=t;draw()
  if(t>=stop)pause();else timer=requestAnimationFrame(tick)
 }
 function setMax(){clock.max=+speed.value===10?'15':'18'}
 play.onclick=()=>{if(timer)return pause();if(t>=+clock.max)t=0;last=performance.now();play.innerHTML=icon('pause',17)+'暂停';timer=requestAnimationFrame(tick)}
 speed.oninput=()=>{pause();setMax();clock.value=t=0;draw()}
 clock.oninput=()=>{pause();t=+clock.value;draw()}
 $('#rewind').onclick=()=>{pause();speed.value=10;setMax();clock.value=t=0;draw()}
 $('#jump').onclick=()=>{pause();t=encounter(0,+speed.value).minute;clock.value=t;draw()}
 setMax();pause();draw();dispose=pause
}

