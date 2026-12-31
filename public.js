// Tools for readers. All definitions, notes and searches stay in this browser.
const guideSources=[
 ['淮南市政府 · 乘船安全须知','https://www.huainan.gov.cn/public/118325545/1259747241.html'],
 ['广州市港务局 · 乘客安全乘船指引','https://gwj.gz.gov.cn/ghzt/ggqy/content/post_8723166.html'],
 ['国家政务服务平台 · 交通出行','https://gjzwfw.www.gov.cn/col/col1118/index.html'],
 ['吴江区交通局 · 水上报警注意事项','https://www.wujiang.gov.cn/zgwj/rdwdjtcx/202512/dd006dd1ca944c4aa0763d33575b633f.shtml'],
 ['深圳海事局 · 《民心桥》第1039期答复','https://szjgdj.sz.gov.cn/home/ztzl/mxq/jmlb/content/post_1669999.html'],
 ['深圳海事局收录 · 《深圳市海上交通安全条例》第五十条','https://www.sz.msa.gov.cn/u/cms/portal_wai/202504/1744613149570.pdf#page=15']
]
const placards=[
 ['救生衣',29.5,24,'上船后先找救生衣','留意救生衣位置和穿戴示范。深圳东部休闲船乘客要在离开码头前穿好救生衣。不会穿时请船员协助。',4],
 ['客舱通道',42,38,'从座位认清撤离路线','在疏散示意图上找到自己的位置，再找到通往安全出口的路线。行李放在指定区域，给通道留出空间。',0],
 ['露天甲板',13,16,'观景时留在护栏内','拍照时别把身体探出船外，也别和其他乘客一起涌向船的一侧。带孩子出行时，留意孩子与护栏的距离。',1],
 ['救生圈',60.4,53.7,'看到有人落水怎么办？','立即呼喊并通知船员。在能保障自身安全的情况下，向落水者抛送救生圈等漂浮物，切勿盲目跳水。',1],
 ['驾驶室',75.5,45,'不用进驾驶室找船员','驾驶室属于工作区域。遇到异常，及时向乘客区域内的工作人员报告，并听从船员指挥。',1]
]
const art={
 buoy:'<circle cx="28" cy="28" r="22" stroke="#f3a688" stroke-width="1.5" fill="none"/><circle cx="28" cy="28" r="16" stroke="#ff6641" stroke-width="11" fill="none"/><circle cx="28" cy="28" r="16" stroke="#fff5e9" stroke-width="11.4" stroke-dasharray="8 17.133" transform="rotate(31 28 28)" fill="none"/><circle cx="28" cy="28" r="10" fill="none" stroke="#d2482b" opacity=".6"/><path d="M9 24Q12 11 24 9" stroke="#fff" opacity=".56" stroke-width="2" fill="none"/>',
 weather:'<circle cx="36" cy="18" r="10" fill="#ffb52e"/><path d="M24 39h16a8 8 0 0 0 0-16q-3-11-14-10-10 0-13 11a8 8 0 0 0-1 15Z" fill="#a4dff5"/><path d="M5 36q5-4 12 0t12 0 12 0 10 0v7q-5 4-11 0t-12 0-12 0-11 0Z" fill="#218ecd"/><path d="M6 48q6-4 12 0t12 0 12 0 9 0" stroke="#21c0c8" stroke-width="3" fill="none"/>',
 beam:'<path fill="#ffe289" d="M24 16 3 7v16zm9 0L54 7v16z"/><path fill="#007b75" d="m19 12 9-8 9 8zm1 2h16v9H20z"/><path fill="#f0c349" d="M24 15h8v7h-8z"/><path fill="#66cec6" d="M21 24h14l6 23H15Z"/><path fill="#017979" d="M21 24h14l1 4-17 7zm-3 16 20-7 1 6-23 7Z"/><path d="M9 49h38M17 23h22" stroke="#125270" stroke-width="3"/>',
 lex:'<path d="m8 16 25-11 15 8v29L21 52 8 43Z" fill="#496bbf"/><path d="M12 19 21 24v24l-9-6Z" fill="#31569c"/><path d="m13 16 20-8 11 5-22 8Z" fill="#f2f7ff"/><path d="M22 23 48 13v29L22 52Z" fill="#628adf"/><path d="M28 28 42 23m-14 10 10-4" stroke="#fff" stroke-width="2.4"/><path d="M29 11v10l3-3 3 1V9Z" fill="#ffb338"/>'
}
function artIcon(key){return `<svg aria-hidden="true" width="53" height="53" viewBox="0 0 56 56" stroke-linecap="round" stroke-linejoin="round">${art[key]}</svg>`}
function services(){
 return `<nav class="services" aria-label="便民服务">${[['buoy','水上遇险','中国大陆 12395','help'],['weather','深圳海况','海区天气与潮汐','weather'],['beam','航行通告','深航通与深航警','warnings'],['lex','深圳专题','本地法规与案例','shenzhen']].map(([i,title,sub,p])=>`<a href="#/${p}">${artIcon(i)}<span><b>${title}</b><small>${sub}</small><small class="compact">${({help:'12395',weather:'查预报',warnings:'查警告',shenzhen:'查资料'})[p]}</small></span></a>`).join('')}</nav>`
}
function graphic(){
 return `<div class="diagram"><div class="deck"><img loading="lazy" decoding="async" width="1683" height="934" src="ferry.jpg" alt="客船剖面示意，客舱旁有救生衣，舷侧有救生圈，船头设驾驶室。">${placards.map(([n,x,y],i)=>`<button style="left:${x}%;top:${y}%" class="marker" data-pin="${i}" aria-label="图上查看${n}" aria-pressed="${!i}"><i></i></button>`).join('')}<span class="figNote">AI 示意图 · 以实船标识为准</span></div>
 <div class="deckTabs">${placards.map(([n],i)=>`<button data-pin="${i}" aria-pressed="${!i}">${n}</button>`).join('')}</div><div class="deckText" aria-live="polite">${guideTip(0)}</div></div>`
}
function guideTip(i){
 const [,,,title,tip,s]=placards[i], [t,url]=guideSources[s];
 return `<h3>${title}</h3><p>${tip}</p>${ext(url,t,'ref')}`
}
function readerQuestions(){
 const selected=['ask-sz-weather','ask-sz-night','ask-sz-capacity','ask-sz-fishing','ask-report'].map(lookup);
 return `<div class="faqList">${selected.slice(0,5).map((c,i)=>`<details name="homeQuestions" ${i?'':'open'}><summary>${html(c.title)}${icon('down',19)}</summary><p>${html(c.summary)}</p><a class="ref" href="${path(c)}">查看依据与相关资料</a></details>`).join('')}</div>`
}
function miniNav(k){
 return `<nav class="pills" aria-label="更多海事服务">${[['guide','实用问答'],['trip','客船出行'],['outings','休闲出海'],['answer/ask-sz-crew-pay','船员维权'],['answer/ask-sz-yacht-renew','游艇办证'],['tour','客船图解'],['help','水上遇险'],['weather','海区天气'],['warnings','航行通告'],['glossary','海事词典']].map(([p,n])=>`<a class="chip" aria-current="${p===k?'page':'false'}" href="#/${p}">${n}</a>`).join('')}</nav>`
}
function help(){
 frame('水上遇险求助','适用于中国大陆水域。本站不接收报警，也不会自动发送你的位置。',`<section class="rescue box"><div>${artIcon('buoy')}<div><b>全国水上遇险求救电话</b><strong>12395</strong></div></div><a href="tel:12395" class="primary">拨打 12395</a></section>
 <div class="detailGrid"><div class="box text"><h2>先报警，说清你在哪里</h2><p>遇到危险请立即求救。不必等所有信息齐全再拨号。通话时可参考下面的提示，听从接线员指引。</p>
 <ul class="reportList"><li><b>位置</b>我在什么水域？附近有什么桥、码头或地标？如果知道经纬度，一并告知。</li><li><b>险情</b>什么时间发生了什么事？船名和船号是什么？</li><li><b>人员</b>有多少人遇险？有没有人受伤或落水？</li><li><b>联络</b>已经采取了哪些措施？报上可以回拨的号码，保持通信畅通。</li></ul>
 <p>在客船上发现险情，同时通知船员，服从现场指挥。</p></div>
 <aside class="rail"><div class="box related"><h3>资料来源</h3>${links([guideSources[4],guideSources[5],['经营性休闲船遇险报告 · 市政府令第 271 号第二十三条',lookup('sz-leisure-operation').url],guideSources[3],guideSources[1]])}</div><div class="box related"><h3>相关问答</h3>${moreLinks(guides.filter(c=>c.group==='遇险求助').slice(0,4))}</div></aside></div>${miniNav('help')}`)
}
function servicePage(){
 if(page==='tour')return frame('乘船安全图解','点选图中标记或下方名称，了解客船上的五处安全提示。实际位置以本船标识和船员说明为准。',`<div class="readerTour">${graphic()}</div>${miniNav('tour')}`)
 const weather=page==='weather'
 const panels=weather?[
 ['深圳海洋气象与潮汐','深圳市气象局','可按航程选择深圳湾、妈湾蛇口海域、大鹏湾、大亚湾等区域。看潮汐表时，核对站点、日期和预报基准。天文潮和实际水位可能有差别。',szServices[2][1],'查深圳海况'],
 ['近海与沿岸预报','中央气象台','跨海区航行时，先查经过哪些海区，再核对出发和返程时段的预报。注意页面标注的发布时间。',orgLinks[2][1],'近海预报']
 ]:[
 ['航行警告','深圳海事局 · 深航警','按编号、发布时间和影响水域查找紧急或临时信息。核对有效时段和后续解除、撤销信息。',szServices[0][1],'查看深圳航行警告'],
 ['航行通告','深圳海事局 · 深航通','核对施工、测量等活动的作业范围和起止时间。遇到延期或船舶变更，继续查阅后续通告。',szServices[1][1],'查看深圳航行通告']
 ]
 frame(weather?'深圳海区天气与潮汐':'深圳航行警告与通告',weather?'前往气象部门查看最新预报。海事通 App 也提供水文气象和安全预警信息。':'两项入口分别通往中国海事局网站上的深圳海事局专栏。本站不缓存实时航行信息。',`<div class="statGrid">${panels.map(([title,source,desc,url,btn],i)=>`<section class="box servicePanel">${artIcon(weather?'weather':'beam')}<h2>${title}</h2><b class="officialName">${source}</b><p>${desc}</p><a href="${html(url)}" class="primary" target="_blank" rel="noopener noreferrer">${btn}</a>${weather&&i===1?ext(orgLinks[3][1],'沿岸海区预报','altlink'):''}</section>`).join('')}</div>
 <div class="box hint"><h3>${weather?'还可以查什么？':'其他水域'}</h3><div class="keywords">${links(weather?orgLinks.slice(8,10):orgLinks.slice(0,2))} <a href="#/answer/ask-sz-app">深圳海事局介绍“海事通”</a></div><h3>我的船会停航吗？</h3><p>海区预报和航行信息不能直接确认某一班船是否开航。请查看客运站、渡口或承运人的当班公告。在深圳搭乘经营性休闲船，请核对<a href="#/law/sz-leisure-operation">出航时间和气象限制</a>。深圳东部另有<a href="#/law/sz-east">航行限制区域</a>。</p></div>${miniNav(page)}`)
}
function moreLinks(list){return list.map(c=>`<a href="${path(c)}">${html(c.name||c.title)}</a>`).join('')}
function publicIntro(){
 if(page==='guide'||page==='glossary')return miniNav(page)
 if(page==='cases')return `<div class="pills"><a class="chip" href="#/stats">事故统计</a><a class="chip" href="#/risk">风险专题</a><a class="chip" href="#/sim">两船相遇演示</a></div>`
 return ''
}
function referenceBox(c){
 const judicial=c.kind==='ruling'
 return `<div class="box source">${c.sz?`<h3>查阅提示</h3>`:`<h3>资料来源</h3><p>${html(c.source)}</p>${ext(c.url,judicial?'查阅法院发布原文':'查阅参考资料','primary')}`}${sourceExtras(c)}<small>${judicial?'同一网页可能包含多案。请按案名查找，适用法律以裁判当时的规定为准。':c.kind==='term'?'这里用日常语言解释术语。涉及法律定义或技术指标，请核对所引文件。':c.id===fisherId?'请向记分的渔政执法机构核实。内陆渔业须另查本省规定。':c.id===cycleId?'跨期事项请向办理记分的海事管理机构核实，本文不查询个人记录。':c.id==='ask-passenger-feedback'?'咨询投诉由主管部门受理，本站不收集订单和联系方式。':c.group==='船员权益'?'涉及具体纠纷，请向服务窗口核实办理地点和所需材料。':c.group==='船舶办事'?'请选择对应事项及受理机关，提交材料以办事指南为准。':c.group==='海事执法'?'请按违法事项、发生时间和适用条件查阅原文。':'实际乘船请留意当地公告，并听从现场工作人员指挥。'}</small></div>`
}
function matching(c){
 const words=[...new Set([c.abbr,c.short,...c.tags].filter(t=>t&&t.length>1))];
 return catalog.filter(r=>r!==c&&r.kind!==c.kind&&!r.sim).map(r=>[r,words.reduce((n,t)=>n+(clean([r.title,r.name,r.abbr,r.summary,...r.tags].join('|')).includes(clean(t))?1:0),0)]).filter(o=>o[1]).sort((a,b)=>b[1]-a[1]).slice(0,5).map(o=>o[0])
}
function termStrip(c){
 const text=clean([c.title,c.name,c.summary,c.ruling,...(c.points||c.events||[]).flat(),...c.tags].join('|'))
 const result=terms.filter(r=>r!==c&&[r.short,r.abbr].some(word=>word&&word.length>=2&&text.includes(clean(word)))).slice(0,7)
 if(!result.length)return ''
 return `<section class="vocab"><h3>文中术语</h3><div class="keywords">${result.map(r=>`<button class="keyword" data-explain="${r.id}">${html(r.abbr||r.short)}</button>`).join('')}</div></section>`
}
function explain(id){
 const c=lookup(id);if(!c||c.kind!=='term')return
 dialog.innerHTML=`<div class="qTop"><h2 id="dialogtitle">${html(c.title)}</h2><button aria-label="关闭" data-action="close">${icon('close')}</button></div><p class="definition">${html(c.summary)}</p><a class="primary" href="${path(c)}">查看来源与关联资料</a>`
 dialog.showModal()
}
function contactPanel(c){
 const box=c.contact
 if(!box)return ''
 const phone=box.phone.replace(/[^0-9]/g,'')
 return `<section class="crewDesk" aria-label="船员法律咨询">
 <h2>${html(box.name)}</h2>
 <a class="callDesk" href="tel:${phone}" aria-label="拨打法律咨询电话 ${html(box.phone)}"><svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"><path d="M3 4a2 2 0 0 1 2-2h3l2 6-2.6 1.9a15 15 0 0 0 6.7 6.7L16 14l6 2v3a2 2 0 0 1-2 2C11 21 3 13 3 4Z"/></svg>${html(box.phone)}</a>
 <p>${icon('pin',19)} <span>${html(box.address)}</span></p>
 <small>${html(box.note)}</small></section>`
}
const childTickets=[
 ['ask-shekou-child','蛇口出发','国内航线'],
 ['ask-shekou-crossing','蛇口出发','香港、澳门'],
 ['ask-airport-child','深圳机场码头','桂山岛、东澳岛'],
 ['ask-airport-macao','深圳机场码头','澳门氹仔'],
 ['ask-free-ticket','国内实名制','证件与免费票']
]
function ticketNav(c){
 if(!childTickets.some(([key])=>c.id===key))return ''
 return `<nav aria-label="按航线查儿童票" class="ticketNav">${childTickets.map(([id,from,to])=>`<a href="${path(lookup(id))}"${c.id===id?' aria-current="page"':''}><span>${from}</span><strong>${to}</strong></a>`).join('')}</nav>`
}
// Apply the effective dates in the two notices, irrespective of the reader's time zone.
const pointsEditions=[
 ['crew-violation-points-2015','2015 年版','2016 至 2026 年'],
 ['crew-violation-points-2026','2026 年版','2027 年 1 月 1 日起']
]

