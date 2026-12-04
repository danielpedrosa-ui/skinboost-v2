'use strict';
const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');
const mobile = matchMedia('(max-width: 1100px)');
const products = {
 balance: {name:'Balance',volume:'30 ml',lead:'Começar pelo essencial.',description:'Conceito associado à preferência por uma rotina curta e texturas leves. No cenário fictício de Lucas, é a opção explorada para explicar como uma seleção de catálogo pode se ligar ao relato da pessoa.'},
 comfort: {name:'Comfort',volume:'50 ml',lead:'Um olhar para a hidratação.',description:'Conceito associado à conversa sobre conforto e hidratação. Seu papel nesta coleção é representar um ponto de partida diferente, sem atribuir necessidades a idade, gênero ou tom de pele.'},
 renew: {name:'Renew',volume:'100 ml',lead:'Cuidar da aparência.',description:'Conceito associado ao cuidado com a aparência da textura e sinais de idade. A apresentação comunica uma intenção de projeto, sem afirmar eficácia, ingredientes ou resultados.'}
};
function openDialog(dialog) { if (!dialog.open) dialog.showModal(); }
function closeDialog(dialog) { dialog.close(); }
$$('[data-close]').forEach(b => b.addEventListener('click', () => closeDialog(document.getElementById(b.dataset.close))));
// Native dialogs retain keyboard focus and restore it to the invoking control.
$$('dialog').forEach(d => d.addEventListener('click', e => {if (e.target === d) {const r = d.getBoundingClientRect();if(e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) d.close();}}));
function showProduct(id) {
 const p = products[id];
 $('#productContent').innerHTML = `<span class="tag">${p.name} / ${p.volume}</span><h2 id="productTitle">${p.lead}</h2><p>${p.description}</p><div class="result-block"><h3>Forma e materiais</h3><p>Corpo ${id==='comfort'?'porcelana':'seda'} contínuo, sem anel. Tampa malva translúcida, sem símbolo; bico ameixa e assinatura oficial no corpo.</p></div><div class="result-block"><h3>O que ainda precisa ser definido</h3><p>Ingredientes, restrições, instruções de uso e eficácia dependem de validação profissional. Não há venda nem recomendação de frequência de uso neste case.</p></div><p class="micro">Produto fictício. Packshot individual ainda não produzido. A coleção é apresentada no render completo da página.</p><div class="dialog-actions"><button type="button" class="button primary" id="productBack">Voltar à coleção</button></div>`;
 $('#productBack').onclick = () => $('#productDialog').close();
 openDialog($('#productDialog'));
}
$$('[data-product]').forEach(b => b.onclick=()=>showProduct(b.dataset.product));
$$('[data-prompt]').forEach(b => b.onclick=()=>{ $('#objetivo').value=b.dataset.prompt; $('#objetivo').focus(); });
$$('.nav-cta, .mobile-start, #finalCta').forEach(cta=>cta.addEventListener('click',()=>setTimeout(()=>$('#objetivo').focus({preventScroll:true}),350)));
$('#privacyLink').addEventListener('click',()=>{$('#privacidade').open=true;});

