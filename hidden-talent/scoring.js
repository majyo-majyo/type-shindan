(function(root,factory){const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;else root.TalentScoring=api;})(typeof window==='object'?window:this,function(){
 'use strict';
 function classify(answers,data){
  if(answers.length!==data.questions.length)throw new Error('Answer all questions first.');
  const counts=Object.fromEntries(data.results.map(r=>[r.id,0]));const picks=[];
  answers.forEach((answer,i)=>{if(!Number.isInteger(answer)||answer<0||answer>=data.questions[i].options.length)throw new Error('Invalid answer');const key=data.questions[i].options[answer][1];counts[key]++;picks.push(key);});
  // Equal scores use the most recent matching answer, not a permanently favored type.
  const last=Object.fromEntries(Object.keys(counts).map(k=>[k,picks.lastIndexOf(k)]));
  const order=Object.keys(counts).sort((a,b)=>counts[b]-counts[a]||last[b]-last[a]);
  return{primary:order[0],secondary:counts[order[1]]>0?order[1]:null,tied:order.filter(k=>counts[k]===counts[order[0]]),counts};
 }
 return Object.freeze({classify});
});
