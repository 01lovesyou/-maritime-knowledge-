'use strict';
const paths={
 home:'M3 10 12 2.8 21 10v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1Z',
 chat:'M6 19H5a3 3 0 0 1-3-3V6a3 3 0 0 1 3-3h14a3 3 0 0 1 3 3v10a3 3 0 0 1-3 3h-8l-5 3ZM9.4 8a2.6 2.6 0 1 1 4.2 2.3q-1.6.9-1.6 2M12 15.3v.2',
 back:'M20 12H4m8-8-8 8 8 8',next:'m9 6 6 6-6 6',
 toc:'M8 5h13M8 12h13M8 19h13M3 5h.25M3 12h.25M3 19h.25',
 font:'M2 20 8 4l6 16M4 15h8M15 10h7m-3.5 0v10',
 share:'M12 14V2m-4 4 4-4 4 4M7 9H5q-2 0-2 2v8q0 2 2 2h14q2 0 2-2v-8q0-2-2-2h-2',
 filter:'M3 7h4m4 0h10M3 17h10m4 0h4M11 7a2 2 0 1 1-4 0 2 2 0 0 1 4 0M17 17a2 2 0 1 1-4 0 2 2 0 0 1 4 0',
 up:'m5 14 7-7 7 7',
 
 arrow:'M4 12h16m-6-6 6 6-6 6',
 search:'M19 10.5a8.5 8.5 0 1 1-17 0 8.5 8.5 0 1 1 17 0M17 17l5 5',
 bookmark:'M6 3q0-1 1.5-1h9Q18 2 18 3v19l-6-4.3L6 22Z',
 moon:'M20.8 14A9 9 0 0 1 10 3.2 9.1 9.1 0 1 0 20.8 14Z',
 sun:'M7 12a5 5 0 1 1 10 0 5 5 0 1 1-10 0 M12 2v2M2 12h2M12 20v2M20 12h2M5 5l1.4 1.4M17.6 17.6 19 19M5 19l1.4-1.4M17.6 6.4 19 5',
 menu:'M3 6h18M3 12h18M3 18h18',close:'M5 5l14 14M5 19 19 5',
 book:'M12 6Q7 3 2 5v15q5-2 10 1 5-3 10-1V5q-5-2-10 1v15',
 scale:'M12 3v17M6 21h12M3 6q5 0 9-2 4 2 9 2M5 6l-4 9q4 4 8 0L5 6ZM19 6l-4 9q4 4 8 0l-4-9Z',
 compass:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0 M16.5 7.5l-2.9 6.1-6.1 2.9 2.9-6.1z',
 ship:'M2 20q2 2 5 0 2.5 2 5 0 2.5 2 5 0 3 2 5 0M5 17l-3-6 10-3 10 3-3 6M5 10V5h14v5M10 5V2h4v3M12 8v8',
 file:'M14 2H6a2 2 0 0 0-2 2v16q0 2 2 2h12q2 0 2-2V8Zm0 0v6h6M8 12h8M8 16h6',
 pin:'M19.5 10a7.5 7.5 0 1 0-15 0c0 5 7.5 12 7.5 12s7.5-7 7.5-12ZM15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0',
 calendar:'M5 5h14q2 0 2 2v12q0 2-2 2H5q-2 0-2-2V7q0-2 2-2ZM7 3v4M17 3v4M3 10h18',
 globe:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0 M2 12h20M12 2q-10 10 0 20 10-10 0-20Z',
 compare:'M3 4h7v16H3zM14 4h7v16h-7z',
 check:'M4 12l5 5L20 6',down:'M6 9l6 6 6-6',pause:'M9 6v12M15 6v12',play:'M7 4v16l12-8z',
 chart:'M4 21v-7h3v7zM11 21V9h3v12zM18 21V3h3v18z',
 copy:'M9 9h12v12H9zM5 15H3V3h12v2',
 print:'M6 9V3h12v6M6 17H2V9h20v8h-4M6 14h12v7H6ZM18 11h1',
 alert:'M10 4q2-3 4 0l8 14q1 3-2 3H4q-3 0-2-3ZM12 9v5M12 17v.3',
 layers:'M2 7l10-5 10 5-10 5zM2 12l10 5 10-5M2 17l10 5 10-5',
 wave:'M2 6q2 2 5 0 2.5-2 5 0t5 0q3-2 5 0M2 12q2 2 5 0 2.5-2 5 0t5 0q3-2 5 0M2 18q2 2 5 0 2.5-2 5 0t5 0q3-2 5 0'
}
function icon(k,s=20){return `<svg aria-hidden="true" width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${k==='pause'?3:1.8}" stroke-linecap="round" stroke-linejoin="round"><path d="${paths[k]}"/></svg>`}
const $=q=>document.querySelector(q),$$=q=>[...document.querySelectorAll(q)];
const html=t=>String(t??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'",'&#39;');
const tempMemory=new Map();function getLocal(k,d){if(tempMemory.has(k))return tempMemory.get(k);try{return JSON.parse(localStorage.getItem('atlas-'+k))??d}catch{return d}}
function putLocal(k,v){try{localStorage.setItem('atlas-'+k,JSON.stringify(v));tempMemory.delete(k)}catch{tempMemory.set(k,v);toast('浏览器未允许储存，记录仅在本次访问中有效')}}
const main=$('main'),dialog=$('#dialog'),mast=$('#mast');
const nav={home:'首页',shenzhen:'深圳专题',guide:'实用问答',laws:'法律法规',cases:'事故复盘',courts:'海事裁判',glossary:'海事词典',learn:'安全课堂'};
const titles={...nav,trip:'客船出行',outings:'休闲出海',help:'水上遇险求助',weather:'海区天气',warnings:'航行通告',tour:'乘船安全图解',risk:'风险指南',stats:'数据分析',sim:'两船相遇演示',search:'全站检索',saved:'我的收藏',about:'关于知识库',compare:'案例对比',history:'阅读记录',notes:'研读笔记',offline:'离线阅读'};
const guides=readerData.qa.map(c=>({...c,kind:'answer',title:c.question,summary:c.answer,category:c.group}));
const courts=readerData.courts.map(c=>({...c,kind:'ruling',summary:c.facts}));
const terms=readerData.terms.map(({name,abbr,...c})=>({...c,abbr,kind:'term',short:name,title:name+(abbr?'（'+abbr+'）':''),summary:c.definition,category:abbr?'中英对照':'中文术语'}))
const catalog=[...guides,...laws,...cases,...courts,...terms,...training],lookup=id=>catalog.find(c=>c.id===id);
const entryTypes={answer:'公众问答',ruling:'海事裁判',term:'海事词典'};


const arrayData=k=>{const v=getLocal(k,[]);return Array.isArray(v)?v:[]}
const saved=new Set(arrayData('saved').filter(lookup)),historyIds=new Set(arrayData('history').filter(lookup).slice(-80)),compare=new Set(arrayData('comparison').filter(id=>lookup(id)?.date).slice(0,3)),answered=getLocal('answered',{}),checked=new Set(arrayData('checked'));
let page,params,dispose,toastTimer,night=getLocal('night',false),feature=0;
const hot=['深圳水域','休闲船舶','船员欠薪','深圳儿童免票','船员记分'];
const section=(i,n,more='',link='')=>`<div class="section"><h2>${icon(i,26)}${n}</h2>${more?`<a class="more" href="#/${link}">${more}</a>`:''}</div>`
const brand=`<a href="#/home" class="brand" aria-label="深圳海事知识库首页"><img src="mark.svg" width="43" height="43" alt=""><span>海事知识库</span></a>`
const ext=(u,t,cl='')=>`<a target="_blank" rel="noopener noreferrer" class="${cl}" href="${html(u)}">${t}</a>`
function toast(t){let n=$('#toast');n.textContent=t;n.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>n.classList.remove('show'),2300)}
function theme(){document.body.classList.toggle('night',night);const t=$('#theme');t.setAttribute('aria-label',t.title=night?'切换浅色':'切换深色');t.innerHTML=icon(night?'sun':'moon',21)}

// Navigation state is per history entry. No saved URLs, queries or coordinates leave this tab.
const readerViews={law:'laws',case:'cases',exercise:'learn',answer:'guide',term:'glossary',ruling:'courts'}
const visits=new Map()
let currentVisit, returnPosition, visitNumber=0, audience=0, scrollJob=0
const mobileReady=typeof document.createElement==='function'&&typeof window.matchMedia==='function'
const compact=mobileReady&&window.matchMedia('(max-width: 920px)')