// The visitor's text and optional photo are held only in memory. They never feed the fixed demo result.
let photoURL = null, photoName = '', flowMode = 'consent';
let answers = {goal:'Rotina curta',texture:'Leve',sensitivity:'Não informado',routine:'Não informado',habits:'Não informado'};
function escapeHTML(value) {return String(value).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
function renderFlow(mode, focus=true) {
 flowMode=mode;
 const content=$('#flowContent');
 if(mode==='consent') {
  content.innerHTML=`<span class="tag">01 / Contexto e consentimento</span><h2 id="flowTitle">Vamos explorar<br>um exemplo?</h2><p>Esta é uma demonstração roteirizada do cenário fictício de Lucas. Seu texto e sua foto <strong>não serão analisados</strong>. A seleção exibida será Balance, qualquer que seja a resposta.</p><p>Você pode editar respostas para avaliar a interface. Elas ficam apenas na memória desta página. Não há IA conectada, envio externo ou armazenamento persistente.</p><p>Foto opcional: somente prévia local, sem avaliação visual. Prefira imagens sintéticas. Público previsto: adultos.</p><label class="check"><input type="checkbox" id="demoConsent"><span>Entendi o caráter fictício e quero percorrer a demonstração.</span></label><p class="error-text" id="consentError" role="alert"></p><div class="dialog-actions"><button type="button" class="button primary" id="continueConsent">Continuar com o exemplo</button><button type="button" class="button" id="cancelFlow">Agora não</button></div>`;
  $('#continueConsent').onclick=()=>{if(!$('#demoConsent').checked){$('#consentError').textContent='Marque a opção para continuar no modo demonstração.';$('#demoConsent').focus();return;}renderFlow('questions');};
  $('#cancelFlow').onclick=()=>$('#flowDialog').close();
 }
 if(mode==='questions') {
  const choices=(values,current)=>values.map(v=>`<option${v===current?' selected':''}>${v}</option>`).join('');
  content.innerHTML=`<span class="tag">02 / Respostas editáveis</span><h2 id="flowTitle">O contexto da conversa.</h2><p>Cenário-base: Lucas, 26 anos. Você pode alterar os campos para revisar a experiência; o resultado continua sendo o exemplo fixo de Balance.</p><form id="questionForm"><label class="field">Objetivo do cenário<select name="goal">${choices(['Rotina curta','Conforto e hidratação','Aparência da textura'],answers.goal)}</select></label><label class="field">Preferência de textura<select name="texture">${choices(['Leve','Sem preferência','Quero entender as opções'],answers.texture)}</select></label><label class="field">Sensibilidade relatada<select name="sensitivity">${choices(['Não informado','Relata sensibilidade','Não relata sensibilidade'],answers.sensitivity)}</select><small>Campo de contexto demonstrativo, sem avaliação clínica.</small></label><label class="field">Rotina atual<input name="routine" maxlength="240" value="${escapeHTML(answers.routine)}"></label><label class="field">Hábitos que gostaria de contar<input name="habits" maxlength="240" value="${escapeHTML(answers.habits)}"></label><p class="micro">Não inclua dados pessoais ou informações clínicas reais neste case.</p><div class="dialog-actions"><button type="submit" class="button primary">Continuar</button><button type="button" class="button" id="backConsent">Voltar</button></div></form>`;
  $('#questionForm').onsubmit=e=>{e.preventDefault();const data=new FormData(e.currentTarget);for(const k of Object.keys(answers)) answers[k]=String(data.get(k)||'Não informado');renderFlow('photo');};
  $('#backConsent').onclick=()=>renderFlow('consent');
 }
 if(mode==='photo') {
  content.innerHTML=`<span class="tag">03 / Foto opcional</span><h2 id="flowTitle">Com ou sem foto.<br>Você escolhe.</h2><p>Neste protótipo, a foto serve apenas para testar a prévia e a remoção. Não avaliamos iluminação, enquadramento ou características da pele. A leitura visual exige uma integração futura.</p><label class="field">Escolher imagem para prévia local<input type="file" id="photoFile" accept="image/jpeg,image/png,image/webp"><small>JPG, PNG ou WebP, até 8 MB. Nenhum arquivo será enviado.</small></label><p class="error-text" id="photoError" role="alert"></p><div id="photoPreview"></div><div class="dialog-actions"><button type="button" class="button primary" id="continuePhoto">${photoURL?'Continuar com prévia':'Continuar sem foto'}</button><button type="button" class="button" id="backQuestions">Editar respostas</button></div>`;
  $('#photoFile').onchange=e=>selectPhoto(e.target.files[0]);
  $('#continuePhoto').onclick=()=>renderFlow('processing');
  $('#backQuestions').onclick=()=>renderFlow('questions');
  renderPhotoPreview();
 }
 if(mode==='processing') {
  content.innerHTML=`<span class="tag">04 / Etapa simulada</span><h2 id="flowTitle">Como a escolha<br>seria organizada.</h2><p>Este painel representa etapas de uma integração futura. Nenhuma análise está em execução. Avance quando quiser ver o resultado fictício.</p><ol class="processing-list"><li><span>01</span> Checar as entradas e os limites da imagem</li><li><span>02</span> Organizar objetivo, preferências e contexto</li><li><span>03</span> Filtrar o catálogo por regras aprovadas</li><li><span>04</span> Explicar uma seleção permitida</li></ol><div class="dialog-actions"><button type="button" class="button primary" id="showResult">Ver exemplo de resultado</button><button type="button" class="button" id="backPhoto">Voltar</button></div>`;
  $('#showResult').onclick=()=>renderFlow('result');$('#backPhoto').onclick=()=>renderFlow('photo');
 }
 if(mode==='result') {
  content.innerHTML=`<span class="tag">05 / Resultado fictício · Lucas</span><h2 id="flowTitle">Uma opção.<br>Um motivo para explorar.</h2><p>Exemplo fixo: <strong>Balance · 30 ml</strong>. Seleção roteirizada, sem análise do seu texto, respostas ou foto.</p><div class="result-block"><h3>Relato do cenário-base</h3><p>Lucas prefere poucos passos e uma textura leve. Balance foi escolhido previamente para ilustrar essa relação com o catálogo.</p></div><div class="result-block"><h3>Suas respostas de teste</h3><p>Objetivo: ${escapeHTML(answers.goal)}. Textura: ${escapeHTML(answers.texture)}. Sensibilidade: ${escapeHTML(answers.sensitivity)}.</p><p>Rotina: ${escapeHTML(answers.routine)}. Hábitos: ${escapeHTML(answers.habits)}.</p><p class="micro">Estes campos não alteram a seleção. Uma versão integrada precisaria avaliar elegibilidade, restrições e informações faltantes antes de recomendar.</p></div><div class="result-block"><h3>Observação da imagem</h3><p>${photoURL?'Há uma prévia local, mas a imagem não foi analisada.':'Você continuou sem foto.'} Não foi concluído tipo de pele ou diagnóstico.</p></div><div class="result-block"><h3>O que falta esclarecer</h3><p>Conteúdo e restrições profissionais dos produtos, compatibilidade com a rotina e preferências. Sem isso, não há prescrição de ordem ou frequência de uso.</p></div><div class="dialog-actions"><button type="button" class="button primary" id="resultProduct">Conhecer Balance</button><button type="button" class="button" id="editResult">Corrigir respostas</button><button type="button" class="button" id="finishFlow">Concluir</button></div>`;
  $('#resultProduct').onclick=()=>showProduct('balance');$('#editResult').onclick=()=>renderFlow('questions');$('#finishFlow').onclick=()=>$('#flowDialog').close();
 }
 if(mode==='error') {
  content.innerHTML=`<span class="tag">Estado de indisponibilidade · Simulação</span><h2 id="flowTitle">A análise não ocorreu.</h2><p>Este é um exemplo de recuperação de erro para revisão. Não existe serviço de IA conectado. Você pode retornar à conversa ou abrir o cenário fictício, identificado como demonstração.</p><div class="dialog-actions"><button type="button" class="button primary" id="retryFlow">Voltar à conversa</button><button type="button" class="button" id="errorExample">Abrir exemplo fictício</button></div>`;
  $('#retryFlow').onclick=()=>renderFlow('consent');$('#errorExample').onclick=()=>renderFlow('result');
 }
 if(focus && $('#flowDialog').open){content.querySelector('h2').setAttribute('tabindex','-1');content.querySelector('h2').focus();$('#flowDialog').scrollTop=0;}
}
function renderPhotoPreview() {
 const target=$('#photoPreview');if(!target)return;target.replaceChildren();
 if(photoURL){const container=document.createElement('div');container.className='local-photo';const img=document.createElement('img');img.src=photoURL;img.alt='Prévia local da imagem escolhida, sem análise';const copy=document.createElement('div');const name=document.createElement('p');name.textContent=photoName;const remove=document.createElement('button');remove.type='button';remove.className='button';remove.textContent='Remover foto';remove.onclick=()=>{clearPhoto();$('#photoFile').value='';renderPhotoPreview();$('#photoFile').focus();};copy.append(name,remove);container.append(img,copy);target.append(container);}
 $('#continuePhoto').textContent=photoURL?'Continuar com prévia':'Continuar sem foto';
}
function clearPhoto(){if(photoURL)URL.revokeObjectURL(photoURL);photoURL=null;photoName='';updatePhotoSummary();}
function updatePhotoSummary(){$('#photoSummary').hidden=!photoURL;$('#photoSummary').textContent=photoURL?'Foto pronta para prévia local. Você pode removê-la na conversa.':'';}
async function selectPhoto(file) {
 const error=$('#photoError');error.textContent='';if(!file)return;
 if(!['image/jpeg','image/png','image/webp'].includes(file.type)||file.size>8*1024*1024){error.textContent='Imagem não aceita. Escolha JPG, PNG ou WebP de até 8 MB, ou continue sem foto.';$('#photoFile').value='';return;}
 const candidate=URL.createObjectURL(file);const image=new Image();
 try{await new Promise((resolve,reject)=>{image.onload=resolve;image.onerror=reject;image.src=candidate;});if(!image.naturalWidth||!image.naturalHeight)throw new Error('Invalid image');clearPhoto();photoURL=candidate;photoName=file.name;updatePhotoSummary();renderPhotoPreview();}
 catch{URL.revokeObjectURL(candidate);error.textContent='Não foi possível abrir a imagem. Tente outro arquivo ou continue sem foto.';$('#photoFile').value='';}
}
$('#conversa').onsubmit=e=>{e.preventDefault();renderFlow('consent',false);openDialog($('#flowDialog'));};
// Attaching from the hero also passes through the clear demo-consent step.
$('#attachPhoto').onclick=()=>{renderFlow('consent',false);openDialog($('#flowDialog'));};
window.addEventListener('pagehide',()=>{if(photoURL)URL.revokeObjectURL(photoURL);});
if(new URLSearchParams(location.search).get('review')==='erro'){renderFlow('error',false);openDialog($('#flowDialog'));}

const storySteps=[['Seu ponto de partida','Comece com<br>suas palavras.','Um objetivo em texto. Uma foto, se você quiser. A conversa começa pelo que você percebe.','“Quero uma rotina com poucos passos.”'],['O contexto importa','Um pouco mais<br>sobre sua rotina.','Preferências, hábitos e sensibilidade relatada ajudam a formular perguntas. Na integração futura, o contexto precisará ser validado.','Objetivo · Preferências · Hábitos'],['Uma escolha explicada','Conheça a opção.<br>Entenda o motivo.','O resultado separa relato, observação limitada e justificativa. No exemplo fixo de Lucas, exploramos Balance.','Balance / exemplo fictício, sem análise real']];
let storyIndex=0,playTimer=null,playTick=0,storyManual=false;
let videoTargetTime=NaN,videoPlayheadTime=NaN,videoScrubFrame=0,lastVideoSeek=0,lastVideoFrame=0;
function smoothVideoScrub(now){
 videoScrubFrame=0;const video=$('#journeyVideo');
 if(!video||!Number.isFinite(video.duration)||video.duration<=0||!Number.isFinite(videoTargetTime))return;
 if(!Number.isFinite(videoPlayheadTime))videoPlayheadTime=video.currentTime||0;
 const elapsed=lastVideoFrame?Math.min(64,now-lastVideoFrame):16;lastVideoFrame=now;
 const difference=videoTargetTime-videoPlayheadTime;
 videoPlayheadTime+=difference*(1-Math.exp(-elapsed/95));
 if(Math.abs(difference)<.025)videoPlayheadTime=videoTargetTime;
 if(!video.seeking&&now-lastVideoSeek>=38&&Math.abs(video.currentTime-videoPlayheadTime)>.045){
  try{video.currentTime=videoPlayheadTime;lastVideoSeek=now;}catch{}
 }
 if(Math.abs(videoTargetTime-videoPlayheadTime)>.025||video.seeking)videoScrubFrame=requestAnimationFrame(smoothVideoScrub);
 else lastVideoFrame=0;
}
function setProgress(value){const v=Math.max(0,Math.min(100,value)),percent=Math.round(v);$('#storyProgress').style.width=v+'%';$('.story-track').setAttribute('aria-valuenow',String(percent));$('#journeyPercent').textContent=percent+'%';const video=$('#journeyVideo');if(video&&Number.isFinite(video.duration)&&video.duration>0){videoTargetTime=(v/100)*video.duration;if(!Number.isFinite(videoPlayheadTime))videoPlayheadTime=video.currentTime||0;if(!videoScrubFrame)videoScrubFrame=requestAnimationFrame(smoothVideoScrub);}}
function showStory(i,progress){storyIndex=i;const s=storySteps[i];$('#storyPosition').textContent=`0${i+1} / 03`;$('#storyGiant').textContent=`0${i+1}`;$('#storyEyebrow').textContent=s[0];$('#storyTitle').innerHTML=s[1];$('#storyText').textContent=s[2];$('#storyBubble').textContent=s[3];$$('[data-story]').forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.story===i)));setProgress(progress??i*50);}
function stopStory(){if(playTimer)clearInterval(playTimer);playTimer=null;$('#playStory').textContent='▶ Reproduzir roteiro';$('#playStory').setAttribute('aria-pressed','false');}
$$('[data-story]').forEach(b=>b.onclick=()=>{stopStory();storyManual=true;showStory(+b.dataset.story);});
$('#playStory').onclick=()=>{if(playTimer){stopStory();return;}storyManual=true;playTick=0;showStory(0,0);$('#playStory').textContent='Ⅱ Pausar roteiro';$('#playStory').setAttribute('aria-pressed','true');playTimer=setInterval(()=>{playTick+=1;const progress=Math.min(playTick/120*100,100);const i=Math.min(2,Math.floor(playTick/40));if(i!==storyIndex)showStory(i,progress);else setProgress(progress);if(playTick>=120)stopStory();},100);};
// Native scrolling, never wheel interception. Sticky scenes are disabled on mobile and for reduced motion.
let scrollPending=false;
function navHeight(){return $('.header').getBoundingClientRect().height;}
function sectionProgress(el){const r=el.getBoundingClientRect(),offset=navHeight();return Math.max(0,Math.min(1,(offset-r.top)/Math.max(1,r.height-innerHeight+offset)));}
function onScroll(){scrollPending=false;if(reduceMotion.matches)return;
 const journey=$('#jornada');
 const jr=journey.getBoundingClientRect();
 if(jr.bottom<innerHeight||jr.top>innerHeight){storyManual=false;stopStory();}
 if(!storyManual&&jr.top<=navHeight()&&jr.bottom>=innerHeight){const p=sectionProgress(journey);const i=Math.min(2,Math.floor(p*3));if(i!==storyIndex)showStory(i,p*100);else setProgress(p*100);}
}
addEventListener('scroll',()=>{if(!scrollPending){scrollPending=true;requestAnimationFrame(onScroll);}},{passive:true});
$('#journeyVideo')?.addEventListener('loadedmetadata',()=>{videoPlayheadTime=$('#journeyVideo').currentTime||0;if(!reduceMotion.matches)onScroll();},{once:true});
reduceMotion.addEventListener('change',()=>{stopStory();});
document.addEventListener('visibilitychange',()=>{if(document.hidden)stopStory();});

