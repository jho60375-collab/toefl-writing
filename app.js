'use strict'
const $ = sel => document.querySelector(sel)
const $$ = sel => Array.from(document.querySelectorAll(sel))
const root = $('#main')
const modal = $('#modal')
const h = s => String(s ?? '').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
const pad = n => String(n).padStart(2,'0')
const wordCount = text => (text.match(/[A-Za-z]+(?:[’'-][A-Za-z]+)*/g)||[]).length
const dateText = ts => new Date(ts).toLocaleString('zh-CN',{month:'short',day:'numeric',hour:'2-digit',minute:'2-digit',hour12:false})
const names = {imitate:'模仿写作',sentence:'句子重组',email:'邮件写作',discuss:'学术讨论'}
const icons = {
 left:'<path d="M19.5 12H4.5m7-7-7 7 7 7"/>',
 right:'<path d="M4.5 12h15m-7-7 7 7-7 7"/>',
 back:'<path d="m14.5 5.5-6.5 6.5 6.5 6.5"/>',
 next:'<path d="m9 5.5 6.5 6.5L9 18.5"/>',
 out:'<path d="M5.5 18.5 18 6M6 6h12v12"/>',
 down:'<path d="m6 9 6 6 6-6"/>',
 book:'<path d="M6 4a1.8 1.8 0 0 1 1.8-1.5h8.4A1.8 1.8 0 0 1 18 4v17l-6-4-6 4Z"/>',
 list:'<path d="M8.5 5.5H21m-12.5 6.5H21M8.5 18.5H21"/><path stroke-width="2.8" d="M3.5 5.5h.01M3.5 12h.01M3.5 18.5h.01"/>',
 clock:'<path d="M3 11a9 9 0 1 1 2 6M3 5v6h6M12 7v5l3 2"/>',
 timer:'<circle cx="12" cy="13.5" r="8"/><path d="M10 2h4m-2 0v3m0 4v5m7-8 1-1"/>',
 menu:'<path d="M3 7h18M3 12h18M3 17h18"/>',
 close:'<path d="m5 5 14 14M5 19 19 5"/>',
 check:'<path d="m4 12 5 5L20 6"/>',
 plus:'<path d="M5 12h14M12 5v14"/>',
 full:'<path d="M9 4H4v5m0-5 6 6m5-6h5v5m0-5-6 6M4 15v5h5m-5 0 6-6m4 0 6 6m-5 0h5v-5"/>',
 pen:'<path d="m4 15 12-12 5 5-12 12-6 1 1-6Zm9-9 5 5M4 15l5 5"/>',
 search:'<circle cx="10.5" cy="10.5" r="7.5"/><path d="m16 16 5 5"/>',
 reset:'<path d="M3 12a9 9 0 1 1 2.5 6.2M3 6v6h6"/>',
 copy:'<rect x="8" y="8" width="12" height="13" rx="2"/><path d="M15 5V4a1 1 0 0 0-1-1H4a1 1 0 0 0-1 1v11a1 1 0 0 0 1 1h1"/>',
 lines:'<path d="M3 5h18M3 12h11M3 19h16"/>',
 open:'<path d="M12 6Q8 3 2 5v14q6-2 10 1 4-3 10-1V5q-6-2-10 1v14"/>'
}
function icon(name,n=18) {
 return `<svg width="${n}" height="${n}" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">${icons[name]}</svg>`
}
function button(action,label,klass='link',extra='') {
 return `<button type="button" class="${klass}" data-do="${action}" ${extra}>${label}</button>`
}
const iconBtn = (action,name,label,extra='') => button(action,icon(name,20),'icon-button',`title="${h(label)}" aria-label="${h(label)}" ${extra}`)
const key='folio.writing.v1'
function emptyState(){
 return {version:1,drafts:{},attempts:[],saved:[],custom:[],review:{},last:'i1'}
}
let data = emptyState(), writable=true
function warn(message) {
 $('#warning').hidden=false
 $('#warning').textContent=message
}
function validated(raw) {
 const validTime=t=>Number.isSafeInteger(t)&&t>0&&t<8640000000000000
 const validText=(s,max=30000)=>typeof s==='string'&&s.length<=max
 const okResponse=(id,a)=>Object.hasOwn(byId,id)&&validTime(a.ts)&&
    (byId[id].type==='sentence' ? Array.isArray(a.picks)&&a.picks.every(i=>Number.isInteger(i)&&byId[id].parts[i])&&new Set(a.picks).size===a.picks.length : validText(a.text))
 if (!raw||raw.version!==1||!Array.isArray(raw.attempts)||!raw.attempts.every(a=>okResponse(a.id,a))||
    !raw.drafts||!Object.entries(raw.drafts).every(([id,d])=>okResponse(id,d))||
    !Array.isArray(raw.custom)||!raw.custom.every(w=>/^c\d+$/.test(w.id)&&validText(w.term,100)&&validText(w.meaning,200)&&validText(w.example,500))||
    !Array.isArray(raw.saved)||!raw.saved.every(id=>/^w\d+$/.test(id)&&vocabulary.some(w=>w.id===id)||raw.custom.some(w=>w.id===id))||
    !raw.review||!Object.entries(raw.review).every(([id,r])=>/^[wc]\d+$/.test(id)&&validTime(r.due)&&Number.isInteger(r.level)&&r.level>=0&&r.level<=5)) throw Error('备份文件格式不正确')
 const result=emptyState()
 for(const id of Object.keys(raw.drafts)){
   const d=raw.drafts[id]
   result.drafts[id]=byId[id].type==='sentence'?{picks:d.picks,ts:d.ts}:{text:d.text,ts:d.ts}
 }
 result.saved=[...new Set(raw.saved)]
 result.review=Object.fromEntries(Object.entries(raw.review))
 result.custom=raw.custom.map(w=>({...w,category:'自收录',link:null}))
 result.attempts=raw.attempts.map(a=>byId[a.id].type==='sentence'?{id:a.id,picks:a.picks,ts:a.ts}:{id:a.id,text:a.text,ts:a.ts})
 if(lessons.some(l=>l.id===raw.last))result.last=raw.last
 return result
}
try {
 const stored=localStorage.getItem(key)
 if(stored)data=validated(JSON.parse(stored))
} catch {
 writable=false
 warn('无法读取本地记录，已暂停自动保存。离开前请在「数据备份」中导出本次练习。')
}
function persist(){
 if(!writable)return false
 try{ localStorage.setItem(key,JSON.stringify(data));return true }
 catch{ warn('当前浏览器无法保存进度，请在离开前导出备份。');return false }
}
let toastHandle
function toast(text){
 const t=$('#toast')
 t.hidden=false
 t.textContent=text
 clearTimeout(toastHandle)
 toastHandle=setTimeout(()=>{t.hidden=true},2400)
}
function pop(title,html,cls=''){
 modal.className=cls
 modal.innerHTML=`<header class="row"><h2 id="modal-title">${title}</h2>${iconBtn('close','close','关闭')}</header>${html}`
 if(!modal.open)modal.showModal()
 modal.scrollTop=0
}
modal.addEventListener('close',()=>{if(!modal.open)modal.replaceChildren()})
modal.addEventListener('click',e=>{
 if(e.target!==modal)return
 const b=modal.getBoundingClientRect()
 if(e.clientX<b.x||e.clientX>b.right||e.clientY<b.y||e.clientY>b.bottom)modal.close()
})
function picture(art,cls=''){
 const [cn,title,artist,year]=gallery[art]
 return `<figure class="plate ${cls}">
   <button class="painting" data-do="art:${art}" aria-label="欣赏《${cn}》和选画解读">
    <img src="./assets/art/${art}.webp" data-art="${art}" style="--pos:${gallery[art][5]}" alt="${artist}《${cn}》">
    <span>${icon('full',17)}</span>
   </button>
   <figcaption><button data-do="art:${art}"><i lang="en" title="${h(title)}">${h(title)}</i><span>${h(artist)}, &nbsp;${h(year)}</span></button></figcaption>
 </figure>`
}
function artDetail(art){
 const [cn,title,artist,year,why,,url]=gallery[art]
 const q=lessons.find(l=>l.art===art)
 pop(`《${h(cn)}》`,`<img id="original" alt="${h(title)}" src="./assets/art/${art}.webp">
 <div class="row artline"><span><i>${h(title)}</i> · ${h(artist)}, ${h(year)}</span>${button('toggleArt','查看原色')}</div>
 <p>${h(why)}</p>
 <div class="row art-links"><a class="link secondary" href="${h(url)}" target="_blank" rel="noreferrer">${url.includes('nga.gov')?'美国国家美术馆':'维基共享资源'} · 公有领域 ${icon('out',15)}</a>
 ${current===q?`<a class="link" href="#/art">画作索引 ${icon('right',16)}</a>`:`<a class="link" href="${routeFor(q)}">仿写 · ${h(q.title)} ${icon('right',16)}</a>`}</div>`,'art-detail')
}
const allWords=()=>[...data.custom,...vocabulary]
const word=id=>allWords().find(w=>w.id===id)
const saved=id=>data.saved.includes(id)
const latest=id=>data.attempts.find(a=>a.id===id)
const lessonWord=q=>q.wordId
const imageOf=q=>q.art||topicArt[q.category]
const routeFor=q=>q.type==='imitate'?'#/imitate/'+q.id:'#/practice/'+q.type+'/'+q.id
const currentIndex=q=>collections[q.type].indexOf(q)
const grouped=()=>location.hash.split('?')[0].endsWith('/topic')
function activeBank(q){
 const params=new URLSearchParams(location.hash.split('?')[1])
 return {topic:q&&grouped()?q.category:(params.get('group')||'全部'),find:(params.get('find')||'').slice(0,80),fresh:params.get('new')==='1'}
}
function bankSuffix(filters,listing=false){
 const params=new URLSearchParams()
 if(listing&&filters.topic!=='全部')params.set('group',filters.topic)
 if(filters.find)params.set('find',filters.find)
 if(filters.fresh)params.set('new','1')
 return (!listing&&filters.topic!=='全部'?'/topic':'')+(params.size?'?'+params:'')
}
const normalize=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[’‘]/g,"'").trim()
const bankText=new Map()
function fits(q,f){
 if(f.topic!=='全部'&&q.category!==f.topic||f.fresh&&latest(q.id))return false
 if(!f.find)return true
 const query=normalize(f.find)
 if(/^[ised]?\d+$/.test(query))return q.id===query||Number(query)===Number(q.id.slice(1))
 if(!bankText.has(q)){
  const fields=[q.category,q.title,q.context,q.model,q.translation,q.term,q.meaning,q.prompt,q.subject,q.to,q.tip,q.parts?.join(' '),q.posts?.flat().join(' '),q.points?.join(' '),artistNames[gallery[imageOf(q)][2]],...gallery[imageOf(q)].slice(0,3)]
  bankText.set(q,normalize(fields.join(' ')))
 }
 return query.split(/\s+/).every(token=>bankText.get(q).includes(token))
}
function sequence(q){
 const filters=activeBank(q)
 return collections[q.type].filter(item=>item===q||fits(item,filters))
}
function siblingLink(q,offset) {
 const items=sequence(q)
 const peer=items[(items.indexOf(q)+offset+items.length)%items.length]
 return routeFor(peer)+bankSuffix(activeBank(q))
}
function nextAction(q){
 return sequence(q).length>1?`<a class="primary" href="${h(siblingLink(q,1))}">下一题 ${icon('right')}</a>`:button('catalog','返回目录 '+icon('list',16),'primary')
}
function bankControls(count){
 return `<div class="bank-tools">
   <label class="search">${icon('search',17)}<input type="search" id="bank-query" maxlength="80" placeholder="搜索题号、中英文关键词" aria-label="搜索题号或中英文关键词"></label>
   <label class="fresh"><input type="checkbox" id="bank-fresh"> 只看未练</label>
   <span class="meta" id="bank-count" role="status">${count} 题</span>
   ${button('random','随机一题 '+icon('out',15),'link','id="random"')}
 </div>
 <div class="empty" id="bank-empty" hidden><p>没有符合条件的题目。</p>${button('bankReset','查看全部题目 '+icon('right',16))}</div>`
}
function initBank(list,q){
 const filters=activeBank(q)
 $('#bank-query').value=filters.find
 $('#bank-fresh').checked=filters.fresh
 updateBank(list.some(item=>item.category===filters.topic)?filters.topic:'全部')
}
function updateBank(topic,reset=false){
 const selector=$('#cat-filters')?'#cat-filters':'#practice-tabs'
 const group=topic||$(selector+' .tab[aria-pressed=true]').textContent
 filterButtons(selector,group)
 if(reset){$('#bank-query').value='';$('#bank-fresh').checked=false}
 const filters={topic:group,find:$('#bank-query').value.trim(),fresh:$('#bank-fresh').checked}
 const suffix=bankSuffix(filters)
 let count=0
 for(const item of $$('[data-task]')){
   const q=byId[item.dataset.task]
   item.hidden=!fits(q,filters)
   if(!item.hidden){
    count++
    item.setAttribute('href',routeFor(q)+suffix)
   }
 }
 $('#bank-empty').hidden=!!count
 $('#random').disabled=!count
 $('#bank-count').textContent=count+' 题'
 if($('.directory'))$('.directory').scrollTop=0
}
function chooseRandom(){
 const results=$$('[data-task]:not([hidden])')
 const pool=results.length>1&&current?results.filter(el=>el.dataset.task!==current.id):results
 pool[Math.floor(Math.random()*pool.length)]?.click()
}
function saveButton(id,mini=false) {
 return button('save:'+id,icon('book',18)+(mini?'':`<span>${saved(id)?'已收藏':'收藏表达'}</span>`),mini?'icon-button save small-save':'link save',`aria-label="${saved(id)?'取消收藏':'收藏表达'} ${h(word(id).term)}" aria-pressed="${saved(id)}" title="${saved(id)?'取消收藏':'收藏到词汇本'}"`)
}
function toggleSave(id){
 if(saved(id))data.saved=data.saved.filter(w=>w!==id)
 else data.saved.unshift(id)
 persist()
 $$('button[data-do="save:'+id+'"]').forEach(b=>b.outerHTML=saveButton(id,b.classList.contains('small-save')))
 toast(saved(id)?'已加入「我的收藏」':'已取消收藏')
 if($('#word-list'))refreshWords()
}
function marked(text,term,mode='word'){
 const i=text.toLowerCase().indexOf(term.toLowerCase())
 if(i<0)return h(text)
 const termText=h(text.slice(i,i+term.length))
 const focus=mode==='word'?`<em>${termText}</em>`:`<span role="button" tabindex="0" class="focus-phrase" data-do="word:${mode}" title="查看表达">${termText}</span>`
 return h(text.slice(0,i))+focus+h(text.slice(i+term.length))
}
function pageline(q) {
 const items=sequence(q),n=items.indexOf(q)
 return `<div class="row pager">
   <div class="flex"><span class="fraction">${pad(n+1)} <span>/ ${pad(items.length)}</span></span>
    <h1>${q.category}</h1>${latest(q)?`<span class="done" title="已练习">${icon('check',15)}</span>`:''}</div>
   <div class="flex controls">
    ${button('catalog',icon('list',17)+'<span><span class="full-label">题目</span>目录</span>','link','aria-label="题目目录"')}
    ${items.length>1?`<a class="icon-button" title="上一题" aria-label="上一题" href="${h(siblingLink(q,-1))}">${icon('back',19)}</a>
    <a class="icon-button" title="下一题" aria-label="下一题" href="${h(siblingLink(q,1))}">${icon('next',19)}</a>`:''}
   </div>
 </div>`
}
function openCatalog(q) {
 const all=collections[q.type]
 const cats=[...new Set(all.map(x=>x.category))]
 const selected=grouped()?q.category:'全部'
 pop(names[q.type]+'目录',`<div class="filters" id="cat-filters">${['全部',...cats].map(c=>button('catalogFilter:'+c,c,'tab',`aria-pressed="${c===selected}"`)).join('')}</div>
 ${bankControls(all.length)}<div class="directory" role="region" aria-label="题目列表" tabindex="0">${all.map(entry=>`<a class="directory-item row" data-task="${entry.id}" data-category="${entry.category}" href="${routeFor(entry)}" ${entry===q?'aria-current="true"':''}>
   <img class="catalog-art" loading="lazy" alt="" style="object-position:${gallery[imageOf(entry)][5]}" src="./assets/thumb/${imageOf(entry)}.webp"><span class="number">${pad(currentIndex(entry)+1)}</span><strong>${entry.title}</strong><span class="faint">${entry.category}</span>
   ${latest(entry.id)?icon('check',16):data.drafts[entry.id]?icon('pen',16):icon('next',16)}
 </a>`).join('')}</div>`,'catalog')
 initBank(all,q)
 const here=$('.directory-item[aria-current]:not([hidden])')
 if(here){
   const list=$('.directory')
   list.scrollTop=here.offsetTop-list.offsetTop-list.clientHeight/2+here.offsetHeight/2
 }
}
let current=null
function imitation(q) {
 return `<section class="studio">
  ${picture(imageOf(q))}
  <article class="lesson">
   ${pageline(q)}
   <div class="model">
    <p class="quotation${q.model.length>102?' longer':''}" lang="en">${marked(q.model,q.term,lessonWord(q))}</p>
    <p class="translation">${h(q.translation)}</p>
    <div class="flex tools">
     ${button('hint','句型拆解'+icon('down',15),'link','aria-expanded="false" aria-controls="hint"')}
     ${saveButton(lessonWord(q))}
    </div>
    <div id="hint" class="hint" hidden><p class="pattern" lang="en">${h(q.pattern)}</p><p>${q.tip}</p>
    <button class="link" data-do="word:${lessonWord(q)}">${h(q.term)} &nbsp;·&nbsp; ${q.meaning} ${icon('out',15)}</button></div>
   </div>
   <div class="exercise">
    <h2>仿写练习</h2>
    <p class="task">${q.prompt}</p>
    ${editor(q)}
   </div>
  </article>
 </section>`
}
function editor(q){
 const draft=data.drafts[q.id]?.text||''
 const short=q.type==='imitate'
 return `<div class="editor ${short?'short':'long'}">
   <textarea id="draft" lang="en" aria-label="${names[q.type]}英文作答" spellcheck="true" maxlength="18000" rows="${short?3:10}" placeholder="${short?'Write your sentence here…':q.type==='email'?'Write your email here…':'Write your response here…'}">${h(draft)}</textarea>
   <div class="row edit-foot">
    <div class="count"><span id="count">${wordCount(draft)} words</span><span id="draft-label">${draft?'草稿已恢复':''}</span></div>
    <div class="flex">${latest(q.id)?button('previous','上次作答','link prior'):''}
     ${button('compare',(short?'对照范例':'完成并对照')+icon('right',18),'primary')}</div>
   </div>
   <p class="msg" id="editor-msg" role="status" hidden></p>
  </div>
  <section id="feedback" class="feedback" hidden></section>`
}
function draftChanged(){
 const q=current, value=$('#draft').value
 $('#count').textContent=wordCount(value)+(wordCount(value)===1?' word':' words')
 $('#editor-msg').hidden=true
 if(value.trim())data.drafts[q.id]={text:value,ts:Date.now()}
 else delete data.drafts[q.id]
 $('#draft-label').textContent=persist()&&value.trim()?'草稿已保存':''
 if(!$('#feedback').hidden){
   $('#feedback-status').textContent='已修改，可再次对照保存新版。'
 }
}
function record(response) {
 const q=current, last=latest(q.id)
 if(!last||response.text!==last.text||String(response.picks)!==String(last.picks)){
   data.attempts.unshift({...response,id:q.id,ts:Date.now()})
 }
 delete data.drafts[q.id]
 return persist()
}
function compare(){
 const q=current,box=$('#draft'),text=box.value.trim(),wc=wordCount(text)
 if(!wc){
   $('#editor-msg').textContent='先写一点英文，再来对照范例。'
   $('#editor-msg').hidden=false
   box.focus()
   return
 }
 if(timer.running)pauseTimer()
 const stored=record({text})
 $('#draft-label').textContent=stored?'已存入记录':'仅本次可见'
 const area=$('#feedback')
 const normalized=text.toLowerCase().replace(/\s+/g,' ')
 let notes=[]
 if(!/^[A-Z]/.test(text))notes.push('检查开头的英文单词是否需要大写。')
 if(q.type!=='email'&&!/[.!?]["”’)]?$/.test(text))notes.push('检查句末是否需要英文句号或问号。')
 if(/[，。！？；：]/.test(text))notes.push('文中出现中文标点，试着换成英文标点。')
 if(q.type==='discuss'&&wc<100)notes.push('目前写了 '+wc+' 词。建议写到 100 词或以上，可以补一个具体例子。')
 if(q.type==='email'&&!/^(dear|hello|hi|good (morning|afternoon|evening))\b/i.test(text))notes.push('可以根据你和收件人的关系，加上合适的称呼。')
 if(q.type==='imitate'&&normalized===q.model.toLowerCase())notes.push('目前和原句一样。保留结构，试着换成题目里的新场景。')
 if(q.type==='imitate'&&q.cues.includes('although')&&/,\s*but\b/i.test(text))notes.push('开头已经用了 although，可以检查逗号后面的 but 是否多余。')
 const html=q.type==='imitate'?
   `<div class="cues">${q.cues.map(c=>{
     const match=/^[a-z ]+$/.test(c)?new RegExp('\\b'+c+'\\b').test(normalized):normalized.includes(c)
     return `<span class="${match?'matched':''}">${match?icon('check',14):'○'} ${h(c)}</span>`
    }).join('')}</div><p class="meta">勾选表示找到了原句中的词组。也可以用自己的表达。</p>`:
   `<div class="checks">${q.points.map(p=>`<label><input type="checkbox"> <span>${h(p)}</span></label>`).join('')}</div>`
 area.innerHTML=`<div class="row"><h2>${q.type==='imitate'?'句型对照':'要点自查'}</h2>${button('fold-feedback','收起'+icon('down',14))}</div>
 ${html}
 ${notes.map(n=>`<p class="note">${h(n)}</p>`).join('')}
 <h3>参考写法</h3><p class="prose reference" lang="en">${q.bonusId?marked(q.sample,word(q.bonusId).term,q.bonusId):h(q.sample)}</p>
 ${q.bonusId?`<div class="row bonus"><button class="link" data-do="word:${q.bonusId}">${h(word(q.bonusId).term)}　·　${h(word(q.bonusId).meaning)}</button>${saveButton(q.bonusId,true)}</div>`:''}
 <p class="meta" id="feedback-status" role="status">仅供对照和自查，不计分。${stored?'作答已存至学习记录。':''}</p>
 <div class="row actions">${button('revise',icon('pen',16)+'继续修改')}${nextAction(q)}</div>`
 area.hidden=false
 area.scrollIntoView({block:'nearest',behavior:motion()})
}
function motion(){return matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'}
function pictureLink(q){
 return `<a class="return link" href="#/practice/${q.type}${h(bankSuffix(activeBank(q),true))}">${icon('left',16)} ${names[q.type]}</a>`
}
function practice(type){
 const info={
   sentence:['Build a Sentence','按语序组合词块，读懂每一句的结构。'],
   email:['Write an Email','根据收件人与情境，写一封得体的英文邮件。'],
   discuss:['Write for an Academic Discussion','回应课堂讨论，用理由和例子支持你的观点。']
 }
 if(!Object.hasOwn(info,type)){
  return `<section class="page">
   <div class="page-title"><h1>专题训练</h1><span>TOEFL iBT Writing</span></div>
   <div class="triptych">${Object.entries(info).map(([k,[en,desc]],i)=>{
     const total=collections[k].length,completed=collections[k].filter(q=>latest(q.id)).length
     return `<article>
      <a href="#/practice/${k}" class="cover">
        <img src="./assets/art/${topicArt[names[k]]}.webp" alt="">
        <div class="row"><h2>${names[k]}</h2>${icon('out',23)}</div>
        <i>${en}</i><p>${desc}</p>
      </a>
      <div class="row"><span class="meta">已练 ${completed} / ${total} 题${k==='sentence'?'':k==='email'?'　·　7 分钟':'　·　10 分钟'}</span>${button('art:'+topicArt[names[k]],'画作解读'+icon('out',14),'link secondary')}</div>
     </article>`
   }).join('')}</div></section>`
 }
 const list=collections[type]
 const groups=[...new Set(list.map(q=>q.category))]
 return `<section class="page"><a class="link return" href="#/practice">${icon('left',16)} 专题训练</a>
   <div class="page-title"><h1>${names[type]}</h1><span>${info[type][0]}</span></div>
   <div class="filters" id="practice-tabs">${['全部',...groups].map((c,i)=>button('practiceFilter:'+c,c,'tab',`aria-pressed="${i===0}"`)).join('')}</div>
   ${bankControls(list.length)}
   <div class="topic-list">${list.map((q,i)=>`<a class="topic-row" data-task="${q.id}" data-category="${q.category}" href="${routeFor(q)}">
    <img loading="lazy" style="object-position:${gallery[imageOf(q)][5]}" src="./assets/thumb/${imageOf(q)}.webp" alt="">
    <span class="number">${pad(i+1)}</span>
    <span class="row-title"><strong>${h(q.title)}</strong><small>${q.category}${q.minutes?'　·　'+q.minutes+' 分钟':''}</small></span>
    <span class="status">${status(q)}</span>${icon('right',19)}</a>`).join('')}</div></section>`
}
function status(q){
 if(data.drafts[q.id])return '草稿'
 const a=latest(q.id)
 if(!a)return ''
 return a.picks&&!isCorrect(q,a.picks)?'待复习':'已练习'
}
const timer={running:false,remaining:0,until:0,started:false}
let clockId=0
function resetTimer(){
 clearInterval(clockId)
 Object.assign(timer,{running:false,remaining:(current?.minutes||0)*60,until:0,started:false})
 if($('#timer'))showTimer()
}
function showTimer(){
 const time=timer.remaining
 $('#timer').innerHTML=icon('timer',16)+pad(Math.floor(time/60))+':'+pad(time%60)+'　'+(timer.running?'暂停':time===0?'重新计时':timer.started?'继续':'开始计时')
 $('#reset-timer').hidden=!timer.started
}
function pauseTimer(){
 if(timer.running)timer.remaining=Math.max(0,Math.ceil((timer.until-Date.now())/1000))
 timer.running=false
 clearInterval(clockId)
 showTimer()
}
function toggleTimer(){
 if(timer.running)return pauseTimer()
 if(!timer.remaining)resetTimer()
 timer.started=timer.running=true
 timer.until=Date.now()+timer.remaining*1000
 showTimer()
 clockId=setInterval(()=>{
  timer.remaining=Math.max(0,Math.ceil((timer.until-Date.now())/1000))
  if(!timer.remaining){pauseTimer();toast('计时结束。可以继续写，或对照范文。')}
  else showTimer()
 },500)
}
function fullWriting(q){
 return `<section class="page test">
 <div class="row subnav">${pictureLink(q)}${pageline(q)}</div>
 <div class="split">
  <article class="brief">
   ${picture(imageOf(q),'landscape')}
   <h2>${q.title}</h2>
   <div class="prose" lang="en">
    ${q.type==='email'?`<p>${h(q.prompt)}</p>
     <ul>${q.points.map(p=>`<li>${h(p)}</li>`).join('')}</ul>`:
     `<p><strong>Professor</strong> &nbsp; ${h(q.prompt)}</p>
     ${q.posts.map(([name,post])=>`<p><strong>${name}</strong> &nbsp; ${h(post)}</p>`).join('')}`}
   </div>
   ${q.type==='email'?'':`<p class="aside">请用自己的话参与讨论，说明立场并给出支持理由。建议至少写 100 词。</p>`}
   ${button('hint','写作提示'+icon('down',15),'link','aria-expanded="false" aria-controls="hint"')}
   <p class="hint" id="hint" hidden>${q.tip}</p>
  </article>
  <article class="writing">
    <div class="row"><h2>我的作答</h2><div class="flex">${button('timer','','link','id="timer"')}${iconBtn('resetTimer','reset','重置计时','id="reset-timer" hidden')}</div></div>
    ${q.type==='email'?`<div class="envelope"><p>To &nbsp; ${h(q.to)}</p><p>Subject &nbsp; ${h(q.subject)}</p></div>`:''}
    ${editor(q)}
  </article>
 </div></section>`
}
let picks=[],pool=[]
function shuffled(items){
 const out=items.slice()
 for(let i=out.length-1;i>0;i--){
   const j=Math.floor(Math.random()*(i+1))
   ;[out[i],out[j]]=[out[j],out[i]]
 }
 return out
}
function assembled(q,order){
 return [q.prefix,...order.map(i=>q.parts[i])].filter(Boolean).join(' ')+q.end
}
function isCorrect(q,order){
 return assembled(q,order) === [q.prefix,...q.parts].filter(Boolean).join(' ')+q.end
}
function sentence(q) {
 picks=[...(data.drafts[q.id]?.picks||[])]
 pool=shuffled(q.parts.map((_,i)=>i))
 if(isCorrect(q,pool))pool.reverse()
 return `<section class="studio builder">${picture(q.art)}
  <article class="lesson">${pageline(q)}
   <div class="row builder-top">${pictureLink(q)}<span class="meta">${q.title}</span></div>
   <p class="quotation" lang="en">${q.context}</p>
   <div class="assemble" lang="en" id="answer-line" aria-label="已组合的句子"></div>
   <p class="meta">依次点选词块组成回应，点已选词块可以撤回。</p>
   <div id="pool" lang="en"></div>
   <div class="row actions">${button('restart',icon('reset',16)+'重新排列')}${button('check','检查答案'+icon('right'),'primary')}</div>
   <div class="feedback" id="feedback" role="status" hidden></div>
  </article></section>`
}
function drawBlocks(){
 const q=current
 $('#answer-line').innerHTML=h(q.prefix)+' '+picks.map(i=>button('remove:'+i,h(q.parts[i]),'block chosen')).join(' ')+
   (picks.length<pool.length?'<span class="blank"></span>':'')+h(q.end)
 $('#pool').innerHTML=pool.map(i=>button('pick:'+i,h(q.parts[i]),'block',picks.includes(i)?'disabled':'')).join(' ')
 $('button[data-do="check"]').disabled=picks.length!==pool.length
 $('#feedback').hidden=true
}
function changeBlocks(action,n){
 const q=current
 if(action==='pick')picks.push(n)
 if(action==='remove')picks=picks.filter(i=>i!==n)
 if(action==='restart')picks=[]
 if(picks.length)data.drafts[q.id]={picks,ts:Date.now()}
 else delete data.drafts[q.id]
 persist()
 drawBlocks()
}
function checkBlocks(){
 const q=current,right=isCorrect(q,picks)
 record({picks:[...picks]})
 const area=$('#feedback')
 area.innerHTML=`<h2>${right?'顺序正确':'和参考语序不同'}</h2>
 <p class="prose reference">${h(assembled(q,q.parts.map((_,i)=>i)))}</p><p>${q.tip}</p>
 <div class="row actions">${button('restart','再试一次')}${nextAction(q)}</div>`
 area.hidden=false
 area.scrollIntoView({behavior:motion(),block:'nearest'})
}
const wordFilter={term:'',category:'全部',scope:'全部表达'}
const wordCategories=['全部',...Object.keys(wordGroups),'自收录']
const due=id=>!data.review[id]||data.review[id].due<=Date.now()
function wordsView(){
 return `<section class="page lexicon">
   <div class="row vocab-header">
     <div class="page-title"><h1>词汇积累</h1><span>Wordbook</span></div>
     <div class="flex">${button('newWord',icon('plus',16)+'添加表达','link')}${button('review','开始复习'+icon('right'),'primary','id="begin-review"')}</div>
   </div>
   <div class="lex-grid">
    <aside id="book-left">
     <div id="book-image">${picture('read')}</div>
     <p id="review-note" class="meta"></p>
    </aside>
    <section class="browser">
     <div class="row search-row">
      <div class="filters" id="scopes">${['全部表达','我的收藏','待复习'].map(t=>button('scope:'+t,t,'tab',`aria-pressed="${wordFilter.scope===t}"`)).join('')}</div>
      <label class="search">${icon('search',16)}<input type="search" value="${h(wordFilter.term)}" id="search" aria-label="搜索表达或释义" placeholder="搜索表达或释义"></label>
     </div>
     <div class="filters categories">${wordCategories.map(c=>button('wordFilter:'+c,c,'tab',`aria-pressed="${wordFilter.category===c}"`)).join('')}</div>
     <div id="word-list"></div>
    </section>
   </div>
 </section>`
}
function selectedWords(){
 const f=wordFilter,t=f.term.toLowerCase().trim()
 return allWords().filter(w=>{
  if(f.scope==='我的收藏'&&!saved(w.id))return false
  if(f.scope==='待复习'&&(!saved(w.id)||!due(w.id)))return false
  if(f.category!=='全部'&&w.category!==f.category)return false
  return !t||[w.term,w.meaning,w.example].some(s=>s.toLowerCase().includes(t))
 })
}
function refreshWords(){
 const words=selectedWords()
 $('#review-note').textContent=`${words.length} 条表达　/　已收藏 ${data.saved.length} 条　/　待复习 ${data.saved.filter(due).length} 条`
 $('#begin-review').disabled=!words.length
 $('#book-image').innerHTML=picture(topicArt[wordFilter.category]||'read')
 $('#word-list').innerHTML=words.map(w=>`<div class="word-item">
    <button class="term" data-do="word:${w.id}"><span lang="en">${h(w.term)}</span><small>${h(w.meaning)}</small></button>${saveButton(w.id,true)}
   </div>`).join('')||`<div class="empty"><h2>${wordFilter.term?'没有匹配的表达':wordFilter.category==='自收录'?'还没有添加表达':wordFilter.scope==='我的收藏'?'这里会收下你喜欢的表达':'目前没有待复习的收藏'}</h2>
   <p>${wordFilter.term?'试试更短的英文单词或中文释义。':'在仿写页或词汇列表里点书签，可以收藏表达。'}</p>${button('resetWords','查看全部表达 '+icon('right'))}</div>`
}
function wordDetail(id){
 const w=word(id)
 const when=data.review[id]?.due
 pop('表达详情',`<div class="word-card"><p class="meta">${h(w.category)}</p>
 <p class="word-big" lang="en">${h(w.term)}</p><p>${h(w.meaning)}</p>
 ${w.example?`<p class="prose example" lang="en">${marked(w.example,w.term)}</p>`:''}
 ${when&&saved(id)?`<p class="meta">${due(id)?'现在可以复习':'下次复习　'+dateText(when)}</p>`:''}
 <div class="row actions">${saveButton(id)}
 ${w.link?`<a href="#/imitate/${w.link}" class="link">练习这句 ${icon('right',16)}</a>`:w.id.startsWith('c')?button('editWord:'+id,'编辑表达 '+icon('pen',15)):button('single:'+id,'试着回忆 '+icon('right',15))}</div></div>`)
}
function wordForm(id){
 const w=word(id)
 pop(w?'编辑表达':'添加表达',`<form id="add-word" data-id="${id||''}">
   <label>英文表达<input type="text" name="term" maxlength="100" placeholder="如 draw a conclusion" required value="${h(w?.term)}"></label>
   <label>中文释义<input type="text" name="meaning" maxlength="200" required placeholder="如 得出结论" value="${h(w?.meaning)}"></label>
   <label>例句（选填）<textarea name="example" rows="3" maxlength="500" placeholder="用这个表达写一句英文">${h(w?.example)}</textarea></label>
   <p id="word-error" class="msg" role="status"></p>
   <div class="row"><span class="meta">${w?'保存在本机':'自动加入我的收藏'}</span><button class="primary" type="submit">保存表达 ${icon('check',17)}</button></div>
 </form>`)
 $('#add-word input').focus()
}
function storeWord(form){
 const f=new FormData(form)
 const id=form.dataset.id||'c'+Date.now()
 const entry={id,term:f.get('term').trim(),meaning:f.get('meaning').trim(),example:f.get('example').trim(),category:'自收录'}
 if(!/[A-Za-z]/.test(entry.term)||!entry.meaning){
   $('#word-error').textContent='请填写英文表达和释义。'
   return
 }
 if(allWords().some(w=>w.id!==id&&w.term.toLowerCase()===entry.term.toLowerCase())){
   $('#word-error').textContent='词库已有这条表达，可以在列表中搜索并收藏。'
   return
 }
 const existing=word(id)
 if(existing)Object.assign(existing,entry)
 else {data.custom.unshift(entry);data.saved.unshift(id)}
 persist()
 modal.close()
 Object.assign(wordFilter,{term:'',category:'自收录',scope:'全部表达'})
 showWords()
 toast(existing?'已保存修改':'已加入我的收藏')
}
function showWords(){
 root.innerHTML=wordsView()
 refreshWords()
}
let session=null
function startReview(singleId){
 let pool=singleId?[word(singleId)]:selectedWords()
 const prioritize=items=>shuffled(items).sort((a,b)=>Number(saved(b.id)&&due(b.id))-Number(saved(a.id)&&due(a.id)))
 const words=prioritize(pool).slice(0,10)
 session={words,index:0,remembered:0,again:[],single:!!singleId}
 reviewCard()
}
function reviewCard(revealed=false){
 const {words,index,remembered,again}=session, w=words[index]
 if(!w){
   pop('本轮完成',`<p class="word-big">${remembered} / ${words.length}</p><p>本轮记住 ${remembered} 条，待巩固 ${again.length} 条。</p>
   <p class="meta">本轮词条已加入收藏。待巩固的表达将在 10 分钟后进入待复习。</p>
   <div class="row actions">${button('close','返回词汇本','link')}${again.length?button('retryWords','再练未记住的 '+icon('right'),'primary'):''}</div>`)
   return
 }
 const i=w.example.toLowerCase().indexOf(w.term.toLowerCase())
 const cloze=i<0?'':h(w.example.slice(0,i))+'<span class="gap">_____</span>'+h(w.example.slice(i+w.term.length))
 pop('词汇复习　'+pad(index+1)+' / '+pad(words.length),`<div class="word-card">
 <p class="meta">${h(w.category)}　·　想一想对应的英文表达</p>
 <h3 class="meaning">${h(w.meaning)}</h3>
 ${cloze||revealed?`<p class="prose example" lang="en">${revealed?marked(w.example,w.term):cloze}</p>`:''}
 ${revealed?`<p class="word-big" lang="en">${h(w.term)}</p><div class="row actions">${button('rate:0','再练一次','outline')}${button('rate:1','记住了 '+icon('check'),'primary')}</div>`:
  `<p class="meta">标记后会加入收藏，按记忆情况安排复习。</p>${button('reveal','显示答案','primary')}`}</div>`)
}
function rate(ok){
 const w=session.words[session.index++]
 if(!saved(w.id))data.saved.unshift(w.id)
 if(ok)session.remembered++
 else session.again.push(w)
 const level=ok?Math.min(5,(data.review[w.id]?.level||0)+1):0
 data.review[w.id]={level,due:Date.now()+[10,1440,4320,10080,20160,43200][level]*60000}
 persist()
 if($('#word-list'))refreshWords()
 reviewCard()
}
function historyView(tab){
 const attempts=data.attempts,drafts=Object.entries(data.drafts).sort((a,b)=>b[1].ts-a[1].ts)
 const pending=attempts.filter(a=>a.picks&&latest(a.id)===a&&!isCorrect(byId[a.id],a.picks))
 const tabs=[['all','已完成',attempts.length],['draft','草稿',drafts.length],['retry','重组错题',pending.length],['data','数据备份','']]
 const body=tab==='draft'?drafts.map(([id,a])=>({...a,id})):tab==='retry'?pending:attempts
 const days=new Set(attempts.map(a=>new Date(a.ts).toDateString())).size
 return `<section class="page history">
   <div class="page-title"><h1>学习记录</h1><span>Journal</span></div>
   <div class="summary">
    ${[[days,'练习天数'],[new Set(attempts.map(a=>a.id)).size,'练过的题'],[attempts.reduce((count,a)=>count+wordCount(a.text||''),0),'累计写作词数'],[data.saved.length,'收藏表达']].map(([n,s])=>`<div><strong>${n}</strong><span>${s}</span></div>`).join('')}
   </div>
   <div class="filters history-tabs">${tabs.map(([key,label,count])=>`<a class="tab" aria-current="${key===tab}" href="#/history/${key}">${label} ${count}</a>`).join('')}</div>
   ${tab==='data'?backupView():`<div class="history-items">${body.map(a=>{
    const q=byId[a.id]
    const inner=`<span><strong>${h(q.title)}</strong><small>${names[q.type]}　·　${dateText(a.ts)}</small></span>
    <span class="extract">${h(a.text??assembled(q,a.picks))}</span>${icon('right')}`
    return tab==='draft'?`<a class="entry" href="${routeFor(q)}">${inner}</a>`:button('attempt:'+attempts.indexOf(a),inner,'entry')
   }).join('')||`<div class="empty">
    <h2>${tab==='draft'?'还没有草稿':tab==='retry'?'没有待复习的错题':'写下第一句，留下练习记录。'}</h2>
    <p>${tab==='draft'?'没写完的内容会在本机自动保存。':tab==='retry'?'重做答对后，题目会从这里移出。':'完成仿写对照、专题写作或检查组句后，记录会出现在这里。'}</p>
    <a href="${tab==='retry'?'#/practice/sentence':'#/'}" class="primary">开始练习 ${icon('right')}</a></div>`}</div>`}
 </section>`
}
function viewAttempt(a){
 const q=byId[a.id]
 pop(q.title,`<p class="meta">${names[q.type]}　·　${dateText(a.ts)}</p>
  <p>${h(q.context||q.prompt)}</p>
  <h3>当时的作答</h3>
  <p class="prose reference">${h(a.text??assembled(q,a.picks))}</p>
  <h3>${a.picks?(isCorrect(q,a.picks)?'顺序正确':'参考语序'):'参考写法'}</h3>
  <p class="prose reference">${h(q.sample||assembled(q,q.parts.map((_,i)=>i)))}</p>
  <p>${q.tip}</p>
  <div class="row actions">${a.text?button('useAttempt:'+data.attempts.indexOf(a),icon('pen',15)+'载入修改'):''}
  <a href="${routeFor(q)}" class="primary">回到练习 ${icon('right')}</a></div>`)
}
function backupView(){
 return `<section class="backup"><h2>只保存在这台设备上</h2>
  <p>练习稿、历史作答和个人词汇本保存在当前浏览器。清除网站数据、更换浏览器或设备后，记录不会自动跟随。可以下载完整备份，再到另一台设备导入。</p>
  <div class="flex tools">${button('export','下载备份','primary')}
   ${button('import','导入备份','outline')}<input id="file" type="file" accept=".json,application/json" hidden></div>
  <p id="import-status" role="status" class="msg"></p>
 </section>`
}
function exportData(){
 const url=URL.createObjectURL(new Blob([JSON.stringify(data,null,2)],{type:'application/json'}))
 const a=document.createElement('a')
 a.href=url
 a.download='Folio-'+new Date().toISOString().slice(0,10)+'.json'
 a.click()
 setTimeout(()=>URL.revokeObjectURL(url),5000)
}
let incoming
async function importData(input){
 const file=input.files[0]
 if(!file)return
 input.value=''
 try{
  if(file.size>15000000)throw Error()
  incoming=validated(JSON.parse(await file.text()))
  pop('合并这份备份？',`<p>包含 ${incoming.attempts.length} 次作答、${Object.keys(incoming.drafts).length} 份草稿、${incoming.saved.length} 条收藏。</p>
    <p>保留现有作答和收藏。同题草稿保留修改时间较晚的一份，复习安排以本机为准。</p>
    <div class="row actions">${button('close','取消')}${button('merge','合并记录','primary')}</div>`)
 }catch{ $('#import-status').textContent='无法读取这份文件。请使用本站导出的 JSON 备份。' }
}
function mergeData(){
 const ids=new Set(data.attempts.map(a=>a.id+'-'+a.ts))
 for(const a of incoming.attempts)if(!ids.has(a.id+'-'+a.ts))data.attempts.push(a)
 data.attempts.sort((a,b)=>b.ts-a.ts)
 for(const [id,d] of Object.entries(incoming.drafts))if(!data.drafts[id]||data.drafts[id].ts<d.ts)data.drafts[id]=d
 for(const w of incoming.custom)if(!word(w.id))data.custom.push(w)
 data.saved=[...new Set([...data.saved,...incoming.saved])]
 data.review={...incoming.review,...data.review}
 incoming=null
 modal.close()
 const ok=persist()
 render()
 toast(ok?'备份已合并':'已合并到当前页面，请导出备份')
}
function artworkSearchKey(q){
 const [cn,title,artist]=gallery[q.art]
 return normalize([cn,title,artist,artistNames[artist],q.title,q.category].join(' '))
}
function artGrid(tiles,details=false){
 return `<div class="gallery">${tiles.map(q=>{
   const [cn,,artist,,,pos]=gallery[q.art]
   return `<div class="art-tile" data-painting="${q.id}">
    <button data-do="art:${q.art}">
     <img src="./assets/thumb/${q.art}.webp" alt="" style="object-position:${pos}" loading="lazy">
     <span>${h(cn)}</span>
     ${details?`<small>${h(artistNames[artist])}</small>`:''}
    </button>
    ${details?`<a href="${routeFor(q)}" class="link">${pad(currentIndex(q)+1)}　${q.category} ${icon('out',14)}</a>`:''}
   </div>`
 }).join('')}</div>`
}
function artIndex(){
 return `<section class="page art-index">
   <div class="page-title"><h1>画作索引</h1><span>Folio.</span></div>
   <div class="row art-tools"><label class="search">${icon('search',17)}<input type="search" id="art-query" placeholder="搜索画名、画家或专题" aria-label="搜索画名、画家或专题" maxlength="80"></label>
     <span id="art-count" class="meta" role="status">${lessons.length} 幅</span></div>
   <div class="empty" id="art-empty" hidden><p>没有找到匹配的画作。</p>${button('clearArt','查看全部画作 '+icon('right',16))}</div>
   ${artGrid(lessons,true)}
 </section>`
}
function filterArt(){
 const tokens=normalize($('#art-query').value).split(/\s+/)
 let count=0
 for(const tile of $$('[data-painting]')){
   const q=byId[tile.dataset.painting]
   const key=artworkSearchKey(q)
   tile.hidden=!tokens.every(s=>key.includes(s))
   if(!tile.hidden)count++
 }
 $('#art-count').textContent=count+' 幅'
 $('#art-empty').hidden=!!count
}
function guide(){
 return `<section class="page guide"><div class="page-title"><h1>使用指南</h1><span>Folio.</span></div>
 <div class="guide-text">
  <h2>从一句话开始</h2><p>在<a href="#/">模仿写作</a>先读原句，点斜体词组看用法。把句型用到新情境里，写完点「对照范例」。对照只标出词组、部分标点和长度线索，不判断语义，也不给考试分数。你可以调整表达，再存一版。原句和参考写法中的斜体表达都能收藏。题目目录支持按题号、中英文关键词和专题查找，也能勾选「只看未练」或随机抽题。上下题会沿用筛选条件。要恢复原顺序，请选「全部」、清空搜索并取消「只看未练」。</p>
  <h2>按题型练习</h2><p><a href="#/practice/sentence">句子重组</a>可以反复点选和撤回词块。程序按所给参考语序核对，遇到不同答案时也请看看语法说明。<a href="#/practice/email">邮件写作</a>要根据收件人选好语气，覆盖三个任务点。<a href="#/practice/discuss">学术讨论</a>要表达观点、给出细节，为课堂讨论补充新的内容。</p>
  <p>邮件与讨论可分别开启 7 分钟和 10 分钟倒计时。切换题目或刷新会重置时钟，计时结束不会锁住作答。所有练习均为原创，本站与 ETS 无隶属关系。题型参考 <a href="https://www.ets.org/toefl/test-takers/ibt/about/content/writing.html" target="_blank" rel="noreferrer">ETS 写作说明 ↗</a> 和 <a href="https://www.ets.org/pdfs/toefl/toefl-ibt-test-overview.pdf" target="_blank" rel="noreferrer">考试概览 ↗</a>。</p>
  <h2>把表达用起来</h2><p>在<a href="#/words">词汇积累</a>点书签收藏，或添加自己的表达。每轮从当前筛选结果选取至多 10 条，优先复习到期收藏。没记住的 10 分钟后再见，连续记住的按 1、3、7、14、30 天的间隔复习。</p>
  <h2>找回自己的文字</h2><p>作答只保存在当前浏览器。到<a href="#/history">学习记录</a>回看旧稿，或<a href="#/history/data">导出并合并备份</a>。请避开无痕模式。共用电脑时，其他使用同一浏览器的人也可能看到这些内容。</p>
 </div>
 <h2>练习里的画</h2><p>选自美国国家美术馆与维基共享资源的公版图像。将鼠标移到画上可以看原色。点开一幅画，看看它和练习的联系。在手机上可点「查看原色」。</p>
 ${artGrid(lessons.slice(0,5))}
 <a href="#/art" class="link actions">浏览全部 ${lessons.length} 幅画 ${icon('right',17)}</a>
 </section>`
}
function menu(open){
 $('#toggle').setAttribute('aria-expanded',String(open))
 $('#toggle').setAttribute('aria-label',open?'关闭导航':'展开导航')
 $('#toggle').innerHTML=icon(open?'close':'menu',22)
 $('#nav').classList.toggle('open',open)
}

function render(){
 if(modal.open)modal.close()
 modal.replaceChildren()
 clearInterval(clockId)
 current=null
 let [page,a,b]=location.hash.split('?')[0].replace(/^#\/?/,'').split('/')
 if(!['practice','words','history','guide','art'].includes(page))page='imitate'

 const nav=[['imitate','模仿写作'],['practice','专题训练'],['words','词汇积累'],['history','学习记录']]
 $('#nav').innerHTML=nav.map(([to,label])=>`<a href="#/${to}" ${page===to?'aria-current="page"':''}>${to==='history'?icon('clock',17):''}${label}</a>`).join('')
 menu(false)
 document.title=(nav.find(([to])=>page===to)?.[1]||(page==='art'?'画作索引':'使用指南'))+' · Folio 新托福写作'
 if(page==='imitate'){
   current=lessons.find(q=>q.id===a)||byId[data.last]||lessons[0]
   if(data.last!==current.id){data.last=current.id;persist()}
   root.innerHTML=imitation(current)
 }else if(page==='practice'){
   current=questions.find(q=>q.type===a&&q.id===b&&a!=='imitate')||null
   if(current){
     if(a==='sentence'){root.innerHTML=sentence(current);drawBlocks()}
     else {root.innerHTML=fullWriting(current);resetTimer()}
   }else {
     root.innerHTML=practice(a)
     if($('#practice-tabs'))initBank(collections[a])
   }
 }else if(page==='words')showWords()
 else if(page==='history')root.innerHTML=historyView(['draft','retry','data'].includes(a)?a:'all')
 else if(page==='art')root.innerHTML=artIndex()
 else root.innerHTML=guide()
 root.focus({preventScroll:true})
 window.scrollTo({top:0,left:0,behavior:'instant'})
}
function loadAttempt(index,replace=false){
 const a=data.attempts[index],q=byId[a.id]
 if(!replace&&data.drafts[q.id]?.text&&data.drafts[q.id].text!==a.text){
   pop('替换本题草稿？',`<p>这道题还有未提交的草稿。载入这版作答会替换它，历史作答仍会保留。</p>
    <div class="row actions">${button('close','保留草稿')}${button('replace:'+index,'载入旧稿','primary')}</div>`)
   return
 }
 data.drafts[q.id]={text:a.text,ts:Date.now()}
 persist()
 modal.close()
 if(current===q){render();$('#draft').focus()}
 else location.hash=routeFor(q)
}
function filterButtons(selector,choice){
 $$(selector+' .tab').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.do.split(':')[1]===choice)))
}
document.addEventListener('click',e=>{
 const link=e.target.closest('a')
 if(link){
   if(link.getAttribute('href')?.startsWith('#/')){
     if(modal.open)modal.close()
     if(link.hash===location.hash){menu(false);e.preventDefault()}
   }
   return
 }
 const btn=e.target.closest('button,[role=button]')
 if(btn?.id==='toggle')return menu(!$('#nav').classList.contains('open'))
 if($('#nav').classList.contains('open'))menu(false)
 if(!btn?.dataset.do||btn.disabled)return
 const [action,arg]=btn.dataset.do.split(':')
 switch(action){
  case 'close': modal.close();break
  case 'art': artDetail(arg);break
  case 'clearArt':$('#art-query').value='';filterArt();break
  case 'toggleArt': btn.textContent=$('#original').classList.toggle('color')?'切回黑白':'查看原色';break
  case 'word': wordDetail(arg);break
  case 'save': toggleSave(arg);break
  case 'catalog':openCatalog(current);break
  case 'catalogFilter':case 'practiceFilter':updateBank(arg);break
  case 'bankReset':updateBank('全部',true);break
  case 'random':chooseRandom();break
  case 'hint':{
   const hint=$('#hint')
   hint.hidden=!hint.hidden
   btn.setAttribute('aria-expanded',String(!hint.hidden))
   break
  }
  case 'compare':compare();break
  case 'revise':$('#draft').focus();break
  case 'fold-feedback':$('#feedback').hidden=true;$('#draft').focus();break
  case 'previous':viewAttempt(latest(current.id));break
  case 'pick':case 'remove':case 'restart':changeBlocks(action,Number(arg));break
  case 'check':checkBlocks();break
  case 'timer':toggleTimer();break
  case 'resetTimer':resetTimer();break
  case 'scope':wordFilter.scope=arg;filterButtons('#scopes',arg);refreshWords();break
  case 'wordFilter':wordFilter.category=arg;filterButtons('.categories',arg);refreshWords();break
  case 'resetWords':Object.assign(wordFilter,{term:'',category:'全部',scope:'全部表达'});showWords();break
  case 'newWord':wordForm();break
  case 'editWord':wordForm(arg);break
  case 'review':startReview();break
  case 'single':startReview(arg);break
  case 'reveal':reviewCard(true);break
  case 'rate':rate(arg==='1');break
  case 'retryWords':session={words:session.again,index:0,remembered:0,again:[]};reviewCard();break
  case 'attempt':viewAttempt(data.attempts[Number(arg)]);break
  case 'useAttempt':loadAttempt(Number(arg));break
  case 'replace':loadAttempt(Number(arg),true);break
  case 'export':exportData();break
  case 'import':$('#file').click();break
  case 'merge':mergeData();break
 }
})
document.addEventListener('input',e=>{
 if(e.target.id==='draft')draftChanged()
 if(['bank-fresh','bank-query'].includes(e.target.id))updateBank()
 if(e.target.id==='art-query')filterArt()
 if(e.target.id==='search'){wordFilter.term=e.target.value;refreshWords()}
})
document.addEventListener('submit',e=>{
 if(e.target.id==='add-word'){e.preventDefault();storeWord(e.target)}
})
document.addEventListener('change',e=>{if(e.target.id==='file')importData(e.target)})
document.addEventListener('keydown',e=>{
 if(e.key==='Escape')menu(false)
 if(e.target.classList?.contains('focus-phrase')&&['Enter',' '].includes(e.key)){e.preventDefault();e.target.click();return}
 if(e.isComposing||modal.open||!current)return
 if(e.target.id==='draft'&&(e.ctrlKey||e.metaKey)&&e.key==='Enter'){e.preventDefault();compare()}
})
window.addEventListener('hashchange',render)
window.addEventListener('pageshow',e=>{if(e.persisted)render()})
render()