// Distinguish a sailing enquiry, a fare question, a recreational trip and an incident search.
// The route names are coverage of this guide, never an assertion of current service.
const terminals=[
 {id:'shekou',label:'蛇口邮轮母港',phone:'0755-26691213',source:'ask-shekou-sailing',
  stops:[
   ['macau','澳门氹仔、外港','ask-shekou-crossing'],
   ['hk','香港上环','ask-shekou-crossing'],
   ['hkair','香港国际机场','ask-shekou-crossing'],
   ['zhuhai','珠海九洲港、横琴','ask-shekou-child'],
   ['islands','桂山岛、东澳岛、外伶仃岛','ask-shekou-child']]},
 {id:'airport',label:'深圳机场码头',phone:'0755-23456789',source:'ask-airport-sailing',
  stops:[
   ['macau','澳门氹仔','ask-airport-macao'],
   ['islands','桂山岛、东澳岛','ask-airport-child'],
   ['zhuhai','九洲港、横琴',null]]}
]
const tripsKey=(from='',to='',task='sail')=>{
 const qs=new URLSearchParams()
 if(task==='child')qs.set('task','child')
 if(from)qs.set('from',from)
 if(to)qs.set('to',to)
 return '#/trip'+(qs.toString()?'?'+qs:'')
}
function tripCardInfo(t){
 const sk=/蛇口/.test(t),air=/深圳(?:宝安国际|宝安)?机场|宝安机场|福永|机场客运码头|机场码头/.test(t.replace(/香港(?:国际)?机场(?:客运)?码头/g,''))
 const hkair=/香港(?:国际)?机场|海天/.test(t)
 const origin=sk&&air?'':sk?'shekou':air?'airport':''
 const loc=/澳门|氹仔|澳門|外港/.test(t)?'macau':hkair?'hkair':/香港|上环/.test(t)?'hk':/东澳|桂山|外伶仃/.test(t)?'islands':/九[洲州]港|横琴/.test(t)?'zhuhai':''
 const dest=loc==='hk'&&sk&&!/上环/.test(t)?'':loc==='macau'&&air&&/外港/.test(t)?'other':loc
 const known=terminals.find(p=>p.id===origin)
 const stop=known?.stops.find(s=>s[0]===dest)
 const outside=!!(known&&dest&&!stop||air&&/外伶仃/.test(t))||/中山|万山岛|海陵岛|琼州|武汉|海口|北海|涠洲|湛江|厦门|鼓浪屿|大连|上海|海南|山东|舟山|珠海机场|广州|中港城/.test(t)
 const reverse=/(?:香港|澳门|氹仔|珠海|九洲港|横琴|桂山岛|东澳岛).{0,5}(?:回|去|到|至|往)(?:深圳|蛇口|福永|宝安|澳门|香港)|返程|回程/.test(t)
 if(/琼州|武汉|海口|北海|涠洲|湛江|厦门|鼓浪屿|大连|上海|海南|山东|舟山/.test(t))return
 if(/^(?:在|来)?深圳(?:坐船|乘船|坐客船)[?]?$/.test(t))return {general:true}
 if(!/(?:去|往|到)(?:澳门|氹仔|香港|珠海).{0,5}(?:小孩|儿童|宝宝|婴儿|孩子)|深圳.{0,4}(?:儿童|孩子|小孩|婴儿|小童|宝宝)|深圳.{0,5}(?:澳门|香港|珠海|东澳|桂山|氹仔)|坐船|乘船|客运船|船班|班船|船期|客船|船票|客轮|渡轮|码头|轮渡|停航|航线|船开|开船|蛇口|福永|儿童票|小孩.{0,3}票|(?:深圳|宝安)机场.{0,5}(?:澳门|香港|珠海|东澳|桂山|氹仔)|出海|海钓/.test(t))return
 if(/事故|调查报告|判决|船员|海员|劳务|工资|欠薪|第.{0,5}条|条例|办法|公约|规定|通告|警告|危[险化]|申报|游艇|避碰|救生衣|丢失|遗失|补票|丢了|身份证|护照|宠物|行李|充电宝|退票|退钱|退款|船票改签|船票报销/.test(t))return
 if(/投诉|反映服务|服务质量|举报客运/.test(t)&&!/船上投诉|海钓|举报违法/.test(t))return {feedback:true}
 if(/海钓|观光|休闲船|约船|拼船|包船/.test(t)&&/出发前|能不能出海|能出海吗|注意什么|安全吗|要问什么|怎么确认|准备什么/.test(t)&&!/夜|晚|风|雾|距离|几人|超载|航区|禁航|法律|事故|报告/.test(t))return {leisure:true}
 if(/休闲|约船|包船|观光|拼船|海钓|垂钓|渔船|快艇|夜游|帆船|码头作业|集装箱/.test(t))return
 const ticket=/儿童|孩[子童]|小孩|小朋友|婴[儿幼]|宝宝|小童|娃|免票|几岁|[0-9一二三四五六七八九十]岁|身高/.test(t)&&/票|要钱|花钱|免费|半价|收费|付钱/.test(t)
 const departure=/班次|客轮.{0,4}开|开船|船开|船还开|能开|船[走有]|船还走|船还发|船班|班船|船期|停船|停航|复航|开航|船票|船时刻|时刻表|开不开|有船|还有没有船|怎么坐船|几[点时]开|船.{0,3}取消|从哪买票|船.{0,4}到[澳香珠]|(?:去|到|往|至)(?:澳门|香港|珠海|东澳|桂山|氹仔)|查航班/.test(t)
 if(!ticket&&!departure){
    if(/(?:澳门|香港|氹仔|珠海|东澳|桂山).{0,5}(?:回|去|到|至|往)(?:蛇口|深圳|福永|机场码头)/.test(t))return {task:'sail',from:'',to:'other',uncertain:true}
    if(/^(?:深圳)?(?:明天|今天|后天|现在|周末)?(?:能不能|可以|能|还能|适合|可不可以)出海[吗呢?？!！]*$/.test(t))return {general:true}
    return
 }
 if(/停航|复航/.test(t)&&!/深圳|码头|蛇口|福永|客船|坐船|乘船|航线|客轮|船票|渡轮|船班|班船/.test(t))return
 if(!origin&&!/深圳|机场|澳门|香港|珠海|客船|坐船|乘船|班船|船班|轮渡|船票|码头|渡船|儿童票|船期/.test(t))return
 return {task:ticket?'child':'sail',from:origin,to:outside||reverse?'other':stop?.[0]||(!origin&&loc==='macau'&&!/外港/.test(t)?'macau':''),uncertain:outside||reverse,stop}
}
function readerIntent(q){
 const t=clean(q)
 if(!t||urgentQuery(t)||navigationTopic(t)!==undefined||/海事法院|案号|投诉船员/.test(t))return
 // Generic transport phrases need a maritime context before they can imply any voyage.
 if(/高铁|动车|火车|地铁|飞机票|公交|机票|巴士|长途汽车/.test(t)&&/小孩|儿童|免费|免票|退票|停航|船票/.test(t)&&!/客船|船班|轮渡|船票|乘船|坐船|码头|客轮|渡轮/.test(t))return {ids:[]}
 if(/^(?:深圳)?(?:宝安)?(?:国际)?机场(?:的)?(?:儿童|小孩|婴儿)(?:票|免票|要买票)|^火车票/.test(t)&&!/船|码头|港口/.test(t))return {ids:[]}
 if(!/条例|办法|第.+条|规定|案例|事故|法院|律师|判决|法典/.test(t)){
   if(/退票|退款|改签|退钱|退船票/.test(t)&&/蛇口|福永|深圳机场码头|船票|乘船|坐船|客船|渡轮|船班/.test(t)&&!/上海|湛江|琼州|厦门|武汉|海口|海南|舟山|北海|山东|大连/.test(t))return {ids:['ask-ticket-change','ask-passenger-feedback']}
   if(/非法载客|违规载客|超载/.test(t)&&/举报|投诉|向谁反映/.test(t)&&!/货车|巴士|出租车|汽车/.test(t))return {ids:['ask-passenger-feedback','ask-sz-boarding','ask-sz-capacity']}
   if(/深圳东部|大鹏|休闲船|海钓/.test(t)&&/多少级风|几级风|起雾|雾大|能见度|刮风/.test(t)&&!/蛇口|机场码头|轮渡|班船|客船/.test(t))return {ids:['ask-sz-weather','sz-east'],href:'#/outings',general:true,label:'休闲船出海前核对航区和天气'}
   if(/^(?:明天|今天|后天|现在|周末)?(?:有|刮|遇到)?台风(?:还)?(?:能不能|能|可以|适合)出海[吗呢?]*$/.test(t))return {general:true,ids:['ask-sz-weather','ask-shekou-sailing','ask-airport-sailing'],href:'#/answer/ask-sz-type',label:'先区分客运班轮与休闲船，再查限制'}
 }

 // A source facet must never substitute foreign or unrelated incidents for local reports.
 if(/^(?:查询|查找|查看|查|有没有)?深圳(?:海事局?|海事局发布的|海事局发布|市|辖区|水域|港)?(?:水上交通|海上交通|水上|海上|海事|船舶)?(?:碰撞|相撞|倾覆|翻扣|火灾爆炸|火灾|人员伤亡|沉没|风灾)?(?:事故|案例|事故案例|典型案例|事故复盘|事故调查报告|事故报告|调查报告)(?:有哪些|在哪看|有哪些[？?])?[？?]?$/.test(t)){
    const type=/碰撞|相撞/.test(t)?'碰撞':/倾覆|翻扣/.test(t)?'倾覆':/火灾/.test(t)?'火灾爆炸':['人员伤亡','沉没','风灾'].find(v=>t.includes(v))
    const all=cases.filter(c=>c.sz&&(!type||c.type===type)).sort((a,b)=>b.date.localeCompare(a.date))
    return {reports:true,ids:all.map(c=>c.id),href:'#/cases?sz=1'+(type?'&f='+encodeURIComponent(type):''),label:`深圳海事局${type||'事故'}调查报告（本站收录 ${all.length} 起）`}
 }
 const a=tripCardInfo(t)
 if(!a)return
 if(a.feedback)return {ids:['ask-passenger-feedback'],feedback:true}
 if(a.leisure)return {general:true,ids:['ask-sz-fishing','ask-sz-weather','ask-sz-boarding'],href:'#/outings',label:'约船出海前，问清三件事'}
 if(a.general)return {general:true,ids:['ask-sz-weather','ask-shekou-sailing','ask-airport-sailing'],href:'#/answer/ask-sz-type',label:'先分清是客运班轮还是休闲船'}
 const terminal=terminals.find(p=>p.id===a.from)
 const label=a.uncertain?'此行程未收录，查看核实方式':!a.from?a.to==='macau'?'去澳门，先选出发码头':'先选出发码头':a.to?terminal.label+'到'+a.stop[1]:terminal.label+'出发，选择目的地'
 const ids=a.uncertain?[]:a.to==='zhuhai'&&a.from==='airport'?['ask-airport-sailing']:a.task==='child'?(a.stop?[a.stop[2]]:undefined):
   terminal?[terminal.source]:['ask-shekou-sailing','ask-airport-sailing']
 return {...a,ids,label,href:tripsKey(a.from,a.to,a.task)}
}
function intentLink(info,wide){
 const tag=info.reports?'查报告':info.general?'出海前':info.task==='child'?'儿童票':'查船班'
 return `<a class="${wide?'alarm serviceHit':'match'} guidedMatch" href="${html(info.href)}"><span class="tag">${tag}</span><span>${html(info.label)}</span>${icon('next',17)}</a>`
}
function servicePhone(number,title){
 return `<a class="portCall" href="tel:${number.replace(/[^0-9]/g,'')}">${title} ${number}</a>`
}
function sailingResult(port,stop,task,unknown){
 const shekou=port?.id==='shekou'
 const source=port&&lookup(port.source)
 const contact=port&&!unknown?servicePhone(port.phone,shekou?'蛇口渡轮客服':'机场码头咨询'):''
 const ride=!unknown&&stop&&stop[2]?lookup(stop[2]):null
 const special=stop?.[0]==='hkair'
 const island=!shekou&&stop?.[0]==='islands'
 const domestic=shekou&&['zhuhai','islands'].includes(stop?.[0])
 const suspended=!shekou&&stop?.[0]==='zhuhai'
 let title,copy,info='',sources='',link=''
 if(unknown){
   title='这段行程尚未核实'
   copy='先核对订单上的出发港、到达港和承运人，再向售票方查当日安排。返程请查实际出发港的通知。'
   info='此处只整理了部分从深圳出发的客运航线。未收录的行程不能根据其他航线判断开航或票价。'
   sources=`<a href="#/answer/ask-passenger-feedback">深圳客运服务咨询与投诉</a>`
 }else if(suspended){
   title='先确认有没有复航'
   copy='深圳机场官网列出两则停航通知，九洲港线自 2024 年 8 月 5 日起，横琴线自 2026 年 4 月 11 日起。请向机场码头核实最新安排。'
   info='打开官网，切换至“客船”，向下找“珠海九洲港航线”或“珠海横琴（长隆）航线”。两条海岛航线的时刻和票价不适用。'
   sources=ext(source.extra[1],'查看机场官网停航通知','portPrimary')
 }else if(task==='child'){
   title=special?'转机先核对机场线要求':domestic?'先核对免费票的年龄和身高条件':island?'带孩子到柜台办票':'婴儿也要办理船票'
   copy=special?'去香港国际机场转机，免费乘船的婴儿也须实名购票。购票信息须与实际出境证件一致。请在预订前查看机场线的转机条件和登船手续。':ride.answer.replace(/^要办票。/,'').replace('香港国际机场线另有转机要求。','')
   info=special?'请按机场线查转机资格和办理时间，香港上环的购票条件不能直接套用。':island?'在机场官网“珠海”页，切换到“客船”，看对应岛屿的票价表下方注 2、3。':domestic?'可在线添加免费儿童票，每位成人最多两张。两份原文对年龄和身高界限的表述有差异，临界情况请先问码头。':shekou?'在母港乘船须知选择对应航线。每名成人每次限订一张免费儿童票。':'机场官网票价表只列儿童经济位，豪华位和贵宾厢无儿童票。'
   sources=ext(special?ride.extra[1]:ride.url,special?'查香港机场线出行提醒':shekou?'查母港乘船须知':'查机场官网票价表','portPrimary')
   if(domestic)sources+=ext(ride.backup[1],'交通运输部优待规定')
   link=`<a class="moreTrip" href="${path(ride)}">${special?'对照香港机场线与上环线的要求':'阅读完整问答与依据'} ${icon('next',16)}</a>`
 }else{
   title='如何核实当日船班'
   copy=shekou?'在“招商蛇口邮轮母港”公众号购票页或母港官网，选择出发港、到达港和乘船日期。已有船票，请再对照订单和当班通知。':island?'打开深圳机场官网“珠海”页，先点“长途客运巴士”旁的“客船”，再选择岛屿。时刻表下方有按星期和节假日区分的备注。':'在深圳机场官网查看“深圳机场码头出发”一列，并核对带星号班次的开行日期。临行前在“深圳机场客运码头”公众号核实当日动态。'
   info=shekou?(special?'香港国际机场线另有转机条件，请同时看机场线出行提醒。':stop[0]==='macau'?'澳门有氹仔和外港两个到达码头，请按船票选对。':stop[0]==='hk'?'上环与香港国际机场对应不同的航线。':'请按所选日期核对目的港。'):(island?'临行前再到“深圳机场客运码头”公众号查船班动态。':'请核对船票上的目的港。如果是澳门外港，不能套用这张时刻表。')
   sources=ext(shekou?source.extra[1]:island?source.extra[1]:source.url,shekou?'去蛇口母港查船班':island?'去机场官网，选“客船”':'查机场官网船班表','portPrimary')
   if(special)sources+=ext(ride.extra[1],'香港机场线出行提醒')
   link=`<a class="moreTrip" href="${path(source)}">查看码头查询说明与来源 ${icon('next',16)}</a>`
 }
 return `<article class="tripAnswer" aria-labelledby="tripHeading"><div class="itinerary">${icon('ship',21)}${unknown?'其他行程':port.label+'　→　'+stop[1]}</div>
 <h2 id="tripHeading">${title}</h2><p>${html(copy)}</p><p class="tripClue">${html(info)}</p>
 <div class="terminalLinks">${sources}${contact}</div>${link}</article>`
}
function tripPage(){
 const task=params.get('task')==='child'?'child':'sail'
 const port=terminals.find(p=>p.id===params.get('from'))
 const to=params.get('to')
 const stop=port?.stops.find(s=>s[0]===to)
 const pending=!port&&to==='macau'&&!params.has('from')
 const other=!!(to&&!stop&&!pending||params.has('from')&&!port)
 const tab=(k,name)=>`<a href="${html(tripsKey(port?.id,other?'other':pending?to:stop?.[0],k))}" ${task===k?'aria-current="page"':''}>${name}</a>`
 const link=(url,label,on,ic)=>`<a href="${html(url)}" ${on?'aria-current="step"':''}>${ic?icon(ic,20):''}<span>${label}</span>${icon(on?'check':'next',17)}</a>`
 const choice=`<section class="tripChoice"><h2>${pending?'去澳门，':''}从哪里出发？</h2><div class="portList">${terminals.map(p=>link(tripsKey(p.id,pending?to:'',task),p.label,p===port,'pin')).join('')}</div>
 ${port?`<h2>要去哪里？</h2><div class="stopList">${port.stops.map(s=>link(tripsKey(port.id,s[0],task),s[1],s===stop)).join('')}</div>`:''}
 <a class="unknownRoute" href="${html(tripsKey(port?.id,'other',task))}">其他行程或返程 ${icon('next',16)}</a></section>`
 const answer=other||stop?sailingResult(port,stop,task,other):`<section class="tripHint">${icon('ship',37)}<h2>${port?'请按票面选择目的地':'先看船票或订单上的出发码头'}</h2><p>${task==='child'?'即使目的地相同，购票条件也可能不同。先找到对应航线，再看年龄、身高和座位要求。':'蛇口和机场码头都有前往澳门的客船。请核对出发港、日期和具体班次，天气预报不能确认某一班船是否开航。'}</p></section>`
 main.innerHTML=`<div class="wrap interior voyage"><div class="tripHead"><div><h1>从深圳坐客船</h1><p>${task==='child'?'按航线查儿童票。以承运人当前票务说明为准。':'本站提供查询渠道，不显示实时班次。'}</p></div><nav aria-label="查询事项">${tab('sail','查船班')}${tab('child','儿童票')}</nav></div>
 <div class="tripGrid ${stop||other?'hasResult':''}">${choice}${answer}${stop||other?`<a class="pickAnother" href="${html(tripsKey('','',task))}">${icon('back',17)} 重新选择行程</a>`:''}</div>
 <div class="moreRoutes"><a href="#/answer/ask-ticket-change">退票与改签</a><a href="#/answer/ask-passenger-feedback">服务咨询与投诉</a><a href="#/outings">约船出海看什么？</a><a href="#/help">水上遇险求助</a></div></div>`
 document.title=(stop?port.label+'到'+stop[1]+' · ':'')+(task==='child'?'儿童票':'查船班')+' · 深圳海事知识库'
}
function readerBridge(c){
 if(c.id==='ask-sz-type')return '<div class="terminalLinks"><a href="#/trip">坐客船，按航线查船班</a><a href="#/outings">约船海钓或观光，出发前问什么</a></div>'
 const group=childTickets.some(([id])=>id===c.id)||['ask-shekou-sailing','ask-airport-sailing','ask-storm'].includes(c.id)
 if(c.id==='ask-ticket-change')return `<div class="terminalLinks">${ext(c.url,'按航线查母港退改须知') }${servicePhone(terminals[0].phone,'蛇口渡轮客服')}${servicePhone(terminals[1].phone,'机场码头咨询')}</div>`
 if(c.id==='ask-passenger-feedback')return `<div class="terminalLinks">${servicePhone('0755-12345','深圳交通咨询')}${ext(c.url,'查看市交通运输局公布的联系方式')}<a href="#/help">正在水上遇险？查看求助方式</a></div>`
 if(group)return `<a class="tripBridge" href="${tripsKey('','',childTickets.some(([id])=>id===c.id)?'child':'sail')}">${icon('ship',21)} 按出发码头和目的地重新查找 ${icon('next',17)}</a>`
 if(['ask-sz-night','ask-sz-weather','ask-sz-boarding'].includes(c.id))return '<a href="#/outings" class="tripBridge">约船出海前，问清三件事 '+icon('next',17)+'</a>'
 if(c.id==='ask-sz-fishing')return `<aside class="fieldLink"><h2>海钓时起风，返航要考虑什么？</h2><p>读大鹏大水坑快艇翻扣事故，看看风浪变化后，返航途中发生了什么。个案只说明当时的经过，出海条件请核对现行规定。</p><a href="#/case/sz-shunda-2024">查事故经过与大亚湾海事局调查报告 ${icon('next',16)}</a><a href="#/outings">查看出发前的三个问题 ${icon('next',16)}</a></aside>`
 return ''
}


const pairedWater='#/compare?ids=sz-dashuikeng-2023,sz-shunda-2024'
function outings(){
 const checks=[
  ['这条船能载客吗？','请船家出示准予载客的船舶检验证书，核对这条船的载客人数和航行条件。无法确认，先别上船。',[['ask-sz-boarding','查载客资格'],['ask-sz-capacity','查人数限制']]],
  ['去哪里，几点回来？','问清停泊点和返航时间，核对船舶证书允许的航行时段。深圳东部的休闲船在晚上 8 点至次日早上 6 点不得载客出海。',[['ask-sz-fishing','查海钓提醒'],['ask-sz-night','查夜航限制']]],
  ['回程起风怎么办？','把去程、返程的天气都查一遍。问清遇到风浪或大雾怎样调整行程、靠哪里、如何联络岸上。预报不能代替船舶自身的抗风等级和航区限制。',[['ask-sz-weather','查风力和能见度限制'],['#/weather','看海区天气']]]
 ]
 const jump=([key,text])=>`<a href="${key.startsWith('#')?key:path(lookup(key))}">${text}${icon('next',14)}</a>`
 const report=(id,name,note)=>{
  const c=lookup(id)
  return `<a class="nearCase" href="${path(c)}"><time datetime="${c.date}">${c.date.replaceAll('-','.')}</time><h3>${name}</h3><p>${note}</p><span>查经过和调查原文 ${icon('next',15)}</span></a>`
 }
 main.innerHTML=`<div class="wrap interior voyage outing"><div class="tripHead"><div><h1>约船出海前，问清三件事</h1><p>供在深圳约船海钓、观光的乘客查阅</p></div><a class="switchTrip" href="#/trip">坐客船？按航线查船班 ${icon('next',16)}</a></div>
 <div class="outingColumns"><section class="beforeTrip" aria-label="出发前核对">
 ${checks.map(([q,description,links],i)=>`<div class="pointToCheck"><span aria-hidden="true">${i+1}</span><div><h2>${q}</h2><p>${description}</p><div class="checkLinks">${links.map(jump).join('')}</div></div></div>`).join('')}
 </section>
 <section class="pairReports"><div class="reportTop"><span>${icon('layers',18)} 深圳海事局调查报告</span><h2>大鹏大水坑的两次返航</h2><p>一次要看航行时段，一次要看风浪变化。</p></div>
 ${report('sz-dashuikeng-2023','夜钓返航时，两船相撞','一艘船正返航，另一艘准备下锚。调查发现，两艘船都限于白天航行。')}
 ${report('sz-shunda-2024','起风后返航，快艇翻扣','两个大浪先后涌入船舱。落水后，手机信号差又让对外求助变得困难。')}
 <a class="readPair" href="${pairedWater}">${icon('compare',18)} 对照两份报告的经过与教训</a>
 <p class="caseNote">个案记录当时的情形。今天出海请另查现行规定和临时通告。</p></section></div>
 <div class="moreRoutes"><a href="#/answer/ask-sz-type">如何区分客船与休闲船？</a><a href="#/warnings">查深圳航行通告</a><a href="#/help">水上遇险求助</a></div></div>`
}