const changeAt=Date.UTC(2026,11,31,16)
function newPointsInEffect(){return Date.now()>=changeAt}
const penaltyDate=()=>newPointsInEffect()?'原定的五年有效期已届满。':'原定有效期至 2026 年 12 月 31 日。'
// Year-end cases use the reader's documents, never the clock, to explain individual records.
const cycleId='ask-crew-year',noticeId='crew-points-notice-2015'
const cycleExamples=[
 ['14','全年累计，未满 15 分','周期结束，按规定重新起算',[[0,9],[1,4]]],
 ['15','扣证后还没通过考试','跨年仍不能继续在船上服务',[[0,14],[1,14],[1,9]]],
 ['跨年','12 月发生，1 月才收文','先确认这笔记分属于哪一年',[[1,7],[1,20]]]
]
const fisherId='ask-fisher-year',fishLaw='marine-fisher-points'
const fishExamples=[
 ['9','处罚均已履行完毕','下一记分周期从零起算',[[2,9],[2,4]]],
 ['9','有一笔处罚还没履行完','相应记分转入下一周期',[[2,9],[2,6]]],
 ['12','满分，渔业船员证书被扣','自扣证起 6 个月内申请培训',[[2,10],[2,14],[2,17]]]
]
function cycleSwitch(c){
 return `<nav class="cycleSwitch" aria-label="按记分文书选择适用规则">
 <strong>先看文书，谁给你记的分？</strong><div>${[
   [cycleId,'海事管理机构','海事记分','15'],[fisherId,'渔政执法机构','海洋渔业','12']
 ].map(([key,org,regime,mark])=>{
   const active=c.id===key
   return `<a href="#/answer/${key}"${active?' aria-current="page"':''}><b>${org}${icon(active?'check':'next',16)}</b><span>${regime} · 满 ${mark} 分</span></a>`
 }).join('')}</div></nav>`
}
function cycleLinks(pairs){
 return pairs.map(([i,n])=>{
    const [id,year]=i===2?[fishLaw,'渔业办法']:pointsEditions[i]
    return `<a href="#/law/${id}?article=${n}">${year} · 第 ${n} 条${icon('next',14)}</a>`
 }).join('')
}
function cycleAnswer(c){
 const opened=mobileReady&&currentVisit?.expandedCases||[]
 const fish=c.id===fisherId
 const examples=(fish?fishExamples:cycleExamples).map(([mark,title,outcome,articles],i)=>{
  const note=c.steps[i][1]
  return `<details class="cycleCase" data-example="${i}" ${opened.includes(i)?'open':''}>
   <summary><span class="cycleMark">${mark}${fish||i<2?'<small>分</small>':''}</span><span class="cycleFact"><b>${title}</b><span>${outcome}</span></span>${icon('down',18)}</summary>
   <div class="cycleProof"><p>${html(note)}</p><div class="cycleLinks">${cycleLinks(articles)}
   ${!fish&&i===1?'<a href="#/answer/ask-crew-points">去哪里报名、考试？'+icon('next',14)+'</a>':''}
   ${!fish&&i===2?`<a href="#/law/${noticeId}">2015 年配套通知 · 第三部分${icon('next',14)}</a>`:''}</div></div>
  </details>`
 }).join('')
 return `${cycleSwitch(c)}<p class="definition cycleIntro">${html(c.summary)}</p>
 <section class="cyclePanel" aria-labelledby="caseLabel"><div class="caseBand"><h2 id="caseLabel">三种模拟情形</h2><span>展开查依据</span></div>${examples}</section>
 <div class="cycleNext"><h2>${html(c.steps[3][0])}</h2><p>${html(c.steps[3][1])}</p></div>
 ${fish?`<div class="cycleLinks">${cycleLinks([[2,13],[2,18]])}</div>`:pointsNav(c)}${ext(c.extra[1],html(c.extra[0]),"under")}`
}
function businessDesk(c){
 const portal=lookup('ask-service-move')
 if(c.id==='ask-yacht-electronic')return `<div class="deskLinks">${ext(portal.extra[1],'去海事一网通办 ↗','onlineDesk')}<a href="${path(portal)}">原系统下线后去哪里办？${icon('next',16)}</a></div>`
 if(c.id!==portal.id)return ''
 return `<nav class="deskLinks" aria-label="选择海事业务入口">${ext(c.extra[1],'海事一网通办 ↗','onlineDesk')}${ext(c.backup[1],'海事通电脑端 ↗')}</nav>`
}
function extraStep(c,n){
 if(c.id==='ask-service-move'&&n===2)return '<div class="deskLinks"><a href="tel:4000100220">系统服务咨询　400-010-0220</a></div>'
 if(c.id==='ask-crew-points'&&n===2)return `<div class="cycleLinks">${cycleLinks([[0,11],[1,12]])}</div>`
 if(c.id==='ask-crew-points'&&n===4)return `<div class="cycleLinks"><a href="#/law/${noticeId}">2015 年配套通知 · 第五部分${icon('next',14)}</a>${cycleLinks([[1,13]])}</div>`
 if(c.id==='ask-crew-changes'&&n===1)return `<div class="cycleLinks"><a href="#/law/${noticeId}">2015 年配套通知 · 第七部分${icon('next',14)}</a></div>`
 if(c.id==='ask-crew-deduction'&&n===2)return `<div class="cycleLinks">${cycleLinks([[1,15],[1,16]])}</div>`
 return ''
}
function crossYearLink(c){
 if(c.id===fishLaw)return `<a class="openCases" href="#/answer/${fisherId}">${icon('calendar',20)}<span>同样记 9 分，为什么有人要转到下一年？</span>${icon('next',17)}</a>`
 if(!pointsEditions.some(([id])=>id===c.id)&&!['ask-crew-changes','ask-crew-deduction','ask-crew-points',noticeId].includes(c.id))return ''
 return `<a class="openCases" href="#/answer/${cycleId}">${icon('calendar',20)}<span>跨年怎么算？先分海事和渔政</span>${icon('next',17)}</a>`
}
// Keep the chosen document and any draft notes in place across midnight or a suspended tab.
function watchPolicyDate(){
 let seen=newPointsInEffect(),timer
 const update=()=>{
   clearTimeout(timer)
   const active=newPointsInEffect()
   if(!active)timer=setTimeout(update,Math.min(86400000,Math.max(1,changeAt-Date.now())))
   if(active===seen)return
   seen=active
   const focused=document.activeElement
   const track=focused?.closest('#suggest a,#list a,#matches a')
   const href=track?.getAttribute('href')
   const region=track?.closest('#suggest,#list,#matches')?.id
   for(const node of $$('[data-law-state]')){
     const status=lawState(lookup(node.dataset.lawState))
     if(status){
       node.textContent=status
       node.classList.toggle('past',status!=='已施行')
     }
   }
   for(const node of $$('[data-old-term]'))node.textContent=penaltyDate()
   for(const nav of $$('.editionNav')){
     const tag=nav.querySelector('b')
     const dest=nav.querySelectorAll('div a span')[active?1:0]
     if(tag&&dest)dest.append(tag)
   }
   if($('#list [data-law-state]')&&$('.listpage input[type=search]')?.value)refreshEditions?.()
   const hints=$('#suggest')
   if(hints&&!hints.hidden) $('.homeSearch input')?.oninput?.()
   if(dialog.open&&$('#matches'))$('#dialog input')?.oninput?.()
   if(region&&href&&!track.isConnected)$$('#'+region+' a').find(a=>a.getAttribute('href')===href)?.focus({preventScroll:true})
 }
 update()
 window.addEventListener('pageshow',update)
 window.addEventListener('focus',update)
 document.addEventListener('visibilitychange',()=>{if(!document.hidden)update()})
 document.addEventListener('toggle',e=>{
    if(!currentVisit||!e.target.matches?.('.cycleCase')||!e.target.isConnected)return
    currentVisit.expandedCases=$$('.cycleCase[open]').map(el=>Number(el.dataset.example))
 },true)
 const unfolded=new Set()
 window.addEventListener('beforeprint',()=>{for(const el of $$('.cycleCase:not([open])')){unfolded.add(el);el.open=true}})
 window.addEventListener('afterprint',()=>{for(const el of unfolded)el.open=false;unfolded.clear()})
}
// Limit lookups are scoped to the jurisdiction. Never derive a vessel's position from a place name.
const localRule='sz-navigation'
function navigationTopic(t){
 if(!t||/第\d+条|事故|案例|碰撞|判决|法院|欠薪|船票|停航|乘客|船班|船期|几点开|开不开|时刻表|退票|什么时候开|海事处罚|记分|扣分/.test(t))return
 const speeding=/限速|航速限制|速度限制|限多少|能开多快|最多几节|(?:多少|几|[0-9]+)节(?!假|气)|船速上限|最高航速|最快能开|限制航速/.test(t)
 const vessel=/水域|船|海上|航道|游艇|港池|海事|航速|海域|浮标|限速示意图/.test(t)
 if(speeding&&vessel&&/香港|澳门|珠海|广西|海南|广州|福建|上海|山东|江苏|浙江|大连|湛江|国外/.test(t)&&!/深圳水域船舶安全航行规定/.test(t))return -1
 if(!/深圳|深海通航|蛇口|铜鼓航道|大鹏湾|大铲北|赤湾航道|茅洲河|深中通道|深港|蛇口邮轮/.test(t))return
 if(/高速公路|公里每小时|汽车|机动车|地铁|高速路|公交|隧道测速/.test(t))return
 if(/富余水深|富裕水深|船底余量/.test(t))return 6
 if(/富裕高度|富余高度|架空管线/.test(t))return 7
 if(/能见度|米能过桥|大雾|风力|台风|雾天/.test(t)&&/桥区|过桥|通航孔|桥孔/.test(t))return 31
 if(/桥区/.test(t)&&/范围|几米|多大|多少米|边界/.test(t))return 46
 if(/桥区/.test(t)&&/锚泊|抛锚|钓鱼|捕捞|追越|掉头/.test(t))return 28
 if(/桥区|过桥/.test(t)&&/港珠澳|深中通道/.test(t))return 33
 if(/禁锚|锚泊限制/.test(t))return 36
 if(/大鹏湾/.test(t)&&/推荐航线/.test(t))return /边界|范围|坐标/.test(t)?43:25
 if(/深圳西部/.test(t)&&/公共航路|定线制/.test(t))return /边界|范围|坐标/.test(t)?42:21
 if(/内河通航水域|茅洲河/.test(t)&&/范围|水域|边界|坐标/.test(t))return 41
 if(/蛇口/.test(t)&&/(?:高速客船.*(?:专用|航道|开多快|限速|浮标|港池|节|航速|规定))|高速客船专用航道|g(?:[1-9]|10)号?浮标/.test(t))return 24
 if(speeding&&/蛇口/.test(t)&&/高速客船/.test(t))return 24
 if(!speeding||!vessel&&!/东部|深海通航|蛇口|铜鼓|赤湾/.test(t))return
 if(/游艇/.test(t))return 38
 if(/休闲船|观光船/.test(t)&&/东部|大鹏/.test(t))return 39
 if(/渔船/.test(t))return 40
 if(/高速船|高速客船|休闲船|观光船/.test(t))return 0
 return 11
}
function waterIndex(c,active=0){
 if(c.id!==localRule)return ''
 const full=[[11,'分区限速与附图'],[24,'蛇口高速客船'],[39,'东部载客休闲船'],[38,'游艇限制水域'],[6,'富余水深'],[25,'大鹏湾推荐航线'],[31,'桥区禁止通行'],[41,'深圳内河范围']]
 if(active&&![11,24,38,39,40].includes(active))return ''
 const rows=active?full.slice(0,4):full
 const msg=active?'请核对船型和水域。限速上限不等于当时的安全航速。':'按船型或水域查条文'
 return `<nav class="waterIndex${active?' inlineTopics':''}" aria-label="深圳水域航行规定条文索引">
 <strong>${msg}</strong><div>${rows.map(([n,label])=>`<a href="#/law/sz-navigation?article=${n}"${active===n?' aria-current="page"':''}><small>第${n}条</small>${label}</a>`).join('')}</div>
 ${ext(c.chart[1],'深圳海事局限速示意图 · PDF 约 56 MB ↗','chartLink')}
 <span>官方图注提示不宜作航行用途。${active?'<a href="#/warnings">查最新航行通告与警告</a>':'点开后可能直接下载，请留意流量。'}</span>
 </nav>`
}
function provisionBody(c,s,n){
 const speed=c.speedRows?.[n]
 if(!speed)return `<p>${html(s)}</p>`
 const [scope,pairs,notes]=speed
 return `<p>${html(scope)}</p><dl aria-label="分段或分区航速上限" class="speedList ${n===24?'routeLegs':''}">${pairs.map(([name,num])=>`<div><dt>${html(name)}</dt><dd>${num}<span> 节</span></dd></div>`).join('')}</dl><p>${html(notes)}</p>`
}

