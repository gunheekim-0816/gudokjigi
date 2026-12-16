const $=id=>document.getElementById(id);
const boxes=Array.from(document.querySelectorAll('fieldset input'));
const won=x=>x.toLocaleString('ko-KR')+'원';
function calculate(){
  const unused=boxes.filter(x=>!x.checked);
  const total=unused.reduce((sum,x)=>sum+Number(x.value),0);
  $('cnt').textContent='해지 검토 '+unused.length+'개';
  $('amount').textContent='월 '+won(total);
  $('year').textContent='연 '+won(total*12);
}
boxes.forEach(x=>x.addEventListener('change',calculate));
document.querySelector('.reset').onclick=()=>{boxes.forEach(x=>x.checked=false);calculate()};
calculate();
const video=document.querySelector('video');
const chapters=Array.from(document.querySelectorAll('[data-at]'));
for(const btn of chapters)btn.onclick=()=>{
  video.currentTime=Number(btn.dataset.at);
  video.play().catch(()=>video.focus());
  if(innerWidth<760)video.scrollIntoView({block:'center'});
};
function highlight(){
  const current=chapters.filter(b=>video.currentTime>=Number(b.dataset.at)).pop();
  for(const b of chapters)b.setAttribute('aria-current',String(current===b));
}
highlight();
video.ontimeupdate=highlight;
const titles=['구독지기','자동 결제와 구독 해지','두 가지 사례','서비스 시연','검증과 배포','서비스 구조','팀과 에이전트','교차 검증','대시보드','튜토리얼','요금 수집','AWS 배포','남은 과제','마무리'];
let index=1;
const modal=document.querySelector('dialog');
function show(n){
  index=1+(n-1+titles.length)%titles.length;
  const txt=index+' / '+titles.length+'　'+titles[index-1];
  $('page').textContent=$('bigPage').textContent=txt;
  for (const img of [$('slide'),$('big')]){
    img.src=gallery[index-1];
    img.alt=txt;
  }
}
document.querySelectorAll('.back').forEach(b=>b.onclick=()=>show(index-1));
document.querySelectorAll('.next').forEach(b=>b.onclick=()=>show(index+1));
document.querySelectorAll('[data-page]').forEach(b=>b.onclick=()=>{show(+b.dataset.page);$('slide').scrollIntoView({block:'center'})});
$('expand').onclick=()=>modal.showModal();
$('close').onclick=()=>modal.close();
modal.onclick=e=>{if(e.target===modal)modal.close()};
document.addEventListener('keydown',e=>{
  if(!modal.open&&!$('presentation').contains(document.activeElement))return;
  if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();show(index+(e.key==='ArrowRight'?1:-1))}
});
show(1);
if(location.hash==='#slides')$('presentation').scrollIntoView();
