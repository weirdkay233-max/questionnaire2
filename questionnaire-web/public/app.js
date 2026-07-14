const config = window.QUESTIONNAIRE_CONFIG || {};
const $ = (s) => document.querySelector(s);
const form = $('#questionnaire'), content = $('#formContent');
$('#contact').textContent = config.researcherContact || '';

const basics = [
  ['A1','您的性别',['男','女','其他/不便透露']],
  ['A2','您的年龄','age'],
  ['A3','您的学历/年级',['大一','大二','大三','大四','研究生','已毕业青年','其他']],
  ['A4','您的专业类别',['文史哲/法学/教育/艺术','理工农医','经管类','其他']],
  ['A5','您当前的恋爱状态',['正在恋爱','目前单身但曾有恋爱经历','从未有过恋爱经历']],
  ['A6','若您正在恋爱，当前恋爱时长',['1个月以内','1—3个月','3—6个月','6个月—1年','1—2年','2年以上']],
  ['A7','若您正在恋爱，是否为异地恋',['是','否']],
  ['A8','您认为自己对亲密关系相关话题的关注程度',['很少关注','偶尔关注','一般','比较关注','非常关注']]
];
const groups = [
 ['B','自我独立性认同','这一部分考察你对“恋爱中是否应保持自我”的看法。',[
 '如果我进入一段恋爱关系，我会希望保留自己的兴趣爱好和生活节奏。','即使恋爱后，我也不希望为了伴侣完全放弃自己的学习、工作或人生目标。','当伴侣和我的想法不一致时，我认为自己仍应保留独立判断，而不是一味迎合。','我认为恋爱后应当把伴侣放在生活的绝对中心，个人计划可以尽量让位于这段关系。','我认为恋爱中的双方都可以拥有自己的朋友、兴趣和私人空间。','我认为真正相爱的两个人应该尽量绑定在一起，很多事情都应该共同决定、共同完成。','如果一段关系让我越来越不像自己，我会重新思考这段关系是否健康。','我认为在恋爱中保持太多自我独立，往往说明一个人没有真正投入这段关系。']],
 ['C','自我扩展期待','这一部分考察你是否期待恋爱关系带来成长、开阔和新的自我体验。',[
 '我希望一段好的恋爱关系能让我接触到新的想法、经验或生活方式。','如果伴侣能让我看到更广阔的世界，我会认为这段关系更有价值。','我认为好的恋爱不只是陪伴，还应让双方都变得更成熟。','我认为恋爱关系主要是获得陪伴和安全感，并不一定需要带来个人成长。','我期待伴侣能支持我尝试新事物，而不是限制我的生活范围。','我认为恋爱中的两个人可以通过彼此影响，获得新的视角和能力。','如果一段恋爱足够稳定，即使双方没有明显成长或变化，也不影响它是一段好关系。','我认为恋爱中保持原有生活方式就好，不需要因为伴侣而接触太多新的事物。']],
 ['D','边界感认同','这一部分考察你对亲密关系中个人边界、私人空间和相互尊重的看法。',[
 '我认为即使是恋人，也不能随意查看对方手机、社交账号等私人信息，除非双方明确同意。','如果伴侣需要独处或处理自己的事情，我认为这不一定代表他/她不爱我。','我认为恋爱中双方都应该清楚表达自己的需求和底线。','为了获得安全感，我认为恋人之间适当了解或限制对方的社交对象是可以接受的。','我不认同通过控制对方行程、社交或穿着来获得安全感。','我认为恋爱中需要牺牲一些个人隐私，从而增进亲密和信任。','如果伴侣和我有不同的兴趣、习惯或朋友圈，我认为这可以被尊重。','如果两个人足够亲密，就不应该过分强调个人空间和边界。']],
 ['E','健康恋爱关系期待','这一部分考察你心目中“好的恋爱关系”应具备哪些特征。',[
 '我认为好的恋爱关系应当让双方都感到被尊重，而不是被控制。','我认为好的恋爱关系中，双方可以真实表达想法，而不必长期压抑自己。','如果两个人在一起后都能变得更积极、更成熟，我会认为这是一段健康关系。','我认为真正相爱的两个人应该尽量减少差异，逐渐形成高度一致的生活方式。','我认为恋爱关系既需要亲密陪伴，也需要个人空间。','我认为为了维持一段关系，适当压抑自己的真实想法是可以接受的。','我认为好的恋爱关系不是一个人依附另一个人，而是双方相互支持。','我认为理想的亲密关系应当是两个人逐渐融合成一个整体，而不是继续强调彼此独立。']]
];
const satisfaction = ['总体而言，我对当前这段恋爱关系感到满意。','在当前关系中，我能感到自己被理解和支持。','当前这段恋爱关系基本符合我对健康恋爱的期待。','在当前关系中，我有时觉得自己为了维持关系而失去了一部分自我。','这段关系让我觉得自己有所成长，而不是逐渐被消耗。','如果继续维持这段关系，我有时会担心自己越来越难保持独立生活。'];
const allRequired = [];
function card(id, label, inner, required=true, extra='') { if(required) allRequired.push(id); return `<article class="question-card" id="card-${id}" data-id="${id}" ${extra}><div class="question-number">${id}</div><div class="question-title">${label}</div>${inner}</article>`; }
function choiceOptions(id, choices) { return `<div class="basic-options">${choices.map(v=>`<label><input required type="radio" name="${id}" value="${v}">${v}</label>`).join('')}</div>`; }
function scale(id) { const values=[['非常同意',5,34],['比较同意',4,28],['不确定/一般',3,22],['比较不同意',2,28],['非常不同意',1,34]]; return `<div class="scale-options">${values.map(([label,value,size])=>`<label class="option"><input required type="radio" name="${id}" value="${value}"><span class="circle" style="--size:${size}px"></span><span class="option-text">${label}</span></label>`).join('')}</div>`; }
function heading(title,description=''){ return `<h2 class="section-heading">${title}</h2>${description?`<p class="section-description">${description}</p>`:''}`; }
function build() {
 let html=heading('基本信息');
 basics.forEach(([id,label,kind])=> { const condition=(id==='A6'||id==='A7')?'data-relationship-only hidden':''; html+=card(id,label,kind==='age'?'<input class="text-input" required name="A2" type="number" min="1" max="120" inputmode="numeric" placeholder="请输入年龄">':choiceOptions(id,kind),true,condition); });
 groups.forEach(([letter,title,description,items])=>{ html+=heading(title,description); items.forEach((item,i)=>html+=card(`${letter}${i+1}`,item,scale(`${letter}${i+1}`))); });
 html+=`<section id="satisfactionSection" hidden>${heading('现实恋爱满意度','这一部分仅限当前正在恋爱的人填写。')} ${satisfaction.map((q,i)=>card(`F${i+1}`,q,scale(`F${i+1}`),true,'data-satisfaction')).join('')}</section>`;
 html+=heading('开放题（选填）'); html+=card('G1','你认为好的恋爱关系更应该是“彼此融合”，还是“彼此独立”？为什么？','<textarea class="open-input" name="G1" placeholder="可不填写"></textarea>',false); html+=card('G2','在亲密关系中，你认为“保持自我”和“维持亲密”之间是否存在矛盾？请简单说明。','<textarea class="open-input" name="G2" placeholder="可不填写"></textarea>',false);
 content.innerHTML=html;
}
function relationshipEnabled(){return document.querySelector('input[name="A5"]:checked')?.value==='正在恋爱';}
function refreshConditional(){const yes=relationshipEnabled(); document.querySelectorAll('[data-relationship-only]').forEach(el=>{el.hidden=!yes;el.querySelectorAll('input').forEach(i=>i.required=yes);}); $('#satisfactionSection').hidden=!yes; document.querySelectorAll('[data-satisfaction]').forEach(el=>{el.querySelectorAll('input').forEach(i=>i.required=yes);}); updateProgress();}
function visibleRequired(){return allRequired.filter(id=>{const c=$('#card-'+id);return c && !c.hidden && c.offsetParent!==null;});}
function updateProgress(){const list=visibleRequired();const done=list.filter(id=>document.querySelector(`[name="${id}"]:checked,[name="${id}"][type="number"]`)?.value).length; const pct=list.length?Math.round(done/list.length*100):0; $('#progressBar').style.width=pct+'%';$('#progressCopy').textContent=`已完成 ${done}/${list.length} 题（${pct}%）`;}
function toast(message){const n=$('#toast');n.textContent=message;n.classList.add('visible');setTimeout(()=>n.classList.remove('visible'),3500);}
build();
$('#startButton').addEventListener('click',()=>{ $('#welcome').hidden=true;form.hidden=false;updateProgress();window.scrollTo({top:0}); });
form.addEventListener('change',e=>{if(e.target.name==='A5') refreshConditional(); const card=e.target.closest('.question-card'); if(card){document.querySelectorAll('.question-card.active').forEach(x=>x.classList.remove('active'));card.classList.add('active');setTimeout(()=>{const next=[...document.querySelectorAll('.question-card')].find(x=>x.offsetParent!==null && card.compareDocumentPosition(x)&Node.DOCUMENT_POSITION_FOLLOWING); if(next&&!next.querySelector('input:checked')&&!next.querySelector('input[type="number"]')?.value) next.scrollIntoView({behavior:'smooth',block:'center'});},220);} updateProgress(); });
form.addEventListener('submit',async e=>{e.preventDefault(); const missing=visibleRequired().find(id=>!document.querySelector(`[name="${id}"]:checked,[name="${id}"][type="number"]`)?.value); if(missing){const el=$('#card-'+missing);document.querySelectorAll('.question-card.invalid').forEach(x=>x.classList.remove('invalid'));el.classList.add('invalid');el.scrollIntoView({behavior:'smooth',block:'center'});toast('请先完成该必填题目。');return;} const answers=Object.fromEntries(new FormData(form).entries()); const button=form.querySelector('.submit');button.disabled=true;button.textContent='正在提交…'; try {const r=await fetch('/api/responses',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({answers})});if(!r.ok)throw Error();form.innerHTML='<section class="welcome"><p class="eyebrow">已成功提交</p><h1>感谢您的参与。</h1><div class="notice"><p>您的问卷已匿名保存。</p></div></section>';window.scrollTo({top:0,behavior:'smooth'});}catch{toast('提交失败，请检查网络后重试。');button.disabled=false;button.textContent='提交问卷';} });