function lawState(c){
 switch(c.id){
  case 'marine-environment-law':return '已废止'
  case noticeId:
  case 'crew-violation-points-2015':return newPointsInEffect()?'已废止':'施行至 2026 年底'
  case 'crew-violation-points-2026':return newPointsInEffect()?'已施行':'尚未施行'
  case 'maritime-penalty-procedure':return newPointsInEffect()?'原期限已届满':'即将届满'
  default:return ''
 }
}
function applicability(c,compact=false){
 const state=lawState(c)
 if(!state||c.id==='marine-environment-law')return ''
 if(c.id==='maritime-penalty-procedure'){

   return `<aside class="legalAlert"><b>有效期提示</b><span data-old-term>${penaltyDate()}</span>适用 2027 年及以后的事项前，请先向主管机关核实是否续期或已有新文件。${compact?'':'<a href="#/law/maritime-penalty-procedure?article=92">查看第九十二条</a>'}</aside>`
 }
 if(compact){
  const earlier=c.id===noticeId||c.id===pointsEditions[0][0]
  const dates=earlier?'2016 至 2026 年适用':'2027 年 1 月 1 日起施行'
  return `<div class="editionDate">${dates} · <a href="#/answer/ask-crew-changes">对照新旧条文</a></div>`
 }
 return ''
}
function pointsNav(c){
 if(!pointsEditions.some(([id])=>id===c.id)&&![noticeId,cycleId,'ask-crew-points','ask-crew-deduction','ask-crew-changes'].includes(c.id))return ''
 const idx=newPointsInEffect()?1:0
 const compare=c.id==='ask-crew-changes'
 const links=pointsEditions.map(([id,label,dates],i)=>`<a href="${path(lookup(id))}"${c.id===id?' aria-current="page"':''}><span>${label}${idx===i?'<b>当前施行</b>':''}</span>${dates}</a>`)
 return `<nav class="editionNav" aria-label="船员违法记分办法版本"><strong>按施行时间查阅</strong><div>${links.join('')}</div><p>${compare?'': '<a href="#/answer/ask-crew-changes" class="under">对照新旧条文</a>'}${c.id==='ask-crew-deduction'?'<a href="#/learn/6" class="under">试做一道减分自测题</a>':'<a href="#/answer/ask-crew-deduction" class="under">记 8 分还能减分吗？</a>'}</p></nav>`
}
function editionLinks(c,position){
 if(c.id!=='ask-crew-changes')return ''
 const topics=[[[0,15],[1,15],[1,18]],[[0,5],[1,5]],[[0,11],[1,12]],[[1,9],[1,19]],[[1,15],[1,16]]]
 return `<div class="jumpLaw">${topics[position].map(([i,n])=>{
  const [id,year]=pointsEditions[i]
  return `<a href="${path(lookup(id))}?article=${n}">${year} · 第 ${n} 条</a>`
 }).join('')}</div>`
}
function yachtNav(c){
 if(c.group!=='游艇出行与办证'&&c.id!=='yacht-safety'&&c.id!=='yacht-license')return ''
 const sections=[
 ['ask-yacht-type','分辨船型'],['ask-yacht-anchor','航行与停泊'],['ask-yacht-exam','考试与补考'],['ask-yacht-scope','驾驶范围'],
 ['ask-sz-yacht-renew','深圳换证'],['ask-yacht-expired','过期处理'],['ask-yacht-lost','遗失补办'],['ask-yacht-electronic','电子证照']]
 return `<nav aria-label="游艇常见问题" class="yachtNav"><strong>${icon('compass',19)} 游艇出行与办证</strong><div>${sections.map(([id,title])=>`<a href="${path(lookup(id))}"${c.id===id?' aria-current="page"':''}>${title}</a>`).join('')}</div></nav>`
}