const stepsByReader=[
 ['乘船出行',[
  ['#/trip','这班船开不开？按码头查船班'],
  ['#/trip?task=child','带孩子坐船，怎么买票？'],
  ['ask-passenger-feedback','客运服务有问题，向谁反映？']]],
 ['休闲出海',[
  ['#/outings','约船海钓，出发前先问什么？'],
  ['ask-sz-boarding','码头有人招呼拼船，能上船吗？'],
  ['ask-sz-weather','深圳东部起雾、刮风，还能出海吗？']]],
 ['船员办事',[
  ['ask-sz-crew-pay','船公司欠薪，在深圳找谁帮忙？'],
  ['ask-crew-changes','2027 年起，记分办法改了什么？'],
  ['ask-vessel-service','开航前的几项手续能一起办吗？']]],
 ['事故查证',[
  ['#/cases?sz=1','查看深圳海事局发布的调查报告'],
  ['#/cases?sz=1&f=碰撞','只看深圳海事发布的碰撞事故'],
  ['#/compare?ids=sz-dashuikeng-2023,sz-shunda-2024','对读大鹏大水坑的两起海钓事故']]]
]
function topicRows(){
 return stepsByReader[audience][1].map(([id,label])=>`<a href="${html(id.startsWith('#')?id:path(lookup(id)))}"><span>${label}</span>${icon('next',18)}</a>`).join('')
}
function readerShelf(){
 return `<section class="readerShelf" aria-label="按场景查问题">
 <div class="audience" role="group" aria-label="选择使用场景">${stepsByReader.map(([n],i)=>`<button type="button" data-audience="${i}" aria-pressed="${i===audience}" aria-controls="scenario">${n}</button>`).join('')}</div>
 <div class="topicRows" id="scenario" aria-live="polite">${topicRows()}</div></section>`
}
function visitPage(){
 if(!mobileReady)return
 const id=history.state?.atlasVisit
 let entry=id&&visits.get(id)
 if(entry&&entry!==currentVisit){
   currentVisit=entry;returnPosition=entry.offset
   if(entry.audience!==undefined)audience=entry.audience
   return
 }
 returnPosition=null
 if(entry)return
 entry={key:++visitNumber,offset:0,previous:currentVisit?.key}
 visits.set(entry.key,entry)
 if(visits.size>100)visits.delete(visits.keys().next().value)
 currentVisit=entry
 try{history.replaceState({...history.state,atlasVisit:entry.key},'')}catch{}
}
function navBack(){
 const prev=visits.get(currentVisit?.previous)
 if(prev)history.back()
 else go('#/'+(readerViews[page]||'home'))
}
function dock(record){
 if(!mobileReady)return
 const el=$('#pocket')
 if(!el)return
 const btn=(cmd,i,n,attrs='')=>`<button data-action="${cmd}" ${attrs}>${icon(i,22)}<span>${n}</span></button>`
 const active=({trip:'guide',outings:'guide',compare:'cases',stats:'cases',history:'saved',notes:'saved',tour:'guide'})[page]||page
 const on=record&&saved.has(record.id)
 document.body.classList.toggle('reading',!!record)
 el.setAttribute('aria-label',record?'阅读工具':'快捷导航')
 el.innerHTML=record?`<div class="readProgress" aria-hidden="true"></div>${btn('back','back','返回')}${btn('contents','toc','目录','aria-haspopup="dialog"')}${btn('font','font','字号','aria-haspopup="dialog"')}${btn('bookmarkHere','bookmark',on?'已收藏':'收藏',`aria-pressed="${!!on}"`)}${btn('share','share','分享')}`:
 [['home','home','首页'],['guide','chat','问答'],['laws','book','法规'],['cases','ship','案例'],['saved','bookmark','收藏']].map(([key,i,n])=>`<a href="#/${key}" ${active===key?'aria-current="page"':''}>${icon(i,22)}<span>${n}</span></a>`).join('')
 if(record)applyType()
}
function noteScroll(){
 const y=window.scrollY
 if(currentVisit)currentVisit.offset=y
 if(scrollJob||!compact.matches)return
 scrollJob=requestAnimationFrame(()=>{
  scrollJob=0
  const progress=$('.readProgress'),text=$('article.text')
  if(progress&&text){
    const end=text.getBoundingClientRect().bottom+window.scrollY-window.innerHeight+80
    progress.style.transform='scaleX('+Math.max(0,Math.min(1,window.scrollY/Math.max(1,end)))+')'
  }
  document.body.classList.toggle('pastTop',window.scrollY>Math.max(540,window.innerHeight))
 })
}
function showSheet(title,body,kind){
 dialog.className='sheet '+kind
 dialog.innerHTML=`<div class="qTop"><h2 id="dialogtitle">${title}</h2><button data-action="close" aria-label="关闭">${icon('close',23)}</button></div>${body}`
 dialog.showModal()
 dialog.scrollTop=0
}
function filterSummary(){
 const labels=$$('.listTop [data-origin][aria-pressed="true"],.listTop [data-filter][aria-pressed="true"]').filter(e=>e.dataset.origin||e.dataset.filter).map(e=>e.textContent)
 for(const s of $$('.sort select'))if(s.value)labels.push(s.value)
 return labels
}
function syncFilters(){
 if(!mobileReady)return
 const a=$('#filterLabel')
 if(!a)return
 const labels=filterSummary()
 const bits=labels.map(html).join(' · ')
 a.innerHTML=bits?`<button data-action="clearFilters" aria-label="清除筛选，保留关键词">${bits}${icon('close',16)}</button>`:''
 $('#filterBtn').setAttribute('aria-pressed',String(!!labels.length))
}
function filters(){
 const section=(selector,key,title)=>{const options=$$(selector)
  return options.length?`<fieldset><legend>${title}</legend><div class="choices">${options.map(el=>`<label><input type="radio" name="${key}" value="${html(el.dataset.filter||el.dataset.origin||'')}" ${el.getAttribute('aria-pressed')==='true'?'checked':''}><span>${html(el.textContent)}</span></label>`).join('')}</div></fieldset>`:''
 }
 const selects=$$('.sort select').map(el=>`<label class="selectLine">${el.id==='area'?'事发水域':'排序方式'}<select name="${el.id}">${[...el.options].map(o=>`<option value="${html(o.value)}" ${o.selected?'selected':''}>${html(o.textContent)}</option>`).join('')}</select></label>`).join('')
 showSheet(page==='cases'?'筛选与排序':'筛选资料',`<form id="filterPanel"><div class="sheetBody">${section('.listTop [data-origin]','by','按来源查找')}${section('.listTop [data-filter]','f','资料分类')}${selects}
 ${$('#szOnly')?`<label class="localPick"><input type="checkbox" name="sz" value="1" ${$('#szOnly').getAttribute('aria-pressed')==='true'?'checked':''}>只看深圳海事</label>`:''}
 </div><div class="sheetActions"><button type="button" data-action="clearFilters">重置筛选</button><button type="submit" class="primary">查看结果</button></div></form>`,'filters')
 $('#filterPanel').onsubmit=e=>{
  e.preventDefault()
  applyFilters(new FormData(e.currentTarget))
 }
}
function applyFilters(data){
 const next=new URLSearchParams(params)
 for(const field of ['sz','by','f','sort','area']){
   const val=data?.get(field)
   if(val)next.set(field,val);else next.delete(field)
 }
 if(dialog.open)dialog.close()
 const dest='#/'+page+(next.size?'?'+next:'')
 if(dest===location.hash){window.scrollTo(0,0);return}
 go(dest)
}
function contents(){
 const nodes=$$('article.text h1, article.text h2, .cycleCase, .provisions>section, .timeline>section, article.text .scopeText, article.text .notes, .rail .source, .rail .related')
 const label=node=>{
  if(node.matches('h1'))return '回到篇首'
  if(node.matches('.cycleCase'))return node.querySelector('.cycleMark').textContent+' · '+node.querySelector('b').textContent
  if(node.matches('.scopeText'))return node.querySelector('.under')?'资料来源与适用范围':'适用范围'
  if(node.matches('.source'))return node.querySelector('h3').textContent
  if(node.matches('.related'))return node.querySelector('h3').textContent
  if(node.matches('.notes'))return '我的研读笔记'
  if(node.matches('section'))return node.querySelector('h3').lastChild.textContent
  return node.textContent
 }
 const active=nodes.reduce((k,node,i)=>node.getBoundingClientRect().top<innerHeight*.33?i:k,0)
 showSheet('本篇目录',`<div class="sheetBody tocItems">${nodes.map((node,i)=>`<button type="button" data-jump="${i}" class="${node.matches('section')?'subItem':''}" ${active===i?'aria-current="location"':''}>${html(label(node))}${icon('next',17)}</button>`).join('')}</div>`,'contents')
 const cur=dialog.querySelector('[aria-current]')
 if(cur)cur.scrollIntoView({block:'nearest'})
 for(const b of $$('#dialog [data-jump]'))b.onclick=()=>{
   const target=nodes[Number(b.dataset.jump)]
   dialog.close()
   if(target.matches('.notes,.cycleCase'))target.open=true
   if(target.matches('h1'))window.scrollTo(0,0)
   else target.scrollIntoView({block:'start'})
   target.setAttribute('tabindex','-1');target.focus({preventScroll:true})
 }
}
function applyType(){
 let size=getLocal('textSize',1)
 if(![0,1,2].includes(size))size=1
 document.body.dataset.font=['standard','medium','large'][size]
 return size
}
function fontChooser(){
 const size=applyType()
 showSheet('正文字号',`<div class="sheetBody"><div class="sizes">${['标准','稍大','大字'].map((n,i)=>`<button style="font-size:${16+i*2}px" data-type="${i}" aria-pressed="${size===i}">${n}</button>`).join('')}</div><p>仅保存在当前浏览器，下一篇沿用。</p></div>`,'textSize')
 for(const btn of $$('#dialog [data-type]'))btn.onclick=()=>{
   const anchor=$$('article.text h1, article.text h2, article.text p, article.text h3, article.text li, .rail').find(e=>e.getBoundingClientRect().bottom>12)
   const top=anchor?.getBoundingClientRect().top
   putLocal('textSize',Number(btn.dataset.type));dialog.close();applyType()
   if(anchor&&window.scrollY>20)window.scrollBy(0,anchor.getBoundingClientRect().top-top)
 }
}
function sourcePermalink(c){
 const num=params.get('article')
 return 'https://01lovesyou.github.io/-maritime-knowledge-/'+path(c)+(provision(c,num)>=0?'?article='+num:'')
}
async function shareReading(){
 const c=lookup(main.dataset.record)
 if(!c)return
 const url=sourcePermalink(c)
 if(navigator.share){
   try{await navigator.share({title:c.name||c.title,url});return}
   catch(e){if(e.name==='AbortError')return}
 }
 $('article.text [data-action="copy"]').click()
}
function positionHomeSearch(){
 const box=$('.homeSearch'),vv=window.visualViewport
 if(!box||!vv||vv.scale!==1||!compact.matches||!box.contains(document.activeElement))return
 const pos=box.getBoundingClientRect()
 if(vv.height<600&&(pos.top-vv.offsetTop>70||pos.top<vv.offsetTop))
   window.scrollTo(0,Math.max(0,window.scrollY+pos.top-vv.offsetTop-14))
}
function bindViewport(){
 if(!mobileReady)return
 try{history.scrollRestoration='manual'}catch{}
 window.addEventListener('scroll',noteScroll,{passive:true})
 window.addEventListener('resize',noteScroll,{passive:true})
 const updateKeyboard=()=>{
   const editing=document.activeElement?.matches('input,textarea')&&compact.matches
   document.body.classList.toggle('typing',!!editing)
   const vv=window.visualViewport
   if(vv&&editing&&vv.scale===1){
     document.documentElement.style.setProperty('--viewHeight',vv.height+'px')
     document.documentElement.style.setProperty('--viewTop',vv.offsetTop+'px')
     if(page==='home')requestAnimationFrame(positionHomeSearch)
   }
 }
 document.addEventListener('focusin',updateKeyboard)
 document.addEventListener('focusout',()=>requestAnimationFrame(updateKeyboard))
 if(window.visualViewport){
   visualViewport.addEventListener('resize',updateKeyboard)
   visualViewport.addEventListener('scroll',updateKeyboard)
 }
 dialog.addEventListener('close',()=>{if(!dialog.open)dialog.className=''})
}
bindViewport()


function header(){
 let active=({trip:'guide',outings:'guide',case:'cases',law:'laws',exercise:'learn',compare:'cases',answer:'guide',term:'glossary',ruling:'courts',tour:'guide',sim:'learn',stats:'cases',risk:'learn'})[page]||page;
 mast.innerHTML=`<div class="wrap bar">${brand}${page==='home'?'<span class="mastSign" lang="en">Maritime Atlas</span>':''}<nav id="nav">${Object.entries(nav).map(([k,t])=>`<a ${active===k?'aria-current="page"':''} href="#/${k}">${t}</a>`).join('')}<a class="pocketOnly" href="#/help">遇险求助</a></nav><div class="actions">${page!=='home'?`<button aria-label="搜索" data-action="find">${icon('search')}</button>`:''}<a href="#/saved" class="savedLink" aria-label="我的收藏">${icon('bookmark',19)}<span>我的收藏</span></a><i></i><button id="theme" data-action="theme"></button><button id="menu" aria-label="菜单" aria-expanded="false" aria-controls="nav" data-action="menu">${icon('menu',24)}</button></div></div>`
 theme()
}
function searchBox(q='',hero=false){return `<form class="searchbar ${hero?'large':''}" role="search">${icon('search',23)}<input type="search" name="q" enterkeyhint="search" maxlength="100" placeholder="搜问题、法规、船名…" autocomplete="off" aria-label="检索资料" value="${html(q)}"><kbd>${/Mac/.test(navigator.platform)?'⌘':'Ctrl'} K</kbd><button type="submit">搜索</button></form>`}
function fav(c){let on=saved.has(c.id),s=on?'取消收藏':'收藏';return `<button class="fav" title="${s}" aria-label="${s}${html(c.name||c.title)}" aria-pressed="${on}" data-fav="${c.id}">${icon('bookmark',19)}</button>`}
function path(c){return `#/${c.kind||(c.name?'law':c.sim?'exercise':'case')}/${c.id}`}
function badge(c){
 const status=lawState(c)
 const tone=status?(status==='已施行'?'':'past'):c.name&&c.category.startsWith('国际')?'intl':''
 return `<span class="tag ${tone}"${status?` data-law-state="${html(c.id)}"`:''}>${status||(c.kind?entryTypes[c.kind]:c.sim?'教学情景':c.category||c.type)}</span>`
}

function metadata(c){return `<div class="meta">${icon('calendar',15)}${c.date?.replaceAll('-','.')||'教学情景'}<em></em>${icon('pin',16)}${html(c.area)}</div>`}
function featureCard(id,i){
 const c=lookup(id);
 return `<article class="feature"><a href="${path(c)}"><div class="plate"><div class="photo photo${i}" role="img" aria-label="${html(c.type)}案例情景示意图"></div><span class="photo-label">${c.type}</span></div><div class="caption"><h3>${html(c.id==="sanchi-2018"?"“桑吉”轮与“长峰水晶”轮碰撞燃爆":c.title)}</h3>${metadata(c)}</div></a>${fav(c)}</article>`
}
function featureCards(){return (feature?['ever-given','jinhong198-2025']:['sanchi-2018','eastern-star-2015']).map((id,i)=>featureCard(id,i+feature*2)).join('')}
function smallLaw(c){return `<a class="smallLaw" href="${path(c)}"><span class="smallIcon ${c.category.startsWith('国际')?'intl':''}">${icon(c.category.startsWith('国际')?'globe':'file',21)}</span><div>${html(c.name)}</div>${badge(c)}</a>`}
function jumpLinks(){return hot.map(t=>`<a href="#/search?q=${encodeURIComponent(t)}">${t}</a>`).join('')}
function headingFor(id,label){
 return ({'sz-navigation':'深圳限速图','ask-crew-year':'船员跨年记分','ask-service-move':'业务新入口','ask-crew-changes':'记分新旧对照','ask-sz-inspect':'盐田港安检'})[id]||label
}
function updateLinks(){
 const entries=(readerData.highlights||[]).filter(([id])=>lookup(id))
 if(!entries.length)return ''
 return `<nav class="updateLinks" aria-label="本期更新"><span>${icon('calendar',17)}<span>${html(readerData.updated)}</span>更新</span>${entries.map(([id,label])=>`<a href="${path(lookup(id))}" aria-label="${html(label)}"><span class="longLabel">${html(label)}</span><span class="shortLabel">${html(headingFor(id,label))}</span></a>`).join('')}</nav>`
}
function deferIllustrations(){
 if(!mobileReady||!('IntersectionObserver' in window))return ()=>{}
 const observer=new IntersectionObserver(records=>{
   for(const e of records)if(e.isIntersecting){e.target.classList.remove('later');observer.unobserve(e.target)}
 },{rootMargin:'480px 0px'})
 const el=$('#features')
 if(el){el.classList.add('later');observer.observe(el)}
 return ()=>observer.disconnect()
}
function home(){
 main.innerHTML=`<section class="hero"><div class="water" aria-hidden="true"><img src="ocean.jpg" alt="" fetchpriority="high"><canvas></canvas></div>
 <div class="wrap heroIn"><div class="lead"><div class="en"><b></b>SHENZHEN  ·  MARITIME ATLAS</div><h1>深圳海事知识库</h1>
 <p>查深圳水域规则，读本地事故报告，了解出海安全</p>
 <div class="homeSearch">${searchBox('',true)}<div id="suggest" hidden></div></div><div class="hot"><span>常用搜索</span>${jumpLinks()}</div></div>
 <button id="motion" class="motion"></button></div></section>
 <div class="wrap homeBody">
 ${services()}
 ${readerShelf()}
 ${updateLinks()}
 <div class="split opening">
 <section>${section('ship','乘船安全图解','放大查看','tour')}${graphic()}</section>
 <section>${section('compass','深圳出海问答','全部问答','guide')}${readerQuestions()}</section>
 </div>
 <div class="split second">
 <section>${section('layers','深圳事故复盘','全部报告','shenzhen?f=典型案例')}${szCases()}</section>
 <section>${section('book','深圳水域法规','全部法规','laws')}<div class="lawlines">${['sz-safety','sz-navigation','sz-east','sz-intl','maritime-safety-law'].map(id=>smallLaw(lookup(id))).join('')}</div></section>
 </div>
 ${simTeaser()}
 <section class="otherCases">${section('layers','国内外案例选读','全部事故','cases')}<div id="features">${featureCards()}</div>
 <div class="pages">${[0,1].map(i=>`<button data-slide="${i}" aria-label="第 ${i+1} 组案例" aria-pressed="${feature===i}"></button>`).join('')}<span>情景示意图</span></div></section>
 <section class="judicialBlock">${section('scale','海事裁判','全部裁判','courts')}<div class="judicialList">${courts.slice(0,3).map(c=>`<a href="${path(c)}">${badge(c)}<h3>${html(c.title)}</h3><p>${html(c.facts)}</p><small>${html(c.source)}</small></a>`).join('')}</div></section>
 <section class="topicBlock">${section('wave','安全专题','风险指南','risk')}<div class="topics">${topics.slice(0,4).map((t,i)=>`<a href="#/risk/${i}">${icon(t[0],25)}<div><h3>${t[1]}</h3><p>${t[2]}</p></div></a>`).join('')}</div></section>
 </div>`;
 try{dispose=animateOcean($('.water canvas'),$('#motion'))}catch{$('#motion').hidden=true}
 const stopMedia=deferIllustrations(),stopWater=dispose
 dispose=()=>{stopMedia();stopWater?.()}
 if(currentVisit?.query)$('.large input').value=currentVisit.query
 bindSuggest()
}


