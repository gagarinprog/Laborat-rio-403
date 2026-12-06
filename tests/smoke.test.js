const {JSDOM,VirtualConsole}=require('jsdom');const fs=require('fs');
const html=fs.readFileSync('../index.html','utf8');const data=fs.readFileSync('../leis.json','utf8');
const vc=new VirtualConsole();const errs=[];vc.on('jsdomError',e=>errs.push(e.message));
const dom=new JSDOM(html,{runScripts:'dangerously',url:'https://x.test/',virtualConsole:vc,pretendToBeVisual:true,beforeParse(w){w.fetch=()=>Promise.resolve({json:()=>Promise.resolve(JSON.parse(data))});w.HTMLElement.prototype.scrollIntoView=function(){}}});
setTimeout(()=>{const w=dom.window,D=w.document,L=w.__lab;console.log('init errs',errs);
 // generators incl math
 let bad=0;for(const g of Object.keys(L.GEN)){for(let i=0;i<500;i++){let q;try{q=L.GEN[g]()}catch(e){bad++;if(bad<6)console.log('EXC',g,e.message);continue}
  if(q.opts.length!==5||new Set(q.opts).size!==5||q.ans<0||q.ans>4){bad++;if(bad<10)console.log('BAD',g,q.opts,q.ans,q.stem.slice(0,60))}}}
 console.log('gens',Object.keys(L.GEN).join(','),'bad',bad);
 for(const g of ['pct','r3','juros','mmc']){for(let k=0;k<2;k++){const q=L.GEN[g]();console.log('\n['+g+']',q.stem.replace(/<[^>]+>/g,''));q.opts.forEach((o,j)=>console.log(j===q.ans?' *':'  ',o));console.log('  ',q.expl.replace(/<[^>]+>/g,'').slice(0,260))}}
 // hoje
 console.log('\nhoje active',D.querySelector('#v-hoje').classList.contains('on'),'steps',D.querySelectorAll('#hojeSteps .hs').length);
 console.log(D.querySelector('#hojeSteps').textContent.slice(0,400));
 // answer a question wrong to create card + conf
 D.querySelector('[data-h="mix"]').click();const q1=D.querySelector('#hojeBox .q');const opts=q1.querySelectorAll('.opt');const wrong=[...opts].find(o=>!o.classList.contains('x'));
 wrong.click();console.log('conf shown',!!q1.querySelector('.conf'));q1.querySelector('[data-c="c"]').click();console.log('erros',JSON.parse(w.localStorage.getItem('lab403')).erros.length);
 // force due and review
 const st=JSON.parse(w.localStorage.getItem('lab403'));
 // erros view
 w.location.hash='erros';w.dispatchEvent(new w.HashChangeEvent('hashchange'));console.log('leit',D.querySelector('#leit').textContent.replace(/\s+/g,' ').slice(0,120),'due',D.querySelector('#errDue').textContent);
 // lei modes
 w.location.hash='lei';w.dispatchEvent(new w.HashChangeEvent('hashchange'));console.log('clozes',D.querySelectorAll('#lawText .cloze').length,D.querySelector('#clozeN').textContent.slice(0,60));
 const c=D.querySelector('#lawText .cloze');c.click();console.log('revealed:',c.textContent);
 D.querySelector('#lm-marca').checked=true;D.querySelector('#lm-marca').dispatchEvent(new w.Event('change'));console.log('marks',D.querySelectorAll('#lawText mark').length,'act boxes',D.querySelectorAll('#lawText .act').length);
 // nivelamento
 w.location.hash='rlm';w.dispatchEvent(new w.HashChangeEvent('hashchange'));D.querySelector('[data-niv]').click();const qs=D.querySelectorAll('#rlmQ .q');console.log('niv qs',qs.length);qs.forEach(q=>q.querySelector('.opt').click());console.log('niv result',D.querySelector('#rlmQ .card h3')?.textContent);
 console.log('side groups',[...D.querySelectorAll('.sideh')].map(x=>x.textContent).join('|'),D.querySelectorAll('#rlmSide [data-r]').length);
 // math trilha steps exist without errors
 for(const m of ['m12','m13','m14','m15']){D.querySelector(`#rlmSide [data-r="${m}"]`).click();const n=D.querySelectorAll('.dot').length;for(let s=0;s<n;s++)D.querySelector(`.dot[data-st="${s}"]`).click()}
 // solve some math steps
 const go=(m,s)=>{D.querySelector(`#rlmSide [data-r="${m}"]`).click();D.querySelector(`.dot[data-st="${s}"]`).click();return D.querySelector('.act')};const nx=()=>!D.querySelector('[data-next]').disabled;
 let a=go('m12',0);a.querySelector('[data-fill]').click();a.querySelector('[data-fill]').click();[...a.querySelectorAll('.sq:not(.on)')].slice(0,5).forEach(x=>x.click());console.log('m12s0',nx());
 a=go('m14',0);a.querySelector('[data-o="0"]').click();console.log('m14s0',nx(),a.querySelectorAll('.jy').length);
 a=go('m15',0);a.querySelector('[data-m="12"]').click();console.log('m15s0',nx());
 a=go('m15',2);a.querySelector('[data-f="4"]').click();a.querySelector('[data-f="3"]').click();const bl=a.querySelectorAll('.blank');bl[0].value='5';bl[1].value='3600';a.querySelector('.fl [data-chk]').click();console.log('m15s2',nx());
 a=go('m14',2);const b2=a.querySelectorAll('.blank');b2[0].value='1210';b2[1].value='1.331'.replace('.','');a.querySelector('[data-chk]').click();console.log('m14s2',nx());
 // simulado pick
 w.location.hash='simulado';w.dispatchEvent(new w.HashChangeEvent('hashchange'));D.querySelector('#simGo').click();const sq=D.querySelector('#simBox .q');sq.querySelector('.opt').click();console.log('pick',sq.querySelector('.opt').className);D.querySelector('#simEnd').click();console.log(D.querySelector('#simBox .card h3').textContent);
 w.location.hash='metodo';w.dispatchEvent(new w.HashChangeEvent('hashchange'));console.log('metodo rows',D.querySelectorAll('#litT tr').length,D.querySelectorAll('#refG .card').length,D.querySelectorAll('#heurT tr').length);
 console.log('errs',errs);
},1500);