function answerContent(c){
 if(c.id===cycleId||c.id===fisherId)return cycleAnswer(c)
 return `${contactPanel(c)}<p class="definition">${html(c.summary)}</p>${businessDesk(c)}${readerBridge(c)}${crossYearLink(c)}${ticketNav(c)}${editionLinks(c,0)}${(c.steps||[]).map(([h,t],i)=>`<h2>${html(h)}</h2><p>${html(t)}</p>${editionLinks(c,i+1)}${extraStep(c,i+1)}`).join('')}${c.extra&&c.id!=='ask-service-move'?ext(c.extra[1],html(c.extra[0]),'under'):''}${pointsNav(c)}${yachtNav(c)}`
}
function publicDetail(c){
 const judicial=c.kind==='ruling',question=c.kind==='answer',parent=judicial?'courts':question?'guide':'glossary'
 const linksTo=[...new Set([...(c.relatedIds||[]),...(c.laws||[])])]
 const related=linksTo.length?linksTo.map(lookup).filter(Boolean):matching(c)
 const panel=judicial?`<p class="origin">${html(c.caseName)}</p><h2>案情</h2><p>${html(c.facts)}</p><h2>${html(c.outcome||'法院如何认定')}</h2><p>${html(c.ruling)}</p><h2>读案提示</h2><p>${html(c.lesson)}</p>`:answerContent(c)
 main.innerHTML=`<div class="wrap interior"><div class="breadcrumbs"><a href="#/home">首页</a> / <a href="#/${parent}">${titles[parent]}</a></div><div class="detailGrid"><article class="box text"><div class="detailTop"><div class="labels">${badge(c)}${stamp(c)}</div><div class="tools">${fav(c)}<button data-action="copy" aria-label="复制链接">${icon('copy',18)}</button><button data-action="print" aria-label="打印">${icon('print')}</button></div></div>
 <h1>${html(c.title)}</h1>${question?panel+scopeText(c):scopeText(c)+panel}<div class="keywords">${c.tags.map(topicLink).join('')}</div>${termStrip(c)}
 <details class="notes" ${params.get('note')==='1'?'open':''}><summary>我的研读笔记</summary><textarea aria-label="我的研读笔记" id="notes" maxlength="4000" placeholder="只保存在本浏览器">${html(getLocal('notes-'+c.id,''))}</textarea><small>输入后自动保存。可在「我的收藏」查看研读笔记。</small></details></article>
 <aside class="rail">${referenceBox(c)}<div class="box related"><h3>${judicial?'延伸阅读':'还可以了解'}</h3>${moreLinks(related.length?related:catalog.filter(x=>x.kind===c.kind&&x!==c).slice(0,3))}${judicial?'<small>仅按主题关联，所列版本不一定是本案裁判依据。</small>':''}</div></aside></div>${question?miniNav('guide'):''}</div>`
 bindNotes()
}
function bindNotes(){
 const node=$('#notes')
 node.oninput=e=>putLocal('notes-'+e.target.closest('main').dataset.record,e.target.value);
 if(params.get('note')==='1')requestAnimationFrame(()=>node.focus())
}
document.addEventListener('click',e=>{
 const pin=e.target.closest('[data-pin]'),definition=e.target.closest('[data-explain]')
 if(pin){const n=Number(pin.dataset.pin);for(const b of $$('[data-pin]'))b.setAttribute('aria-pressed',b.dataset.pin===String(n));$('.deckText').innerHTML=guideTip(n)}
 if(definition)explain(definition.dataset.explain)
})