// Additional V2 bento entry points share the same transparent demo flow.
$$('[data-start-demo]').forEach(b=>b.onclick=()=>{renderFlow('consent',false);openDialog($('#flowDialog'));});
const customLink=$('.custom-link');if(customLink)customLink.onclick=()=>{$('#customFaq').open=true;};
const sections=$$('main section[id]');
if('IntersectionObserver' in window){const observer=new IntersectionObserver(entries=>{for(const e of entries){if(e.isIntersecting){$$('.header nav a').forEach(a=>{const active=a.getAttribute('href')==='#'+e.target.id;a.classList.toggle('rail-active',active);if(active)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current');});}}},{rootMargin:'-15% 0px -55% 0px'});sections.forEach(s=>observer.observe(s));}

// Reveal by hover for a mouse; native range input retains touch and keyboard operation.
const compareStage=$('#compareStage'),compareRange=$('#compareRange');
function revealComparison(value){const v=Math.max(0,Math.min(100,Number(value)));compareStage.style.setProperty('--reveal',v+'%');compareRange.value=String(Math.round(v));compareRange.setAttribute('aria-valuetext',Math.round(v)+'% da imagem antes visível');}
compareRange.addEventListener('input',()=>revealComparison(compareRange.value));
compareStage.addEventListener('pointermove',e=>{if(e.pointerType==='mouse'){const rect=compareStage.getBoundingClientRect();revealComparison((e.clientX-rect.left)/rect.width*100);}});

// Compact navigation keeps the same section links accessible on mobile.
const navToggle=$('#navToggle'),mainNav=$('#mainNav');
function closeNav(){mainNav.classList.remove('is-open');navToggle.setAttribute('aria-expanded','false');navToggle.setAttribute('aria-label','Abrir menu');}
navToggle.onclick=()=>{const open=navToggle.getAttribute('aria-expanded')!=='true';mainNav.classList.toggle('is-open',open);navToggle.setAttribute('aria-expanded',String(open));navToggle.setAttribute('aria-label',open?'Fechar menu':'Abrir menu');};
mainNav.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeNav));
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&navToggle.getAttribute('aria-expanded')==='true'){closeNav();navToggle.focus();}});
matchMedia('(max-width:760px)').addEventListener('change',closeNav);

// Load the Figma hero image before revealing the chat panel, then add glass to the sticky nav after the hero.
const heroSection=$('#inicio'),heroBackground=$('.hero-person-background'),stickyHeader=$('.header');
function revealHeroChat(){heroSection.classList.add('is-bg-ready');}
if(heroBackground.complete&&heroBackground.naturalWidth){revealHeroChat();}
else{heroBackground.addEventListener('load',revealHeroChat,{once:true});heroBackground.addEventListener('error',revealHeroChat,{once:true});if(heroBackground.decode)heroBackground.decode().then(revealHeroChat).catch(()=>{});}
function updateHeaderGlass(){stickyHeader.classList.toggle('is-glass',heroSection.getBoundingClientRect().bottom<=stickyHeader.offsetHeight+2);}
updateHeaderGlass();
addEventListener('scroll',updateHeaderGlass,{passive:true});
addEventListener('resize',updateHeaderGlass,{passive:true});

// Reveal the next section's content from the right and let pointer/touch drags leave a soft cream trail.
const creamSection=$('#vantagens'),creamCanvas=$('.cream-canvas'),creamImage=$('.cream-background');
const productTrack=$('#figmaProductsTrack'),productSteps=$$('.figma-product-controls [data-product-step]');
const productSlides=$$('.figma-product-slide');
const productsSection=$('#ritual-produtos');let activeProduct=-1,productScrollQueued=false;
const updateProductControlsVisibility=()=>{
 if(!productsSection)return;
 const rect=productsSection.getBoundingClientRect();
 const inside=rect.top<=0&&rect.bottom>innerHeight;
 productsSection.classList.toggle('is-in-view',inside);
};
addEventListener('scroll',updateProductControlsVisibility,{passive:true});
addEventListener('resize',updateProductControlsVisibility,{passive:true});
updateProductControlsVisibility();
const bentoOverlapSection=$('#colecao');
if(bentoOverlapSection&&productsSection&&'IntersectionObserver'in window){const controlsBoundary=new IntersectionObserver(entries=>entries.forEach(entry=>productsSection.classList.toggle('bento-overlap',entry.isIntersecting)),{threshold:0});controlsBoundary.observe(bentoOverlapSection);}
function updateProductSlide(){productScrollQueued=false;const rect=productsSection.getBoundingClientRect(),travel=Math.max(1,productsSection.offsetHeight-innerHeight),progress=Math.min(1,Math.max(0,-rect.top/travel)),index=Math.min(2,Math.floor(progress*3));if(index===activeProduct)return;const previous=activeProduct;activeProduct=index;productSlides.forEach((slide,i)=>{const leaving=i===previous&&previous>=0;slide.classList.toggle('is-leaving-left',leaving);slide.classList.toggle('is-active',i===index);slide.classList.toggle('is-visible',i===index);if(leaving){const bottle=slide.querySelector('.figma-bottle-frame');bottle?.addEventListener('animationend',()=>slide.classList.remove('is-leaving-left'),{once:true});}});productSteps.forEach((step,i)=>step.setAttribute('aria-current',String(i===index)));}
addEventListener('scroll',()=>{if(!productScrollQueued){productScrollQueued=true;requestAnimationFrame(updateProductSlide);}},{passive:true});
productSteps.forEach(button=>button.addEventListener('click',()=>{const index=Number(button.dataset.productStep),top=productsSection.getBoundingClientRect().top+scrollY+index*innerHeight;scrollTo({top,behavior:'smooth'});}));
updateProductSlide();
let creamHandsTimer=0,creamHandsStarted=false;
function startCreamHandsTimer(){if(creamHandsStarted||creamHandsTimer)return;creamHandsTimer=setTimeout(()=>{creamHandsStarted=true;creamSection.classList.add('hands-revealed');},3000);}
function stopCreamHandsTimer(){if(creamHandsTimer){clearTimeout(creamHandsTimer);creamHandsTimer=0;}}
creamSection.addEventListener('pointerenter',startCreamHandsTimer);
creamSection.addEventListener('pointermove',startCreamHandsTimer);
creamSection.addEventListener('pointerleave',stopCreamHandsTimer);
creamSection.addEventListener('pointercancel',stopCreamHandsTimer);
if('IntersectionObserver' in window){const creamObserver=new IntersectionObserver(entries=>{for(const entry of entries){if(entry.isIntersecting){creamSection.classList.add('is-visible');creamObserver.disconnect();}}},{threshold:.2});creamObserver.observe(creamSection);}else creamSection.classList.add('is-visible');
// LiquidEther adapted to the static site: a low-resolution WebGL fluid field behind the second section.
function initLiquidEther(){
 const gl=creamCanvas.getContext('webgl',{alpha:false,antialias:false,powerPreference:'low-power'});if(!gl)return;
 const compile=(type,source)=>{const shader=gl.createShader(type);gl.shaderSource(shader,source);gl.compileShader(shader);if(!gl.getShaderParameter(shader,gl.COMPILE_STATUS)){gl.deleteShader(shader);return null;}return shader;};
 const vertex=compile(gl.VERTEX_SHADER,'attribute vec2 a_position; varying vec2 v_uv; void main(){v_uv=a_position*.5+.5;gl_Position=vec4(a_position,0.,1.);}');
 const fragment=compile(gl.FRAGMENT_SHADER,'precision mediump float; varying vec2 v_uv; uniform vec2 u_resolution,u_pointer; uniform float u_time,u_energy; float noise(vec2 p){return sin(p.x)*sin(p.y);} float field(vec2 p){float value=0.;float amp=.54;for(int i=0;i<5;i++){value+=amp*noise(p);p=mat2(.80,.60,-.60,.80)*p*1.87+vec2(4.7,2.3);amp*=.52;}return value;} void main(){vec2 uv=v_uv;vec2 p=(uv-.5)*vec2(u_resolution.x/u_resolution.y,1.);vec2 pointer=(u_pointer-.5)*vec2(u_resolution.x/u_resolution.y,1.);float d=length(p-pointer);float ripple=sin(d*32.-u_time*3.2)*exp(-d*d*26.)*u_energy;float flow=field(p*3.1+vec2(u_time*.055,-u_time*.035)+ripple*.22);float strands=field(p*7.4+vec2(-u_time*.08,u_time*.05));float ink=smoothstep(-.58,.72,flow+strands*.26+ripple*.32);vec3 porcelain=vec3(.949,.941,.925);vec3 blush=vec3(.745,.663,.725);vec3 plum=vec3(.506,.412,.490);vec3 color=mix(porcelain,blush,ink*.52);color=mix(color,plum,smoothstep(.73,1.,ink)*.25);color+=vec3(.035)*smoothstep(.15,.8,ripple);gl_FragColor=vec4(color,1.);}');
 if(!vertex||!fragment)return;const program=gl.createProgram();gl.attachShader(program,vertex);gl.attachShader(program,fragment);gl.linkProgram(program);if(!gl.getProgramParameter(program,gl.LINK_STATUS))return;gl.useProgram(program);
 const buffer=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,buffer);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),gl.STATIC_DRAW);const position=gl.getAttribLocation(program,'a_position');gl.enableVertexAttribArray(position);gl.vertexAttribPointer(position,2,gl.FLOAT,false,0,0);
 const resolution=gl.getUniformLocation(program,'u_resolution'),pointerLocation=gl.getUniformLocation(program,'u_pointer'),timeLocation=gl.getUniformLocation(program,'u_time'),energyLocation=gl.getUniformLocation(program,'u_energy');let pointer=[.5,.5],energy=0,frame=0,visible=true,last=performance.now();
 function resize(){const rect=creamSection.getBoundingClientRect(),ratio=Math.min(devicePixelRatio||1,1.25);creamCanvas.width=Math.max(1,Math.round(rect.width*ratio));creamCanvas.height=Math.max(1,Math.round(rect.height*ratio));gl.viewport(0,0,creamCanvas.width,creamCanvas.height);}
 function render(now){frame=0;const elapsed=Math.min(48,now-last);last=now;energy*=Math.pow(.92,elapsed/16);const auto=[.5+Math.sin(now*.00023)*.22,.5+Math.cos(now*.00019)*.16];const mix=Math.max(.12,energy);const active=[pointer[0]*mix+auto[0]*(1-mix),pointer[1]*mix+auto[1]*(1-mix)];gl.uniform2f(resolution,creamCanvas.width,creamCanvas.height);gl.uniform2f(pointerLocation,active[0],active[1]);gl.uniform1f(timeLocation,now*.001);gl.uniform1f(energyLocation,.16+energy*.84);gl.drawArrays(gl.TRIANGLE_STRIP,0,4);if(visible)frame=requestAnimationFrame(render);}
 function wake(){if(!frame&&visible)frame=requestAnimationFrame(render);}
 creamSection.addEventListener('pointermove',event=>{const rect=creamSection.getBoundingClientRect();pointer=[(event.clientX-rect.left)/rect.width,1-(event.clientY-rect.top)/rect.height];energy=1;wake();},{passive:true});creamSection.addEventListener('pointerdown',()=>{energy=1;wake();},{passive:true});
 const observer=new IntersectionObserver(entries=>{visible=entries.some(entry=>entry.isIntersecting);if(visible){last=performance.now();wake();}},{threshold:0});observer.observe(creamSection);addEventListener('resize',()=>{resize();wake();},{passive:true});creamCanvas.addEventListener('webglcontextlost',()=>{visible=false;creamSection.classList.remove('webgl-ready');},{once:true});creamSection.classList.add('webgl-ready');resize();wake();
}
// Balatro adapted from the supplied React Bits component for this vanilla page.
function initBalatro(){
 const gl=creamCanvas.getContext('webgl',{alpha:false,antialias:false,powerPreference:'low-power'});if(!gl)return;
 const compile=(type,source)=>{const shader=gl.createShader(type);gl.shaderSource(shader,source);gl.compileShader(shader);if(!gl.getShaderParameter(shader,gl.COMPILE_STATUS)){gl.deleteShader(shader);return null;}return shader;};
 const vertex=compile(gl.VERTEX_SHADER,'attribute vec2 a_position; varying vec2 v_uv; void main(){v_uv=a_position*.5+.5;gl_Position=vec4(a_position,0.,1.);}');
 const fragment=compile(gl.FRAGMENT_SHADER,'precision highp float; varying vec2 v_uv; uniform vec2 u_resolution,u_pointer; uniform float u_time,u_stir,u_contrast,u_lighting,u_swirl,u_light; uniform vec3 u_color1,u_color2,u_color3; float pattern(vec2 uv){float radius=length(uv);float angle=atan(uv.y,uv.x)+u_time*.01-20.0*(u_swirl*radius+(1.-u_swirl));uv=vec2(radius*cos(angle),radius*sin(angle));uv*=30.;vec2 fold=vec2(uv.x+uv.y);for(int i=0;i<8;i++){if(i>=5)break;fold+=sin(max(uv.x,uv.y))+uv;uv+=.5*vec2(cos(5.1123+.353*fold.y),sin(fold.x));uv-=cos(uv.x+uv.y)-sin(uv.x*.711-uv.y);}return min(2.,max(0.,length(uv)*.035*(.25*u_contrast+.5*u_swirl+1.2)));} void main(){vec2 aspect=vec2(u_resolution.x/u_resolution.y,1.);vec2 p=(v_uv-.5)*aspect;vec2 mouse=(u_pointer-.5)*aspect;vec2 rel=p-mouse;float influence=exp(-dot(rel,rel)*10.)*u_stir;float c=cos(influence*4.);float s=sin(influence*4.);p=mouse+vec2(c*rel.x-s*rel.y,s*rel.x+c*rel.y);float amount=pattern(p);float c1=max(0.,1.-u_contrast*abs(1.-amount));float c2=max(0.,1.-u_contrast*abs(amount));float c3=1.-min(1.,c1+c2);vec3 gap=mix(u_color3,vec3(1.),u_light*.9);float light=(u_lighting-.2)*max(c1*5.-4.,0.)+u_lighting*max(c2*5.-4.,0.);vec3 color=.3/u_contrast*u_color1+(1.-.3/u_contrast)*(u_color1*c1+u_color2*c2+gap*c3)+light;float grain=(fract(52.9829*fract(dot(gl_FragCoord.xy,vec2(.06711,.005837))))-.5)/255.;gl_FragColor=vec4(clamp(color+grain,0.,1.),1.);}');
 if(!vertex||!fragment)return;const program=gl.createProgram();gl.attachShader(program,vertex);gl.attachShader(program,fragment);gl.linkProgram(program);if(!gl.getProgramParameter(program,gl.LINK_STATUS))return;gl.useProgram(program);
 const buffer=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,buffer);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),gl.STATIC_DRAW);const position=gl.getAttribLocation(program,'a_position');gl.enableVertexAttribArray(position);gl.vertexAttribPointer(position,2,gl.FLOAT,false,0,0);
 const resolution=gl.getUniformLocation(program,'u_resolution'),pointerLocation=gl.getUniformLocation(program,'u_pointer'),timeLocation=gl.getUniformLocation(program,'u_time'),stirLocation=gl.getUniformLocation(program,'u_stir'),contrastLocation=gl.getUniformLocation(program,'u_contrast'),lightingLocation=gl.getUniformLocation(program,'u_lighting'),swirlLocation=gl.getUniformLocation(program,'u_swirl'),lightLocation=gl.getUniformLocation(program,'u_light'),color1Location=gl.getUniformLocation(program,'u_color1'),color2Location=gl.getUniformLocation(program,'u_color2'),color3Location=gl.getUniformLocation(program,'u_color3');const balatro={color1:[.957,.941,.914],color2:[.745,.663,.725],color3:[.208,.137,.2],contrast:2.35,lighting:.22,swirl:.25,pixelSize:1.5,lightMode:1};let pointer=[.5,.5],stir=0,frame=0,visible=true,last=performance.now();
 function resize(){const rect=creamSection.getBoundingClientRect(),ratio=Math.min(devicePixelRatio||1,2)/balatro.pixelSize;creamCanvas.width=Math.max(1,Math.round(rect.width*ratio));creamCanvas.height=Math.max(1,Math.round(rect.height*ratio));gl.viewport(0,0,creamCanvas.width,creamCanvas.height);}
 function render(now){frame=0;const elapsed=Math.min(48,now-last);last=now;stir*=Math.pow(.9,elapsed/16);gl.uniform2f(resolution,creamCanvas.width,creamCanvas.height);gl.uniform2f(pointerLocation,pointer[0],pointer[1]);gl.uniform1f(timeLocation,now*.001);gl.uniform1f(stirLocation,stir);gl.uniform1f(contrastLocation,balatro.contrast);gl.uniform1f(lightingLocation,balatro.lighting);gl.uniform1f(swirlLocation,balatro.swirl);gl.uniform1f(lightLocation,balatro.lightMode);gl.uniform3fv(color1Location,balatro.color1);gl.uniform3fv(color2Location,balatro.color2);gl.uniform3fv(color3Location,balatro.color3);gl.drawArrays(gl.TRIANGLE_STRIP,0,4);if(visible&&stir>.002)frame=requestAnimationFrame(render);}
 function wake(){if(!frame&&visible)frame=requestAnimationFrame(render);}
 creamSection.addEventListener('pointermove',event=>{const rect=creamSection.getBoundingClientRect();pointer=[(event.clientX-rect.left)/rect.width,1-(event.clientY-rect.top)/rect.height];stir=.82;wake();},{passive:true});creamSection.addEventListener('pointerdown',()=>{stir=1;wake();},{passive:true});
 const observer=new IntersectionObserver(entries=>{visible=entries.some(entry=>entry.isIntersecting);if(visible){last=performance.now();wake();}},{threshold:0});observer.observe(creamSection);addEventListener('resize',()=>{resize();wake();},{passive:true});creamCanvas.addEventListener('webglcontextlost',()=>{visible=false;creamSection.classList.remove('webgl-ready');},{once:true});creamSection.classList.add('webgl-ready');resize();wake();
}
function initCreamWebGL(){
 const gl=creamCanvas.getContext('webgl',{alpha:true,antialias:false,powerPreference:'low-power'});if(!gl)return;
 const compile=(type,source)=>{const shader=gl.createShader(type);gl.shaderSource(shader,source);gl.compileShader(shader);if(!gl.getShaderParameter(shader,gl.COMPILE_STATUS)){gl.deleteShader(shader);return null;}return shader;};
 const vertex=compile(gl.VERTEX_SHADER,'attribute vec2 a_position; attribute vec2 a_uv; varying vec2 v_uv; void main(){v_uv=a_uv;gl_Position=vec4(a_position,0.0,1.0);}');
 const fragment=compile(gl.FRAGMENT_SHADER,'precision mediump float; varying vec2 v_uv; uniform sampler2D u_image; uniform vec2 u_mouse; uniform vec2 u_cover; uniform float u_aspect; uniform float u_hover; uniform float u_age; uniform float u_time; void main(){vec2 delta=v_uv-u_mouse;delta.x*=u_aspect;float d=length(delta);float ageFade=exp(-u_age*1.05)*clamp(1.0-u_age/1.9,0.0,1.0);float radius=u_age*0.34;float phase=d-radius;float ring=exp(-phase*phase*230.0);float ring2=exp(-(d-radius*0.72)*(d-radius*0.72)*310.0)*0.55;float crest=sin(phase*82.0-u_time*1.2)*ring;float wave=(crest*0.72+ring2)*0.16*ageFade;float contact=exp(-d*d*72.0)*u_hover*0.085;vec2 direction=delta/max(d,0.0001);float distortion=wave+contact;vec2 warped=v_uv+vec2(direction.x/u_aspect,direction.y)*distortion;vec2 uv=(warped-0.5)*u_cover+0.5;uv=clamp(uv,0.001,0.999);vec3 color=texture2D(u_image,uv).rgb;float highlight=clamp(ring*ageFade*0.16+contact,0.0,0.2);color=mix(color,vec3(1.0),highlight);gl_FragColor=vec4(color,1.0);}');
 if(!vertex||!fragment)return;const program=gl.createProgram();gl.attachShader(program,vertex);gl.attachShader(program,fragment);gl.linkProgram(program);if(!gl.getProgramParameter(program,gl.LINK_STATUS))return;gl.useProgram(program);
 const vertices=new Float32Array([-1,-1,0,0,1,-1,1,0,-1,1,0,1,1,1,1,1]),buffer=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,buffer);gl.bufferData(gl.ARRAY_BUFFER,vertices,gl.STATIC_DRAW);
 const position=gl.getAttribLocation(program,'a_position'),uv=gl.getAttribLocation(program,'a_uv');gl.enableVertexAttribArray(position);gl.vertexAttribPointer(position,2,gl.FLOAT,false,16,0);gl.enableVertexAttribArray(uv);gl.vertexAttribPointer(uv,2,gl.FLOAT,false,16,8);
 const texture=gl.createTexture();gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,texture);gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,true);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,gl.RGB,gl.UNSIGNED_BYTE,creamImage);gl.disable(gl.BLEND);gl.clearColor(0,0,0,1);
 const mouseLocation=gl.getUniformLocation(program,'u_mouse'),coverLocation=gl.getUniformLocation(program,'u_cover'),aspectLocation=gl.getUniformLocation(program,'u_aspect'),hoverLocation=gl.getUniformLocation(program,'u_hover'),ageLocation=gl.getUniformLocation(program,'u_age'),timeLocation=gl.getUniformLocation(program,'u_time');gl.uniform1i(gl.getUniformLocation(program,'u_image'),0);
 let mouse=[.5,.5],hover=0,target=0,frame=0,start=performance.now(),lastImpact=start;
 function resize(){const rect=creamSection.getBoundingClientRect(),ratio=Math.min(devicePixelRatio||1,1.5);creamCanvas.width=Math.max(1,Math.round(rect.width*ratio));creamCanvas.height=Math.max(1,Math.round(rect.height*ratio));gl.viewport(0,0,creamCanvas.width,creamCanvas.height);const view=rect.width/rect.height,image=creamImage.naturalWidth/creamImage.naturalHeight;gl.uniform2f(coverLocation,view<image?view/image:1,view>image?image/view:1);gl.uniform1f(aspectLocation,view);render(performance.now());}
 function render(now){frame=0;hover+=(target-hover)*.16;const age=(now-lastImpact)/1000;gl.uniform2f(mouseLocation,mouse[0],mouse[1]);gl.uniform1f(hoverLocation,hover);gl.uniform1f(ageLocation,age);gl.uniform1f(timeLocation,(now-start)/1000);gl.clear(gl.COLOR_BUFFER_BIT);gl.drawArrays(gl.TRIANGLE_STRIP,0,4);if(Math.abs(target-hover)>.002||target||age<1.9)frame=requestAnimationFrame(render);}
 function queue(){if(!frame)frame=requestAnimationFrame(render);}
 creamSection.addEventListener('pointerenter',()=>{creamSection.classList.add('webgl-active');target=1;creamSection.classList.add('liquify-active');queue();});creamSection.addEventListener('pointerleave',()=>{target=0;creamSection.classList.remove('liquify-active','webgl-active');queue();});
 creamSection.addEventListener('pointermove',event=>{const rect=creamSection.getBoundingClientRect(),x=(event.clientX-rect.left)/rect.width,y=(event.clientY-rect.top)/rect.height;mouse=[x,1-y];lastImpact=performance.now();creamSection.style.setProperty('--liquify-x',(x*100)+'%');creamSection.style.setProperty('--liquify-y',(y*100)+'%');creamSection.classList.add('liquify-active');target=1;queue();});
 creamSection.addEventListener('pointerup',event=>{if(event.pointerType==='touch'){target=0;creamSection.classList.remove('liquify-active');queue();}});creamSection.addEventListener('pointercancel',()=>{target=0;creamSection.classList.remove('liquify-active');queue();});
 creamSection.addEventListener('pointerdown',()=>{target=1;queue();});
 addEventListener('resize',resize,{passive:true});creamCanvas.addEventListener('webglcontextlost',()=>creamSection.classList.remove('webgl-ready'),{once:true});creamSection.classList.add('webgl-ready');resize();
}
initBalatro();
// The CSS liquid lens remains interactive even when the browser cannot initialize WebGL.
creamSection.addEventListener('pointerenter',()=>creamSection.classList.add('liquify-active'));
creamSection.addEventListener('pointermove',event=>{const rect=creamSection.getBoundingClientRect(),x=(event.clientX-rect.left)/rect.width,y=(event.clientY-rect.top)/rect.height;creamSection.style.setProperty('--liquify-x',(x*100)+'%');creamSection.style.setProperty('--liquify-y',(y*100)+'%');creamSection.classList.add('liquify-active');});
creamSection.addEventListener('pointerleave',()=>creamSection.classList.remove('liquify-active'));
creamSection.addEventListener('pointerup',event=>{if(event.pointerType==='touch')creamSection.classList.remove('liquify-active');});
creamSection.addEventListener('pointercancel',()=>creamSection.classList.remove('liquify-active'));

