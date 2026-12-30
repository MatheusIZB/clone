const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)],config=window.AUTOR
const SES=(()=>{try{let x=sessionStorage.getItem('autor_s');if(!x){x=Math.random().toString(36).slice(2,12)+Date.now().toString(36);sessionStorage.setItem('autor_s',x)}return x}catch{return 'x'+Date.now().toString(36)}})()
const UTM=new URLSearchParams(location.search),feitos=new Set()
// 30/12: funil completo no Supabase (clone_eventos) — cada passo do cliente, por anúncio (utm_content)
function ev(e,uma=true){if(!config.supabase||uma&&feitos.has(e))return;feitos.add(e);fetch(config.supabase.url+'/rest/v1/clone_eventos',{method:'POST',keepalive:true,headers:{apikey:config.supabase.key,'Content-Type':'application/json',Prefer:'return=minimal'},body:JSON.stringify({sessao:SES,evento:e,utm_source:UTM.get('utm_source'),utm_campaign:UTM.get('utm_campaign'),utm_content:UTM.get('utm_content'),referrer:document.referrer.slice(0,200)||null,dispositivo:matchMedia('(pointer:coarse)').matches?'telemovel':'computador'})}).catch(()=>{})}
ev('visita')
const wa=m=>'https://wa.me/'+config.whatsapp+'?text='+encodeURIComponent(m)
all('.direct').forEach(a=>{a.addEventListener('click',()=>{ev('whatsapp_direto');track('Contact')});a.href=wa('Olá, Matheus! Quero perceber como o clone digital da Autor funcionaria no meu negócio.')})
const cover=$('#cover'),v=$('video'),c=$('canvas'),ctx=c.getContext('2d'),pause=$('#pause')
const ouvir = $('#ouvir')
function showVsl(active) {
  cover.hidden = pause.hidden = active
  v.hidden = !active
  ouvir.hidden = !active || (!v.muted && v.volume > 0)
}
function updateSound() {
  ouvir.hidden = v.hidden || (!v.muted && v.volume > 0)
  ouvir.textContent = v.paused ? 'Ver com som' : 'Ativar som'
}
async function startVsl() {
  v.muted = true
  if (v.readyState >= 1) v.currentTime = 0
  try { await v.play() } catch { updateSound() }
}
if (config.video) {
  v.onloadedmetadata = () => { showVsl(true); updateSound() }
  v.onerror = () => showVsl(false)
  v.onplay = v.onpause = v.onvolumechange = updateSound
  ouvir.onclick = () => {
    v.muted = false
    if (!v.volume) v.volume = 1
    v.play().catch(() => { v.muted = true; updateSound() })
  }
  v.src = config.video
  startVsl()
  window.addEventListener('pageshow', e => { if (e.persisted && !v.error) startVsl() })
}
if (config.demonstracao) {
  const extra = $('#amostra video')
  extra.onerror = () => $('#amostra').hidden = true
  extra.src = config.demonstracao
  $('#amostra').hidden = false
  extra.onplay = () => v.pause()
  v.addEventListener('play', () => extra.pause())
}
$('.rail').append($('.rail div').cloneNode(true))
for(let i=0;i<18;i++)$('.wave').insertAdjacentHTML('beforeend','<b style="height:'+(7+18*Math.abs(Math.sin(i*.61)))+'px;animation-delay:-'+i*.14+'s"></b>')
let still=matchMedia('(prefers-reduced-motion:reduce)').matches,visible=true,last=0,raf
const stars=Array.from({length:280},()=>[Math.random()*6.283,Math.random()-.5,Math.random()*1.5+.4])
function paint(t){
let w=c.width,h=c.height;ctx.clearRect(0,0,w,h)
for(let [a,b,size] of stars){a+=t*.00017;let z=Math.cos(a),k=1/(1-z*.25),x=w*(.69+Math.sin(a)*(.23+b*.15)*k),y=h*(.4+b*.82*k+.06*z)
if(x<w*.72&&x>w*.40&&y>h*.21&&y<h*.53)continue
ctx.fillStyle='rgba(113,193,255,'+(.19+.28*(z+1))+')';ctx.beginPath();ctx.arc(x,y,size*k,0,Math.PI*2);ctx.fill()}}
function loop(t){if(still||!visible||cover.hidden)return;if(t-last>33){paint(t);last=t}raf=requestAnimationFrame(loop)}
function motion(){cancelAnimationFrame(raf);document.body.classList.toggle('still',still);pause.textContent=still?'▶':'Ⅱ';pause.ariaLabel=still?'Iniciar animações':'Pausar animações';if(still)cover.style.transform='';else raf=requestAnimationFrame(loop)}
new ResizeObserver(()=>{c.width=cover.clientWidth*1.4;c.height=cover.clientHeight*1.4;paint(0)}).observe(cover)
new IntersectionObserver(([e])=>{visible=e.isIntersecting;motion()}).observe(cover)
pause.onclick=()=>{still=!still;motion()}
cover.onpointermove=e=>{if(still||e.pointerType!=='mouse')return;let r=cover.getBoundingClientRect();cover.style.transform='rotateY('+((e.clientX-r.left)/r.width-.5)*8+'deg) rotateX('+(0.5-(e.clientY-r.top)/r.height)*6+'deg)'}
cover.onpointerleave=()=>cover.style.transform=''
const ideas=[[$('#hook').textContent,$('#bodycopy').textContent,$('#action').textContent],['“Os seus clientes pedem a proposta e depois desaparecem?”','Veja se a primeira página explica o problema que vai resolver. Se só apresenta a empresa, comece pela dúvida do cliente.','Qual é a objeção que mais ouve? Conte-me no WhatsApp.'],['“O que levar à primeira consulta no dentista?”','Vale a pena anotar as dúvidas e juntar os exames que já tem. Assim, consegue explicar o que mais incomoda e conversar sobre as opções.','Fale com a nossa equipa para saber os horários.'],['“Quer um orçamento de móveis por medida e ainda não tem a planta?”','Uma fotografia da divisão e as medidas aproximadas já ajudam a começar a conversa. As medidas finais ficam para a visita técnica.','Envie uma fotografia do seu espaço pelo WhatsApp.']]
all('#niches button').forEach((b,i)=>b.onclick=()=>{all('#niches button').forEach(e=>e.setAttribute('aria-pressed',e===b));$('#kind').textContent=b.textContent.toUpperCase()+'　 /　 EXEMPLO';['#hook','#bodycopy','#action'].forEach((s,j)=>$(s).textContent=ideas[i][j]);if(!still)$('.script').animate([{opacity:.3,translate:'0 10px'},{opacity:1,translate:'0 0'}],300)})
const freq=$('#freq')
function plan(){let n=+freq.value;$('#amount').value=n;$('#total').textContent=n*4+' vídeos em quatro semanas';$('#days').innerHTML=Array.from({length:28},(_,i)=>'<b class="'+((i%7*n)%7<n?'on':'')+'"></b>').join('')}
plan();freq.oninput=plan
const dlg=$('dialog'),form=$('form'),panels=all('fieldset:not(#fora)'),fora=$('#fora'),titles=['Os seus contactos','O seu negócio hoje','Envie pelo WhatsApp'],phone=$('#phone')
let step=0,msg=''
function show(n){step=n;fora.hidden=true;$('#next').hidden=false;$('#aceito').hidden=n>0;panels.forEach((e,i)=>e.hidden=n!==i);$('#step').textContent='1.º VÍDEO GRÁTIS　 /　 '+(n+1)+' DE 3';$('progress').value=n+1;$('#title').textContent=titles[n];$('#back').hidden=!n;$('#next').textContent=['Continuar →','Continuar →','Enviar pelo WhatsApp ↗'][n];dlg.scrollTop=0;$('#title').focus({preventScroll:true})}
all('[data-open]').forEach(b=>b.onclick=()=>{dlg.showModal();show(0);track('InitiateCheckout');ev('form_aberto')})
$('#close').onclick=()=>dlg.close();$('#back').onclick=()=>show(fora.hidden?step-1:step)
const val=id=>$('#'+id).value.trim()
phone.oninput=()=>phone.setCustomValidity('')
form.onsubmit=e=>{
e.preventDefault()
if(step===0){let digits=phone.value.replace(/\D/g,'');phone.setCustomValidity((/^(?:351)?9\d{8}$/.test(digits)||/^\d{10,15}$/.test(digits))&&/^[\d ()+.-]+$/.test(phone.value)?'':'Indique o telemóvel (ex.: 912 345 678).')}
for(const el of panels[step].elements)if(!el.reportValidity())return
if(step===2){track('Contact');ev('whatsapp_form');location.href=wa(msg);return}
if(step===0){salvar(false,'contato');ev('form_passo2')}
if(step===1){
const q=val('clientes')!=='Estou a começar agora'
salvar(q,'completo')
ev(q?'lead':'fora')
if(!q){panels.forEach(e=>e.hidden=true);fora.hidden=false;$('#title').textContent='Obrigado, '+val('name').split(' ')[0]+'!';$('#next').hidden=true;$('progress').value=3;return}
track('Lead')
const dados=['Área: '+val('area'),'Clientes por mês: '+val('clientes'),'Investimento mensal: '+val('investimento'),'Início: '+val('when'),'WhatsApp: '+phone.value.trim()]
msg=['Olá, Matheus! Sou '+val('name')+' e quero marcar a conversa sobre o clone e o meu primeiro vídeo grátis.',...dados].join('\n')
$('#resumo').textContent=['Nome: '+val('name'),...dados].join('\n')}
show(step+1)}
// 28/12: cada resposta fica guardada (Supabase clone_leads, só INSERT) — tráfego pago mede quem chega e quem qualifica
function salvar(q,etapa){if(!config.supabase)return;fetch(config.supabase.url+'/rest/v1/clone_leads',{method:'POST',keepalive:true,headers:{apikey:config.supabase.key,'Content-Type':'application/json',Prefer:'return=minimal'},body:JSON.stringify({etapa,sessao:SES,nome:val('name'),whatsapp:phone.value.trim(),email:null,instagram:null,area:val('area'),clientes:val('clientes'),faturamento:null,investimento:val('investimento'),decisor:null,quando:val('when'),qualificado:q,origem:(location.search+' '+document.referrer).slice(0,300)})}).catch(()=>{})}
function track(ev){window.fbq&&fbq('track',ev)}
function ligarPixel(){if(!config.pixel||window.fbq)return;!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');fbq('init',config.pixel);fbq('track','PageView')}

// 28/12: VSL imersiva — ao primeiro scroll abre em ecrã inteiro; o resto da página abre quando o vídeo acaba.
// O som só pode ligar com um toque (regra dos browsers), por isso o botão "Ver com som".
const im=$('#imersivo'),palco=$('.palco',im)||im.querySelector('.palco'),comsom=$('#comsom'),barraI=im.querySelector('.barra i'),casaV=v.parentNode,irmaoV=v.nextSibling
const VISTO='autor_vsl_visto'
const visto=()=>{try{return localStorage.getItem(VISTO)==='1'}catch{return false}}
function soltar(){if(!document.body.classList.contains('preso'))return;document.body.classList.remove('preso');im.hidden=true;casaV.insertBefore(v,irmaoV);v.controls=true;try{localStorage.setItem(VISTO,'1')}catch{};['scroll','wheel','touchmove'].forEach(t=>removeEventListener(t,abrir));v.pause();v.currentTime=0;$('#portfolio').scrollIntoView({behavior:'smooth'})}
function abrir(e){if(visto()||!config.video||v.error||!im.hidden||(e&&e.type==='scroll'&&scrollY<30)||(e&&e.type==='wheel'&&e.deltaY<=0))return;palco.append(v);v.controls=false;im.hidden=false;comsom.hidden=!v.muted;v.play().catch(()=>{comsom.hidden=false})}
if(config.video&&config.bloquear!==false&&!visto()){document.body.classList.add('preso');['scroll','wheel','touchmove'].forEach(t=>addEventListener(t,abrir,{passive:true}))  // com a página presa pode não haver scroll: wheel/touch também abrem
comsom.onclick=()=>{v.muted=false;v.volume=1;v.play();comsom.hidden=true;track('ViewContent')}
v.addEventListener('timeupdate',()=>{if(v.duration)barraI.style.width=(100*v.currentTime/v.duration)+'%'})
v.addEventListener('ended',soltar);v.addEventListener('error',soltar)}
// portefólio: toca em silêncio quando aparece; toque = som (só um de cada vez)
const pecas=all('.peca')
const vis=new IntersectionObserver(es=>es.forEach(e=>{const x=e.target.querySelector('video');if(e.isIntersecting){if(!x.src)x.src=x.dataset.src;x.play().catch(()=>{})}else x.pause()}),{threshold:.6})
pecas.forEach(b=>{vis.observe(b);b.onclick=()=>{const x=b.querySelector('video'),ligar=x.muted;pecas.forEach(o=>{o.querySelector('video').muted=true;o.classList.remove('som');o.querySelector('span').textContent='🔇'});if(ligar){x.muted=false;x.currentTime=0;x.play();b.classList.add('som');b.querySelector('span').textContent='🔊';v.pause()}}})
// RGPD: o Pixel só carrega depois de "Aceitar"; a escolha fica guardada
const CONS='autor_cookies',escolha=(()=>{try{return localStorage.getItem(CONS)}catch{return null}})()
if(escolha==='sim')ligarPixel()
else if(!escolha&&config.pixel){document.body.insertAdjacentHTML('beforeend','<div id="cookies" role="dialog" aria-label="Cookies"><p>Usamos cookies da Meta para medir os anúncios.</p><button class="cta" data-c="sim">Aceitar</button><button class="cta" data-c="nao">Recusar</button></div>')
all('#cookies [data-c]').forEach(b=>b.onclick=()=>{try{localStorage.setItem(CONS,b.dataset.c)}catch{};ev(b.dataset.c==='sim'?'cookies_sim':'cookies_nao');$('#cookies').remove();if(b.dataset.c==='sim')ligarPixel()})}
// 28/12: "continuar de onde parei" — guarda o ponto da VSL e oferece retomar ao voltar
const PONTO='autor_vsl_t',retomar=$('#retomar'),mmss=t=>Math.floor(t/60)+':'+String(Math.floor(t%60)).padStart(2,'0')
let guardado=0;try{guardado=+localStorage.getItem(PONTO)||0}catch{}
let ultimoG=0
v.addEventListener('timeupdate',()=>{if(!v.muted&&v.currentTime-ultimoG>2||v.currentTime<ultimoG){ultimoG=v.currentTime;try{localStorage.setItem(PONTO,v.currentTime.toFixed(1))}catch{}}})
v.addEventListener('ended',()=>{try{localStorage.removeItem(PONTO)}catch{}})
function tocarDe(t){v.muted=false;v.volume=1;if(t)v.currentTime=t;retomar.hidden=true;comsom.hidden=true;v.play().catch(()=>{comsom.hidden=false});track('ViewContent')}
if(guardado>10&&!visto()){$('#continuar').textContent='▶ Continuar de onde parei ('+mmss(guardado)+')'
$('#continuar').onclick=()=>tocarDe(guardado);$('#reiniciar').onclick=()=>tocarDe(0.01)
const abrirAntes=abrir;abrir=function(e){abrirAntes(e);if(!im.hidden&&retomar.hidden&&v.muted){retomar.hidden=false;comsom.hidden=true;v.pause()}}
;['scroll','wheel','touchmove'].forEach(t=>{removeEventListener(t,abrirAntes);addEventListener(t,abrir,{passive:true})})}
// 30/12: progresso da VSL e do scroll no funil
v.addEventListener('play',()=>ev('vsl_play'))
v.addEventListener('volumechange',()=>{if(!v.muted&&v.volume>0)ev('vsl_som')})
v.addEventListener('timeupdate',()=>{if(!v.duration)return;const p=v.currentTime/v.duration;[25,50,75].forEach(n=>p>=n/100&&ev('vsl_'+n))})
v.addEventListener('ended',()=>ev('vsl_100'))
addEventListener('scroll',()=>{const p=(scrollY+innerHeight)/document.documentElement.scrollHeight;if(p>.5)ev('scroll_50');if(p>.9)ev('scroll_90')},{passive:true})
