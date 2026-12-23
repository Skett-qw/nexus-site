const menu = document.querySelector('.menu-toggle');
const nav = document.getElementById('main-nav');
function closeMenu(){nav.classList.remove('open');menu.setAttribute('aria-expanded','false');menu.setAttribute('aria-label','Abrir menu');}
menu.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));menu.setAttribute('aria-label',open?'Fechar menu':'Abrir menu');});
nav.querySelectorAll('a').forEach(link=>link.addEventListener('click',closeMenu));
document.addEventListener('keydown',e=>{if(e.key==='Escape') closeMenu();});
document.getElementById('year').textContent=String(new Date().getFullYear());
const form=document.getElementById('contact-form');
const result=document.getElementById('message-result');
const draft=document.getElementById('draft');
const feedback=document.getElementById('feedback');
const waDraft=document.getElementById('wa-draft');
const waBase='https://wa.me/5562992371883?text=';
form.addEventListener('submit',e=>{
 e.preventDefault();
 const data=new FormData(form);const name=data.get('name').trim();const company=data.get('company').trim();const need=data.get('need');
 if(!name||!company){feedback.textContent='Preencha seu nome e o nome da empresa.';return;}
 draft.value='Olá, Tavares BPO! Meu nome é '+name+' e represento a empresa '+company+'. Tenho interesse em: '+need+'. Gostaria de saber mais sobre o atendimento e as soluções disponíveis. Podemos conversar?';
 waDraft.href=waBase+encodeURIComponent(draft.value);
 result.hidden=false;feedback.textContent='';draft.focus();draft.select();
});
form.addEventListener('input',()=>{result.hidden=true;feedback.textContent='';});
document.getElementById('copy').addEventListener('click',async()=>{
 try{await navigator.clipboard.writeText(draft.value);feedback.textContent='Mensagem copiada. Abra o WhatsApp e cole na conversa.';}catch{draft.select();feedback.textContent='Selecione e copie a mensagem manualmente.';}
});