// Optional review overlay; excluded from accessibility and pointer interaction.
if(new URLSearchParams(location.search).get('grid')==='1'){
 const guide=document.createElement('div');guide.className='layout-guide';guide.setAttribute('aria-hidden','true');
 for(let i=0;i<12;i++)guide.append(document.createElement('span'));
 document.body.append(guide);
}

// Assemble the Bento with scroll progress, ending as its top reaches the viewport top.
const bentoSection=document.querySelector('.bento-figma');
if(bentoSection&&!window.matchMedia('(prefers-reduced-motion: reduce)').matches){
 bentoSection.classList.add('bento-scroll-motion');let bentoTicking=false;
 const updateBentoMotion=()=>{const rect=bentoSection.getBoundingClientRect(),range=Math.max(1,window.innerHeight),raw=Math.max(0,Math.min(1,(range-rect.top)/range)),eased=raw*raw*(3-2*raw),offset=(1-eased)*Math.min(window.innerWidth*.42,480);bentoSection.style.setProperty('--bento-left',(-offset)+'px');bentoSection.style.setProperty('--bento-right',offset+'px');bentoSection.style.setProperty('--bento-bottom',((1-eased)*Math.min(window.innerHeight*.38,360))+'px');bentoSection.style.setProperty('--bento-opacity',eased);bentoTicking=false;};
 const requestBentoMotion=()=>{if(!bentoTicking){bentoTicking=true;requestAnimationFrame(updateBentoMotion);}};
 window.addEventListener('scroll',requestBentoMotion,{passive:true});window.addEventListener('resize',requestBentoMotion);updateBentoMotion();
}
const comparisonReveal=document.querySelector('.comparison.section-pad');
if(comparisonReveal&&!window.matchMedia('(prefers-reduced-motion: reduce)').matches&&'IntersectionObserver'in window){comparisonReveal.classList.add('reveal-pending');const comparisonObserver=new IntersectionObserver(entries=>{if(entries.some(entry=>entry.isIntersecting)){comparisonReveal.classList.add('is-visible');comparisonObserver.disconnect();}},{threshold:.18});comparisonObserver.observe(comparisonReveal);}else comparisonReveal?.classList.add('is-visible');
const bentoAlignTarget=document.querySelector('.bento-figma-grid');
if(comparisonReveal&&bentoAlignTarget){const alignComparison=()=>{if(innerWidth<761){comparisonReveal.style.removeProperty('--bento-align-left');return;}const sectionLeft=comparisonReveal.getBoundingClientRect().left,targetLeft=bentoAlignTarget.getBoundingClientRect().left;comparisonReveal.style.setProperty('--bento-align-left',Math.max(24,targetLeft-sectionLeft)+'px');};alignComparison();addEventListener('resize',alignComparison,{passive:true});}


