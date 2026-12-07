'use strict';
const data=window.TALENT_DATA;
const $=id=>document.getElementById(id);
let answers=[],step=0;
function screen(id){for(const name of ['intro','quiz','result'])$(name).hidden=name!==id;}
function home(){answers=[];step=0;screen('intro');$('start').focus();window.scrollTo({top:0,behavior:'smooth'});}
function begin(){answers=[];step=0;showQuestion();}
function showQuestion(){
 screen('quiz');const q=data.questions[step];$('question').textContent=q.text;$('count').textContent=`${step+1} / ${data.questions.length}`;$('bar').style.width=`${step/data.questions.length*100}%`;document.querySelector('[role="progressbar"]').setAttribute('aria-valuenow',step);
 $('choices').replaceChildren();q.options.forEach(([text],i)=>{const button=document.createElement('button');button.type='button';button.className='choice';button.textContent=text;button.setAttribute('aria-pressed',String(answers[step]===i));button.onclick=()=>{answers[step]=i;if(step===data.questions.length-1)showResult();else{step++;showQuestion();}};$('choices').append(button);});
 $('back').hidden=step===0;$('question').focus();
}
function showResult(){
 const found=window.TalentScoring.classify(answers,data);const entry=data.results.find(r=>r.id===found.primary);screen('result');
 $('result-title').textContent=entry.name;$('role').textContent=entry.role;$('portrait').src='characters/'+entry.id+'.webp';$('portrait').alt=entry.name+'をイメージしたキャラクター';const base='https://majyo-majyo.github.io/type-shindan/';const shareURL=base+'share/hidden-talent/'+entry.id+'-1/';const intent=new URL('https://twitter.com/intent/tweet');intent.searchParams.set('text',`私の隠れた才能は「${entry.name}」でした。\nあなたの当たり前にも、才能が隠れているかも。\n#隠れた才能診断 #性格診断`);intent.searchParams.set('url',shareURL);$('share').href=intent.href;$('save-art').href=base+'share/cards/hidden-talent-'+entry.id+'-1.jpg';$('save-art').download='hidden-talent-'+entry.id+'.jpg';
 $('secondary').hidden=!found.secondary;if(found.secondary)$('secondary').textContent='一緒に見えた傾向：'+data.results.find(r=>r.id===found.secondary).name;
 $('tie').textContent=found.tied.length>1?'複数の強みが近い回答でした。今回は、後半で選んだ傾向をひとつのヒントとして紹介しています。':'';
 const content=$('readings');content.replaceChildren();
 for(const [i,[title,body]]of [['あなたの中にある強み',entry.intro],['こんな場面で活きそう',entry.strength],['思わずうなずく、あるある',entry.moments],['使いすぎた時のサイン',entry.overuse],['強みを育てるヒント',entry.growth],['今日の小さな一歩',entry.action]].entries()){
  const section=document.createElement('section');section.className='reading';const heading=document.createElement('h2');heading.textContent=String(i+1).padStart(2,'0')+' / '+title;section.append(heading);
  if(Array.isArray(body)){const ul=document.createElement('ul');for(const text of body){const li=document.createElement('li');li.textContent=text;ul.append(li);}section.append(ul);}else{const p=document.createElement('p');p.textContent=body;section.append(p);}content.append(section);
 }
 const ad=data.affiliate;$('affiliate').hidden=!ad;if(ad){$('affiliate-title').textContent=ad.title;$('affiliate-copy').textContent=ad.copy;$('affiliate-image-link').href=ad.url;$('affiliate-link').href=ad.url;$('affiliate-link').textContent=ad.label;$('affiliate-image').src=ad.image_url;}
 $('result-title').focus();window.scrollTo({top:0,behavior:'smooth'});
}
$('start').onclick=begin;$('restart').onclick=begin;$('home').onclick=home;$('result-home').onclick=home;$('back').onclick=()=>{if(step>0){step--;showQuestion();}};
