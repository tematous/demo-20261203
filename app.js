'use strict';
const $=s=>document.querySelector(s),root=$('#app'),dlg=$('#detail'),KEY='demo-20261203:public:2';
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const paths={desk:'M3 4h18v13H3z M9 21h6 M12 17v4',file:'M6 3h8l4 4v14H6z M14 3v5h4 M9 12h6 M9 16h6',list:'M8 5h12 M8 12h12 M8 19h12 M3 5h1 M3 12h1 M3 19h1',archive:'M3 4h18v5H3z M5 9v11h14V9 M10 13h4',pulse:'M2 12h5l3-8 4 16 3-10 2 2h3',chat:'M3 4h18v12H8l-5 4z M7 8h10 M7 12h7',steth:'M5 3v5a5 5 0 0010 0V3 M10 13v3a4 4 0 008 0v-3 M17 11a2 2 0 104 0a2 2 0 10-4 0',shield:'M12 2l8 4v6c0 4-4 7-8 10-4-3-8-6-8-10V6z M8 12l3 3 5-6',user:'M12 12a4 4 0 100-8a4 4 0 000 8z M4 21a8 8 0 0116 0',play:'M7 3l14 9-14 9z',clock:'M12 3a9 9 0 100 18a9 9 0 000-18z M12 7v6l4 2',mark:'M4 13l5 5L20 6',download:'M12 3v12 M7 10l5 5 5-5 M4 16v5h16v-5',layers:'M12 3l9 5-9 5-9-5z M3 12l9 5 9-5 M3 16l9 5 9-5',reset:'M4 10a8 8 0 111 7 M4 4v6h6'};
function icon(k){return '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+paths[k]+'"/></svg>'}
const nav=[['desk','问诊工作台','desk'],['review','病历审核','file'],['overview','待审核总览','list'],['archive','报告与归档','archive'],['settings','设置与诊断','steth']];
const phases=['未开始','待选患者','问诊进行中','待审核','已确认','已归档'];
const fresh=()=>({stage:0,page:'desk',selected:false,tick:0,paused:false,speed:1,risk:false,draft:[],confirmed:null,versions:[],revising:false});
let s=fresh();try{const saved=JSON.parse(sessionStorage.getItem(KEY));if(saved && phases[saved.stage])s={...s,...saved,paused:saved.stage===2}}catch{}
const save=()=>{try{sessionStorage.setItem(KEY,JSON.stringify(s))}catch{}};
const button=(id,name,style='',attrs='')=>'<button type="button" data-act="'+id+'" class="btn '+style+'" '+attrs+'>'+name+'</button>';
const tag=(v,c='')=>'<span class="tag '+c+'">'+v+'</span>';
const headings=Object.fromEntries(nav.map(([k,n])=>[k,n]));
const modules=[['M04','离线转写','保留原话、时间与声学角色','pulse'],['M05','对话整理','串起上下文，形成正式轮次','chat'],['M06','医学提取','提取事实、候选与风险','layers'],['M07','病历组装','按门诊模板在本地生成','file']];
const guide=()=>'<section class="flow"><div class="sectionline"><div><small>CLINICAL WORKFLOW</small><h2>一份病历的形成</h2></div><span class="sub">四个模块 · 各司其职</span></div><div class="steps">'+modules.map(([id,t,d,i])=>'<div class="step"><span class="step-icon">'+icon(i)+'</span><div><small>'+id+'</small><h3>'+t+'</h3><p>'+d+'</p></div></div>').join('')+'</div></section>';
function heroArt(){
  // A waveform resolving into a chart. Decorative only; no microphone is opened.
  const bars=Array.from({length:59},(_,i)=>{const h=4+49*Math.abs(Math.sin(i*.56)*Math.cos(i*.23))*Math.exp(-Math.pow((i-29)/26,2));return '<path d="M'+(i*3.9+10)+' '+(82-h)+'v'+(2*h)+'"/>'}).join('');
  return '<svg class="hero-art" viewBox="0 0 390 179" aria-hidden="true"><defs><pattern id="grid" width="12" height="12" patternUnits="userSpaceOnUse"><circle cx="1" cy="1" r="1" fill="#8db9a5"/></pattern></defs><rect width="390" height="179" rx="15" fill="url(#grid)" opacity=".44"/><path d="M0 82h387" stroke="#a9c9b7" stroke-dasharray="3 5"/><g stroke="#3f927e" stroke-width="2.5" stroke-linecap="round">'+bars+'</g><g transform="translate(219 17) rotate(6 70 65)"><rect x="5" y="7" width="120" height="136" rx="12" fill="#c3d9bd"/><rect width="120" height="136" rx="12" fill="#fffff5" stroke="#a6c7b3"/><rect x="13" y="15" width="23" height="23" rx="6" fill="#e0eccb"/><path d="M19 26h12m-6-6v12" stroke="#356c55" stroke-width="2"/><g stroke="#6c9380" stroke-width="4" stroke-linecap="round"><path d="M45 23h51m-51 9h33" opacity=".6"/><path d="M16 56h84m-84 12h67m-67 12h73m-73 12h46" opacity=".37"/></g><rect x="16" y="108" width="51" height="11" rx="5" fill="#d6e8c7"/></g><circle cx="335" cy="135" r="21" fill="#145c50"/><path d="m325 135 7 6 12-15" fill="none" stroke="#ddf4a7" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>';
}
function welcome(){
  const signed=s.stage>0;
  return '<section class="hero"><div><div class="eyebrow"><i></i> 门诊 · 交互演示</div><h1>问诊工作台</h1><p>以接诊医生的视角，跟随一次右腕疼痛初诊。从患者档案开始，看一句原话如何进入最后签认的病历。</p></div>'+heroArt()+'</section>'+
  '<div class="home-grid"><section class="card start-card"><div class="sectionline"><div><small>SIMULATED VISIT</small><h2>开始一场示例问诊</h2></div>'+tag(signed?'医生已进入':'快速体验')+'</div><div class="patient"><span class="avatar">许</span><div><strong>'+CASE.name+' <em>虚构患者</em></strong><p>女 · 32 岁　｜　普通内科 · 初诊</p></div></div><p class="complaint"><b>就诊主诉</b>搬书后右手腕酸痛，持杯时明显。</p><div class="actions">'+(!signed?button('login',icon('user')+'以演示医生进入','primary'):!s.selected?button('select',icon('user')+'选择此患者','primary'):button('start',icon('play')+'开始模拟问诊','primary'))+'<span class="sub">'+(!signed?'免注册 · 无需麦克风':s.selected?'已选择 '+CASE.name:'请选择本次问诊对象')+'</span></div></section>'+
  '<aside class="card instructions"><small>PRE-VISIT CHECK</small><h2>本次接诊准备</h2><dl class="kv"><dt>接诊医生</dt><dd>沈言 · 普通内科</dd><dt>患者来源</dt><dd>本地患者档案</dd><dt>演示输入</dt><dd>单麦问诊事件回放，无需麦克风</dd></dl><div class="actions">'+button('profile','查看患者档案')+button('go-settings','设备与声纹')+'</div></aside></div>'+guide();
}
const total=frames.length-1;
const frame=()=>frames[Math.min(total,s.tick)];
function msg(time,who,label,txt){return '<div class="bubble '+(who==='医生'?'doc':'')+'"><div class="bubble-meta"><b>'+who+'</b><time>'+time+'</time><span>'+label+'</span></div><p>'+txt+'</p></div>'}
function bubbles(){
  const f=frame(),turns=CASE.turns.slice(0,f.formal),used=new Set(turns.flatMap(t=>t[3]));
  return turns.map(([t,r,v])=>msg(t,r,'M05 正式对话',v)).join('')+
    CASE.sources.slice(0,f.raw).map(([t,r,v],i)=>used.has(i+1)?'':msg(t,r,'M04 离线 · S'+(i+1),v)).join('')+
    (f.partial?msg(CASE.sources[f.raw][0],'待识别','临时字幕',f.partial):'');
}
function encounter(){
  return '<div class="sectionline"><div><small>CONSULTATION</small><h1>本次问诊</h1><p>'+CASE.name+' · '+CASE.department+' · 模拟回放</p></div>'+tag(s.stage===2?(s.paused?'已暂停':'模拟进行中'):'问诊已结束')+'</div><div class="card"><div class="sectionline"><h2>医患对话</h2><span class="sub" id="counter"></span></div><div class="chat-log" id="chat">'+bubbles()+'</div><div class="actions">'+(s.stage===2?button('pause',s.paused?'继续演示':'暂停')+button('speed','速度 ×'+s.speed)+button('finish','结束并查看病历','primary'):button('go-review','查看本次病历','primary'))+'</div></div><div class="worklog"><b>'+icon('layers')+' 后台增量整理</b><span id="worklog-status"></span></div><p class="footnote">临时字幕只供即时查看。正式对话来自离线文字的整理，不会覆盖 M04 原始证据。</p>';
}
function recordForm(){
  const editing=s.stage===3||s.revising,data=editing?s.draft:s.confirmed;
  return '<div class="sectionline"><div><small>RECORD REVIEW</small><h1>病历审核与修订</h1><p>'+CASE.record+'　·　'+CASE.name+'　·　成人普通内科门诊初诊</p></div>'+tag(phases[s.stage],editing?'amber':'')+'</div>'+
  '<div class="evidence-bar"><div>'+icon('layers')+'<b>本次问诊依据</b></div><div class="actions">'+button('dialogue','查看整理后全文')+button('facts','查看提取医学信息')+'</div></div>'+
  '<section class="card chart"><div class="sectionline"><div><small>OUTPATIENT RECORD · M07</small><h2>门诊初诊病历</h2></div><span class="sub">第 '+s.versions.length+' 版 · '+(editing?'正文可编辑':'已确认版本')+'</span></div>'+
  data.map(([k,v],i)=>'<div class="chart-row"><label for="f'+i+'">'+esc(k)+'</label>'+(editing?'<textarea rows="'+(i===1?3:2)+'" id="f'+i+'" data-field="'+i+'">'+esc(v)+'</textarea>':'<p>'+esc(v)+'</p>')+'</div>').join('')+
  '</section>'+(editing?'<section class="risk"><b>'+icon('shield')+' 确认前请核对</b><p>患者提到贴剂后起疹，但药名不明。请核对“过敏史”是否忠实记录。</p><label><input id="risk" type="checkbox" '+(s.risk?'checked':'')+'> 我已核对该项及病历正文</label></section>':'')+
  '<div class="actions end">'+button('versions','查看历史版本')+(editing?button('save-version','保存修改')+button('confirm','确认病历','primary',(!s.risk?'disabled':'')):button('go-archive','查看报告与归档','primary'))+'</div>';
}
function listView(archive){
  const available=archive?s.stage>=4:s.stage>=3;
  const review=s.page==='review';
  return '<div class="sectionline"><div><small>'+(archive?'REPORTS & ARCHIVE':review?'RECORD REVIEW':'RECORD OVERVIEW')+'</small><h1>'+headings[archive?'archive':review?'review':'overview']+'</h1><p>'+(archive?'仅展示医生已确认的版本。':review?'完成问诊后，在这里查阅来源、编辑并确认病历。':'按就诊查看病历状态和医生诊断。')+'</p></div></div><section class="card">'+(available?
  '<div class="sectionline"><div><small>'+CASE.record+'</small><h2>'+CASE.name+' · 门诊初诊</h2></div>'+tag(s.revising?'修订待确认':phases[s.stage])+'</div><dl class="kv"><dt>接诊医生</dt><dd>'+CASE.doctor+' · '+CASE.department+'</dd><dt>'+(s.stage===3?'待审核诊断':'医生确认诊断')+'</dt><dd>'+esc((s.confirmed||s.draft)[7][1])+'</dd></dl><div class="actions">'+button('go-review',s.stage===3?'进入病历审核':s.revising?'核对修订版':'查看确认正文',archive?'':'primary')+(archive?(s.stage===4&&!s.revising?button('revise','再次修订'):'')+button('export',icon('download')+'下载 Word','',s.revising?'disabled':'')+(s.stage===4?button('archive','完成归档','primary',s.revising?'disabled':''):tag('已完成归档')):'')+'</div>':
  '<div class="empty">'+icon(archive?'archive':'file')+'<h2>'+(archive?'还没有已确认病历':'还没有待审核病历')+'</h2><p>'+(archive?'确认病历后，可以在这里导出并归档。':'完成模拟问诊后，示例病历会出现在这里。')+'</p>'+button(s.stage===3?'go-review':'go-desk',s.stage===3?'去审核':'返回问诊工作台')+'</div>')+'</section>';
}
function render(){
  const here=s.page;root.innerHTML='<div class="shell"><aside class="side"><div class="brand"><img src="mark.svg" alt=""><div>医录智辅<small>临床记录工作站</small></div></div><div class="navtitle">工作空间</div><nav aria-label="工作导航">'+nav.map(([k,n,i])=>'<button data-nav="'+k+'" '+(k===here?'aria-current="page"':'')+'>'+icon(i)+'<span>'+n+'</span></button>').join('')+'</nav><div class="side-foot">'+icon('shield')+'<div>本地模拟环境<small>不连接医院系统</small></div></div></aside><div class="workspace"><header><div class="crumb">工作空间 <span>/</span> <b>'+headings[here]+'</b></div><div class="account">'+tag('交互演示')+'<span class="doctor-chip">'+icon('user')+(s.stage?CASE.doctor+'医生':'访客')+'</span></div></header><main id="main" tabindex="-1">'+(here==='desk'?(s.stage<2?welcome():encounter()):here==='review'?(s.stage>=3?recordForm():listView(false)):listView(here==='archive'))+'</main><footer><span>医录智辅 · demo-20261203　｜　全部资料均为虚构示例</span>'+button('reset',icon('reset')+'重新演示','link')+'</footer></div></div>';
  if(here==='settings')$('#main').innerHTML='<div class="sectionline"><div><small>DEVICE & VOICE</small><h1>设置与诊断</h1><p>演示模式不请求设备权限，也不采集访客声音。</p></div></div><section class="card"><h2>设备与医生声纹</h2><dl class="kv"><dt>输入模式</dt><dd>单麦克风 · 示例回放</dd><dt>绑定对象</dt><dd>沈言医生（虚构档案）</dd><dt>正式端校准</dt><dd>一次 35 秒操作：先保持安静，再朗读标准文本，分别检测设备和登记医生声纹。</dd><dt>识别边界</dt><dd>声纹为医生侧提供声学参考；短回答和重叠声音可能保留为不确定。</dd></dl>'+button('go-desk','返回问诊工作台','primary')+'</section>';
  const steps=['患者与设备','问诊与增量整理','病历审核','确认与归档'];
  const active=s.stage<2?0:s.stage===2?1:s.stage===3||s.revising?2:3;
  $('#main').insertAdjacentHTML('afterbegin','<ol class="visit-rail" aria-label="本次就诊进度">'+steps.map((v,i)=>'<li '+(i===active?'aria-current="step"':'')+'><span>'+String(i+1).padStart(2,'0')+'</span>'+v+'</li>').join('')+'</ol>');
  if(here==='desk'&&s.stage<2)document.querySelector('.start-card .actions').insertAdjacentHTML('beforeend',button('sample','直接看审核示例','link'));
  updateChat(false);
}
function updateChat(scroll){
  if(!$('#chat'))return;const chat=$('#chat'),near=chat.scrollHeight-chat.scrollTop-chat.clientHeight<65;
  const f=frame(),items=CASE.items.filter(x=>Math.max(...x.refs)<=f.medical);
  chat.innerHTML=bubbles();$('#counter').textContent='已收 '+f.raw+' / '+CASE.sources.length+' 个离线来源';
  $('#worklog-status').textContent='M05 已整理 '+f.formal+' 轮　·　M06 已提取 '+items.length+' 项'+(items.length?'　｜　最近：'+items.at(-1).key:'');
  if(near||!scroll)chat.scrollTop=chat.scrollHeight;
}
const note=t=>{const n=$('#notice');n.textContent=t;n.classList.add('on');clearTimeout(note.timer);note.timer=setTimeout(()=>n.classList.remove('on'),2500)};
function go(page){s.page=page;save();render();window.scrollTo(0,0);$('#main').focus({preventScroll:true})}
const snapshot=rows=>rows.map(x=>[...x]);
function saveVersion(){if(JSON.stringify(s.versions.at(-1))===JSON.stringify(s.draft))return false;s.versions.push(snapshot(s.draft));return true}
function finish(){s.stage=3;s.tick=total;s.paused=false;s.draft=assembleRecord();saveVersion();go('review');note('尾批处理完成，本地模板已组装待审核病历。')}
let timer;function schedule(){clearInterval(timer);if(s.stage===2&&!s.paused)timer=setInterval(()=>{if(s.tick>=total){clearInterval(timer);finish();return}s.tick++;save();updateChat(true)},1250/s.speed)}
function modal(title,body){
  dlg.innerHTML='<div class="modal-head"><div><small>CLINICAL WORKSPACE</small><h2 id="dialog-title">'+title+'</h2></div>'+button('close','关闭')+'</div><div class="modal-body">'+body+'</div>';
  if(!dlg.open)dlg.showModal();
}
function transcript(ref){
  const refs=ref?CASE.turns[ref-1][3]:[];
  const col=raw=>'<section><div class="col-title">'+tag(raw?'M04':'M05')+'<h3>'+(raw?'离线原始转写':'整理后正式全文')+'</h3></div>'+(raw?CASE.sources:CASE.turns).map(([t,r,v,ids],i)=>'<article '+((raw?refs.includes(i+1):ref===i+1)?'class="highlight"':'')+' id="'+(raw?'S':'T')+(i+1)+'"><small>'+(raw?'来源 S':'轮次 T')+(i+1)+' · '+t+' · '+r+'</small><p>'+v+'</p>'+(!raw?'<small>来源 '+ids.map(x=>'S'+x).join('、')+'</small>':'')+'</article>').join('')+'</section>';
  modal('问诊全文对照','<p class="sub">示例：S9 同时包含医生提问和患者的“没有”，整理为 T9、T10 两轮；S11、S12 则合为患者的一次回答。原始来源始终保留。</p><div class="compare">'+col(true)+col(false)+'</div>');
  if(ref)document.getElementById('T'+ref)?.scrollIntoView({block:'center'});
}
function facts(){modal('提取医学信息','<p class="sub">M06 根据正式对话提取，诊断候选不等于医生确诊。点击轮次可定位原话。</p>'+CASE.items.map(v=>'<article class="fact">'+tag(v.type,v.type==='风险提示'?'amber':'')+' <b>'+v.key+'</b><p>'+v.text+'</p><div class="refs">来源 '+v.refs.map(i=>button('source','T'+i,'mini','data-ref="'+i+'"')).join('')+'</div></article>').join(''))}
function download(){if(!s.confirmed)return;const blob=makeWord([['','医录智辅 · 门诊初诊病历（虚构示例）'],['病历号',CASE.record],['患者',CASE.name],['接诊医生',CASE.doctor],...s.confirmed]);const url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download='医录智辅-'+CASE.record+'-已确认.docx';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),2000);note('已生成已确认版本的 Word 文件。')}
document.addEventListener('input',e=>{if(e.target.matches('[data-field]')&&(s.stage===3||s.revising)){s.draft[+e.target.dataset.field][1]=e.target.value;s.risk=false;$('#risk').checked=false;document.querySelector('[data-act="confirm"]').disabled=true;save()}});
document.addEventListener('change',e=>{if(e.target.id==='risk'){s.risk=e.target.checked;save();document.querySelector('[data-act="confirm"]').disabled=!s.risk}});
document.addEventListener('click',e=>{
  const b=e.target.closest('button');if(!b)return;
  if(b.dataset.nav){go(b.dataset.nav);return}
  switch(b.dataset.act){
    case 'profile':modal('患者档案 · 许知遥','<p>虚构档案 P-1203 · 女 · 32 岁 · 普通内科初诊</p><dl class="kv"><dt>本次来意</dt><dd>搬书后右腕酸痛三天。</dd><dt>既往档案</dt><dd>未登记明确药物过敏原。未登记不代表否认过敏；本次问诊的新信息可在审核时核对。</dd></dl>');return;
    case 'go-settings':go('settings');return;
    case 'sample':if(s.stage<2){s.selected=true;finish()}return;
    case 'save-version':note(saveVersion()?'已保存新版本，旧版仍可查看。':'当前内容与上次保存一致。');break;
    case 'versions':modal('病历历史版本',s.versions.map((v,i)=>'<details '+(i===s.versions.length-1?'open':'')+'><summary>第 '+(i+1)+' 版 · '+(i?'医生修订':'模板初稿')+'</summary>'+v.map(([k,x])=>'<p><b>'+esc(k)+'</b>　'+esc(x)+'</p>').join('')+'</details>').join(''));return;
    case 'revise':if(s.stage!==4)return;s.revising=true;s.risk=false;s.draft=snapshot(s.confirmed);go('review');return;
    case 'login':s.stage=1;break; case 'select':s.selected=true;break;
    case 'start':if(s.stage!==1||!s.selected)return;s.stage=2;s.tick=1;s.paused=false;schedule();break;
    case 'pause':s.paused=!s.paused;schedule();break;case 'speed':s.speed=s.speed===4?1:s.speed*2;schedule();break;
    case 'finish':clearInterval(timer);finish();return;
    case 'dialogue':transcript();return;case 'facts':facts();return;case 'source':transcript(+b.dataset.ref);return;
    case 'close':dlg.close();return;case 'go-review':go('review');return;case 'go-archive':go('archive');return;case 'go-desk':go('desk');return;
    case 'confirm':if((s.stage!==3&&!s.revising)||!s.risk)return;if(!s.draft[7][1].trim()){note('请先填写医生诊断。');$('#f7').focus();return}saveVersion();s.confirmed=snapshot(s.draft);s.revising=false;s.stage=4;go('archive');note('病历已确认，可以导出或归档。');return;
    case 'export':if(!s.revising)download();return;case 'archive':if(s.stage!==4||s.revising)return;s.stage=5;note('病历已归档。');break;
    case 'reset':modal('重新开始演示？','<p>仅清除当前标签页的模拟进度和编辑内容，不影响其他系统。</p><div class="actions">'+button('close','保留进度')+button('reset-ok','重新开始','primary')+'</div>');return;
    case 'reset-ok':dlg.close();clearInterval(timer);s=fresh();go('desk');return;default:return;
  }
  save();render();
});
render();