const szServices=[
 ['深圳海事局 · 航行警告','https://www.msa.gov.cn/325fdc0892b44313a63ee5c165be98ec/index.jhtml'],
 ['深圳海事局 · 航行通告','https://www.msa.gov.cn/9a9209e87533462e8ca46a13b1709752/index.jhtml'],
 ['深圳市气象局 · 海洋气象与潮汐','https://weather.sz.gov.cn/qixiangfuwu/zhuanxiangfuwu/haiyangqixiang/?sign=1'],
 ['深圳海事局官网','https://www.sz.msa.gov.cn/'],
 ['深圳海事局 · 联系方式','https://www.sz.msa.gov.cn/lxfs/index.jhtml'],
 ['深圳海事局 · 政府信息公开','https://www.sz.msa.gov.cn/xxgk/index.jhtml']
]
const orgLinks=[
 ['航行警告','https://www.msa.gov.cn/html/cnmsa/hxaq/aqxx/hxjg/index.html'],
 ['航行通告','https://www.msa.gov.cn/html/cnmsa/hxaq/aqxx/hxtg/index.html'],
 ['近海预报','https://www.nmc.cn/publish/marine/offshore.html'],
 ['沿岸海区预报','https://www.nmc.cn/publish/marine/newcoastal.html'],
 ['事故调查报告','https://www.msa.gov.cn/html/cnmsa/hxaq/sgjx/sgdcbg/index.html'],
 ['海事一网通办','https://zwfw.msa.gov.cn/'],
 ['国家法律法规数据库','https://flk.npc.gov.cn/'],
 ['国际公约目录','https://www.imo.org/en/about/conventions/pages/listofconventions.aspx'],
 ['国家海洋环境预报中心','https://www.nmefc.cn/nr/'],
 ['中国天气网 · 海南沿海','https://hainan.weather.com.cn/hytq/'],
 ['外交部 · 2006 年海事劳工公约','https://treaty.mfa.gov.cn/web/detail1.jsp?objid=1542936672996']
]
function links(list){return list.map(([t,u])=>ext(u,t)).join('')}
function frame(title,subtitle,body,cls=''){
 main.innerHTML=`<div class="wrap interior ${cls}"><div class="intro"><h1>${html(title)}</h1><p>${subtitle}</p></div>${body}</div>`
}
function provision(c,num){
 if(!c?.points||!/^[1-9]\d{0,3}$/.test(num))return -1
 return c.points.findIndex(([t])=>searchable(t).includes('第'+num+'条'))
}
function resultPath(c,q){
 if(c.id===localRule&&q){const n=navigationTopic(clean(q));if(n>0)return path(c)+'?article='+n}
 if(c.id===fishLaw&&q&&/内陆|内河|内湖|淡水|湖泊/.test(q)&&!/第.+条/.test(q))return path(c)+'?article=18' 
 const num=c.points&&q&&clean(q).match(/第(\d+)条/)?.[1]
 return path(c)+(num&&provision(c,num)>=0?'?article='+num:'')
}
function row(c,short=false,q=''){
 return `<article class="row"><div class="rBody"><a href="${resultPath(c,q)}"><div class="labels">${badge(c)}${stamp(c)}<span>${html(c.kind?c.category:c.name?c.version:c.sim?c.type:c.date+'　·　'+c.area)}</span></div><h3>${html(c.name||c.title)}</h3>${short?'':`<p>${html(c.summary)}</p>`}${excerpt(c,q)}</a></div><div class="tools">${fav(c)}${!short&&c.date?compareBtn(c):''}</div></article>`
}
function compareBtn(c){const on=compare.has(c.id);return `<button data-compare="${c.id}" class="tiny" aria-pressed="${on}">${icon(on?'check':'compare',15)}${on?'已选':'对比'}</button>`}
function comparison(){return compare.size&&(page==='case'||page==='cases'||(['saved','shenzhen','search','history'].includes(page)&&visibleItems.some(c=>c.date)))?`<div class="comparebar"><span>已选 ${compare.size} / 3 起案例</span><button data-action="clear">清空</button><button data-action="compare" class="primary">开始对比</button></div>`:''}
function clean(s){
 return String(s??'').normalize('NFKC').toLowerCase()
 .replace(/[\s“”‘’《》·，。()、\-]/g,'')
 .replace(/第?([一二三四五六七八九十百零〇]+)条/g,(_,cn)=>{
   let n=0,d=0;
   for(let c of cn){if(c==='百'||c==='十'){n+=(d||1)*(c==='百'?100:10);d=0}else d=Math.max(0,'零一二三四五六七八九'.indexOf(c))}
   return '第'+(n+d)+'条'
 }).replace(/第?(\d+)条/g,'第$1条').replace(/(solas|mlc|marpol|stcw|colregs?)公约/g,'$1')
 .replace(/了望/g,'瞭望').replace(/危险品/g,'危险货物').replace(/商渔碰撞/g,'商渔船碰撞').replace(/避碰公约/g,'避碰规则')
}
const field=c=>entryTypes[c.kind]||(c.name?'法律法规':c.sim?'教学情景':'典型案例');
function searchable(text){
 const expanded=String(text).replace(/第([一二三四五六七八九十百零〇\d]+)[、，]([一二三四五六七八九十百零〇\d]+)条/g,'第$1条 第$2条')
 // Keep grouped legal references searchable under every covered article.
 const num=s=>Number(clean('第'+s+'条').slice(1,-1))
 return clean(expanded.replace(/第([一二三四五六七八九十百零〇\d]+)至第?([一二三四五六七八九十百零〇\d]+)条/g,(raw,l,r)=>{
   const a=num(l),b=num(r)
   return a>0&&b>=a&&b-a<50?Array.from({length:b-a+1},(_,i)=>'第'+(a+i)+'条').join(' '):raw
 }))
}
const aliases={
 'yacht-license':'游艇操作人员培训考试和发证办法 游艇操作人员培训考试发证办法 游艇发证办法 游艇驾驶证管理办法 游艇培训考试发证办法 游艇考试发证办法',
 'yacht-safety':'游艇管理规定 游艇安全规定 游艇安全管理办法',
 'ask-sz-yacht-renew':'游艇驾照换证 游艇证换证 深圳换证 自助换证 体检换证',
 'ask-yacht-expired':'游艇驾驶证过期 游艇驾照过期 逾期 换证',
 'ask-yacht-lost':'游艇驾驶证丢了 游艇证丢失 补证 补办',
 'ask-yacht-scope':'内河驾照 海上一等 海上二等 内河二等',
 'ask-yacht-electronic':'海事通 游艇电子证照 游艇旧版证书',
 'ask-crew-changes':'船员记分办法对比 新旧版区别 2027年船员记分变化',
 'maritime-penalty-procedure':'海事处罚实施细则 海事行政处罚细则',
 'sz-fanshi-wind-2024':'深圳风灾 矾石风灾 细丫岛抢滩 XXX36轮 船舶进水 左倾 甲板上浪 抢滩避险 风浪遇险',
 'ask-shekou-bags':'蛇口行李托运 九洲港能托运行李吗 珠海船票行李限额',
 'ask-shekou-sailing':'蛇口停航 深圳停航 深圳客轮 深圳船班 蛇口停船 蛇口船班时刻表 深圳坐船台风',
 'ask-crew-age':'适任证书可以用到几岁 适任证书到期 海船船员证书66岁 船员适任证书年龄',
 'ask-vessel-service':'海船开航一件事 一件事 海事通开航申请 开航一件事办理',
 'ask-crew-points':'船员扣分 船员记分 船员积分 满分学习 15分清零',
 'ask-crew-deduction':'船员学法减分 减分学习 船员减分',
 'crew-violation-points-2015':'中华人民共和国船员违法记分办法 船员违法记分办法 船员记分办法 船员扣分办法',
 'crew-violation-points-2026':'船员违法记分办法 船员记分办法 船员扣分办法',
 'sz-safety':'深圳海安条例 深圳市海安条例 深圳海上交通安全条例 深圳休闲船 海上安全法规',
 'sz-navigation':'深圳船舶安全航行规定 深圳水域航行规定 深圳限速 深圳港航行规定 深圳航速 深圳水域通航规定 大鹏湾推荐航线',
 'sz-east':'东部出海 大鹏湾休闲船 航行限制区域 禁航区 出海要求 深圳东部限制水域',
 'ask-sz-boarding':'在深圳坐船 深圳拼船 深圳出海乘船 深圳坐船注意事项 观光船能坐吗',
 'ask-sz-capacity':'载客人数 几个人 几人 多少人 深圳乘船超载 超员 限载人数 小船能坐多少人',
 'ask-sz-night':'夜里 晚上 夜间 几点 最晚 晚上能出海吗 晚上八点 夜间出海 大鹏晚上出海 夜游 夜钓',
 'ask-sz-weather':'风大 几级风 刮风 风太大 雾大 多大风 深圳出海风力限制 几级风不能出海 深圳东部能出海吗 起雾能出海吗 五级风能出海吗',
 'ask-sz-distance':'多远 多长距离 多少海里 能开多远 离岸多远 5海里 大鹏离岸',
 'ask-sz-fishing':'深圳海钓 深圳钓鱼 约船海钓 海钓注意事项',
 'ask-sz-app':'深圳航行警告 海事通 航行通告 深圳天气',
 'sz-shunda-2024':'深圳海钓事故 快艇翻船 海钓翻船 大鹏落水 海钓事故',
 'sz-shekou-lithium-2024':'蛇口电池起火 深圳港锂电池火灾 集装箱着火',
 'ask-sz-crew-pay':'深圳船员欠薪 船员欠薪求助 海员欠薪 老板不给钱 工资拿不到 工资没发 不发工资 拖欠工资 船东欠工资 船员工资拿不到怎么办 工资拖欠 讨薪电话 欠工资找谁 欠薪投诉 船员劳动纠纷 船员讨工资 深圳劳动监察 船员维权热线 海员维权 法律咨询 075525350148',
 'seafarer-conditions':'海员工作和生活条件管理办法 海员工作生活条件管理办法 海员船上工作生活条件管理办法 海员船上工作和生活条件管理办法 海员劳动条件 工资单 船上投诉程序 交海发〔2018〕170号',
 'ask-monthly-pay':'船员工资单 海员工资单 工资条 工资账目 发工资 发薪日 发薪周期 几个月发一次 每月发薪 每月结算 银行流水 汇款手续费 薪资明细',
 'ask-onboard-complaint':'船上投诉找谁 海员投诉 船员怎么投诉 投诉船长 直接投诉 船东打击报复',
 'ask-crew-standby':'等上船 等派 待岗 船员待派期间工资 船员等船工资',
 'ask-crew-return':'遣返费谁出 遣返费用 船员回家路费 合同到期回家',
 'ask-crew-leave':'船员休假 船员年休假 年假多少天 船员休几天',
 'ask-penalty':'第一次违法能免罚吗 首次违法免罚 初次违法 首违免罚',
 'court-wage-dispute':'船员工资 克扣工资 工资拿不到 工资不给 拖欠工资 工资被扣 船员讨薪',
 'court-crew-lien':'船员工资 工资拖欠 船员讨薪 船员欠薪',
 'ask-storm':'下雨天能坐船吗 雨天乘船 下雨天坐船 暴雨 天气预报 恶劣天气 风浪太大 台风停航 渡船停航 怎么查船班',
 'ask-free-ticket':'小孩免票 免费票 儿童船票 儿童票 小孩子要买票吗 小孩要买船票吗',
 'ask-ticket':'船票丢了 船票找不到 遗失船票 船票丢失 订单 补办船票',
 'ask-overboard':'有人掉水里了 有人掉进海里 落海 落江 坠海 掉海里 掉水里 掉河里 落水怎么办 落水救人 水上救援',
 'ask-float':'不会游泳 自救 掉进水里 落水了怎么办',
 'ask-child-vest':'小孩 儿童 小朋友 孩子 宝宝 儿童救生衣 孩子救生衣 儿童乘船',
 'ask-report':'深圳落水怎么办 深圳落水 船翻 翻船了 船沉了 求救报警 海上报警 海上救助电话 求助电话 求救电话 海难 消防救援 水上救援 海上求救电话 水上报警电话 12395 救命',
 'ask-check-boat':'坐船前 准备 上船 安全检查 乘船安全 坐船注意事项',
 'ask-shore-trip':'海边玩 出海准备 赶海注意事项 查潮汐',
 'ask-luggage':'带刀 刀能带吗 刀具 水果刀 剪刀 坐船能带什么 乘船 禁带 打火机能带吗 可以带刀吗 违禁品 乘船安检',
 'ask-sailing-update':'怎么查停航 轮渡停了 天气 能不能开船',
 'ask-car-ferry':'汽车轮渡 渡船自驾 过江渡船',
 'ask-quiet-water':'离岸流是什么 海边游泳 海滩潜流',
 'ask-tide-trapped':'被困礁石 潮水 涨潮怎么办',
 'sanchi-2018':'桑吉号 桑吉轮 东海油轮相撞',
 'eastern-star-2015':'东方之星号 东方之星沉船 东方之星事故',
 'colregs':'避碰规则 海上避碰规则 国际避碰规则 国际海上避碰规则',
 'maritime-safety-law':'海安法 海上安全法',
 'inland-safety':'内河安全条例',
 'term-ais':'船舶识别 船舶定位 船只自动识别',
 'term-gt':'总吨位 吨位',
 'ever-given':'长赐号 苏伊士运河堵塞 长荣货轮 堵船'
}
function termList(q){
 // Only collapse conversational wording for a law we can identify by name.
 const grouped=q.normalize('NFKC').trim().match(/^(.+?)第?([0-9一二三四五六七八九十百零〇]+)条?[、,和]第?([0-9一二三四五六七八九十百零〇]+)条[?？]?$/)
 if(grouped&&legalNames.has(clean(grouped[1])))return [clean(grouped[1]),clean('第'+grouped[2]+'条'),clean('第'+grouped[3]+'条')]
 const normalized=clean(q).replace(/^(?:请问|帮我查一下|查询|查看|查一下)/,'').replace(/[?？!！]+$/,'')
 const match=normalized.match(/^(.+?)的?(第\d+条)(?:的?内容|全文|原文|详情|如何规定的?|怎么规定的?|规定了什么|是什么|是什么意思|讲的?什么|写的?什么|怎么说的?|是怎么规定的)?$/)
 if(match&&legalNames.has(match[1]))return [match[1],match[2]]
 return q.normalize('NFKC').trim().replace(/第\s*([0-9一二三四五六七八九十百零〇]+)\s*条/g,' 第$1条 ').split(/\s+/).map(clean).filter(Boolean)
}
const index=new Map(catalog.map(c=>[c.id,[clean(c.title||c.name),clean([...c.tags,c.abbr,aliases[c.id]].join('|')),searchable([field(c),c.type,c.summary,c.category,c.agency,c.source,c.sz,c.sz?'深圳海事局':'',c.scope,c.contact?.address,c.contact?.name,c.steps,c.szRef?.[0],c.area,c.date,c.location,c.version,c.points,c.events,c.lessons,c.caseName,c.ruling,c.lesson,c.laws?.map(id=>lookup(id)?.name)].flat(3).join('|'))]]))
const words=[...new Set(['宠物','猫咪','狗狗',...catalog.flatMap(c=>c.tags),...terms.flatMap(c=>[c.short,c.abbr]),'补票','免票','儿童票','丢了','丢失','带刀','刀具','剪刀','水果刀','下雨','暴雨','刮风','大风','讨薪','孩子','乘船','上船','坐船','救援','救生衣','几个人','几人','多少人','夜里','晚上','夜间','几点','最晚','几级风','风大','雾大','刮风','多远','船翻','船沉','海事','报警','落水','自救','轮渡','船员','工资','赔偿','欠薪','游艇','保险','船票','托运','赶海','停航','海商法','救生圈','受伤','打火机','侵权','海边','救助','救命','开船','海上','渡船','游泳','海难','搁浅','乘客','船公司','船舶','船长','航行','证书','海运','儿童','溺水','海安法','碰撞','超载','船员工资','航道','12395','落海','坠海','落江','掉水里','掉海里'].map(clean).filter(w=>w.length>1))].sort((a,b)=>b.length-a.length)
const legalNames=new Map()
for(const c of laws){
 const name=clean(c.name)
 for(const form of [name,name.replace(/^中华人民共和国/,''),...(aliases[c.id]||'').split(' ').filter(w=>/(规定|条例|规则|办法|法典|法|细则)$/.test(w)).map(clean)])
   if(form.length>=3)legalNames.set(form,c.id)
}
// The two editions reuse article numbers for different purposes.
function pointsMatches(t){
 const earlier='crew-violation-points-2015',later='crew-violation-points-2026'
 const intro='ask-crew-points',study='ask-crew-deduction',compare='ask-crew-changes'
 const crew=/船员|海员|适任证|游艇操作|引航员/.test(t)
 const points=/记分|扣分|减分|销分|消分|满分学习|船员积分|(?:两次|一次)[48四八]分|(?:记|扣|满|积|有|共|计|减|抵|每次|一次).{0,4}(?:\d{1,2}|[一二三四五六七八九十两]+)分(?!钟|之|贝)/.test(t)
 const dates=/跨年|过年|年末|年底|明年|来年|次年|第二年|元旦|清零|清掉|重置|重新(?:计算|起算)|哪(?:一)?年|算在|周期|几月|12月.*1月|十二月.*一月/.test(t)
 const certificates=crew&&/(?:几|多|两|2|三|3|不同)(?:本|个|种|张)?(?:船员)?(?:适任)?(?:证书|证件|证|职务)/.test(t)&&/分开|记分|扣分|分数|算|累计|\d分/.test(t)
 const paperwork=crew&&/(?:违法|违章|罚单|处罚|决定书|告知书|通知书|记分|扣分)/.test(t)
 if(/海船员.*737号|实施.*船员违法记分办法.*工作事项|2015.*配套通知/.test(t))return [noticeId]
 if(/农渔发.*2022.*10号/.test(t))return [fishLaw]
 if((points||dates||/学法/.test(t))&&(/交警|交管12123|小汽车|交通违章|机动车|驾驶汽车|开汽车|闯红灯|交规/.test(t)||/汽车|驾照|驾驶证/.test(t)&&!/游艇|海船|船舶/.test(t)))return []
 if(points&&/考试成绩|及格|考了|卷面|试题|答题|理论考试(?:记|扣)|考试扣/.test(t)&&!/违法记分|满分培训|记分办法|减分学习|满分考试/.test(t))return []
 const fishery=/渔船|渔业|渔政|渔民/.test(t)
 const mixed=/(?:12|十二)分.*(?:15|十五)分|(?:15|十五)分.*(?:12|十二)分/.test(t)
 const annual=crew&&/(?:12|十二|14|十四|15|十五)分(?!钟|之|贝)/.test(t)
 if(fishery&&(points||annual||/清零|扣证|满分|复核|[0-9一二三四五六七八九十]+分(?!钟|之|贝)/.test(t))){
    if(/内陆|内河|内湖|淡水|湖泊/.test(t)||/第\d+条|办法|标准|条文|文号/.test(t))return [fishLaw]
    if(mixed)return [fisherId,cycleId,fishLaw]
    return [fisherId,fishLaw]
 }
 if((mixed||annual||points)&&/(?:^|[^0-9])(?:12|十二)分(?!钟|贝|之)/.test(t)&&!/办法|文号|第\d+条/.test(t))return /游艇|引航|客轮|商船|集装箱船|货轮/.test(t)?[cycleId,intro]:[cycleId,fisherId,intro]
 if(/罚款减免|超市积分|手机积分|信用分/.test(t))return
 if(!points&&!annual&&!certificates&&!(dates&&paperwork)&&!/海船员.*(600|95)号|电子(?:适任)?证书.{0,5}(限制|被扣|扣留)|船员.{0,6}(?:法规培训|满分考试|满分培训|法规学习|满分复考)/.test(t))return
 const old=/2015|600号|旧版|老版|2026年(?!版|修订|发布|印发|第?95号)/.test(t)&&!/2026年版/.test(t)
 const newer=/2027|新版|新规|2026(?:年)?(?:版|发布|印发|修订|公布|新修)|95号|2026.*95|电子(?:适任)?证书/.test(t)
 const version=newer?later:old?earlier:null
 const editions=newPointsInEffect()?[later,earlier]:[earlier,later]
 const numbers=[...t.matchAll(/第(\d+)条/g)].map(m=>m[1])
 if(numbers.length){
   const ambiguous=/2026年(?:中华人民共和|船员|海员|的|第)/.test(t)&&!/年版|生效|施行|实施|发布|旧版|新版|95号|600号/.test(t)
   const candidates=ambiguous?[earlier,later]:version?[version]:editions
   return candidates.filter(id=>numbers.every(n=>provision(lookup(id),n)>=0))
 }
 if(/(?:两次|2次|一次|1次).{0,3}(?:4|8|四|八)分/.test(t)&&/8分|八分/.test(t)&&/4分|四分/.test(t))return [study,later,intro]
 if(/新旧|新老|对比|对照|变化|区别|差别|改了什么|两个版本|两版|旧版.*新版|新版.*旧版/.test(t)&&!/(?:14|十四).*(?:15|十五)分/.test(t))return [compare,...editions,intro]
 if(certificates)return dates?[cycleId,compare,noticeId,later]:[compare,noticeId,later]
 if(/(?:15|十五)分/.test(t)&&/减分|消分|销分|学法/.test(t)&&!/未满|没有满|不满|不足|没到|没满|未达到/.test(t))return [intro,study,cycleId,...editions]
 if((dates||/记分日期|记分告知书|记分通知书|(?:14|十四)分.{0,6}(?:15|十五)分/.test(t))&&!/海船员|第\d+条|文号|第?95号|600号/.test(t)){
   if(!version||/跨年|明年|清零|周期|算在|哪年|重置|违章|告知书|通知书|记分日期|处理|怎么办|如何|怎么|满.*分/.test(t))return [cycleId,intro,...editions,noticeId]
 }
 if(/过年|明年|来年|次年|第二年|哪一年|重新起算|清掉/.test(t)&&!/办法|文号/.test(t))return [cycleId,intro,...editions]
 if(/报名|注册地|发证地|签发地|满分考试|复考|补考|再考|满分培训|法规培训|考核没过|再申请|满分学习|没通过|考不过|考试不合格/.test(t)&&!/减分|学法/.test(t))return [intro,compare,...editions,noticeId]
 if(/减分|学法|消分|销分|单次|一次.{0,3}(8|八)分/.test(t)&&!/海船员|95号|600号/.test(t))return [study,later,intro]
 if(/记分办法/.test(t)&&/游艇|引航员|适用谁|哪些人|适用范围/.test(t))return version?[version]:editions
 if(version)return [version,...(version===earlier?[intro]:[study,intro])]
 if(/办法|海船员|规定/.test(t))return [...editions,intro]
 return [intro,...editions,study]
}
function portalMatches(t){
 if(/事故|法院|第\d+条|条例|办法|规定|判决|工资|欠薪|诉讼/.test(t))return
 if(/综合服务(?:系统|平台)|原海事系统/.test(t)||/船员电子申报|船舶检验(?:管理信息)?(?:系统|平台|入口)|船舶进出港报告|船舶登记系统|航运公司安全管理|海事一网通办|一网通办(?:登录|平台|系统)|海事通(?:pc端|电脑端|平台|系统)/.test(t)&&/下线|迁移|搬到|去哪|哪[里儿]|网址|进不去|打不开|登录|入口|怎么进|登不[上入]|上不去|登录不上/.test(t)){
   if(/游艇/.test(t)&&/电子|证照|证书/.test(t))return ['ask-yacht-electronic','ask-service-move']
   return ['ask-service-move']
 }
}
function yachtMatches(t){
 if(!/游艇|海船员.*163号/.test(t)||/事故|法院|判决|裁判|拒赔|保险|诉讼|电子海图|第\d+条|记分|扣分|销分|减分|消分|(?:记|扣).{0,4}(?:\d{1,2}|[一二三四五六七八九十]+)分|求救|遇险|救援|落水|报警|船员工资|欠薪/.test(t))return
 const rules='yacht-safety',cert='yacht-license',renew='ask-sz-yacht-renew',later='ask-yacht-expired',scope='ask-yacht-scope',test='ask-yacht-exam',kind='ask-yacht-type',anchor='ask-yacht-anchor'
 if(/培训.*考试.*发证办法|游艇发证办法|游艇驾驶证管理办法|海船员.*163号/.test(t))return [cert,test,renew]
 if(/游艇安全管理规定|游艇管理规定/.test(t))return [rules,cert]
 if(/驾驶证|驾照|考证|证书|游艇证|适任证|执照|开游艇|换证|年审|过期|办证|补证|体检|考试|游艇证照|游艇电子/.test(t)){
   if(/丢|遗失|补领|补发|污损|丧失|破损|损坏|补办/.test(t))return ['ask-yacht-lost',cert]
   if(/电子|查询|旧证|旧版|纸质|海事通/.test(t))return ['ask-yacht-electronic',cert]
   if(/过期|超期|逾期|到期后|届满后|已到期|失效/.test(t))return [later,renew,cert]
   if(/变更|内河|封闭水域|海上二等|海上一等|适用范围|驾驶范围|多长|多少米|二类|20米/.test(t))return [scope,cert]
   if(/体检|换发|自助|年审|换证|续期|续证|再有效|到期|年检|届满/.test(t)&&!/初次|初领|初申/.test(t))return [renew,later,cert,rules]
   if(/有效期|几年|多久有效|多长时间有效/.test(t))return [cert,renew,later]
   if(/考试|考证|怎么考|补考|驾考|实操|及格|合格|分数|能考|培训|报考/.test(t)&&!/岁|年龄/.test(t))return [test,cert,scope]
   if(/办证|要证|需要证|驾照|游艇证|适任证|开游艇|游艇操作人员/.test(t)&&!/年龄|岁|换证/.test(t))return [cert,scope,test,renew,'ask-yacht-electronic']
 }
 if(/锚地|临停|停泊|主航道|抛锚|锚泊|临时靠|停船|停靠|停下|能停|航道|禁航区/.test(t))return [anchor,rules,'sz-navigation']
 if(/休闲船|小船|观光船|营业性|载客|几人|几个人|多少人|包船|经营|乘员|核载/.test(t))return [kind,rules,'sz-safety']
 if(/夜航|晚上|夜间|航行范围|航行限制|备案|限航|酒后|疲劳驾驶|开航/.test(t))return [rules,'sz-navigation']
 if(/^(?:深圳市?)?游艇(?:出行与办证)?$/.test(t))return [kind,renew,scope,anchor,cert,rules,later,test,'ask-yacht-lost','ask-yacht-electronic','court-yacht-chart']
}
// Rank the answer for a specific task ahead of records sharing only a generic word.
function questionMatches(q){
 const t=clean(q)
 if(urgentQuery(t.replace(/求助|报警/g,''))){
  if(/撞了|进水了|漏水|受伤|起火了|着火了|出事了|急需帮助|失去联系/.test(t)&&!/事故报告|案例|调查报告|复盘/.test(t))return ['ask-report','ask-sz-help']
  return
 }
 const local=navigationTopic(t)
 if(local!==undefined)return local<0?[]:[localRule]
 const portal=portalMatches(t)
 if(portal)return portal
 const routed=readerIntent(q)
 if(routed?.ids)return routed.ids
 const yacht=yachtMatches(t)
 if(yacht)return yacht
 if(!/第.+条|事故|法院|案例|判决/.test(t)){
   if(/公正文化|主动.{0,6}(报告|上报).{0,6}(缺陷|隐患)|船舶缺陷.{0,8}(复查|免检|报告|整改)/.test(t))return ['ask-sz-inspect','ship-safety-supervision']
   if(/装箱检查员|装箱现场检查|装箱证明书|海事通.{0,8}装箱|装箱.{0,8}(海事通|现场|拍照|二维码)/.test(t))return ['ask-sz-packing','dangerous-goods']
   if(/海事(行政)?处罚(实施)?细则/.test(t))return ['maritime-penalty-procedure','maritime-penalty']
 }
 if(/集装箱|货物|货运|申报/.test(t)&&/充电宝|移动电源|锂电池/.test(t)&&/事故|着火|火灾|起火/.test(t))return ['sz-shekou-lithium-2024']
 if(/矾石水道|矾石航道/.test(t)&&/事故|案例/.test(t)&&!/法规|条例|第.+条/.test(t)){
   if(/砂船|海砂|2013|倾覆/.test(t))return ['sz-fanshi-2013']
   if(!/风灾|抢滩|集装箱|2024|细丫岛/.test(t))return ['sz-fanshi-wind-2024','sz-fanshi-2013']
 }
 if(/细丫岛|xxx36|矾石.{0,4}风灾|深圳.{0,3}风灾|抢滩/.test(t)&&!/办法|条例|第.+条|统计|法规/.test(t))return ['sz-fanshi-wind-2024','water-accident-statistics']
 if(!/法院|案号|判决|事故|诉讼|优先权|优先受偿|条例|公约|法典/.test(t)){
   const pts=pointsMatches(t)
   if(pts)return pts
 }
 if(/第.+条|条例|公约|规定|办法|法典|法院|案号|判决|事故|诉讼|优先权|优先受偿/.test(t))return
 if(/深圳机场码头|福永码头|宝安机场码头|深圳机场客运码头/.test(t)&&/船班|停航|船期|班次|时刻表|停船|航班|咨询电话/.test(t)&&!/香港|蛇口/.test(t))return ['ask-airport-sailing','ask-storm']
 if(/深圳/.test(t)&&!/蛇口|机场|大鹏|休闲船|东部/.test(t)&&/班次|船班|停航|时刻表|船期/.test(t))return ['ask-shekou-sailing','ask-airport-sailing','ask-storm']
 if(/身份证|没带证件|忘带证件|证件丢失|护照丢了/.test(t)&&!/港澳|香港|澳门|船员|海员|出境|入境|高铁|火车|乘机/.test(t)){
   if(/儿童|宝宝|婴儿|孩子|小孩|小朋友/.test(t))return ['ask-free-ticket','ask-boarding-id','passenger-id']
   if(!/船票丢|丢了船票/.test(t))return ['ask-boarding-id','passenger-id']
 }
 if(/海船开航|开航一件事|开航手续|容缺受理/.test(t))return ['ask-vessel-service']
 if(/船员|海员|适任证|海船/.test(t)&&/年龄|几岁|多少岁|6[56]周?岁|六十[五六]周?岁|有效期|有效几年|能用几年/.test(t)&&!/内河|渔船|海员证|培训合格证|服务簿|退休/.test(t))return ['ask-crew-age','crew-license']
 if(/充电宝|移动电源/.test(t)&&!/货运|货物|集装箱|火灾|着火|起火|事故|申报/.test(t))return /机场码头|福永|琼州|海口|海南|厦门|上海|大连/.test(t)?[]:['ask-shekou-battery','ask-luggage']
 if(/蛇口|九洲港|九州港/.test(t)&&/行李|托运|箱子|多少公斤|几公斤|几斤|超重/.test(t)&&!/香港|澳门|中山|横琴|机票|机场|东澳岛|桂山岛/.test(t))return ['ask-shekou-bags','ask-luggage']
 if(/蛇口|深圳/.test(t)&&/停船|停航|船班|班次|航班|时刻表|开不开|还开吗|台风.{0,8}坐船|坐船.{0,8}台风/.test(t)&&!/大鹏|东部|海钓|休闲船|福永|机场码头|几级风|风大|雾大|夜里|晚上|夜间/.test(t))return ['ask-shekou-sailing','ask-storm']
 if(/带刀|刀具|打火机|水果刀|剪刀/.test(t)&&!/事故|起火|火灾|触碰/.test(t))return /蛇口|珠海|九洲港/.test(t)?['ask-luggage','ask-shekou-bags']:['ask-luggage']
 if(/抢滩/.test(t)&&/统计/.test(t))return ['water-accident-statistics','sz-fanshi-wind-2024']
 if(/宠物|猫咪|狗狗|带[猫狗]/.test(t)&&!/事故|案例/.test(t))return
 const ticket=/免票|免费|买票|办票|领票|购票|出票|订票|买船票|要票|船票|儿童票|小童票|婴儿票|半价|全价|几岁要钱|坐船要钱|出生医学证明/.test(t)
 const child=/孩子|孩童|小孩|小朋友|儿童|小童|宝宝|婴|幼儿|娃|未成年|岁|身高|免票|出生医学证明/.test(t)
 if(ticket&&child&&!/救生衣|丢失|遗失|补票|退票|丢了|火车|高铁/.test(t)){
  const generic='ask-free-ticket',shekou='ask-shekou-child',cross='ask-shekou-crossing',islands='ask-airport-child',macao='ask-airport-macao'
  const airport=/福永|深圳机场|宝安机场|深圳宝安国际机场|机场码头/.test(t)&&!/蛇口|香港机场码头|香港国际机场码头/.test(t)
  if(/澳门|氹仔|港澳/.test(t))return airport?[macao]:/蛇口/.test(t)?[cross]:/氹仔/.test(t)?[macao,cross]:[cross,macao]
  if(/香港|海天/.test(t))return airport?[]:[cross]
  if(/蛇口/.test(t))return [shekou,generic]
  if(/桂山|东澳/.test(t))return [islands,generic]
  if(airport)return /中山|九洲|横琴/.test(t)?[generic]:/珠海|国内/.test(t)?[islands,generic]:[islands,macao,generic]
  if(/深圳|珠海/.test(t)&&!/琼州|海口|湛江/.test(t))return /珠海|国内/.test(t)?[shekou,islands,generic]:[shekou,cross,islands,macao,generic]
  return [generic,'passenger-id']
 }
 if(/渔船|渔业船|内河|外籍船|外国船|外国籍|外轮|公务船|仅在港区/.test(t)&&/工资|欠薪|讨薪|追回差额|月薪|投诉|发薪/.test(t)){
   if(/渔船|渔业船/.test(t)&&/减半|拖欠|欠薪|讨薪|追回|少发|扣工资|不发工资/.test(t))return ['ask-yantian-fishing','ask-sz-crew-pay','ask-seafarer-scope']
   return ['ask-seafarer-scope','seafarer-conditions']
 }
 if(/儿童|孩子|小孩|小朋友|宝宝|婴儿/.test(t)&&/票/.test(t)&&/补票|丢了|丢失|遗失/.test(t))return ['ask-ticket','passenger-id']
 if(/欠薪|拖欠工资|讨薪/.test(t)&&/工资单|工资条|工资表|工资明细/.test(t)&&!courtQuery(t))return ['ask-sz-crew-pay','ask-monthly-pay','seafarer-conditions']
 if(/深圳(市)?(海员|船员)(咨询)?(电话|热线)/.test(t))return ['ask-sz-crew-pay']
 if(/待派|等派|等船/.test(t)&&/工资|发薪|月薪/.test(t)&&!courtQuery(t))return ['ask-crew-standby','crew-regulation']
 if(crewTopic(t)||courtQuery(t)||/渔业船|渔船|外国籍|外籍船|外国船|内河|军舰|公务船|港区作业|外轮|海钓|优先|劳动仲裁/.test(t))return
 if(/船上投诉|逐级投诉|投诉程序|直接投诉|打击报复|海员.{0,5}投诉|船员.{0,5}投诉|投诉船长|向船长投诉|船东.{0,3}投诉/.test(t)&&!payQuery(t))return ['ask-onboard-complaint','seafarer-conditions','mlc']
 if(/工资单|工资条|月薪|工资表|工资账|工资明细|薪资明细|发薪|汇款.{0,4}(服务费|手续费)|工资.{0,6}(多久|几天|几号|几月|何时|什么时候|周期|计算|怎么算|怎么发|明细|查账|每月|每个月|一个月)|(?:多久|几天|几号|什么时候|每月|每个月|一个月).{0,6}工资/.test(t)&&!/欠薪|拖欠|讨薪/.test(t))return ['ask-monthly-pay','seafarer-conditions']
}
let previous,previousEdition,parts,articleLaw,directAnswers;
function termsOf(q){
 const currentEdition=newPointsInEffect()
 if(previous===q&&previousEdition===currentEdition)return parts
 previousEdition=currentEdition
 previous=q
 const queryParts=termList(q)
 articleLaw=queryParts.some(t=>/^第\d+条$/.test(t))?legalNames.get(queryParts.find(t=>legalNames.has(t))):null
 directAnswers=articleLaw&&!articleLaw.startsWith('crew-violation-points-')?null:questionMatches(q)
 parts=queryParts.map(term=>{
  let t=term.replace(/[?!？！。]/g,'').replace(/(是什么意思|什么意思|代表什么|是什么|如何|怎么|能不能|有没有|怎么办|可以吗|能否|需要|哪些|请问|注意什么)/g,'')
  t=t.replace(/(坐|搭|乘坐)船/g,'乘船').replace(/(小朋友|宝宝|小孩子|小孩儿?)/g,'儿童').replace(/(丢失|丢了|找不到)/g,'遗失')
  const tokens=[]
  for(let w of words)if(t.includes(w)){tokens.push(w);t=t.replaceAll(w,'|')}
  if(!tokens.length&&t.length>=2&&t!==term)tokens.push(t)
  if(tokens.length>1&&tokens.includes('乘船')&&tokens.some(w=>w!=='深圳'&&w!=='乘船'))tokens.splice(tokens.indexOf('乘船'),1)
  return [term,tokens]
 })
 return parts
}
function score(c,q){
 const hay=index.get(c.id);let scores=0
 const parsed=termsOf(q)
 if(directAnswers){
   const rank=directAnswers.indexOf(c.id)
   if(hay[0]===clean(q))return 30
   return rank<0?-1:rank<23?24-rank:1/(rank-22)
 }
 if(articleLaw&&c.id!==articleLaw)return -1
 if(!articleLaw&&c.id==='court-wage-collective'&&/88人|88名|102案|津72民初691/.test(clean(q)))return 24
 if(!articleLaw&&c.id==='court-crew-lien'&&/工资|欠薪/.test(q)&&/优先权|优先受偿/.test(q)&&!/88|102/.test(q))return 22
 if(c.id==='ask-sz-crew-pay'){
   if(urgentQuery(clean(q).replace(/求助|报警/g,'')))return -1
   if(payQuery(q)&&!crewTopic(q)&&!courtQuery(q))return 18
 }
 for(let [part,tokens] of parsed){
   if(/宠物|猫咪|狗狗|带[猫狗]/.test(part)&&!hay.some(s=>/宠物|动物|猫咪|狗狗/.test(s)))return -1
   const pos=hay.findIndex(s=>s.includes(part))
   if(pos>=0)scores+=(clean(c.abbr||'')===part||clean(c.short||'')===part?22:hay[0]===part?20:[12,7,3][pos])
   else {
    if((/(深圳|大鹏|盐田|蛇口|妈湾|前海|南澳)/.test(part)&&!c.sz&&!c.szRef)||!tokens.length||/第.+条|法院|海事局|航行通告|航行警告|海区预报|气象台/.test(part))return -1
    const focus=tokens.filter(t=>t!=='深圳')
    if(!focus.length)return -1
    const matches=focus.map(w=>hay.findIndex(s=>s.includes(w))).filter(i=>i>=0)
    if(!matches.length||matches.length/focus.length<.6)return -1
    scores+=matches.reduce((n,i)=>n+[6,4,1][i],0)/focus.length
   }
 }
 if(!scores)return 0
 if(c.kind==='answer'&&/深圳|大鹏|南澳/.test(q)&&!/事故|第.+条|规定|通告|条例|办法/.test(q)){
   const direct=[['ask-report',/船翻|船沉|报警电话|求救电话/],['ask-sz-night',/夜里|晚上|夜间|几点|最晚/],['ask-sz-weather',/几级风|风大|雾大|刮风/],['ask-sz-capacity',/几个人|几人|多少人/],['ask-sz-distance',/多远|多少海里/]]
   if(direct.some(([id,re])=>c.id===id&&re.test(q)))scores+=8
 }
 if(c.sim)return scores*.31
 return scores+(c.sz?0.85:0)+(c.kind==='answer'&&/[吗？呢怎能请]/.test(q)?2:0)
}
const courtQuery=q=>/案例|案号|判决|判例|优先权|优先受偿|法院|第.+条|规定|条例|办法|法典|事故|88人|88名|102案/.test(clean(q))
const payQuery=q=>/欠薪|讨薪|拖欠工资/.test(clean(q))||(!/工资单|工资条|工资表|工资明细/.test(clean(q))&&/没发工资|不发工资|没给工资|欠我工资|欠工资|工资.{0,5}(拿不到|不发|没发|被扣|拖欠|不给|没拿到|不结|没结)|拖欠.{0,5}工资|不给.{0,5}工资|要工资|讨薪|讨工资|船员维权|海员维权|工资纠纷|劳资纠纷|法律援助|船员权益保障|25350148/.test(clean(q)))
const crewTopic=q=>/年休假|年假|待派|等派|等船|遣返/.test(clean(q))
const urgentQuery=q=>/(?:船|客轮|渡轮|艇).{0,6}(?:相撞了|撞了|正在漏水|进水了|着火了|起火了|要沉了|出事了|上有人受伤|碰撞了)|(?:海上|水上|海里|船上|艇上).{0,6}(?:有人受伤|急救|急需帮助|失去联系)|(?:发生|现在|刚刚).{0,3}(?:碰撞|撞船)了|12395|救命|遇险|落水|求救|求助|被困|报警|救援电话|溺水|救人|掉进水|掉水|掉进海|呼救|救助电话|落海|掉海|求救电话|翻船了|船翻|船沉|沉船了|紧急电话|掉进河|落入水中|落江|坠海|坠河|掉河/.test(clean(q))
const quickHelp='<a class="match" href="#/help"><span class="tag past">求助</span>中国大陆水上遇险求救电话 12395</a>'
function serviceHit(q,wide=false){
 const pay=payQuery(q)&&!crewTopic(q)
 const distress=urgentQuery(q)
 const adminRequest=pay||(!/报警/.test(q)&&/记分|扣分|减分|学法|记了.{0,4}分|扣了.{0,4}分|渔政.*分/.test(clean(q)))||/工资单|工资条|工资明细|月薪账目|船上投诉/.test(clean(q))
 if(distress&&(!adminRequest||urgentQuery(clean(q).replace(/求助|报警/g,''))))return wide?`<a href="#/help" class="alarm">${artIcon('buoy')} 中国大陆水上遇险求救　<b>12395</b><span>查看报警提示</span></a>`:quickHelp
 if(pay&&!courtQuery(q)&&!/渔船|渔业船|外籍船|外国船|内河|外轮/.test(q)){
   const url=path(lookup('ask-sz-crew-pay'))
   return `<a class="${wide?'alarm serviceHit':'match'}" href="${url}"><span class="tag">船员权益</span>深圳咨询电话与办事窗口</a>`
 }
 if(navigationTopic(clean(q))!==undefined)return ""
 const guided=readerIntent(q)
 if(guided?.href)return intentLink(guided,wide)
 const option=[
  [/离线|下载|断网|没网|无网|文字版/,'offline','离线阅读与保存','阅读工具'],
  [/深航通|深航警|航行通告|航行警告|海事通告|航警|禁航|通航通告|航道公告/,'warnings','查深航警与深航通','深圳海事局'],
  [/^深圳(海事局|海事|专题|水域|海事发布|海事局官网)?$/,'shenzhen','浏览深圳海事资料','深圳专题'],
  [/气象|潮汐|潮位|涨潮|预报|天气|风力|风浪|下雨|台风|海况|停航/,'weather','查海区天气与潮汐','深圳市气象局'],
  [/海事局电话|海事局联系|深圳海事电话|深圳海事联系|政府信息公开/,'about','深圳海事局联系方式与公开文件','深圳海事'],
  [/两船|演示|会遇|模拟|cpa/,'sim','演示两船如何相遇','互动课堂'],
  [/客船图|图解|救生衣|救生圈|逃生通道|驾驶室/,'tour','点读客船安全图解','乘船指南'],
  [/答题|做题|安全课堂|自测|练习/,'learn','安全自测与情景练习','安全课堂'],
  [/事故统计|数据分析|案例统计/,'stats','查看收录事故的分布','统计图表']
 ].find(([re])=>re.test(clean(q)))
 if(!option)return ''
 const [,to,title,label]=option
 return `<a class="${wide?'alarm serviceHit':'match'}" href="#/${to}"><span class="tag">${label}</span>${title} ${icon('arrow',16)}</a>`
}
function bindSuggest(){
 const form=$('.large'),input=form.querySelector('input'),box=$('#suggest');
 function hide(){box.hidden=true;input.setAttribute('aria-expanded','false')}
 function suggest(){
  let q=input.value.trim()
  if(currentVisit)currentVisit.query=input.value
  if(!q)return hide()
  let hits=catalog.map(c=>[c,score(c,q)]).filter(a=>a[1]>0).sort((a,b)=>b[1]-a[1]).slice(0,4)
  const quick=hits.some(([c])=>c.id==='ask-sz-crew-pay')&&payQuery(q)&&!urgentQuery(clean(q).replace(/求助|报警/g,''))?'':serviceHit(q)
  if(!hits.length&&!quick)return hide()
  box.innerHTML=quick+hits.map(([c])=>`<a class="match" href="${resultPath(c,q)}">${badge(c)}<span>${html(c.name||c.title)}</span></a>`).join('')+`<a class="allResults" href="#/search?q=${encodeURIComponent(q)}">查看全部搜索结果</a>`;
  box.hidden=false;input.setAttribute('aria-expanded','true')
 }
 input.oninput=e=>{if(!e?.isComposing)suggest()}
 input.oncompositionend=suggest
 input.onfocus=()=>{
   suggest()
   if(compact.matches&&window.visualViewport)requestAnimationFrame(positionHomeSearch)
 }
 const wrap=$('.homeSearch')
 wrap.onfocusout=e=>{if(e.relatedTarget&&!wrap.contains(e.relatedTarget))hide()}
 box.onmousedown=e=>{if(e.button===0&&e.target.closest('a'))e.preventDefault()}
 const outside=e=>{if(!wrap.contains(e.target))hide()}
 document.addEventListener('pointerdown',outside,true)
 const before=dispose
 dispose=()=>{document.removeEventListener('pointerdown',outside,true);before?.()}
 wrap.onkeydown=e=>{
  if(e.key==='Escape'){input.focus();hide();return}
  if(box.hidden||!['ArrowDown','ArrowUp'].includes(e.key))return
  e.preventDefault();const items=[input,...box.querySelectorAll('a')],i=items.indexOf(document.activeElement)
  items[(i+(e.key==='ArrowDown'?1:-1)+items.length)%items.length].focus()
 }
}


