const $ = s => document.querySelector(s);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const groups = [
 ['세계관',[1,2,3]],
 ['학원과 세력',[4,5,6,7,8,9,10]],
 ['정치와 게임 시스템',[11,12,13,14]],
 ['개발 자료',[15,16]],
 ['후반 콘텐츠',[17,19,18,20]],
 ['엔딩과 에필로그',[21,22,23]]
];
const names = {1:'핵심 원칙',2:'무대와 사회',3:'시간축과 외교',4:'아비도스',5:'게헨나',6:'트리니티',7:'밀레니엄 사이언스 스쿨',8:'붉은겨울',9:'소규모 학원과 치안 세력',10:'총학생회, 카이저, 게마트리아',11:'세계 위기와 초현실적 요소',12:'정치 이념 체계',13:'공식 국가 명칭',14:'게임 설계 원칙',15:'한국어 서사와 현지화',16:'폐기된 설정과 미확정 작업',17:'데카그라마톤 위기',18:'에덴 전쟁과 통일전쟁',19:'색채의 귀환',20:'최종 엔딩 시스템',21:'국가별 최종 엔딩',22:'인물별 에필로그',23:'공통 종말 및 게임 오버'};
const people = [
 ['아비도스',['호시노','시로코','시로코 테러','아야네','노노미','세리카','지하생활자']],
 ['게헨나',['히나','아코','마코토','이로하','이부키']],
 ['트리니티',['나기사','미카','세이아','하스미','츠루기','사쿠라코']],
 ['밀레니엄 사이언스 스쿨',['리오','히마리','아리스','케이','유우카','노아','토키','에이미']],
 ['붉은겨울',['체리노','마리나','토모에','미노리','메루','모미지','노도카','시구레']],
 ['기타 세력',['린','카야','칸나','미야코','사오리','아츠코','검은 양복']]
];
let data, chapters = [], events = [], searchIndex = [];
const cget = id => chapters.find(c => c.id === Number(id));
const href = (id, section) => '#chapter/'+id+(section?'/'+section:'');
const sname = t => t.replace(/^\d+\.\s*/, '');
const link = (id, label=names[id], section) => '<a href="'+href(id,section)+'">'+esc(label)+'</a>';
const searchHref = q => '#search/'+encodeURIComponent(q);
const searchLink = q => '<a href="'+searchHref(q)+'">'+esc(q)+'</a>';
const plain = b => b.type==='table'?b.rows.flat().join(' '):b.text??'';
const norm = t => String(t).toLocaleLowerCase('ko').replace(/\s+/g,' ').trim();
function nav(active) {
  const navLink=(url,label,on)=>'<a class="nav-link" href="'+url+'"'+(on?' aria-current="page"':'')+'>'+esc(label)+'</a>';
  $('#nav').innerHTML=navLink('#home','대문',active==='home')+navLink('#characters','인물 색인',active==='characters')+navLink('#endings','엔딩 목록',active==='endings')+groups.map(([g,ids])=>'<div class="nav-group"><p class="nav-label">'+esc(g)+'</p>'+ids.map(id=>navLink(href(id),names[id],active===id)).join('')+'</div>').join('');
}
function list(ids){return '<ul>'+ids.map(id=>'<li>'+link(id)+'</li>').join('')+'</ul>'}
function title(t){document.title=t+' — KIVOTOS 위키'}
function home() {
  nav('home');title(data.title);
  $('#main').innerHTML='<article><h1>'+esc(data.title)+'</h1><p>'+esc(data.intro[3])+'</p><div class="table-wrap"><table><tbody><tr><th scope="row">프로젝트명</th><td>THE FIRE RISES: KIVOTOS</td></tr><tr><th scope="row">분류</th><td>Hearts of Iron IV · 블루 아카이브 대체 세계관 구상</td></tr><tr><th scope="row">장르</th><td>정치극, 대체 역사, 비극</td></tr></tbody></table></div><h2>세계관</h2><p>색채와의 결전 이후 선생이 돌아오지 못한 키보토스에서 시작한다. 사망 은폐가 드러나면서 총학생회가 붕괴하고, 게헨나와 트리니티는 내전에 들어선다. 각 학원은 서로 다른 정치 노선을 택한다.</p>'+list([1,2,3])+'<p>'+link(2,'학원별 군사력·경제력 순위','s3')+'</p><h2>학원과 세력</h2>'+list([4,5,6,7,8,9,10])+'<p><a href="#characters">인물 색인</a></p><h2>주요 사건</h2><ul><li>'+link(3,'총학생회 붕괴와 학원 내전')+'</li><li>'+link(4,'호시노 사태','s2')+'</li><li>'+link(17)+'</li><li>'+link(18)+'</li><li>'+link(19)+'</li></ul><h2>게임 및 정치 체계</h2>'+list([11,12,13,14])+'<p>'+link(14,'플레이 가능 국가 및 AI 전용 세력','playable')+'</p><h2>엔딩</h2><ul><li><a href="#endings">전체 엔딩 목록</a></li>'+[20,21,22,23].map(id=>'<li>'+link(id)+'</li>').join('')+'</ul><h2>개발 자료</h2>'+list([15,16])+'<p class="meta">2026년 12월 30일 기준의 비공식 팬 세계관 구상. 정식 원작 설정 및 실제 구현 사양과 구분합니다.</p></article>';
}
function blockHTML(b,c) {
  const id=esc(b.id), content=b.parts?.length?b.parts.map(p=>p.url&&/^#chapter\/\d+(?:\/[a-zA-Z0-9-]+)?$/.test(p.url)?'<a href="'+esc(p.url)+'">'+esc(p.text)+'</a>':p.url&&/^https?:\/\//.test(p.url)?'<a href="'+esc(p.url)+'" rel="noopener noreferrer" target="_blank">'+esc(p.text)+'</a>':esc(p.text)).join(''):esc(b.text);
  if(b.type==='heading')return '<h2 id="'+id+'">'+esc(b.text)+'<a class="heading-link" href="'+href(c.id,b.id)+'" aria-label="이 절의 링크">#</a></h2>';
  if(b.type==='table')return '<div class="table-wrap" id="'+id+'" tabindex="0" aria-label="표"><table><thead><tr>'+b.rows[0].map(x=>'<th scope="col">'+esc(x)+'</th>').join('')+'</tr></thead><tbody>'+b.rows.slice(1).map(row=>'<tr>'+row.map(x=>'<td>'+esc(x).replace(/\n/g,'<br>')+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>';
  if(b.type==='button')return '<p id="'+id+'" class="option'+(b.red?' danger':'')+'">'+content+'</p>';
  if(b.type==='bullet')return '<li id="'+id+'">'+content+'</li>';
  if(b.type==='meta')return '<p class="meta" id="'+id+'">'+content+'</p>';
  if(b.type==='quote')return '<blockquote id="'+id+'">'+content+'</blockquote>';
  return '<p id="'+id+'">'+content+'</p>';
}
function renderBlocks(blocks,c){
  let out='',ul=false;
  for(const b of blocks){
    if(b.type==='bullet'&&!ul){out+='<ul>';ul=true}
    if(b.type!=='bullet'&&ul){out+='</ul>';ul=false}
    out+=blockHTML(b,c);
  }
  return out+(ul?'</ul>':'');
}
function crumbs(c, ev) {
  return '<div class="crumbs"><a href="#home">대문</a> / '+(ev?link(c.id)+' / '+esc(sname(ev.title)):esc(names[c.id]))+'</div>';
}
function actions(c){
  return '<div class="article-actions"><span>세계관 설정집 · 제'+c.id+'장</span><span><button id="print" type="button">인쇄</button> · <button id="copy-link" type="button">링크 복사</button></span></div>';
}
function toc(c) {
  if(!c.sections.length)return '';
  return '<details class="toc" open><summary>목차</summary><ol>'+c.sections.map(s=>'<li>'+link(c.id,s.title,s.id)+'</li>').join('')+'</ol></details>';
}
const evItem = ev => '<li>'+link(ev.chapter,sname(ev.title),ev.id)+(ev.meta?'<span class="event-meta">'+esc(ev.meta)+'</span>':'')+'</li>';
function chapterNav(c) {
  return '<div class="article-nav">'+(c.id>1?link(c.id-1,'이전 문서: '+names[c.id-1]):'<span></span>')+(c.id<23?link(c.id+1,'다음 문서: '+names[c.id+1]):'<a href="#endings">전체 엔딩 목록</a>')+'</div>';
}
function copy(t,button){
  const fallback=()=>{const a=document.createElement('textarea');a.value=t;document.body.append(a);a.select();try{const ok=document.execCommand('copy');button.textContent=ok?'복사됨':'복사 실패'}catch{button.textContent='복사 실패'}a.remove()};
  if(navigator.clipboard?.writeText)navigator.clipboard.writeText(t).then(()=>button.textContent='복사됨',fallback);else fallback();
}
function chapter(id,section) {
  const c=cget(id);
  if(!c){notFound();return}
  nav(c.id);
  const ev=c.id>=21?events.find(x=>x.chapter===c.id&&x.id===section):null;
  const heading=ev?sname(ev.title):(c.id===18?'에덴 전쟁과 키보토스 통일전쟁':c.title);
  title(heading);
  let out=crumbs(c,ev)+'<article><h1>'+esc(heading)+'</h1>'+actions(c);
  if(ev){
    out+=renderBlocks(ev.blocks,c)+'</article><p><button type="button" class="plain-button" id="copy-text">원고 복사</button></p><div class="article-nav">'+link(c.id,'목록으로 돌아가기')+'<a href="#endings">전체 엔딩 목록</a></div>';
  }else if(c.id>=21){
    const first=c.blocks.findIndex(b=>b.type==='heading');
    out+=renderBlocks(first<0?c.blocks:c.blocks.slice(0,first),c)+'<h2>수록 원고</h2><ul class="event-list">'+events.filter(v=>v.chapter===c.id).map(evItem).join('')+'</ul></article>'+chapterNav(c);
  }else{
    out+=toc(c)+renderBlocks(c.blocks,c)+'</article>'+chapterNav(c);
  }
  $('#main').innerHTML=out;
  $('#print').onclick=()=>window.print();
  $('#copy-link').onclick=()=>copy(location.href,$('#copy-link'));
  if(ev)$('#copy-text').onclick=()=>copy(sname(ev.title)+'\n\n'+ev.blocks.map(plain).join('\n\n'),$('#copy-text'));
  if(section&&!ev&&c.id<21)requestAnimationFrame(()=>document.getElementById(section)?.scrollIntoView({block:'start'}));
}
function endings(){
  nav('endings');title('엔딩 목록');
  const types=[[21,'국가별 엔딩'],[22,'인물별 에필로그'],[23,'세계적 게임 오버']];
  $('#main').innerHTML='<article><h1>엔딩 목록</h1><p>학원별 최종 엔딩, 인물별 에필로그와 공통 종말 직전 사건을 분류한 문서입니다.</p>'+types.map(([id,label])=>'<h2>'+link(id,label)+'</h2><ul class="event-list">'+events.filter(ev=>ev.chapter===id).map(evItem).join('')+'</ul>').join('')+'</article>';
}
function characters(part){
  nav('characters');title('인물 색인');
  $('#main').innerHTML='<article><h1>인물 색인</h1><p>인물명을 누르면 관련 문서를 검색합니다.</p>'+people.map(([g,ns],i)=>'<h2 id="char-'+i+'">'+esc(g)+'</h2><ul>'+ns.map(n=>'<li>'+searchLink(n)+'</li>').join('')+'</ul>').join('')+'</article>';
  if(part!==undefined)requestAnimationFrame(()=>document.getElementById('char-'+part)?.scrollIntoView());
}
function extractEvents(){
  return chapters.filter(c=>c.id>=21).flatMap(c=>{
    let event=null;
    const arr=[];
    for(const b of c.blocks){
      if(b.type==='heading'){event={chapter:c.id,id:b.id,title:b.text,meta:'',blocks:[]};arr.push(event)}
      else if(event){event.blocks.push(b);if(b.type==='meta')event.meta=b.text}
    }return arr;
  });
}
function buildIndex(){
  for(const c of chapters){
    searchIndex.push({title:names[c.id],page:c.title,text:c.title,href:href(c.id),priority:15});
    let sect=null,label=c.title;
    for(const b of c.blocks){
      if(b.type==='heading'){
        sect=b.id;label=sname(b.text);
        searchIndex.push({title:label,page:c.title,text:label,href:href(c.id,sect),priority:12});continue
      }
      const t=plain(b);
      if(t)searchIndex.push({title:label,page:c.title,text:t,href:href(c.id,c.id>=21?sect:b.id),priority:b.type==='meta'?10:1});
    }
  }
  for(const x of searchIndex){x.normal=norm(x.text);x.heading=norm(x.title);x.all=norm(x.page+' '+x.title+' '+x.text)}
}
function search(query){
  nav('search');title('문서 검색');$('#query').value=query;
  const v=norm(query),terms=v.split(' ').filter(Boolean);
  const raw=v?searchIndex.filter(x=>terms.every(t=>x.all.includes(t))).map(x=>({...x,score:x.priority+(x.heading===v?65:x.heading.includes(v)?25:0)+(x.normal.includes(v)?15:0)})).sort((a,b)=>b.score-a.score):[];
  const seen=new Set(),hits=raw.filter(x=>{if(seen.has(x.href))return false;seen.add(x.href);return true});
  const result=hits.slice(0,60).map(x=>{const start=Math.max(0,x.normal.indexOf(v)-35),snippet=(start?'…':'')+x.text.slice(start,start+150)+(start+150<x.text.length?'…':'');return '<li><strong><a href="'+esc(x.href)+'">'+esc(x.title)+'</a></strong><div class="searchpath">'+esc(x.page)+'</div><p>'+esc(snippet)+'</p></li>'}).join('');
  $('#main').innerHTML='<article><h1>문서 검색</h1>'+(!v?'<p>검색어를 입력해 주세요.</p>':'<p>“'+esc(query)+'” 검색 결과 '+hits.length+'건'+(hits.length>60?' (최대 60건 표시)':'')+'</p>')+(result?'<ul class="search-results">'+result+'</ul>':v?'<p>일치하는 문서를 찾을 수 없습니다.</p>':'')+'</article>';
}
function notFound(){nav('');title('문서를 찾을 수 없음');$('#main').innerHTML='<h1>문서를 찾을 수 없습니다.</h1><p><a href="#home">대문으로 돌아가기</a></p>'}
function applyTheme(theme){
  document.documentElement.dataset.theme=theme;
  $('#theme').textContent=theme==='dark'?'밝은 화면':'어두운 화면';
  try{localStorage.setItem('kivotos-wiki-theme',theme)}catch{}
}
let theme='light';try{theme=localStorage.getItem('kivotos-wiki-theme')||'light'}catch{}
applyTheme(theme==='dark'?'dark':'light');
$('#theme').onclick=()=>applyTheme(document.documentElement.dataset.theme==='dark'?'light':'dark');
$('#search').onsubmit=ev=>{ev.preventDefault();const q=$('#query').value.trim();if(!q)return;const h=searchHref(q);if(location.hash===h)route();else location.hash=h};
const mobile=matchMedia('(max-width:650px)');
function setNav(){ $('#nav-details').open=!mobile.matches }
mobile.addEventListener('change',setNav);setNav();
function route(){
  if(!data)return;
  const [page,id,sect]=location.hash.slice(1).split('/');
  if(page==='main'){$('#main').focus();return}
  if(mobile.matches)$('#nav-details').open=false;
  window.scrollTo(0,0);
  if(page==='chapter')chapter(id,sect);
  else if(page==='endings')endings();
  else if(page==='characters')characters(id);
  else if(page==='search'){let q='';try{q=decodeURIComponent(location.hash.slice(8))}catch{}search(q)}
  else if(!page||page==='home')home();
  else notFound();
}
window.addEventListener('hashchange',route);
fetch('./content.json').then(r=>{if(!r.ok)throw Error('content');return r.json()}).then(d=>{data=d;chapters=d.chapters;events=extractEvents();buildIndex();route()}).catch(()=>{$('#main').innerHTML='<h1>문서를 불러오지 못했습니다.</h1><p>페이지를 새로고침해 주세요.</p>'});
