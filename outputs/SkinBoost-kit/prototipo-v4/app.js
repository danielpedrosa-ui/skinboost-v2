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
$('#finalCta').addEventListener('click',()=>setTimeout(()=>$('#objetivo').focus({preventScroll:true}),350));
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

// Manual, non-automatic stack. Covered cards are excluded from assistive reading.
let activePersona=0;const names=['Lucas','Marina','Helena'];
function showPersona(delta){activePersona=(activePersona+delta+3)%3;$$('.persona-card').forEach((card,i)=>{const depth=(i-activePersona+3)%3;card.dataset.depth=depth;card.setAttribute('aria-hidden',String(depth!==0));});$('#personaStatus').textContent=`0${activePersona+1} / 03 — ${names[activePersona]}`;}
$('#personaPrev').onclick=()=>showPersona(-1);$('#personaNext').onclick=()=>showPersona(1);

const materialSteps=[['Corpo contínuo.','Seda e porcelana em uma silhueta contínua, sem anel entre corpo e tampa.','1','50% 50%'],['Transparência que revela.','Tampa malva translúcida, sem símbolo. O bico ameixa aparece através do material.','1.34','50% 10%'],['A assinatura no corpo.','O logotipo oficial acompanha o nome e o volume. Uma hierarquia discreta, sem redesenhar a marca.','1.3','50% 73%']];
let materialIndex=0;
function showMaterial(i){materialIndex=i;const s=materialSteps[i];$('#materialNumber').textContent=`0${i+1} / 03`;$('#materialName').textContent=s[0];$('#materialText').textContent=s[1];$$('[data-material]').forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.material===i)));}
let materialManual=false;
$$('[data-material]').forEach(b=>b.onclick=()=>{materialManual=true;setBottleProgress(+b.dataset.material/2);});
const storySteps=[['Seu ponto de partida','Comece com<br>suas palavras.','Um objetivo em texto. Uma foto, se você quiser. A conversa começa pelo que você percebe.','“Quero uma rotina com poucos passos.”'],['O contexto importa','Um pouco mais<br>sobre sua rotina.','Preferências, hábitos e sensibilidade relatada ajudam a formular perguntas. Na integração futura, o contexto precisará ser validado.','Objetivo · Preferências · Hábitos'],['Uma escolha explicada','Conheça a opção.<br>Entenda o motivo.','O resultado separa relato, observação limitada e justificativa. No exemplo fixo de Lucas, exploramos Balance.','Balance / exemplo fictício, sem análise real']];
let storyIndex=0,playTimer=null,playTick=0,storyManual=false;
function setProgress(value){const v=Math.max(0,Math.min(100,value));$('#storyProgress').style.width=v+'%';$('.story-track').setAttribute('aria-valuenow',String(Math.round(v)));}
function showStory(i,progress){storyIndex=i;const s=storySteps[i];$('#storyPosition').textContent=`0${i+1} / 03`;$('#storyGiant').textContent=`0${i+1}`;$('#storyEyebrow').textContent=s[0];$('#storyTitle').innerHTML=s[1];$('#storyText').textContent=s[2];$('#storyBubble').textContent=s[3];$$('[data-story]').forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.story===i)));setProgress(progress??i*50);}
function stopStory(){if(playTimer)clearInterval(playTimer);playTimer=null;$('#playStory').textContent='▶ Reproduzir roteiro';$('#playStory').setAttribute('aria-pressed','false');}
$$('[data-story]').forEach(b=>b.onclick=()=>{stopStory();storyManual=true;showStory(+b.dataset.story);});
$('#playStory').onclick=()=>{if(playTimer){stopStory();return;}storyManual=true;playTick=0;showStory(0,0);$('#playStory').textContent='Ⅱ Pausar roteiro';$('#playStory').setAttribute('aria-pressed','true');playTimer=setInterval(()=>{playTick+=1;const progress=Math.min(playTick/120*100,100);const i=Math.min(2,Math.floor(playTick/40));if(i!==storyIndex)showStory(i,progress);else setProgress(progress);if(playTick>=120)stopStory();},100);};
// Native scrolling, never wheel interception. Sticky scenes are disabled on mobile and for reduced motion.
let scrollPending=false;
function navHeight(){return $('.header').getBoundingClientRect().height;}
function sectionProgress(el){const r=el.getBoundingClientRect(),offset=navHeight();return Math.max(0,Math.min(1,(offset-r.top)/Math.max(1,r.height-innerHeight+offset)));}
function onScroll(){scrollPending=false;if(mobile.matches||reduceMotion.matches)return;
 const material=$('#material'),journey=$('#jornada');
 const mr=material.getBoundingClientRect(),jr=journey.getBoundingClientRect();
 if(mr.bottom<0||mr.top>innerHeight)materialManual=false;
 if(jr.bottom<0||jr.top>innerHeight){storyManual=false;stopStory();}
 if(!materialManual&&mr.top<=navHeight()&&mr.bottom>navHeight()){setBottleProgress(sectionProgress(material));}
 if(!storyManual&&jr.top<=navHeight()&&jr.bottom>=innerHeight){const p=sectionProgress(journey);const i=Math.min(2,Math.floor(p*3));if(i!==storyIndex)showStory(i,p*100);else setProgress(p*100);}
}
addEventListener('scroll',()=>{if(!scrollPending){scrollPending=true;requestAnimationFrame(onScroll);}},{passive:true});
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

