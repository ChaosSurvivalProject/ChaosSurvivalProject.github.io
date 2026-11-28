/* 星穹旅驿官网交互 */
// 星空背景
(function(){
  const box=document.getElementById('stars');
  const n=90;
  for(let i=0;i<n;i++){
    const s=document.createElement('div');s.className='star';
    const size=Math.random()*2+1;
    s.style.width=s.style.height=size+'px';
    s.style.left=Math.random()*100+'%';
    s.style.top=Math.random()*100+'%';
    s.style.animationDuration=(Math.random()*4+2)+'s';
    s.style.animationDelay=(Math.random()*4)+'s';
    box.appendChild(s);
  }
})();

// 语言切换
function setLang(en){
  document.body.classList.toggle('en',en);
  try{localStorage.setItem('csp-lang',en?'en':'zh')}catch(e){}
}
const saved=(()=>{try{return localStorage.getItem('csp-lang')}catch(e){return null}})();
if(saved==='en')setLang(true);
document.getElementById('langBtn').addEventListener('click',()=>{
  setLang(!document.body.classList.contains('en'));
});

// 筛选 + 搜索
const cards=[...document.querySelectorAll('.card')];
const filters=[...document.querySelectorAll('.filter')];
const sections=[...document.querySelectorAll('.cat-section')];
const search=document.getElementById('search');
const noresult=document.getElementById('noresult');
let activeFilter='all';

function apply(){
  const q=(search.value||'').toLowerCase().trim();
  cards.forEach(c=>{
    const okCat=activeFilter==='all'||c.dataset.cat===activeFilter;
    const okQ=!q||c.dataset.name.includes(q);
    c.style.display=(okCat&&okQ)?'':'none';
  });
  // 隐藏无可见卡片的分类区块
  sections.forEach(sec=>{
    const any=[...sec.querySelectorAll('.card')].some(c=>c.style.display!=='none');
    sec.style.display=any?'':'none';
  });
  const anyVisible=cards.some(c=>c.style.display!=='none');
  noresult.style.display=anyVisible?'none':'block';
}
filters.forEach(b=>b.addEventListener('click',()=>{
  filters.forEach(x=>x.classList.remove('active'));
  b.classList.add('active');
  activeFilter=b.dataset.f;
  apply();
}));
search.addEventListener('input',apply);
