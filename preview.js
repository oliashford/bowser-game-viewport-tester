const $=id=>document.getElementById(id);
const devices=[['Desktop','1024 × 768',1024,768,1],['Desktop','Small Laptop',1280,720,1],['Desktop','Standard Laptop',1366,768,1],['Desktop','MacBook',1440,900,2],['Desktop','1080p',1920,1080,1],['Desktop','1200p',1920,1200,1],['Desktop','1440p',2560,1440,1],['Desktop','Ultrawide',3440,1440,1],['Desktop','4K',3840,2160,1],['Mobile','iPhone SE',375,667,2,326],['Mobile','iPhone 14',390,844,3,460],['Mobile','iPhone 16 Pro',402,874,3,460],['Mobile','iPhone 16 Pro Max',440,956,3,460],['Mobile','Pixel 7',412,915,2.625,416],['Mobile','Galaxy S24',360,780,3,416],['Tablet','iPad Mini',744,1133,2,326],['Tablet','iPad Air 11',820,1180,2,264],['Tablet','iPad Pro 13',1032,1376,2,264]];
for(const group of ['Desktop','Mobile','Tablet']){const g=document.createElement('optgroup');g.label=group;devices.forEach((d,i)=>{if(d[0]===group)g.append(new Option(d[1],i))});$('device').append(g)}$('device').append(new Option('Custom','custom'));
let landscape=true, mm=0, calibrationDpr=0;
let profiles={}, displayKey='', displayName='', monitorChoice='auto', nativeWidth=0, detectedWidth=0, ready=false, legacy=null;
function knownWidth(name){return /U32J59/i.test(name)?3840:0}
function nativeScale(){return nativeWidth ? screen.width/nativeWidth : 1/window.devicePixelRatio}
async function detectDisplay(){
 let displays=[];try{displays=await chrome.system.display.getInfo()}catch(e){console.warn('Display detection unavailable',e)}
 const x=window.screenX+window.outerWidth/2,y=window.screenY+window.outerHeight/2;
 const display=displays.find(d=>x>=d.bounds.left&&x<d.bounds.left+d.bounds.width&&y>=d.bounds.top&&y<d.bounds.top+d.bounds.height);
 const key=display?.id||`screen:${screen.width}x${screen.height}:${screen.availLeft||0}:${screen.availTop||0}`;
 if(key!==displayKey){
  if(displayKey) storeProfile();
  displayKey=key;displayName=display?.name||'Current display';
  const profile=profiles[key]||legacy||{};legacy=null;
  mm=profile.mm||0;calibrationDpr=profile.calibrationDpr||0;monitorChoice=profile.monitorChoice||'auto';
  detectedWidth=knownWidth(displayName)||display?.modes?.find(m=>m.isNative)?.widthInNativePixels||0;
  nativeWidth=monitorChoice==='auto'?detectedWidth:profile.nativeWidth||0;
 }
 if(ready)render();
}
function storeProfile(){if(displayKey)profiles[displayKey]={mm,calibrationDpr,monitorChoice,nativeWidth}}
function monitorForm(){const choice=$('monitor').value; $('monitorWidth').disabled=choice!=='custom';if(choice!=='custom')$('monitorWidth').value=choice==='auto'?(detectedWidth||''):choice;const width=Number($('monitorWidth').value);$('scaleInfo').textContent=width?`Native preview scale: ${(100*screen.width/width).toFixed(2)}%`:'Native resolution unknown — select your monitor resolution.'}
$('monitor').onchange=monitorForm;$('monitorWidth').oninput=monitorForm;
 const d=()=>devices[Number($('device').value)];
function save(){if(!ready)return;storeProfile();chrome.storage.local.set({profiles,device:$('device').value,landscape,mode:$('mode').value,w:$('w').value,h:$('h').value,mm,calibrationDpr,url:$('url').value})}
function render(){const w=Number($('w').value),h=Number($('h').value);if(!Number.isFinite(w)||!Number.isFinite(h)||w<1||h<1||w>10000||h>10000)return;const p=d();const physical=$('mode').value==='physical'&&p?.[5];const scale=physical?(mm||96/25.4)*25.4*p[4]/p[5]:nativeScale();Object.assign($('game').style,{width:w+'px',height:h+'px',transform:`scale(${scale})`});Object.assign($('stage').style,{width:w*scale+'px',height:h*scale+'px'});$('info').textContent=`${w} × ${h} CSS px · ${physical?(mm?'Calibrated size':'Estimated size — calibrate'):(nativeWidth?'Native monitor pixels':'Estimated native pixels — configure monitor')}${physical&&mm&&calibrationDpr!==window.devicePixelRatio?' · Recalibrate recommended':''}`;$('rotate').disabled=p?.[0]==='Desktop';$('mode').disabled=!p?.[5];save()}
function select(defaultMode=true){const p=d();if(p){const swap=p[0]!=='Desktop'&&landscape;$('w').value=swap?p[3]:p[2];$('h').value=swap?p[2]:p[3];if(defaultMode)$('mode').value=p[5]?'physical':'native'}else $('mode').value='native';render()}
$('device').onchange=()=>select();$('rotate').onclick=()=>{landscape=!landscape;if(d())select(false);else{const w=$('w').value;$('w').value=$('h').value;$('h').value=w;render()}};$('mode').onchange=render;for(const id of ['w','h'])$(id).onchange=()=>{$('device').value='custom';$('mode').value='native';render()};
function load(){try{const u=new URL($('url').value);if(!['http:','https:'].includes(u.protocol))throw Error();$('game').src=u.href;save()}catch{alert('Enter an HTTP or HTTPS game URL.')}}$('urlform').onsubmit=e=>{e.preventDefault();load()};$('full').onclick=()=>document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen();
function card(){const w=Number($('cal').value);$('card').style.width=w+'px';$('card').style.height=w*53.98/85.6+'px'}$('calibrate').onclick=()=>{$('displayInfo').textContent=`${displayName} · logical ${screen.width} × ${screen.height} · DPR ${window.devicePixelRatio}`;$('monitor').value=monitorChoice;$('monitorWidth').value=nativeWidth||'';monitorForm();$('cal').value=Math.round((mm||96/25.4)*85.6);card();$('dialog').showModal()};$('cal').oninput=card;$('cancel').onclick=()=>$('dialog').close();$('save').onclick=()=>{const choice=$('monitor').value;const width=Number($('monitorWidth').value);if(choice==='custom'&&(!Number.isFinite(width)||width<320||width>20000)){alert('Enter a valid native monitor width.');return}monitorChoice=choice;nativeWidth=choice==='auto'?detectedWidth:width;mm=Number($('cal').value)/85.6;calibrationDpr=window.devicePixelRatio;$('dialog').close();render()};new ResizeObserver(()=>document.body.style.setProperty('--header',document.querySelector('header').offsetHeight+'px')).observe(document.querySelector('header'));window.addEventListener('resize',()=>{if(ready)detectDisplay()});chrome.system.display.onDisplayChanged.addListener(()=>{if(ready)detectDisplay()});setInterval(()=>{if(ready&&!$('dialog').open)detectDisplay()},2000);
(async()=>{const s=await chrome.storage.local.get(null);profiles=s.profiles||{};legacy=Object.keys(profiles).length?null:{mm:s.mm||0,calibrationDpr:s.calibrationDpr||0};await detectDisplay();ready=true;landscape=s.landscape??true;$('device').value=s.device??'5';$('mode').value=s.mode||'native';$('w').value=s.w||1920;$('h').value=s.h||1080;$('url').value=new URLSearchParams(location.search).get('url')||s.url||'';select(!s.mode);if($('url').value)load()})();