// A real spatial CSS cylinder assembly, intentionally a prototype rather than a production mesh.
function cylinder(target,{radius,height,color,alpha=1}){const count=48;target.style.width=radius*2+'px';target.style.height=height+'px';for(let i=0;i<count;i++){const angle=i*360/count,shade=.77+.23*Math.cos((angle-35)*Math.PI/180);const face=document.createElement('span');face.className='cylinder-face';face.style.width=(2*Math.PI*radius/count+1)+'px';face.style.height=height+'px';face.style.background=`rgba(${color.map(c=>Math.round(c*shade)).join(',')},${alpha})`;face.style.transform=`translateX(-50%) rotateY(${angle}deg) translateZ(${radius}px)`;target.append(face);}for(const bottom of [false,true]){const disc=document.createElement('span');disc.className='cylinder-disc';disc.style.width=disc.style.height=radius*2+'px';disc.style.top=(bottom?height-radius:-radius)+'px';disc.style.background=`rgba(${color.join(',')},${alpha})`;target.append(disc);}}
cylinder($('#bottleBody'),{radius:72,height:290,color:[244,239,233]});
cylinder($('#bottlePump'),{radius:43,height:55,color:[53,35,51]});
cylinder($('#bottleStem'),{radius:21,height:27,color:[53,35,51]});
cylinder($('#bottleCap'),{radius:73,height:110,color:[190,169,185],alpha:.22});
// Six planes create the projecting plum dispenser, visible through the translucent cap.
for(const [transform,width,height] of [['translateZ(17px)',68,22],['rotateY(180deg) translateZ(17px)',68,22],['rotateY(90deg) translateZ(34px)',34,22],['rotateY(-90deg) translateZ(34px)',34,22],['rotateX(90deg) translateZ(11px)',68,34],['rotateX(-90deg) translateZ(11px)',68,34]]){const face=document.createElement('span');face.style.cssText=`width:${width}px;height:${height}px;transform:translate(-50%,-50%) ${transform}`;$('#bottleNozzle').append(face);}
function blend(a,b,p){return a.map((v,i)=>Math.round(v+(b[i]-v)*p));}
function setBottleProgress(progress){const p=Math.max(0,Math.min(1,progress)),angle=p*360;$('#bottle3d').style.setProperty('--bottle-angle',angle+'deg');$('#bottleRotation').textContent=String(Math.round(angle)).padStart(3,'0')+'°';$('#bottleRange').value=String(Math.round(angle));const tones=[[53,35,51],[190,169,185],[244,239,233]],index=p<.5?0:1,local=p<.5?p*2:(p-.5)*2,bg=blend(tones[index],tones[index+1],local);$('#material').style.setProperty('--stage-bg',`rgb(${bg.join(',')})`);$('#material').style.setProperty('--stage-ink',p<.3?'#F4EFE9':'#352333');$('#material').style.setProperty('--copy-bg',p<.3?'#35233380':'#FFFCF890');const i=Math.min(2,Math.floor(p*3));if(i!==materialIndex)showMaterial(i);}
$('#bottleRange').addEventListener('input',e=>{materialManual=true;setBottleProgress(+e.target.value/360);});
setBottleProgress(0);

// Optional review overlay; excluded from accessibility and pointer interaction.
if(new URLSearchParams(location.search).get('grid')==='1'){
 const guide=document.createElement('div');guide.className='layout-guide';guide.setAttribute('aria-hidden','true');
 for(let i=0;i<12;i++)guide.append(document.createElement('span'));
 document.body.append(guide);
}
