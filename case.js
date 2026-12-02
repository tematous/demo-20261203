/* Fiction written for the public site. S = immutable offline evidence; T = an
   edited dialogue turn. Their identifiers deliberately do not map one-to-one. */
const CASE = {
  name:'许知遥',patient:'P-1203',record:'OP-1203-01',doctor:'沈言',department:'普通内科',
  sources:[
    ['00:02','医生','您好今天哪里不舒服'],['00:06','患者侧','右手腕酸疼三天了拿杯子'],
    ['00:10','不确定','或者拧瓶盖的时候更明显疼之前做过什么费力的事吗'],
    ['00:17','患者侧','周末搬了几箱书第二天早上开始酸没有摔过也没撞过'],
    ['00:26','医生','能指一下位置吗手指麻不麻'],['00:31','患者侧','靠拇指这边不麻也没觉得手没力气'],
    ['00:39','医生','安静不动时也疼吗会不会影响睡觉'],['00:44','患者侧','放着基本不疼这几天晚上没疼醒'],
    ['00:52','不确定','这次吃药了没有没有就休息了两天感觉稍微好一点'],
    ['01:02','医生','以前用药有没有起疹子之类的情况'],['01:06','患者侧','去年贴了一种膏药贴的地方'],
    ['01:11','患者侧','起了红疹贴剂名字记不清了'],['01:17','医生','这次做了检查吗有报告吗'],
    ['01:22','不确定','没有这次还没做检查'],['01:28','医生','平时用右手多吗以前这只手腕受过伤吗'],
    ['01:34','患者侧','我惯用右手工作常用鼠标这边手腕以前没受过伤'],
    ['01:42','医生','先记录为右腕痛原因待查以前用的贴剂名称核实后再补'],
    ['01:50','患者侧','好的我回去找找那个盒子']
  ],
  turns:[
    ['00:02','医生','您好，今天哪里不舒服？',[1]],
    ['00:06','患者侧','右手腕酸疼三天了，拿杯子或者拧瓶盖的时候更明显。',[2,3]],
    ['00:13','医生','疼之前做过什么费力的事吗？',[3]],
    ['00:17','患者侧','周末搬了几箱书，第二天早上开始酸。没有摔过，也没撞过。',[4]],
    ['00:26','医生','能指一下位置吗？手指麻不麻？',[5]],
    ['00:31','患者侧','靠拇指这边。不麻，也没觉得手没力气。',[6]],
    ['00:39','医生','安静不动时也疼吗？会不会影响睡觉？',[7]],
    ['00:44','患者侧','放着基本不疼，这几天晚上没疼醒。',[8]],
    ['00:52','医生','这次吃药了没有？',[9]],
    ['00:54','患者侧','没有，就休息了两天，感觉稍微好一点。',[9]],
    ['01:02','医生','以前用药有没有起疹子之类的情况？',[10]],
    ['01:06','患者侧','去年贴了一种膏药，贴的地方起了红疹。贴剂名字记不清了。',[11,12]],
    ['01:17','医生','这次做了检查吗？有报告吗？',[13]],
    ['01:22','患者侧','没有，这次还没做检查。',[14]],
    ['01:28','医生','平时用右手多吗？以前这只手腕受过伤吗？',[15]],
    ['01:34','患者侧','我惯用右手，工作常用鼠标。这边手腕以前没受过伤。',[16]],
    ['01:42','医生','先记录为右腕痛，原因待查。以前用的贴剂名称，核实后再补。',[17]],
    ['01:50','患者侧','好的，我回去找找那个盒子。',[18]]
  ],
  items:[
    {id:'symptom',type:'医学事实',key:'主诉',text:'右腕酸痛 3 天，持杯或拧瓶盖时加重。',brief:'右腕酸痛 3 天。',refs:[2]},
    {id:'onset',type:'医学事实',key:'起病经过',text:'搬书次晨出现症状。否认跌倒或撞击。',refs:[3,4]},
    {id:'features',type:'医学事实',key:'部位及伴随症状',text:'疼痛位于右腕拇指侧；否认手指麻木、无力。',refs:[5,6]},
    {id:'course',type:'医学事实',key:'症状变化',text:'静息时基本不痛，未因疼痛夜醒，休息两天后稍缓解。',refs:[7,8,10]},
    {id:'med',type:'医学事实',key:'本次用药',text:'患者称本次未口服药物。',refs:[9,10]},
    {id:'reaction',type:'医学事实',key:'既往用药反应',text:'自述去年外用贴剂后局部起红疹，贴剂名称不详。',refs:[11,12]},
    {id:'tests',type:'医学事实',key:'辅助检查',text:'患者自述本次尚未做检查，未提供报告。',refs:[13,14]},
    {id:'history',type:'医学事实',key:'既往及个人史',text:'否认既往右腕外伤；惯用右手，工作常用鼠标。',refs:[15,16]},
    {id:'diagnosis',type:'诊断候选',key:'医生明确提及',text:'右腕痛，原因待查。',refs:[17]},
    {id:'plan',type:'医学事实',key:'诊疗意见',text:'核实既往外用贴剂名称后补充记录。',refs:[17,18]},
    {type:'信息缺口',key:'贴剂名称',text:'既往引起局部反应的贴剂名称、成分不详。',refs:[12]},
    {type:'风险提示',key:'疑似既往用药反应',text:'曾有贴敷后局部红疹；不能写成已证实对某种具体药物过敏。',refs:[11,12]}
  ]
};
function assembleRecord(){
  const it=Object.fromEntries(CASE.items.filter(x=>x.id).map(x=>[x.id,x]));
  return [['主诉',it.symptom.brief],['现病史',it.onset.text+it.symptom.text+it.features.text+it.course.text],
    ['既往史',it.history.text],['过敏史',it.reaction.text],['相关病史与既有用药',it.med.text],
    ['体格检查／专科检查','本次对话未记录查体结果。'],['辅助检查',it.tests.text],
    ['诊断／初步诊断',it.diagnosis.text],['本次诊疗意见',it.plan.text]];
}
// Illustrative replay clock: new subtitles keep arriving while earlier batches
// settle. This is a scripted event trace, not a timing benchmark or speech model.
const batches=[[6,6],[12,12],[18,18]];
const frames=(()=>{let raw=0,formal=0,medical=0;const a=[{raw,formal,medical,partial:''}];
  const step=partial=>a.push({raw,formal,medical,partial});
  for(let n=1;n<=CASE.sources.length;n++){
    step(CASE.sources[n-1][2].slice(0,8)+'…');
    raw=n;step('');
    for(const [end,turn] of batches){if(n===end+1){formal=turn;step('')}if(n===end+2){medical=turn;step('')}}
  }
  formal=CASE.turns.length;step('');medical=formal;step('');return a;
})();
