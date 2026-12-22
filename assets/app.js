'use strict';
const $ = s => document.querySelector(s);
const escape = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let series = {};
let config, edition, editionIDs = [], editions = [], filter = 'All', language = 'en', page = 'edition';
let libraryReady = false, libraryPromise, routeVersion = 0, libraryIncomplete = false;
const editionCache = new Map();
const text = (en,zh) => language === 'zh' ? zh : en;
const translated = (s,key) => language === 'zh' ? (s[key+'_zh'] || s[key]) : s[key];
const categoriesZH = {'Style':'穿搭与装备','Community':'人物与社群','News':'重要新闻','Trends':'新兴趋势','Paddle knowledge':'球拍知识'};
const category = s => language === 'zh' ? categoriesZH[s.category] || s.category : s.category;
const sourceTypes = {official:['Official source','官方来源'],reporting:['Reporting','媒体报道'],brand:['Brand perspective','品牌观点'],forum:['Community perspective · forum','社区观点 · 论坛'],social:['Community perspective · social','社区观点 · 社交媒体']};
const validRepo = value => /^[A-Za-z0-9_.-]+\/[A-Za-z0-9_.-]+$/.test(value || '');
const safeURL = value => { try { const u = new URL(value); return u.protocol === 'https:' ? u.href : '#process'; } catch { return '#process'; } };
const sourceContext = s => {
  const type = sourceTypes[s.source_type] || sourceTypes.reporting;
  return escape(type[language === 'zh' ? 1 : 0]) + ' · ' + text(s.source_language === 'zh' ? 'Chinese original' : 'English original',s.source_language === 'zh' ? '中文原文' : '英文原文') +
    ((language === 'zh' ? s.source_language !== 'zh' : s.source_language === 'zh') ? text(' · Translated summary',' · 译文摘要') : '');
};
function reviewURL(story) {
  if (!validRepo(config.repository)) return '#process';
  const params = new URLSearchParams({template:'review.yml',title:`[Review] ${edition.id} / ${story ? story.id : 'edition'}`,edition:edition.id,story:story ? story.id : 'edition'});
  return `https://github.com/${config.repository}/issues/new?${params}`;
}
function routeURL(eid, sid, targetPage = 'edition') {
  const params = new URLSearchParams({page:targetPage,lang:language});
  if(eid) params.set('edition',eid);
  if(sid) params.set('story',sid);
  return '#' + params;
}
const seriesNames = {'organization-profile':['Women’s organizations','女性组织档案'],'brand-profile':['Brand profile','品牌档案']};
const seriesOf = s => s.format || Object.keys(seriesNames).find(key => (series[key] || []).includes(s.id));
const tag = s => { const name=seriesNames[seriesOf(s)]; return escape(category(s)) + (name ? ' · ' + text(...name) : ''); };
const storyPage = s => `story/${language==='zh' ? 'zh/' : ''}${encodeURIComponent(s.id)}.html`;
const details = s => (s.details || []).length ? `<dl class="profile">${s.details.map(d=>`<dt>${escape(translated(d,'label'))}</dt><dd>${escape(translated(d,'text'))}</dd>`).join('')}</dl>` : '';
function formURL(story) {
  const form=config.feedback_form || {};
  if(!form.url || safeURL(form.url)==='#process') return '';
  const u=new URL(form.url);
  if(form.edition_field) u.searchParams.set(form.edition_field,edition.id);
  if(form.story_field) u.searchParams.set(form.story_field,story ? story.id : 'edition');
  return u.href;
}
function link(url,label,cls='textbtn') { return `<a class="${cls}" href="${escape(safeURL(url))}" target="_blank" rel="noopener noreferrer">${escape(label)}</a>`; }
function visual(s, placement='card') {
  const own=illustrationForStory(s);
  const fallback=own ? `<img src="${escape(own.src)}" alt="${escape(translated(own,'alt'))}" loading="lazy" decoding="async" width="720" height="450">` : art(s.category==='Style'?'style':s.category==='Community'?'people':s.category==='Trends'?'trend':'club');
  const i=pictureForStory(s);
  const local=value=>typeof value==='string' && /^assets\/photos\/[A-Za-z0-9_-]+\.(jpg|jpeg|png|webp)$/.test(value);
  const usable=i && (local(i.src)||safeURL(i.src)!=='#process') && i.alt && i.alt_zh && i.creator && i.license && safeURL(i.source_url)!=='#process' && safeURL(i.license_url)!=='#process';
  const original=text('Original Rally illustration','Rally 原创插画');
  const credit=usable ? `${text('Photo: ','摄影：')}${link(i.source_url,i.creator,'image-source')} · ${link(i.license_url,i.license,'image-source')}<span>${i.contextual!==false ? text('Context photo · not the reported event','主题配图 · 非报道现场') : text('Source photo','来源照片')} · ${text('Resized / cropped to fit','已缩放／按版面裁切')}</span>` : original;
  const picture=usable ? `<img data-source-photo src="${escape(i.src)}" alt="${escape(translated(i,'alt'))}" loading="${placement==='feature'?'eager':'lazy'}" decoding="async" width="1400" height="${i===rallyPictures.courts?'1050':'787'}"><div class="picture-fallback" hidden aria-hidden="true">${fallback}</div>` : `<div>${fallback}</div>`;
  return `<figure class="story-picture picture-${placement}"><div class="picture-frame">${picture}</div><figcaption data-original="${escape(original)}">${credit}</figcaption></figure>`;
}
// A failed external image must not leave an empty card or an incorrect credit.
document.addEventListener('error',event=> {
  const img=event.target;
  if(!img.matches?.('.story-picture img[data-source-photo]'))return;
  img.hidden=true;
  img.nextElementSibling.hidden=false;
  const caption=img.closest('figure').querySelector('figcaption');
  caption.textContent=caption.dataset.original;
},true);
function readableDate(value) {
  return new Intl.DateTimeFormat(language === 'zh' ? 'zh-CN' : 'en-US',{year:'numeric',month:'short',day:'numeric',timeZone:'UTC'}).format(new Date(value+'T12:00:00Z'));
}
function metadata(s) {
  return `${escape(s.source)} · ${s.published_at ? `<time datetime="${escape(s.published_at)}">${escape(readableDate(s.published_at))}</time>` : text('Publication date not stated','发布日期未注明')} · ${s.kind === 'evergreen' ? text('Evergreen','背景阅读') : text('News · check date','新闻 · 请留意日期')}`;
}
function evidence(s,e) {
  const normalize = url => { try {const u=new URL(url);u.hash='';u.pathname=u.pathname.replace(/\/$/,'');for(const k of [...u.searchParams.keys()])if(k.startsWith('utm_') || ['fbclid','gclid'].includes(k))u.searchParams.delete(k);return u.href;} catch{return url;} };
  const checked = (e.sources || []).find(source => normalize(source.url) === normalize(s.url));
  if(!checked) return '';
  // Preserve the original verification note; do not present an unreviewed translation as evidence.
  const noteLanguage = ((checked.notes.match(/[\u3400-\u9fff]/g) || []).length > checked.notes.length / 5) ? 'zh' : 'en';
  return `<details class="evidence"><summary>${text('What we checked','核验记录')}</summary><p lang="${noteLanguage}">${escape(checked.notes)}</p><p>${text('Checked','核验日期')} <time datetime="${escape(checked.checked_at)}">${escape(checked.checked_at)}</time> · ${text('Original research note','原始研究记录')}</p></details>`;
}
function feedbackLinks(s) {
  const form=formURL(s);
  return (form ? link(form,text('Quick feedback ↗','快速反馈 ↗'),'review-link') : '') + link(reviewURL(s),form ? text('On GitHub ↗','在 GitHub 留言 ↗') : text('Leave feedback ↗','留言反馈 ↗'),'review-link');
}
function actions(s,e=edition) {
  return `<div class="actions">${link(s.url,text('Read the original ↗','阅读原文 ↗'))}<a class="textbtn" href="${storyPage(s)}">${text('Share page','分享页')}</a>${e.id===edition.id ? feedbackLinks(s) : ''}</div>${evidence(s,e)}`;
}
function matches(s,q) { return (filter === 'All' || s.category === filter) && searchable(s).includes(q); }
function searchable(s) {return `${s.title} ${s.summary} ${s.title_zh || ''} ${s.summary_zh || ''} ${s.category} ${categoriesZH[s.category] || ''} ${s.source}`.toLowerCase();}
function renderEdition() {
  $('#edition-select').value = edition.id;
  $('#edition-meta').textContent = text(`${edition.stories.length} reads · ${edition.date}`,`${edition.stories.length} 篇 · ${edition.date}`);
  $('#changes').textContent = translated(edition,'feedback_note');
  $('#changes').hidden = !translated(edition,'feedback_note');
  $('#bottom-review').href = formURL() || reviewURL();
  const s=edition.stories[0];
  $('#hero').innerHTML = s ? `${visual(s,'feature')}<div class="feature-copy" id="story-${escape(s.id)}" tabindex="-1"><span class="tag">${text('THE FEATURE','本期精选')} · ${tag(s)}</span><h2>${escape(translated(s,'title'))}</h2><p>${escape(translated(s,'summary'))}</p>${details(s)}<p class="why">${text('Why it matters: ','推荐理由：')}${escape(translated(s,'why'))}</p><div class="meta">${metadata(s)}</div><div class="source-kind">${sourceContext(s)}</div>${actions(s)}</div>` : `<p class="empty">${text('The next edition is on its way.','下一期正在准备中。')}</p>`;
  renderCards();
  $('#notice').textContent = `${edition.seed ? text('FOUNDING EDIT · Source-linked starter collection','创刊精选 · 附原文链接') : text('THE DAILY EDIT · AI-assisted research','每日精选 · AI 辅助研究')} · ${edition.date}${edition.id !== editionIDs[0] ? text(' · You’re reading a previous edition',' · 你正在阅读往期内容') : ''}`;
}
function renderCards() {
  const q=$('#search').value.trim().toLowerCase(), filtered=filter!=='All' || !!q;
  const list=(filtered ? edition.stories : edition.stories.slice(1)).filter(s=>matches(s,q));
  $('#stories').innerHTML=list.map(s=>`<article class="card" id="story-${escape(s.id)}" tabindex="-1">${visual(s)}<span class="tag">${tag(s)}</span><h3>${escape(translated(s,'title'))}</h3><p>${escape(translated(s,'summary'))}</p>${details(s)}<p class="story-why">${text('Why it matters: ','推荐理由：')}${escape(translated(s,'why'))}</p><div class="meta">${metadata(s)}</div><div class="source-kind">${sourceContext(s)}</div>${actions(s)}</article>`).join('') || (filtered ? `<p class="empty">${text('No matching stories. Try another topic or search.','没有符合条件的故事，请尝试其他主题或关键词。')}</p>` : '');
  $('#stories').hidden = !filtered && !list.length;
  $('#hero').hidden=filtered;
  const featured=$('#hero .feature-copy');if(featured){if(filtered)featured.removeAttribute('id');else featured.id='story-'+edition.stories[0].id;}
  document.querySelectorAll('[data-filter]').forEach(b=> {const active=b.dataset.filter===filter;b.classList.toggle('active',active);b.setAttribute('aria-pressed',String(active));});
}
function renderLibrary() {
  if(!libraryReady) {$('#library-count').textContent=text('Loading the library…','正在加载文库…');return;}
  const q=$('#library-search').value.trim().toLowerCase(), cat=$('#library-category').value, lang=$('#library-language').value, kind=$('#library-kind').value, collection=$('#library-series').value;
  const seen=new Set();
  const list=editions.flatMap(e=>e.stories.map(s=>({s,e}))).filter(({s})=> {
    if(seen.has(s.url))return false;seen.add(s.url);
    return searchable(s).includes(q) && (cat==='All'||s.category===cat) && (lang==='All'||s.source_language===lang) && (kind==='All'||s.kind===kind) && (collection==='All'||seriesOf(s)===collection);
  });
  $('#library-count').textContent=text(`${list.length} source-linked stories across ${editions.length} editions`,`${editions.length} 期期刊，共 ${list.length} 篇附原文链接的故事`) + (libraryIncomplete ? text(' · Some editions could not load. Refresh to retry.',' · 部分期刊加载失败，请刷新重试。') : '');
  $('#library-results').innerHTML=list.map(({s,e})=>`<article class="library-row">${visual(s,'library')}<div class="library-copy"><span class="tag">${tag(s)}</span><h3>${escape(translated(s,'title'))}</h3><p>${escape(translated(s,'summary'))}</p><div class="meta">${metadata(s)}</div><div class="source-kind">${sourceContext(s)}</div><div class="actions">${link(s.url,text('Read the original ↗','阅读原文 ↗'))}<a class="textbtn" href="${storyPage(s)}">${text('Share page','分享页')}</a><a class="textbtn" href="${routeURL(e.id,s.id)}">${text('View its edition','查看所属期刊')} · ${escape(e.date)}</a></div>${evidence(s,e)}</div></article>`).join('') || `<p class="empty">${text('No stories match these filters.','没有符合这些筛选条件的故事。')}</p>`;
}
function showPage(next,focus=false) {
  page=next;
  ['edition','library','process'].forEach(p=> {const el=$(`#${p}-page`);el.hidden=p!==page;el.style.display=p===page?'block':'none';});
  document.querySelectorAll('[data-page]').forEach(b=> {const active=b.dataset.page===page;b.classList.toggle('active',active);if(active)b.setAttribute('aria-current','page');else b.removeAttribute('aria-current');});
  const name=text({edition:'The edit',library:'The library',process:'Our approach'}[page],{edition:'本期精选',library:'阅读文库',process:'我们的理念'}[page]);
  document.title=`Rally · ${name}${page==='edition' ? ' · '+edition.date : ''}`;
  if(page==='library') {renderLibrary();loadLibrary();}
  if(focus) {const heading=$(`#${page}-page h1`);heading.tabIndex=-1;heading.focus();}
}
function setLanguage(next) {
  language=next==='zh'?'zh':'en';
  document.documentElement.lang=language==='zh'?'zh-CN':'en';
  $('#language').value=language;
  translateUI(language);
  try {localStorage.setItem('rally-language',language);}catch {}
  $('#edition-select').innerHTML=editionIDs.map(id=>`<option value="${escape(id)}">${escape(id.slice(0,10))}${editionCache.get(id)?.seed ? text(' · Founding edit',' · 创刊精选') : ''}</option>`).join('');
  if(validRepo(config.repository)) {
    $('#all-reviews').href=`https://github.com/${config.repository}/issues?q=${encodeURIComponent('is:issue "[Review]" in:title')}`;
    $('#run-workflow').href=`https://github.com/${config.repository}#daily-publication`;
  }
  $('#setup-note').textContent=validRepo(config.repository) ? text('Reviewing uses your GitHub account. Feedback is public; scores and preferences are optional. Comments inform future editions.','反馈需要 GitHub 账号，内容公开可见。评分和偏好均为可选，留言会影响后续选题。') : text('Feedback links are unavailable in this preview.','此预览暂不提供反馈链接。');
  if(edition) {renderEdition();if(libraryReady)renderLibrary();}
}
async function loadJSON(path) {const response=await fetch(path,{cache:'no-cache'});if(!response.ok)throw new Error(`Could not load ${path}`);return response.json();}
async function loadEdition(id) {
  if(!editionIDs.includes(id))throw new Error('Unknown edition');
  if(!editionCache.has(id)) {
    const e=await loadJSON(`data/editions/${id}.json`);
    if(e.id!==id || !Array.isArray(e.stories) || !e.stories.length)throw new Error('Invalid edition');
    editionCache.set(id,e);
  }
  return editionCache.get(id);
}
async function loadLibrary() {
  if(libraryReady)return;
  if(libraryPromise)return libraryPromise;
  libraryPromise=(async()=> {
    try {
      const bundle=await loadJSON('data/library.json');
      if(!Array.isArray(bundle.editions) || bundle.editions.length!==editionIDs.length || bundle.editions.some((e,i)=>e.id!==editionIDs[i] || !Array.isArray(e.stories) || !e.stories.length))throw new Error('Stale library');
      bundle.editions.forEach(e=>editionCache.set(e.id,e));
    } catch {
      // Source-directory previews have no generated bundle. One bad archive must not hide the rest.
      await Promise.allSettled(editionIDs.map(loadEdition));
    }
    editions=editionIDs.map(id=>editionCache.get(id)).filter(Boolean);
    libraryIncomplete=editions.length!==editionIDs.length;
    libraryReady=true;
    renderLibrary();
  })();
  return libraryPromise;
}
function routeState() {
  const hash=location.hash.slice(1);
  const params=new URLSearchParams(hash.includes('=')?hash:`page=${hash || 'edition'}`);
  return {page:['edition','library','process'].includes(params.get('page'))?params.get('page'):'edition',id:params.get('edition') || editionIDs[0],story:params.get('story'),lang:params.get('lang') || new URLSearchParams(location.search).get('lang')};
}
async function applyRoute(focus=false) {
  const version=++routeVersion, state=routeState();
  try {
    const selected=await loadEdition(state.id);
    if(version!==routeVersion)return;
    edition=selected;
    filter='All';$('#search').value='';
    setLanguage(state.lang || language);
    showPage(state.page,focus && !state.story);
    if(state.story && state.page==='edition') {
      const target=document.getElementById('story-'+state.story);
      if(target){target.focus();target.scrollIntoView({block:'start'});}
    }
  } catch(error) {
    if(version!==routeVersion)return;
    $('#notice').textContent=text('This edition could not be loaded. Choose another edition or refresh to retry.','此期加载失败，请选择其他期刊或刷新重试。');
    console.error(error);
  }
}
async function init() {
  try {
    try {language=localStorage.getItem('rally-language')==='zh'?'zh':'en';}catch {}
    config=await loadJSON('config.json');
    try {series=await loadJSON('data/series.json');}catch {}
    const index=await loadJSON('data/index.json');
    if(!index.editions?.length || index.editions.some(id=>!/^[a-zA-Z0-9_-]+$/.test(id)))throw new Error('Invalid index');
    editionIDs=index.editions;
    edition=await loadEdition(editionIDs[0]);
    setLanguage(routeState().lang || language);
    showPage('edition');
    await applyRoute();
  } catch(error) {
    const zh=(new URLSearchParams(location.search).get('lang') || language)==='zh';
    $('#notice').textContent=zh?'精选内容暂时无法加载。':'The edit could not be loaded.';
    $('#hero').innerHTML=`<p class="error">${location.protocol==='file:' ? (zh?'请通过本地 HTTP 服务器预览此网站。':'Please preview this site through a local HTTP server.') : (zh?'请刷新重试。若仍有问题，请稍后再试。':'Please refresh to retry. If the problem continues, check back shortly.')}</p>`;
    console.error(error);
  }
}
$('#language').addEventListener('change',e=> {if(!edition)return;setLanguage(e.target.value);const state=routeState();history.replaceState(null,'',routeURL(edition.id,state.story,page));showPage(page);});
$('#search').addEventListener('input',()=>edition && renderCards());
$('#library-search').addEventListener('input',renderLibrary);
['category','language','kind','series'].forEach(key=>$('#library-'+key).addEventListener('change',renderLibrary));
$('#edition-select').addEventListener('change',e=> {location.hash=routeURL(e.target.value).slice(1);});
window.addEventListener('hashchange',()=> {if(edition && location.hash!=='#main')applyRoute(true);});
document.addEventListener('click',e=> {
  const nav=e.target.closest('[data-page]');if(nav && edition){location.hash=routeURL(edition.id,null,nav.dataset.page).slice(1);}
  const f=e.target.closest('[data-filter]');if(f && edition){filter=f.dataset.filter;renderCards();}
});
init();
