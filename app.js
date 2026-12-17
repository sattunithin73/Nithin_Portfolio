const $ = selector => document.querySelector(selector)
const all = selector => [...document.querySelectorAll(selector)]
function icon(el,name){
  if(el.dataset.icon===name)return
  el.dataset.icon=name
  const image=new Image()
  image.alt=''
  image.src='assets/icons/'+name+'.svg'
  el.replaceChildren(image)
}
all('[data-i]').forEach(el=>icon(el,el.dataset.i))
const root=document.documentElement
function theme(value){
  root.dataset.theme=value
  icon($('#theme i'),value==='dark'?'sun':'moon')
  $('#theme').setAttribute('aria-label','Switch to '+(value==='dark'?'light':'dark')+' theme')
}
theme(root.dataset.theme||'light')
$('#theme').onclick=()=>{
  theme(root.dataset.theme==='dark'?'light':'dark')
  try{localStorage.theme=root.dataset.theme}catch{}
}
function menu(open){
  $('#menu').setAttribute('aria-expanded',open)
  $('nav').classList.toggle('open',open)
  icon($('#menu i'),open?'x':'menu')
}
$('#menu').onclick=()=>menu(!$('nav').classList.contains('open'))
document.addEventListener('click',e=>{if(!e.composedPath().includes(document.getElementById("menu")))menu(false)})
function highlight(){
  const current=all('main>section').filter(s=>s.getBoundingClientRect().top<innerHeight*.35).pop()
  const id=scrollY+innerHeight>=document.documentElement.scrollHeight-4?'contact':current?.id
  all('nav a').forEach(a=>{
    const on=a.hash==='#'+id
    a.classList.toggle('active',on)
    if(on)a.setAttribute('aria-current','location')
    else a.removeAttribute('aria-current')
  })
}
addEventListener('scroll',highlight,{passive:true})
highlight()
all('.tags').forEach(el=>el.replaceChildren(...el.textContent.split(', ').map(s=>{
  const tag=document.createElement('span');tag.textContent=s;return tag
})))
const github='https://github.com/sattunithin73/'
const projects=[
  ['Django Article Portal','Web','Django-Article-Project','Dynamic articles, news and events with Django templates.'],
  ['Weather App','Web','Open-Weather-API','Temperature, humidity and wind speed from OpenWeatherMap.'],
  ['Employee Management System','SQL','Company-Employee-Management-System','MySQL joins and reporting across employee and department tables.'],
  ['House Price Prediction','Data','HOUSE-PRICE-PREDICTION','Compared linear and decision tree regression on housing data.'],
  ['Sales Analysis','Data','Python-Sales-Data-Analysis','Explored sales trends with Python and Pandas.'],
  ['Travel Website','Web','Travel-website-demo','A responsive travel website demo.'],
  ['Task Manager','Web','TODO-','A to-do list for organizing daily tasks.'],
  ['Portfolio','Web','Nithin_Portfolio','This site, built with HTML, CSS and JavaScript.']
]
function filter(type){
  all('#filters button').forEach(b=>b.setAttribute('aria-pressed',b.textContent===type))
  $('#archive').innerHTML=projects.filter(p=>type==='All'||p[1]===type).map(([title,,repo,desc])=>
    '<a href="'+github+repo+'">'+title+' ↗<small>'+desc+'</small></a>').join('')
}
for(const type of ['All','Web','SQL','Data']){
  const b=document.createElement('button')
  b.textContent=type;b.onclick=()=>filter(type);$('#filters').append(b)
}
filter('All')
const cases=[
  {title:'AI résumé analyzer',repo:'Resume-Analyzer',
   flow:['PDF upload','Django REST + JWT','Redis queue','Celery worker','GPT-4o','PostgreSQL'],
   why:'A background worker handles the analysis so the upload request can finish before the feedback is ready.',
   steps:[['Upload a sample PDF','A Python developer’s résumé lists Django, PostgreSQL and REST APIs. No file leaves your device.'],['Extract the text','The parser identifies the skills and experience sections. The worker sends their text for review.'],['Read the report','Sample score of 82/100. The skills match is strong. Improve the experience section by adding the number of endpoints you built and how you tested them.']]},
  {title:'NiDee shopping assistant',repo:'E-Commerce-Web-Application-using-Chatbot',
   flow:['Browser','Django views','Product API','MySQL'],
   why:'Django handles sessions and order workflows. The assistant uses the OpenAI API to help customers find products.',
   steps:[['Browse the collection','Start with the storefront and choose a product category.'],['Ask the assistant','Try a query such as “Show me a light jacket for winter.” The assistant helps narrow the selection.'],['Review a product','Check the item details and add your choice to the cart. Use the live store to explore the actual catalog.']]}
]
const modal=$('dialog')
$('.close').onclick=()=>modal.close()
modal.onclick=e=>{if(e.target===modal)modal.close()}
all('[data-project]').forEach(b=>b.onclick=()=>{
  const shop=b.dataset.project==='1'
  const c=cases[b.dataset.project]
  $('#detail').innerHTML='<h2 id="title">'+c.title+'</h2>'+
    (shop?'<a href="assets/shop.jpg" target="_blank" rel="noopener"><img src="assets/shop.jpg" alt="Enlarge the storefront screenshot"></a>':'')+
    '<div class="label">Sample walkthrough</div><div id="stage" aria-live="polite"></div>'+
    '<button class="link" id="next"></button><h3 style="margin-top:25px">Architecture</h3><div class="flow">'+
    c.flow.map(node=>'<span>'+node+'</span>').join(' → ')+'</div><p>'+c.why+'</p><div class="row"><a class="btn small" href="'+github+c.repo+'">Source code ↗</a>'+
    (shop?'<a href="'+$('.shop + .body a').href+'">Live store ↗</a>':'')+'</div>'
  let step=0
  function render(){
    const [name,desc]=c.steps[step]
    $('#stage').innerHTML='<strong>'+(step+1)+' / 3 · '+name+'</strong><br>'+desc
    $('#next').textContent=step===2?'Restart ↻':'Next step →'
  }
  $('#next').onclick=()=>{step=(step+1)%3;render()}
  render();modal.showModal();modal.scrollTop=0
})
// Local intent classification with inverse document frequency and length-normalized keyword matching.
const knowledge=[
 ['skills languages technologies tech stack framework tools python django javascript sql databases programming use know','Nithin builds REST APIs with Python, Django and Django REST Framework. He works with MySQL, PostgreSQL, Redis, Celery, JavaScript and Bootstrap.'],
 ['projects work built portfolio examples show apps backend','His featured projects are a GPT-4o résumé analyzer and NiDee, a Django store with a shopping assistant. Eight more projects cover web development, data and SQL.'],
 ['internships intern experience previous companies employers bluestock fintech technohacks training jspiders worked','At Bluestock Fintech, Nithin implemented 10+ REST endpoints in a team of four. He also trained at JSpiders and interned at TechnoHacks Solutions.'],
 ['education college degree graduate cgpa university study studied mrec','He graduated from Malla Reddy Engineering College in 2025 with a B.Tech in Computer Science and Engineering and a 7.49/10 CGPA.'],
 ['available availability hire job roles seeking looking opportunities open position','Nithin is open to software engineering roles in Python, backend development, full-stack development and SQL.'],
 ['email contact phone reach connect message call','Email nithins0073@gmail.com or call +91 90140 53049.'],
 ['ai analyzer celery redis gpt analysis artificial intelligence llm','His résumé analyzer uses Django REST Framework, JWT, Celery and Redis to process PDFs. GPT-4o provides feedback and PostgreSQL stores the results.'],
 ['shop e-commerce ecommerce chatbot nidee store shopping assistant','NiDee is a Django and MySQL store with a shopping assistant powered by the OpenAI API. Open Live store under Projects to try it.'],
 ['certificates credentials certification certified azure hackerrank','His credentials include Azure Fundamentals and HackerRank SQL Basic and Intermediate. Verification links are in About.'],
 ['resume cv download pdf','Select Résumé in the header to view the PDF, or Download résumé on the home screen to save it.'],
 ['location based city live hyderabad located','Nithin is based in Hyderabad, Telangana, India.'],
 ['github profile repositories code','Visit github.com/sattunithin73 or open a project’s source code from Projects.'],
 ['leetcode coding problems solved','Nithin has solved 30 problems as of December 17, 2026. See About for the latest available numbers.'],
 ['hi hello hey introduce yourself who about nithin','Sattu Nithin is a software engineer in Hyderabad working with Python, Django and SQL. Ask about his projects, internships or skills.']
]
function words(s){return new Set(s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').match(/[a-z0-9-]+/g)?.map(w=>w.replace(/s$/,''))||[])}
const docs=knowledge.map(([s])=>words(s))
function answer(q){
  const tokens=words(q)
  if(tokens.size>1)tokens.delete('nithin')
  if(tokens.has('leetcode'))return $('#lc').textContent+' on LeetCode. See About for the profile link.'
  const weights=new Map([...tokens].map(t=>[t,Math.log((docs.length+1)/(1+docs.filter(d=>d.has(t)).length))**2]))
  const scores=docs.map(d=>[...d].reduce((sum,t)=>sum+(weights.get(t)||0),0)/Math.sqrt(d.size))
  const best=Math.max(...scores)
  return best?knowledge[scores.indexOf(best)][1]:'I don’t have that detail. Ask about a project, education or experience, or email Nithin directly.'
}
function chat(open){
  $('#assistant').hidden=!open;$('.chat').setAttribute('aria-expanded',open)
  $(open?'#ask input':'.chat').focus()
}
$('.chat').onclick=()=>chat($('#assistant').hidden)
$('aside .round').onclick=()=>chat(false)
document.addEventListener('keydown',e=>{
  if(e.key==='Escape'&&!modal.open){
    if(!$('#assistant').hidden)chat(false)
    if($('nav').classList.contains('open')){menu(false);$('#menu').focus()}
  }
})
const historyTurns=[]
const log=$('#log')
const greeting=log.firstElementChild
const chatControls=all('#ask button,.prompts button,#clearChat')
$('#clearChat').onclick=()=>{
  historyTurns.length=0
  log.replaceChildren(greeting)
  $('#clearChat').hidden=true
  $('#ask input').focus()
}
async function ask(raw){
  const question=raw.trim()
  if(!question||$('#ask button').disabled)return
  chatControls.forEach(b=>b.disabled=true)
  $('#ask input').value=''
  const user=document.createElement('p')
  const reply=document.createElement('p')
  user.textContent=question
  reply.textContent='Checking Nithin’s background…'
  log.append(user,reply)
  log.scrollTop=log.scrollHeight
  try{
    if(location.protocol==='file:')throw Error()
    const response=await fetch('/api/chat',{
      method:'POST',headers:{'Content-Type':'application/json'},
      body:JSON.stringify({question,history:historyTurns}),signal:AbortSignal.timeout(18000)
    })
    if(!response.ok)throw Error()
    const data=await response.json()
    if(!data.answer?.trim())throw Error()
    reply.textContent=data.answer
    historyTurns.push({question,answer:data.answer})
    if(historyTurns.length>2)historyTurns.shift()
  }catch{
    reply.textContent='AI unavailable · Local answer\n'+answer(question)
  }finally{
    chatControls.forEach(b=>b.disabled=false)
    $('#clearChat').hidden=false
    log.scrollTop=log.scrollHeight
  }
}
$('#ask').onsubmit=e=>{e.preventDefault();ask($('#ask input').value)}
all('.prompts button').forEach(b=>b.onclick=()=>ask(b.textContent))
const contact=$('#contactForm')
contact.oninput=()=>{$('#draft').hidden=true;$('#status').textContent=''}
contact.onsubmit=async e=>{
  e.preventDefault()
  const data=Object.fromEntries(new FormData(contact))
  const status=$('#status'),draft=$('#draft')
  if(!data.name.trim()||!data.message.trim()){status.textContent='Please enter your name and a message.';return}
  const btn=$('#contactForm button')
  btn.disabled=true;draft.hidden=true;status.textContent='Preparing your message…'
  try{
    if(location.protocol==='file:')throw Error()
    const res=await fetch('/api/contact',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data),signal:AbortSignal.timeout(12000)})
    if(!res.ok||!(await res.json()).sent)throw Error()
    status.textContent='Thank you. Your message was accepted for delivery.'
    contact.reset()
  }catch{
    status.textContent='Delivery could not be confirmed. Open your email app and send the draft to Nithin.'
    draft.href='mailto:nithins0073@gmail.com?subject='+encodeURIComponent('Portfolio enquiry from '+data.name)+'&body='+encodeURIComponent(data.message+'\n\n'+data.name+'\n'+data.email)
    draft.hidden=false
  }finally{btn.disabled=false}
}
async function stats(){
  if(location.protocol==='file:')return
  try{
    const response=await fetch('/api/activity',{signal:AbortSignal.timeout(10000)})
    if(!response.ok)return
    const {contributions,solved}=await response.json()
    if(Number.isInteger(contributions))$('#gh').textContent=contributions.toLocaleString()+' contributions in the past year'
    if(Number.isInteger(solved))$('#lc').textContent=solved.toLocaleString()+' problems solved'
  }catch{/* Static links remain available. */}
}
stats()