function excerpt(c,q){
 const terms=termList(q);
 if(!terms.length)return '';
 const entries=c.points||c.events||[];
 const article=clean(q).match(/第(\d+)条/)?.[1]
 const item=(article&&entries[provision(c,article)])||entries.find(([title])=>terms.some(s=>searchable(title).includes(s)))||
 entries.find(([,v])=>terms.some(s=>s.length>1&&!clean(c.summary).includes(s)&&clean(v).includes(s)));
 if(item)return `<p class="hit"><b>${html(item[0])}</b>　${html(item[1])}</p>`
 return ''
}

function options(set,value,all){
 return [all,...new Set(set)].map(s=>`<option value="${s===all?'':html(s)}" ${s===value?'selected':''}>${html(s)}</option>`).join('')
}
let visibleItems=[]
function listing(){
 const localPage=page==='shenzhen',isLaw=page==='laws',isCase=page==='cases',isFav=page==='saved',isHistory=page==='history',isSearch=page==='search',isNew=['glossary','guide','courts'].includes(page)
 const pool=isFav||isHistory?[...(isFav?saved:historyIds)].reverse().map(lookup).filter(Boolean):({shenzhen:catalog.filter(c=>c.sz),laws,cases,guide:guides,courts,glossary:terms}[page]||catalog)
 const category=c=>isLaw||isNew?c.category:isCase?c.type:field(c);
 const cats=localPage?['公众问答','法律法规','典型案例']:isLaw||isCase||isNew?[...new Set(pool.map(category))]:['公众问答','法律法规','典型案例','海事裁判','海事词典','教学情景'];
 const canChoose=!localPage&&!isHistory&&!isFav&&pool.some(c=>c.sz)
 let onlyLocal=canChoose&&params.get('sz')==='1'
 let provenance=localPage&&['深圳海事发布','深圳海事收录','深圳海事答复'].includes(params.get('by'))?params.get('by'):''
 let f=params.get('f'),a=params.get('area'),sort=params.get('sort');
 if(!cats.includes(f))f='';if(!isCase||!cases.some(c=>c.area===a))a='';
 if(!['时间从早到晚','相关度优先','时间从近到远'].includes(sort))sort='';
 const textByPage={
 shenzhen:'按来源查阅深圳海事局及所属单位发布的文件、调查报告、官网收录的法规和公开答复。问答与导读由本站独立编写，附有原文。',
 guide:'查找乘船、滨海游玩、游艇办证和船员权益问题。每条答复都附可核对的来源。',
 courts:'从真实纠纷看裁判理由。每个案例都附法院原文，裁判结论取决于具体案情。',
 glossary:'用中文名称或英文缩写查找术语，结合相关事故和规则理解它的含义。',
 laws:'收录 '+laws.length+' 项法规、公约及标准，含历史版本。条文导读供检索，请以官方文本为准。',
 cases:'收录 '+cases.length+' 起有公开来源的水上事故。可选择 2 至 3 起事故并排对比。'
 }
 const note=isFav||isHistory?`保存在当前浏览器中。 <a class="notesEntry" href="#/notes">研读笔记</a> ${isHistory&&historyIds.size?`<button class="erase" data-action="erase">清除阅读记录</button>`:''} <a href="#/${isFav?'history':'saved'}">${isFav?'阅读记录':'我的收藏'}</a>`:textByPage[page]||'可以输入问题、船名、法规条号或术语。多个关键词请用空格分隔。';
 frame(titles[page],note,`<div id="listExtras">${localPage?szIntro():publicIntro()}</div><div class="listTop">${searchBox(params.get('q')||'')}
 ${localPage?szSourceTabs(provenance):''}
 <div class="pills filterLine"><button class="pocketOnly" type="button" aria-haspopup="dialog" id="filterBtn" data-action="filters">${icon('filter',18)}${isCase?'筛选与排序':'筛选'}</button><span id="compactCount" class="pocketOnly" aria-hidden="true"></span>${canChoose?`<button id="szOnly" class="chip filterSZ" aria-pressed="${onlyLocal}">${icon('pin',15)}只看深圳海事</button>`:''}${[canChoose?'全部类别':'全部',...cats].map((s,i)=>`<button data-filter="${i?s:''}" class="chip" aria-pressed="${i?s===f:!f}">${s}</button>`).join('')}</div><div class="pocketOnly" id="filterLabel"></div></div>
 <div class="sort"><span id="count" aria-live="polite"></span>${isCase?`<label><select id="area" aria-label="水域">${options(cases.map(c=>c.area),a,'全部水域')}</select>${icon('down',16)}</label><label><select id="sort" aria-label="排序">${options(['时间从近到远','时间从早到晚','相关度优先'],sort,'深圳优先')}</select>${icon('down',16)}</label>`:''}<button class="tiny" data-action="export">导出目录</button></div><div id="urgent"></div><div id="list" class="list"></div><div id="precision"></div><div id="comparebar"></div>`,'listpage')
 if(mobileReady){
   $('.listpage .intro p').id='listDescription'
   if(isFav||isHistory)$('.listpage').classList.add('personal')
   else {
    const label=localPage?'海事服务':isCase?'统计与工具':isNew&&page!=='courts'?'更多服务':'查阅说明'
    $('.intro h1').insertAdjacentHTML('afterend',`<button id="moreTools" class="pocketOnly" aria-expanded="false" aria-controls="listDescription listExtras" data-action="extra">${label}${icon('down',17)}</button>`)
   }
 }
 const input=$('.searchbar input');
 if(localPage)input.placeholder='查深圳海事资料，如大鹏湾、休闲船舶、前海登记';
 if(isLaw||isNew||isCase)input.placeholder=({laws:'搜索法规名称、条号或关键词',courts:'搜索案由、争议焦点或法院',guide:'搜索乘船或船员问题，如“船员欠薪”',glossary:'搜索术语或缩写，如 AIS、搁浅',cases:'搜索事故、船名或水域'})[page];
 if(compact.matches)input.placeholder=({shenzhen:'深圳海事资料',guide:'问题或关键词',laws:'法规、条号或关键词',cases:'事故、船名或水域',glossary:'中文或英文缩写',courts:'案由、焦点或法院'})[page]||'问题、法规、船名…'
 const refresh=()=>{
 syncFilters();
 let q=input.value;
 const scope=pool.filter(c=>(!onlyLocal||c.sz)&&(!provenance||c.sz===provenance)&&(!f||f===category(c))&&(!a||!isCase||c.area===a))
 const matches=term=>scope.map(c=>({c,s:score(c,term)})).filter(o=>o.s>=0)
 let items=matches(q),broad=''
 const shortcut=items.some(o=>o.c.id==='ask-sz-crew-pay')&&payQuery(q)&&!urgentQuery(clean(q).replace(/求助|报警/g,''))?'':serviceHit(q,true)
 if(isSearch&&!onlyLocal&&!items.length&&!shortcut&&/^深圳/.test(q)){
   const general=q.replace(/^深圳市?\s*/,'').trim()
   if(general.length>1&&!/第.+条|条例|规定|办法|通告|海事局|水域|法院/.test(general)){
     items=matches(general).filter(o=>o.s>0)
     if(items.length)broad=general
   }
 }
 const prefer=(x,y)=>Number(!!y.c.sz)-Number(!!x.c.sz)
 if(isCase&&sort!=='相关度优先')items.sort((x,y)=>(sort?0:prefer(x,y))||x.c.date.localeCompare(y.c.date)*(sort==='时间从早到晚'?1:-1))
 else if(q||(!isFav&&!isHistory))items.sort((x,y)=>y.s-x.s||prefer(x,y)||(q&&Number(!!y.c.date)-Number(!!x.c.date)))
 visibleItems=items.map(o=>o.c)
 $('#urgent').innerHTML=broad?`<p class="precision fallbackNote">当前范围没有匹配的深圳资料。以下为全库中与「${html(broad)}」有关的内容，请留意适用地区和原始出处。</p>`:shortcut
 $('#count').textContent=broad?`全库相关资料 ${items.length} 条`:`${shortcut?'1 个快捷入口 · ':''}共 ${items.length} 条资料`
 if(mobileReady)$('#compactCount').textContent=shortcut&&!items.length?'快捷入口':(broad?'相关 ':'')+items.length+' 条'
 const alternative=(isSearch&&!onlyLocal)||!q?'':`<a href="#/search?q=${encodeURIComponent(q)}">在全站搜索「${html(q)}」</a>`
 $('#list').innerHTML=items.map(o=>row(o.c,false,broad||q)).join('')||(shortcut&&isSearch?'':`<div class="empty">${icon(isFav?'bookmark':'search',32)}<h3>${!pool.length?isFav?'还没有收藏':'还没有阅读记录':'没有找到匹配的资料'}</h3>${!pool.length?'<a href="#/cases">浏览事故复盘</a>':'<button data-action="reset">清除关键词和筛选条件</button>'}${alternative}${isSearch?'<div class="keywords">'+jumpLinks()+'</div>':''}</div>`)
 $('[data-action=export]').disabled=!items.length;$('#comparebar').innerHTML=comparison();
 if(isLaw||isSearch||localPage){
 if(q.trim()&&!items.length)termsOf(q)
 const namedLaw=q.trim()&&!items.length&&articleLaw?lookup(articleLaw):null
 $('#precision').innerHTML=namedLaw&&scope.includes(namedLaw)?`<p class="precision">本站未单列该条导读，可到${ext(namedLaw.url,html(namedLaw.source),'under')}查阅《${html(namedLaw.name)}》原文。</p>`:/条|规则|法典|条例|公约/.test(q)?'<p class="precision">站内仅检索收录的导读及资料。查阅其他条文可前往 '+ext(orgLinks[6][1],'国家法律法规数据库')+' 或 '+ext(orgLinks[7][1],'国际海事组织公约目录')+'。</p>':'';
 }
 }


 const refilter=()=>{
 for(let [k,v] of Object.entries({f,area:a,q:input.value,sort,sz:onlyLocal?'1':'',by:provenance}))if(v)params.set(k,v);else params.delete(k)
 try{history.replaceState(history.state,'','#/'+page+(params.size?'?'+params:''))}catch{}
 refresh()
 }
 if(canChoose)$('#szOnly').onclick=e=>{onlyLocal=!onlyLocal;e.currentTarget.setAttribute('aria-pressed',String(onlyLocal));refilter()}
 for(const b of $$('[data-origin]'))b.onclick=()=>{provenance=b.dataset.origin;for(const other of $$('[data-origin]'))other.setAttribute('aria-pressed',other===b);refilter()}
 input.oninput=e=>{
   if(e?.isComposing)return
   refilter()
   if(compact.matches&&window.scrollY&&input.getBoundingClientRect().top<0)window.scrollTo(0,0)
 }
 input.addEventListener('compositionend',()=>{if(compact.matches&&window.scrollY&&input.getBoundingClientRect().top<0)window.scrollTo(0,0);refilter()})
 for(let b of $$('[data-filter]'))b.onclick=()=>{f=b.dataset.filter;for(let a of $$('[data-filter]'))a.setAttribute('aria-pressed',a===b);refilter()}
 if(isCase){$('#area').onchange=e=>{a=e.target.value;refilter()};$('#sort').onchange=e=>{sort=e.target.value;refilter()}}
 refreshEditions=refresh
 refresh();
}
const topicLink=t=>`<a class="keyword" href="#/search?q=${encodeURIComponent(t)}">${html(t)}</a>`
function source(c){return c.url?`<aside class="box source">${c.sz?`<h3>查阅提示</h3>`:`<h3>资料来源</h3><p>${html(c.source)}</p>${ext(c.startPage?c.url+'#page='+c.startPage:c.url,c.date?'查阅事故资料':c.id==='ship-cleaning'?'查阅标准信息':c.category.startsWith('国际')?'查阅官方资料':'阅读法规原文','primary')}`}${sourceExtras(c)}${c.extra&&c.id!=='sz-navigation'?ext(c.extra[1],html(c.extra[0]),'altlink'):''}${c.id==='mlc'?ext(orgLinks[10][1],'外交部条约库 · 缔约信息','altlink'):''}<small>${c.id==='mlc'?'首个链接为历史参考。含 2022 年修正案的中文本在国际劳工组织网站，部分网络可能限制访问。':c.name?'条文要点为中文导读。适用版本、修正案及施行日期请以正式文件为准。':'经过据公开资料整理。复盘问题和延伸阅读用于学习，不代表调查结论或责任认定。'}</small></aside>`:'<aside class="box"><h3>教学情景</h3><p>由原库练习材料改编，用于讨论。情节与船名不作为真实事故记录。</p></aside>'}
function passage(c,t,s,i,selected){
 const page=c.pointPages?.[i]
 const locate=page?ext(c.url+'#page='+page,'原文第 '+page+' 页','under originalPage'):''
 const continuation=c.continued?.[i]
 const active=i===selected
 return `<section${active?' class="located" id="located" tabindex="-1" aria-labelledby="locatedHeading"':''}><h3${active?' id="locatedHeading"':''}>${active?`<small class="inLaw">${html(c.name)}</small>`:''}${html(t)}</h3>${active?applicability(c,true):''}${provisionBody(c,s,i+1)}${active?waterIndex(c,Number(params.get('article'))):''}${locate}${continuation?ext(c.url+'#page='+continuation,'续文第 '+continuation+' 页','under nextPage'):''}${active?`<a class="under" href="${path(c)}">回到法规开头</a>`:''}</section>`
}
function detail(c){
 if(!c)return missing()
 const isLaw=!!c.name;main.dataset.record=c.id;
 historyIds.delete(c.id);historyIds.add(c.id);if(historyIds.size>80)historyIds.delete(historyIds.values().next().value);putLocal('history',[...historyIds])
 document.title=(c.title||c.name)+' · 海事知识库'
 if(c.kind)return publicDetail(c)
 const selected=isLaw?provision(c,params.get('article')):-1
 const related=isLaw?[...(c.relatedIds||[]).map(lookup),...[...guides,...cases,...courts].filter(x=>x.laws?.includes(c.id))]:c.laws.map(lookup)
 const same=isLaw?laws.filter(x=>x!==c&&x.category===c.category).slice(0,4):cases.filter(x=>x!==c&&x.type===c.type).slice(0,3)
 const parent=isLaw?'laws':c.sim?'learn':'cases'
 main.innerHTML=`<div class="wrap interior">
 <div class="breadcrumbs"><a href="#/home">首页</a> / <a href="#/${parent}">${titles[parent]}</a></div>
 <div class="detailGrid"><article class="box text">
 <div class="detailTop"><div class="labels">${badge(c)}${stamp(c)}${isLaw?html(c.version):c.sim?'模拟练习':metadata(c)}</div><div class="tools">${fav(c)}<button data-action="copy" aria-label="复制链接" title="复制链接">${icon('copy',18)}</button><button data-action="print" aria-label="打印" title="打印">${icon('print')}</button></div></div>
 <h1>${html(c.name||c.title)}</h1><p class="origin">${html(c.agency||c.location)}${c.url&&!c.sz?ext(c.startPage?c.url+'#page='+c.startPage:c.url,c.date?"查看事故来源":"查看官方来源","quicksource"):""}</p>
 ${applicability(c)}${crossYearLink(c)}${pointsNav(c)}${yachtNav(c)}${waterIndex(c)}${scopeText(c)}${c.id==='marine-environment-law'?'<div class="notice">本法已废止。<a href="#/law/ecology-code">查阅《中华人民共和国生态环境法典》</a></div>':''}
 <p class="abstract">${html(c.summary)}</p>
 <div class="keywords">${c.tags.map(topicLink).join('')}</div>
 <h2>${isLaw?'条文导读':c.sim?'情景经过':'事件经过'}</h2>
 <div class="${isLaw?'provisions':'timeline'}">${(c.points||c.events).map(([t,s],i)=>passage(c,t,s,i,selected)).join('')}</div>
 ${!isLaw?`<h2>复盘思考</h2><ol>${c.lessons.map(s=>`<li>${html(s)}</li>`).join('')}</ol>`:''}
 ${termStrip(c)}<details class="notes" ${params.get("note")==="1"?"open":""}><summary>我的研读笔记</summary><textarea maxlength="4000" id="notes" aria-label="我的研读笔记" placeholder="记录疑问或需要核查的条文，仅保存于本机">${html(getLocal('notes-'+c.id,''))}</textarea><small>输入后自动保存在本浏览器</small></details>
 </article><div class="rail">${source(c)}${c.date?`<div class="box compareTools">${compareBtn(c)}<a href="#/cases">选择其他案例</a></div>`:''}
 <section class="box related"><h3>${!related.length?'同类资料':isLaw?'相关资料':'关联法规'}</h3>${(related.length?related:same).map(r=>`<a href="${path(r)}">${html(r.name||r.title)}</a>`).join('')}${related.length&&!isLaw?'<small>按主题推荐。判断事故当时适用的法规时，需核对生效时间和适用范围。</small>':''}</section></div></div><div id="comparebar">${comparison()}</div></div>`
 bindNotes()
}
function comparePage(){
 let data=[...new Set((params.get('ids')||'').split(','))].map(lookup).filter(c=>c?.date).slice(0,3)
 if(data.length<2)return missing()
 frame('案例对比','按日期、水域和经过逐项对读。对比选择保存在当前浏览器。',`<div class="compareTable box"><table><tbody>${[['案例',c=>`<a href="${path(c)}">${html(c.title)}</a>`],['发生日期',c=>c.date],['水域',c=>html(c.location)],['类型',c=>badge(c)],['经过',c=>html(c.summary)],['复盘思考',c=>c.lessons.map(html).join('<br><br>')],['关联法规',c=>c.laws.map(id=>`<a href="${path(lookup(id))}">${html(lookup(id).name)}</a>`).join('<br>')]].map(([title,fn])=>`<tr><th scope="row">${title}</th>${data.map((c,i)=>`<td><span class="indexKey" aria-label="案例${i+1}">${String.fromCharCode(65+i)}</span><div>${fn(c)}</div></td>`).join('')}</tr>`).join('')}</tbody></table></div><div class="buttons"><a href="#/cases">返回案例库</a><button class="primary" data-action="print">打印对比</button></div>`)
}