const standalone=false
function offlinePage(){
 const packed=standalone
 const content=packed?'':`<div class="statGrid" id="editions">
 <article class="box servicePanel">${artIcon('beam')}<h2>完整互动版</h2><p>保留搜索、插图、海面动效、会遇演示和课堂练习。建议用系统浏览器打开。</p><a class="primary" href="atlas-offline.html" download="海事知识库.html">下载互动版 · 约 4.6 MB</a></article>
 <article class="box servicePanel">${artIcon('lex')}<h2>轻量文字版</h2><p>保留全部 ${catalog.length} 条资料及来源。无需运行脚本，点开标题就能读，适合弱网下载。</p><a class="primary" href="directory.html" download="海事知识库-文字版.html">下载文字版 · 约 300 KB</a></article></div>`
 frame(packed?'正在使用离线版':'把知识库带上船',packed?'这份文件包含全部站内资料，无需联网即可阅读。':'出发前保存到手机或电脑。两种版本都只需下载一个 HTML 文件。',`${content}
 <div class="box text"><h2>离线阅读须知</h2><p>本期整理于 ${readerData.updated}。断网后不会自动更新资料。请联网查看原始文件、实时天气和航行警告。</p>
 <p>如果点击下载后显示网页，请用浏览器的下载或保存功能将文件存到本机。部分应用内的文件预览不支持交互，可改用浏览器打开。</p>
 <p>下载包不含你的笔记、收藏或浏览记录。离线文件与在线网页的个人记录各自保存。需要备份笔记时，可在<a href="#/notes">研读笔记</a>中导出。</p>
 <a href="#/help" class="quicksource">水上遇险求助 · 12395</a>${packed?ext('https://01lovesyou.github.io/-maritime-knowledge-/','联网查看新版','quicksource'):''}</div>`)
}

