const awakenButton = document.getElementById('awakenButton');
const druidNameInput = document.getElementById('druidNameInput');
const forestResponse = document.getElementById('forestResponse');
const ambientAudio = document.getElementById('ambientAudio');


function ensureAudio(){ ambientAudio.play().catch(()=>{}); }


// Carregar último nome salvo
if(localStorage.getItem('lastSpirit')){
druidNameInput.value = localStorage.getItem('lastSpirit');
}


function typeText(element,text,i=0){
element.textContent='';
const timer = setInterval(()=>{
element.textContent += text[i];
i++;
if(i===text.length) clearInterval(timer);
},35);
}


function bloom(){
document.body.style.filter='brightness(1.07) saturate(1.1)';
document.body.style.backgroundImage="url('../assets/forest-bloom.jpg')";
}


function ritual(){
ensureAudio();
const raw = druidNameInput.value.trim();
const name = raw || 'Druida Anônimo';


localStorage.setItem('lastSpirit', raw);


let msg = `A floresta ouviu seu chamado, druida ${name}! As folhas sussurram em gratidão.`;


// Resposta especial
if(raw === 'Veridian'){
msg = `A Árvore-Mãe desperta profundamente: \"Veridian... teu nome ecoa nas raízes eternas.\"`;
}


forestResponse.classList.remove('awakened');
typeText(forestResponse,msg);
setTimeout(()=> forestResponse.classList.add('awakened'),400);


bloom();
}


awakenButton.addEventListener('click', ritual);
druidNameInput.addEventListener('keydown', e => { if(e.key==='Enter') ritual(); });
window.addEventListener('click', ensureAudio, {once:true});