const topics=[
['ship','商渔船避碰','交汇水域的瞭望与判断','渔船密集区的目标可能频繁改变航向或速度。复盘时先确认水域、互见条件与双方的实际作业状态。',['船舶类型与当时的作业状态有何区别？','雷达标绘、目视方位和 AIS 信息能否相互印证？','避让动作实施后，有哪些记录能反映间距的变化？'],['jinhong198-2025','xuwen-fishing-2024','colregs','seafarer-watch']],
['wave','恶劣天气','台风、强对流与低能见度','同一份预报用于不同河段或航次，结论可能不同。结合发生时刻、所在水域和船舶特点分析决策。',['预报签发时间、接收时间与船位能否对应？','谁负责向驾驶台通报预警及更新信息？','能否从记录看出航行计划因天气变化而调整？'],['eastern-star-2015','fujing-001-2022','el-faro','inland-safety','solas']],
['alert','危险货物','申报、积载与火灾风险','辨认事故涉及的是散装货物还是包装危险货物，再回看货物资料、当次装载记录与应急预案。',['运输名称、类别与货物单证是否一致？','积载位置和相邻货物会如何影响险情发展？','船岸双方实际收到的信息是否完整？'],['ningbo-container-2024','sanchi-2018','imdg','dangerous-goods']],
['globe','船舶防污染','溢油报告与应急协同','将泄漏源、油膜漂移方向和敏感区域分别标出，结合环境监测与响应记录梳理事态发展。',['泄漏物质是燃油、货油还是其他污染物？','初报与后续监测信息有何不同？','清污资源抵达时间与污染扩散有何关系？'],['rizhao-spill-2017','qingdao-spill-2021','marpol','oprc','spill-contract','ecology-code']],
['compass','值班与疲劳','交接班和驾驶台协作','把工作安排与实际休息时间对照，并关注驾驶台团队能否及时提出和处理不同意见。',['连续值班期间的工作负荷如何变化？','船位、航向及目标变化是否在交班时交代清楚？','如何记录异常信息上报及船长回应？'],['fitzgerald','el-faro','seafarer-watch','stcw','mlc']],
['layers','封闭处所','入舱许可与救援准备','货物特性、舱室结构及相邻空间都可能改变舱内环境。结合本船安全管理程序讨论事故前的作业安排。',['危险辨识是否覆盖货物性质与相邻空间？','作业许可和气体检测记录是否对应同一地点与时段？','监护、联络及救援岗位的职责如何划分？'],['shengyou233-2026','sun-iris-2025','zhangjiagang-r-2023','solas','ism-code']]
];
const quiz=[
 ['海上避碰','夜间交叉相遇，能否只根据 AIS 显示的船名和航向判断碰撞危险？',['可以，只需确认目标船名','不可以，还需结合视觉、听觉、雷达等适用手段','只要双方已通话就可以'],1,'AIS 只能提供部分信息。正规瞭望和对碰撞危险的持续判断缺一不可。','colregs'],
 ['能见度不良','两船在雾区航行，雷达发现目标但双方并不互见。应重点研读哪一条？',['第 19 条，能见度不良时的行动','第 15 条，互见时的交叉相遇','第 14 条，互见时的对遇'],0,'先判断双方是否互见。第 19 条与任何能见度下适用的规则需要结合研读。','colregs'],
 ['危险货物','查找包装危险货物的积载与隔离要求，应优先查阅哪项规则？',['船舶载重线公约','海员培训、发证和值班标准国际公约','国际海运危险货物规则'],2,'IMDG 规则提供针对具体货物的分类、包装、积载和隔离要求。','imdg'],
 ['污染防治','查找船舶垃圾管理要求时，应查阅 MARPOL 哪个附则？',['附则 I','附则 V','附则 VI'],1,'附则 I 处理油类污染，附则 V 处理垃圾，附则 VI 处理大气污染。','marpol'],
 ['事故复盘','要核查事故整改是否有效，哪组记录最有帮助？',['原因分析、纠正措施和复核记录','只有培训签到表','仅有事故标题和日期'],0,'将原因、措施、执行记录与后续验证放在一起，更有助于识别问题是否得到解决。','ism-code'],
 ['船舶稳性','“金光”轮事故中，哪个输入错误影响了稳性判断？',['开航日期','目的港代码','压载水数量'],2,'调查发现压载水数量输入错误，导致错误估算船舶稳性。','golden-ray'],
 ["船员记分", "2027年，船员小林在同一个记分周期内一次被记8分，另一次被记4分。两笔均已处理完毕，累计12分。他能申请参加减分学习吗？", ["能，因为累计未满15分", "不能，因为本周期内有一次被记8分"], 1, "累计未满15分只是条件之一。根据第十六条第三项，本周期内有单次记8分及以上记录的，不得申请参加减分学习。", "crew-violation-points-2026"]
];
function risk(id){
 const k=Number(id)||0,t=topics[k]||topics[0];
 frame('风险指南','以下为学习资料。航行前请按辖区查阅海事部门通告和最新气象预报。',`<section class="box live"><div class="keywords">${links(szServices.slice(0,3))}</div><a href="#/help">中国水上遇险求救　<strong>12395</strong></a></section>
 <div class="pills">${topics.map((x,i)=>`<a class="chip" aria-current="${x===t?'page':'false'}" href="#/risk/${i}">${x[1]}</a>`).join('')}</div>
 <div class="detailGrid"><section class="box text"><h2>${t[2]}</h2><p>${t[3]}</p><h3>复盘清单</h3><p class="muted">完成讨论后勾选，进度保存在本机。</p>
 ${t[4].map((q,i)=>`<label class="task"><input type="checkbox" data-check="${k}-${i}" ${checked.has(k+'-'+i)?'checked':''}>${q}</label>`).join('')}</section>
 <div class="box related"><h3>案例与法规</h3>${t[5].map(lookup).map(c=>`<a href="${path(c)}">${html(c.title||c.name)}</a>`).join('')}</div></div>`)
}
function learn(n){
 const i=quiz[Number(n)]?Number(n):0,q=quiz[i],s=answered[i],done=Object.keys(answered).length,correct=quiz.filter((v,j)=>answered[j]===v[3]).length,c=lookup(q[5]);
 frame('学习中心',`通过 ${quiz.length} 道自测题和四个情景练习，理解事故经过与法规的联系。`,`<div class="quiz box"><div class="qTop"><b>安全自测　${i+1} / ${quiz.length}</b><span>已答 ${done} 题　答对 ${correct} 题</span><button data-action="restart">重新练习</button></div>
 <div class="pills">${quiz.map(([t],j)=>`<a class="chip" aria-current="${j===i?'page':'false'}" href="#/learn/${j}">${t}</a>`).join('')}</div>
 <h2>${q[1]}</h2>${q[5]==='crew-violation-points-2026'?'<p class="muted">本站自测仅供学习，不替代海事管理机构组织的减分学习和考试。</p>':''}${q[2].map((a,j)=>`<button class="answer ${s!==undefined&&j===q[3]?'right':j===s?'wrong':''}" data-answer="${i}-${j}" ${s!==undefined?'disabled':''}>${'ABC'[j]}　${a}</button>`).join('')}
 ${s===undefined?'':`<div class="feedback" role="status"><b>${s===q[3]?'回答正确':'再看一看正确选项'}</b>　${q[4]}<br><a href="${path(c)}">研读 · ${html(c.name||c.title)}</a></div><a class="primary" href="#/learn/${(i+1)%quiz.length}">${i===quiz.length-1?'回到第一题':'下一题'}</a>`}</div>
 ${simTeaser()}
 <section class="otherCases">${section('layers','国内外案例选读','全部事故','cases')}<div id="features">${featureCards()}</div>
 <div class="pages">${[0,1].map(i=>`<button data-slide="${i}" aria-label="第 ${i+1} 组案例" aria-pressed="${feature===i}"></button>`).join('')}<span>情景示意图</span></div></section><div class="pills"><a class="chip" href="#/risk">风险指南</a><a class="chip" href="#/tour">客船图解</a><a class="chip" href="#/stats">事故统计</a></div>${section('book','情景推演')}<div class="list">${training.map(c=>row(c)).join('')}</div>`)
}
function statRows(data,k){
 const entries=Object.entries(data.reduce((a,c)=>{a[c[k]]=(a[c[k]]||0)+1;return a},{})).sort((a,b)=>b[1]-a[1]);
 return entries.map(([label,n])=>`<a class="stat" href="#/${k==='category'?'laws':'cases'}?${k==='area'?'area':'f'}=${encodeURIComponent(label)}"><span>${html(label)}</span><i><b style="width:${n/entries[0][1]*100}%"></b></i><strong>${n}</strong></a>`).join('')
}
function stats(){
 frame('数据分析','统计范围仅限本库收录的资料，不代表实际事故率或全国趋势。选择图表中的项目即可查看对应条目。',`<div class="counts">${[['典型案例',cases.length,'cases'],['法规与公约',laws.length,'laws'],['安全专题',topics.length,'risk'],['已读资料',historyIds.size,'history']].map(([s,n,k])=>`<a class="box" href="#/${k}"><strong>${n}</strong>${s}</a>`).join('')}</div><div class="statGrid"><div><section class="box"><h2>事故类型</h2>${statRows(cases,'type')}</section><section class="box"><h2>法规类别</h2>${statRows(laws,'category')}</section></div><section class="box"><h2>事发水域</h2>${statRows(cases,'area')}</section></div>`)
}
function about(){
 frame('关于知识库','供乘船出行者、滨海游客和海事从业者查阅的独立中文知识库。',`<article class="text box"><h2>深圳海事资料</h2><p>深圳海事知识库是独立公益项目，与深圳海事局无隶属关系。优先采用深圳海事局及所属单位的公开发布。官网收录的文件仍按制定机关和法定地域适用，局方答复注明原刊载平台。未找到深圳版本的内容保留原始权威来源。</p><div class="keywords"><a href="#/shenzhen">深圳专题</a>${ext(szServices[3][1],'深圳海事局官网')}</div><section class="officialDesk" id="office"><h3>联系深圳海事局</h3><p>${ext(szServices[4][1],'部门与分支机构联系方式','under')}  页面标注的更新时间为 2022 年 6 月。请先核实具体部门的收件地址和电话。也可查看${ext(szServices[3][1],'官网页尾','under')}公布的 24 小时值班电话 <a href="tel:075583797011">0755-83797011</a>。水上遇险请拨 <a href="tel:12395">12395</a>。</p><h3>查询公开文件</h3><p>${ext(szServices[5][1],'政府信息公开目录','under')} 若页面空白或只显示栏目，可从${ext(szServices[3][1],'深圳海事局首页','under')}的“政府信息公开”进入对应栏目，也可在<a href="#/shenzhen">深圳专题</a>查找已收录的文件。</p></section><h2>收录与更新</h2><p>本版整理于 ${readerData.updated}，收录 ${laws.length} 项法律法规、公约及标准，${cases.length} 起典型事故、${courts.length} 件司法案例、${guides.length} 个公众问答及 ${terms.length} 条术语。内容按主题选编，未与主管机关数据库实时同步。国际公约部分链接为官方介绍或出版信息。</p><h2>如何查证</h2><p>法规详情页列出条文导读、版本说明与来源。请在办理业务或作出专业判断前核对官方现行文本。事故资料优先链接调查报告，部分采用公开通报或转载。案例插图为 AI 生成的情景示意图，实际经过请查阅原始报告。</p><p>情景推演由原库教学素材改编，不计入事故样本。风险指南用于学习，实际航行应遵循主管机关发布的信息、适用规则和本船安全管理体系。</p><h2>资料入口</h2><div class="keywords">${links(orgLinks)}</div><h2>离线阅读</h2><p>${standalone?'你正在使用已保存的互动版。':'可在出发前保存互动版或轻量文字版，方便途中查阅。'} <a href="#/offline">${standalone?'查看离线说明':'选择下载版本'}</a></p><h2>本机数据</h2><p>检索在本地完成，收藏、笔记、浏览记录和学习进度只保存在当前浏览器。更换设备或清理网站数据后不会同步。</p></article>`)
}
function missing(){frame('未找到资料','该条目暂时无法打开。','<a class="primary" href="#/home">返回首页</a>')}
function go(hash){if(location.hash===hash)render();else location.hash=hash}
let refreshEditions
function render(top=true){
 refreshEditions=null
 visitPage()
 delete main.dataset.record
 if(dialog.open)dialog.close();mast.classList.remove('expanded');
 if(dispose){dispose();dispose=null}
 if(dialog.open)dialog.close()
 let [route,query]=location.hash.replace(/^#\/?/,'').split('?'), [p,id]=route.split('/')
 params=new URLSearchParams(query);page=({regs:'laws',regulations:'laws',learning:'learn',emergency:'help',ai:'search'})[p]||p||'home';
 document.body.classList.toggle('home',page==='home')
 if(mobileReady)document.body.classList.remove('typing')
 document.title=page==='home'?'深圳海事知识库 · Maritime Atlas':(titles[page]||'资料')+' · 海事知识库'
 header();
 if(['shenzhen','laws','cases','search','saved','history','guide','courts','glossary'].includes(page))listing()
 else if(page==='outings')outings()
 else if(page==='trip')tripPage()
 else if(page==='notes')notebook()
 else if(['case','law','exercise','answer','term','ruling'].includes(page))detail(lookup(id))
 else if(['weather','warnings','tour'].includes(page))servicePage()
 else if(page==='help')help()
 else if(page==='offline')offlinePage()
 else if(page==='sim')simulator()
 else (({__proto__:null,home,risk,stats,learn,about,compare:comparePage})[page]||missing)(id)
 $('footer').innerHTML=`<div class="wrap"><div class="footLinks">${brand}<div><a href="#/help">水上遇险</a><a href="#/risk">风险指南</a><a href="#/stats">数据分析</a><a href="#/history">阅读记录</a><a href="directory.html" class="plainLink">文字版</a><a href="#/offline">${standalone?'离线说明':'离线下载'}</a><a href="#/about">关于本站</a></div></div><div class="disclaimer">深圳海事知识库为独立公益项目，非政府网站。插图为 AI 示意，法规和通航信息请以主管机关发布的正式文本为准。</div></div>`
 dock(lookup(main.dataset.record))
 if(compact.matches&&main.dataset.record){
   const tags=$('article.text>.keywords'),notes=$('article.text>.notes')
   if(tags&&notes)notes.before(tags)
 }
 if(mobileReady&&compact.matches&&currentVisit){
    if(currentVisit.extras&&$('#moreTools')){$('.listpage').classList.add('expanded');$('#moreTools').setAttribute('aria-expanded','true')}
    if(page==='home'&&currentVisit.question!=null){
      $$('.faqList details').forEach((item,i)=>{item.open=currentVisit.question===i})
    }
 }
 if(top&&returnPosition!==null&&mobileReady){
   const y=returnPosition
   window.scrollTo(0,y)
   main.focus({preventScroll:true})
 }else if(top){
   const target=page==='law'&&params.has('article')&&main.querySelector('#located')
   if(target?.scrollIntoView){target.focus({preventScroll:true});target.scrollIntoView({block:'start'})}
   else {window.scrollTo(0,0);if(location.hash)main.focus({preventScroll:true})}
 }
 if(mobileReady)noteScroll()
}
function finder(){
 dialog.className='searchModal'
 dialog.innerHTML=`<div class="qTop"><h2 id="dialogtitle">全站检索</h2><button aria-label="关闭" data-action="close">${icon('close')}</button></div>${searchBox()}<div id="matches"></div>`
 dialog.showModal();let input=$('#dialog input');input.focus()
 input.oninput=()=>{let q=input.value.trim();let matches=catalog.map(c=>[c,score(c,q)]).filter(x=>x[1]>0).sort((a,b)=>b[1]-a[1]||Number(!!b[0].date)-Number(!!a[0].date)).slice(0,6)
 $('#matches').innerHTML=!q?`<div class="keywords">${jumpLinks()}</div>`:(matches.some(([c])=>c.id==='ask-sz-crew-pay')&&payQuery(q)&&!urgentQuery(clean(q).replace(/求助|报警/g,''))?'':serviceHit(q))+matches.map(([c])=>`<a class="match" href="${resultPath(c,q)}">${badge(c)} ${html(c.title||c.name)}</a>`).join('')||'<p>暂无结果，试试更短的关键词。</p>'};input.oninput()
}
function exportList(){
 if(!visibleItems.length)return toast('当前没有可导出的资料')
 const exported=page==='notes'?visibleItems.map(c=>({title:c.name||c.title,note:getLocal('notes-'+c.id,''),source:c.url||''})):visibleItems;const link=document.createElement('a');link.href=URL.createObjectURL(new Blob([JSON.stringify(exported,null,2)],{type:'application/json'}));link.download='海事知识库-'+titles[page]+'.json';link.click();setTimeout(()=>URL.revokeObjectURL(link.href),1000)
}
document.addEventListener('submit',e=>{if(!e.target.matches('.searchbar'))return;e.preventDefault();const q=e.target.elements.q.value.trim()
 if(!dialog.open&&page!=='home'){e.target.elements.q.dispatchEvent(new Event('input'));e.target.elements.q.blur();if(compact.matches)window.scrollTo(0,0);else $('#count').scrollIntoView({block:'nearest'});return}
 go('#/search?q='+encodeURIComponent(q))})
document.addEventListener('click',async e=>{
 const b=e.target.closest('button,a')
 if(!e.target.closest('#menu')){mast.classList.remove('expanded');$('#menu').setAttribute('aria-expanded',false)}
 if(!b)return;
 if(b.matches('.skip')){e.preventDefault();main.focus();return}
 if(b.hash&&b.hash===location.hash&&!b.target){e.preventDefault();render();return}
 const d=b.dataset;
 if(d.audience!==undefined){
   audience=Number(d.audience)
   if(currentVisit)currentVisit.audience=audience
   for(const t of $$('[data-audience]'))t.setAttribute('aria-pressed',String(t===b))
   $('#scenario').innerHTML=topicRows()
 }
 if(d.action)switch(d.action){
  case 'back':navBack();break;
  case 'contents':contents();break;
  case 'font':fontChooser();break;
  case 'share':await shareReading();break;
  case 'bookmarkHere':{
   $('article.text .fav').click()
   const on=saved.has(main.dataset.record)
   b.setAttribute('aria-pressed',String(on));b.querySelector('span').textContent=on?'已收藏':'收藏'
   break
  }
  case 'top':window.scrollTo(0,0);main.focus({preventScroll:true});break;
  case 'filters':filters();break;
  case 'clearFilters':applyFilters();break;
  case 'extra':{
   const on=$('.listpage').classList.toggle('expanded')
   b.setAttribute('aria-expanded',String(on))
   if(currentVisit)currentVisit.extras=on
   break
  }
  case 'erase':if(confirm('清除本浏览器的阅读记录？收藏和笔记会保留。')){historyIds.clear();putLocal('history',[]);render(false)}break;
  case 'theme':night=!night;theme();putLocal('night',night);break;
  case 'menu':b.setAttribute('aria-expanded',mast.classList.toggle('expanded'));break;
  case 'find':finder();break;
  case 'close':dialog.close();break;
  case 'clear':compare.clear();putLocal('comparison',[]);render(false);break;
  case 'compare':if(compare.size<2)toast('请至少选择两起案例');else go('#/compare?ids='+[...compare].join(','));break;
  case 'reset':go('#/'+page);break;
  case 'restart':Object.keys(answered).forEach(k=>delete answered[k]);putLocal('answered',{});go('#/learn/0');break;
  case 'export':exportList();break;
  case 'print':window.print();break;
  case 'copy':{
   const c=lookup(main.dataset.record)
   if(c){
    const share=sourcePermalink(c)
    try{await navigator.clipboard.writeText(share);toast('已复制线上资料链接')}catch{prompt('复制线上资料链接',share)}
   }
   break
  }
 }
 if(d.slide!==undefined){feature=+d.slide;$('#features').innerHTML=featureCards();for(let el of $$('[data-slide]'))el.setAttribute('aria-pressed',el===b)}
 if(d.fav){
   let id=d.fav;if(saved.has(id))saved.delete(id);else saved.add(id)
   toast(saved.has(id)?'已加入我的收藏':'已取消收藏');putLocal('saved',[...saved]);
   if($('[data-action=bookmarkHere]')&&mobileReady){
     const btn=$('[data-action=bookmarkHere]')
     btn.setAttribute('aria-pressed',String(saved.has(id)));btn.querySelector('span').textContent=saved.has(id)?'已收藏':'收藏'
   }
   if(page==='saved')render(false);else{const key=b.matches(':focus-visible');const parent=b.parentElement;b.outerHTML=fav(lookup(id));if(key)parent.querySelector('.fav')?.focus({preventScroll:true})}
 }
 if(d.compare){
  if(compare.has(d.compare))compare.delete(d.compare);else if(compare.size<3)compare.add(d.compare);else return toast('最多对比三起案例')
  putLocal('comparison',[...compare]);b.outerHTML=compareBtn(lookup(d.compare));$('#comparebar').innerHTML=comparison()
 }
 if(d.answer){let [i,j]=d.answer.split('-');answered[i]=+j;putLocal('answered',answered);render(false)}
})
document.addEventListener('change',e=>{let k=e.target.dataset.check;if(k){if(e.target.checked)checked.add(k);else checked.delete(k);putLocal('checked',[...checked])}})
document.addEventListener('keydown',e=>{
 if(((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='k')||(e.key==='/'&&!e.target.matches('input,textarea'))){e.preventDefault();if(!dialog.open)finder()}
 if(e.key==='Escape'){mast.classList.remove('expanded');$('#menu').setAttribute('aria-expanded',false)}
})
dialog.onclick=e=>{if(e.target===dialog)dialog.close()}
window.addEventListener('hashchange',()=>render())
if(mobileReady){
 $('#toTop').innerHTML=icon('up',23)
 document.addEventListener('toggle',e=>{
   if(e.target.matches('.faqList details')&&currentVisit)currentVisit.question=$$('.faqList details').findIndex(el=>el.open)
 },true)
}
render()
if(mobileReady)watchPolicyDate()

function notebook(){
 const notes=catalog.filter(c=>String(getLocal('notes-'+c.id,'')).trim());
 frame('研读笔记','按标题或笔记内容检索。笔记只保存在本浏览器，可导出备份。 <a href="#/saved">我的收藏</a>',`<div class="searchbar">${icon('search',22)}<input type="search" aria-label="搜索笔记" placeholder="搜索笔记或资料标题" maxlength="100"></div><div class="sort notesSort"><span id="count"></span><button class="tiny" data-action="export">导出笔记</button></div><div class="list" id="list"></div>`,'listpage')
 const input=$('.searchbar input')
 input.oninput=()=>{
  visibleItems=notes.filter(c=>clean((c.name||c.title)+' '+getLocal('notes-'+c.id,'')).includes(clean(input.value)))
  $('#count').textContent='共 '+visibleItems.length+' 篇笔记'
  $('#list').innerHTML=visibleItems.map(c=>`<article class="row"><div class="rBody"><a href="${path(c)}?note=1">${badge(c)}<h3>${html(c.title||c.name)}</h3><p class="noteCopy">${html(getLocal('notes-'+c.id,''))}</p></a></div></article>`).join('')||`<div class="empty">${icon('book',32)}<h3>${notes.length?'没有匹配的笔记':'还没有笔记'}</h3><p>打开资料，在正文末尾的「我的研读笔记」中记录想法。</p><a href="#/history">查看阅读记录</a></div>`
 }
 input.oninput();
}