function stamp(c){
 if(c.publisher)return `<span class="publisher">${html(c.publisher)}</span>`
 return c.sz?`<span class="sourceStamp" title="${html(c.source)}">${html(c.sz)}</span>`:''
}
function readableSource(c){
 // These Shenzhen pages may deliver a blank document on some networks.
 if(!['crew-license','ask-crew-age','ask-vessel-service','sz-navigation'].includes(c.id))return ''
 const guide=c.id==='sz-navigation'
 const [title,url]=guide?c.extra:c.backup
 return `<div class="directSource">${ext(url,html(title),'under')}<small>${guide?'解读供参考。原文可能直接下载，请按标注页码查阅。':'深圳海事局页面若未显示正文，可直接查阅此同版资料。'}</small></div>`
}
function scopeText(c){
 if(!c.sz)return c.scope?`<div class="scopeText"><b>适用范围</b>${html(c.scope)}</div>`:''
 return `<div class="scopeText">${c.scope&&!c.date?`<div><b>适用范围</b>${html(c.scope)}</div>`:''}<div><b>资料来源</b>${html(c.source)} ${ext(c.url,szAction(c),'under')}</div>${c.id===localRule?ext(c.backup[1],'查发布通知与下载页','under'):''}${readableSource(c)}</div>`
}
function szAction(c){
 const pdf=/\.pdf(?:#|$)/i.test(c.url)?' · PDF':''
 return (c.date?'查看调查报告':c.sz==='深圳海事答复'?'查看访谈原文':c.sz==='深圳海事收录'?'查看收录原文':'查看深圳海事原文')+pdf
}
function sourceExtras(c){
 return (c.backup&&!readableSource(c)?ext(c.backup[1],'另查 · '+html(c.backup[0]),'altlink'):'')+(c.szRef?`<div class="sourceAdd"><b>深圳海事相关资料</b>${ext(c.szRef[1],html(c.szRef[0]),'altlink')}${c.id==='colregs'?'<a class="altlink" href="#/law/sz-navigation">查阅站内导读与深圳海事局解读</a>':''}</div>`:'')+(c.sz?'<a href="#/shenzhen" class="altlink">浏览深圳专题</a>':'')
}
function szCases(){
 const selected=['sz-shunda-2024','sz-shekou-lithium-2024','sz-jiaochangwei-2023','sz-fanshi-wind-2024'].map(lookup)
 return `<div class="szCases">${selected.map(c=>`<a href="${path(c)}"><span class="tag">${c.type}</span><div><h3>${html(c.title)}</h3><small>${c.date.replaceAll('-','.')}　·　${html(c.source.split(' · ').at(-1))}</small></div></a>`).join('')}</div>`
}
function szSourceTabs(filter){
 return `<div class="bySource" role="group" aria-label="资料来源">${[['','全部来源'],['深圳海事发布','深圳海事发布'],['深圳海事收录','官网收录'],['深圳海事答复','公开答复']].map(([key,name])=>`<button data-origin="${key}" aria-pressed="${filter===key}">${name}</button>`).join('')}</div>`
}
function szIntro(){
 return `<nav class="szServices" aria-label="深圳查询入口">${szServices.slice(0,4).map(([label,u],i)=>`<a href="${html(u)}" target="_blank" rel="noopener noreferrer">${artIcon(['beam','lex','weather','buoy'][i])}<span>${['航行警告','航行通告','海况潮汐','海事局官网'][i]}<small>${['深航警','深航通','深圳市气象局','机构与办事服务'][i]}</small></span></a>`).join('')}</nav><a class="crewQuick" href="#/answer/ask-sz-crew-pay">${icon('scale',21)}<b>船员权益</b><span>欠薪咨询和盐田服务窗口</span></a>`
}