// Cards enter one by one as a stack, then fan out into the final overlapping layout.
const testimonialSection=document.querySelector('.testimonials-figma');
if(testimonialSection){
 const stage=testimonialSection.querySelector('.testimonial-grid');
 const cards=[...stage.querySelectorAll('.testimonial-card')];
 const mobileStack=window.matchMedia('(max-width: 700px)');
 const updateMobileStack=()=>{
  if(!mobileStack.matches){testimonialSection.classList.remove('testimonials-mobile-scroll');cards.forEach(card=>{card.classList.remove('is-stack-active','is-stack-next','is-stack-back');card.removeAttribute('aria-hidden');});return;}
  testimonialSection.classList.add('testimonials-mobile-scroll');
  const rect=testimonialSection.getBoundingClientRect();
  const scrollRange=Math.max(1,testimonialSection.offsetHeight-window.innerHeight);
  const progress=Math.max(0,Math.min(1,-rect.top/scrollRange));
  const activeIndex=Math.min(cards.length-1,Math.floor(progress*cards.length));
  cards.forEach((card,index)=>{
   const offset=index-activeIndex;
   card.classList.toggle('is-stack-active',offset===0);
   card.classList.toggle('is-stack-next',offset===1);
   card.classList.toggle('is-stack-back',offset===2);
   card.setAttribute('aria-hidden',String(offset<0));
  });
 };
 let testimonialMobileTicking=false;
 const requestMobileStackUpdate=()=>{if(testimonialMobileTicking)return;testimonialMobileTicking=true;requestAnimationFrame(()=>{updateMobileStack();testimonialMobileTicking=false;});};
 addEventListener('scroll',requestMobileStackUpdate,{passive:true});
 addEventListener('resize',requestMobileStackUpdate,{passive:true});
 mobileStack.addEventListener('change',updateMobileStack);
 updateMobileStack();
}
if(testimonialSection&&!window.matchMedia('(prefers-reduced-motion: reduce)').matches&&window.innerWidth>700){
 testimonialSection.classList.add('testimonials-scroll-motion');
 const testimonialStage=testimonialSection.querySelector('.testimonial-grid');
 const testimonialCards=[...testimonialStage.querySelectorAll('.testimonial-card')];
 let testimonialTicking=false;
 const clamp01=value=>Math.max(0,Math.min(1,value));
 const easeBetween=(value,start,end)=>{const t=clamp01((value-start)/(end-start));return t*t*(3-2*t);};
 const mix=(a,b,t)=>a+(b-a)*t;
 const updateTestimonials=()=>{
  const rect=testimonialSection.getBoundingClientRect();
  const scrollRange=Math.max(1,testimonialSection.offsetHeight-window.innerHeight);
  const progress=clamp01(-rect.top/scrollRange);
  const stageWidth=testimonialStage.clientWidth;
  const stageHeight=testimonialStage.clientHeight;
  const cardWidth=testimonialCards[0].getBoundingClientRect().width;
  const center=(stageWidth-cardWidth)/2;
  const spread=cardWidth*.86;
  const stack=[
   {x:center-14,y:20,rotation:-3,scale:.96},
   {x:center+14,y:10,rotation:3,scale:.98},
   {x:center,y:0,rotation:0,scale:1.03}
  ];
  const land=[
   easeBetween(progress,.36,.54),
   easeBetween(progress,.18,.36),
   easeBetween(progress,0,.18)
  ];
  const fan=easeBetween(progress,.66,.99);
  const offTop=-(stageHeight*.92);
  const final=[
   {x:center-spread,y:4,rotation:-6},
   {x:center,y:0,rotation:0},
   {x:center+spread,y:4,rotation:7}
  ];
  const quoteReveal=[[.42,.52],[.24,.34],[.06,.16]];
  const quoteLeft=[17,mix(17,58,fan),mix(17,58,fan)];
  const vals=stack.map((pose,i)=>{
   const entry=land[i];
   const stackedX=mix(center,pose.x,entry);
   const stackedY=mix(offTop,pose.y,entry);
   const x=mix(stackedX,final[i].x,fan);
   const y=mix(stackedY,final[i].y,fan);
   const rotation=mix(pose.rotation,final[i].rotation,fan);
   const scale=mix(pose.scale,1,fan);
   const alpha=entry;
   const quoteAlpha=easeBetween(progress,quoteReveal[i][0],quoteReveal[i][1]);
   return [x,y,rotation,scale,alpha,quoteAlpha,mix(12,0,entry),quoteLeft[i]];
  });
  vals.forEach((v,i)=>{
   const card=testimonialCards[i];
   card.style.setProperty('--card-x',`${v[0]}px`);
   card.style.setProperty('--card-y',`${v[1]}px`);
   card.style.setProperty('--card-rotate',`${v[2]}deg`);
   card.style.setProperty('--card-scale',v[3]);
   card.style.setProperty('--card-alpha',v[4]);
   card.style.setProperty('--quote-alpha',v[5]);
   card.style.setProperty('--card-round',`${v[6]}px`);
   card.style.setProperty('--quote-left',`${v[7]}px`);
   if(progress<.18){card.style.zIndex=i===2?'5':i===1?'2':'1';}
   else if(progress<.36){card.style.zIndex=i===1?'5':i===2?'4':'1';}
   else{card.style.zIndex=i===0?'5':i===1?'4':'3';}
  });
  testimonialTicking=false;
 };
 const requestTestimonialsUpdate=()=>{if(!testimonialTicking){testimonialTicking=true;requestAnimationFrame(updateTestimonials);}};
 window.addEventListener('scroll',requestTestimonialsUpdate,{passive:true});
 window.addEventListener('resize',requestTestimonialsUpdate,{passive:true});
 updateTestimonials();
}

// Reveal the CTA portrait from top to bottom as it enters the viewport.
const closingSection=document.querySelector('.closing.section-pad');
if(closingSection){
 if(window.matchMedia('(prefers-reduced-motion: reduce)').matches||!('IntersectionObserver'in window)){
  closingSection.classList.add('is-visible');
 }else{
  closingSection.classList.add('closing-reveal');
  const closingObserver=new IntersectionObserver(entries=>{
   if(entries.some(entry=>entry.isIntersecting)){
    closingSection.classList.add('is-visible');
    closingObserver.disconnect();
   }
  },{threshold:.15});
  closingObserver.observe(closingSection);
 }
}
