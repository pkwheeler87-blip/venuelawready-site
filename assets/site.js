(function(){
var $=function(i){return document.getElementById(i)};
// Tier checker. Rules: Terrorism (Protection of Premises) Act 2025, ss.2-3 and Schedules 1-2.
function tier(a){
 var alwaysStd=['worship','childcare','school','fe'].indexOf(a.use)>-1;
 if(a.use==='none')return{k:'out',h:'Probably not covered',t:['Places used mainly for something outside the Act\'s list, such as an office, warehouse or factory the public does not visit, are not covered.','If part of the site is a shop, café or venue in its own right, check that part separately.']};
 if(a.building==='no'){
  if(a.event==='no')return{k:'out',h:'Probably not covered',t:['Land with no building is only covered when it hosts a qualifying event: open to the public, 800 or more people at once, and entry checked by ticket, payment or membership.']};
  if(alwaysStd)return{k:'out',h:'Probably not covered',t:['Events at places of worship, childcare settings, schools and further education premises are excluded from the event rules.','Check the official guidance if the event is on land that is not part of those premises.']};
  return{k:'ev',h:'Likely a qualifying event',t:['The event would have the larger set of duties: procedures, protection measures, and a document sent to the regulator.','Tell the regulator within 14 days of the event first being publicised, once the law is in force.']};
 }
 if(a.num==='u'){
  if(a.event==='no'||alwaysStd)return{k:'out',h:'Probably not covered',t:['The threshold is 200 people at the same time, counting staff. A predictable busy day counts, even if it is rare.','Check again if you extend, or start hosting bigger functions.']};
 }
 if(a.num==='?')return{k:'q',h:'Work out your busiest moment first',t:['Count everyone you could reasonably expect at once, including staff. Fire safety capacity, past attendance, seats or ticket limits are all accepted ways to estimate it.']};
 if(alwaysStd)return{k:'std',h:'Likely standard tier',t:['Places of worship, childcare, schools and further education stay in the standard tier however many people attend.'].concat(STD)};
 if(a.num==='e')return{k:'enh',h:'Likely enhanced tier',t:['Everything in the standard tier, plus protection measures such as monitoring and controlling movement, so far as reasonably practicable.','A document setting out your procedures and measures, sent to the regulator.','If the responsible person is an organisation, a named senior individual.']};
 if(a.event==='yes')return{k:'q',h:'Check the event as well',t:['Your everyday numbers point to '+(a.num==='u'?'no duties':'the standard tier')+', but the event reaches 800.','A one-off may count as a qualifying event. A regular one, even once a year, can put the whole venue in the enhanced tier. The Home Office gives exactly that example for a hotel with an annual event.']};
 return{k:'std',h:'Likely standard tier',t:STD.slice()};
}
var STD=['Tell the regulator, the SIA, that you are responsible for the venue.','Have procedures for getting people out, bringing people in, locking down, and telling people what to do.','You do not have to buy equipment, software, training or a consultant to do this.'];
window.VLR={tier:tier};
var c=$('chk');
if(c){var run=function(){var a={};new FormData(c).forEach(function(v,k){a[k]=v});var o=$('chk-out');
 if(!a.use||!a.building||!a.num||!a.event){o.innerHTML='<h3>Your likely answer</h3><p>Answer the four questions and it will appear here.</p>';return}
 var r=tier(a);o.innerHTML='';var h=document.createElement('h3');h.textContent=r.h;var u=document.createElement('ul');r.t.forEach(function(t){var l=document.createElement('li');l.textContent=t;u.appendChild(l)});
 var p=document.createElement('p');p.className='hint';p.textContent='A guide, not legal advice. A few places, such as some transport sites and free-entry parks, are excluded.';o.append(h,u,p)};
 c.addEventListener('change',run);run()}
var tb=$('ptabs');
if(tb)tb.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;tb.querySelectorAll('button').forEach(function(x){x.setAttribute('aria-pressed',x===b)});document.querySelectorAll('.pr tbody tr').forEach(function(r){r.hidden=b.dataset.t!=='all'&&r.dataset.t!==b.dataset.t})});
var v=$('venues');
if(v){var gbp=function(x){return '£'+x.toLocaleString('en-GB',{minimumFractionDigits:x%1?2:0,maximumFractionDigits:2})};
 var calc=function(){var n=Math.floor(+v.value),o=$('group-out');if(!(n>=1&&n<=500)){o.innerHTML='<p>Enter a number from 1 to 500.</p>';return}
 var R=[['VenuePal',n*(n>=50?30:n>=5?45:49),'plus VAT'],['Martyn\'s Law Workbook',n*75,'plus VAT'],['Martyn\'s Law Software',n===1?182.4:n<=10?758.4:null,'no VAT at present'],['The Venue Record',n<5?n*190:null,'VAT not stated'],['Standard Tier',n*216,'VAT not stated'],['Komply',n*360,'price shown is the full amount'],['SafetyDocs',n*2988,'plus VAT, wider product']];
 R.sort(function(a,b){return(a[1]===null)-(b[1]===null)||a[1]-b[1]});
 o.innerHTML='<table><thead><tr><th>Product</th><th>First year</th></tr></thead><tbody>'+R.map(function(r){return'<tr><td>'+r[0]+'<small>'+r[2]+'</small></td><td class="n">'+(r[1]===null?'On request':gbp(r[1]))+'</td></tr>'}).join('')+'</tbody></table>'};
 v.addEventListener('input',calc);calc()}
var PD=$('pd')?JSON.parse($('pd').textContent):[];
var wf=$('worth');
if(wf){var W=PD.filter(function(x){return x.t!=='training'&&x.y<2000}).map(function(x){return [x.n+(x.t==='software'?', first year':''),x.y]}).sort(function(a,b){return a[1]-b[1]});
 var ws=function(){var o=$('worth-out'),rt=+$('w-rate').value,sv=+$('w-save').value,st=Math.floor(+$('w-staff').value);
 if(!(rt>=0&&sv>=0&&sv<=9.5&&st>=0)){o.innerHTML='<h3>Check the numbers</h3><p>Hours saved can be anything from 0 to 9.5.</p>';return}
 var m=function(x){return '£'+Math.round(x).toLocaleString('en-GB')},cap=rt*sv,ok=W.filter(function(x){return x[1]<=cap}),course=Math.ceil(st/10),sh=Math.round(st*.25+course+(st-course)/6);
 o.innerHTML='<h3>Worth paying up to '+m(cap)+'</h3><p>That is the value of the '+sv+(sv===1?' hour':' hours')+' you would get back. Doing all 9.5 hours yourself is worth about '+m(rt*9.5)+' of your time.</p>'+(ok.length?'<p><strong>Listed at or under that:</strong></p><ul>'+ok.map(function(x){return '<li>'+x[0]+', £'+x[1].toLocaleString('en-GB',{minimumFractionDigits:x[1]%1?2:0})+'</li>'}).join('')+'</ul>':'<p>None of the paid options we list costs that little. Doing it yourself looks like the better deal.</p>')+'<p>Your staff will need roughly '+sh+' hours between them for briefing and awareness either way.</p><p class="hint">Prices before any VAT. They do different jobs, and none of them does everything for you.</p>'};
 wf.addEventListener('input',ws);ws()}
var qf=$('quote');
if(qf){var FREE={scope:['Tier check','you can do this with the <a href="../#check">venue check</a> and the Home Office guidance'],proc:['Procedures','the <a href="https://www.gov.uk/government/publications/martyns-law-standard-tier-planning-tool">SIA planning tool</a> covers these for standard tier. Pay only for work on your actual building'],train:['Awareness training','the police <a href="https://www.protectuk.police.uk/group/130">ACT Awareness</a> course is free'],sheet:['Staff summary','our <a href="../staff-sheet/">staff sheet</a> is free'],notify:['Notification','the SIA does not charge, and you can do it yourself once the service opens. You stay responsible either way']},
 PAY={visit:'<strong>Site visit:</strong> a real extra. Ask how long they will be there and what they will check.',ex:'<strong>Practice run:</strong> useful, and hard to do well from a template.',equip:'<strong>Equipment:</strong> the Act does not require you to buy any. Ask why your venue needs it, and get a separate price.'};
 var g=function(x){return '£'+x.toLocaleString('en-GB',{minimumFractionDigits:x%1?2:0,maximumFractionDigits:2})};
 var qs=function(){var t=$('q-t').value,o=$('quote-out'),n=Math.floor(+$('q-n').value),pr=$('q-p').value;$('q-nl').textContent=t==='training'?'Number of people it covers':'Number of venues it covers';
 if(pr===''){o.innerHTML='<h3>Your result</h3><p>Enter the price and it will appear here.</p>';return}
 pr=+pr;if(!(pr>=0&&n>=1)){o.innerHTML='<h3>Check the numbers</h3><p>Use a price of 0 or more, and at least 1 venue or person.</p>';return}
 var each=pr/n,unit=t==='training'?'a person':'a venue',c=PD.filter(function(x){return x.t===t}).sort(function(a,b){return a.y-b.y}),lo=c[0].y,hi=c[c.length-1].y,below=c.filter(function(x){return x.y<=each}).length;
 var inc=[].map.call(qf.querySelectorAll('[name=inc]:checked'),function(x){return x.value});
 var H='<h3>'+g(each)+' '+unit+'</h3><p>'+(each>hi?'That is above every price we list for this kind of help.':each<lo?'That is below every price we list for this kind of help.':'Of the '+c.length+' options we list, '+below+(below===1?' is':' are')+' advertised at this price or less.')+' Advertised prices run from '+(lo?g(lo):'free')+' to '+g(hi)+'.</p>';
 if(t==='software'&&hi>2000)H+='<p class="hint">The top price is for a wider safety system. Most of the others are under £400.</p>';
 if(t==='help')H+='<p class="hint">Only '+c.length+' services in our list publish a price, and they range from an online briefing to a day on site.</p>';
 var f=inc.filter(function(x){return FREE[x]}),y=inc.filter(function(x){return PAY[x]});
 if(f.length)H+='<p><strong>Parts you could get free</strong></p><ul>'+f.map(function(x){return '<li><strong>'+FREE[x][0]+':</strong> '+FREE[x][1]+'.</li>'}).join('')+'</ul>';
 if(y.length)H+='<p><strong>Parts to look at closely</strong></p><ul>'+y.map(function(x){return '<li>'+PAY[x]+'</li>'}).join('')+'</ul>';
 if(inc.indexOf('cert')>-1)H+='<p><strong>Be careful:</strong> the SIA does not issue compliance certificates, and nobody can guarantee compliance for you. Ask exactly what this is.</p>';
 var q=[];if($('q-on').value==='no')q.push('What will this cost next year, and how do we cancel?');if(t==='help'&&inc.indexOf('visit')<0)q.push('Will anyone visit, or is this written from a form?');if(inc.indexOf('proc')>-1)q.push('How much of this will be written for our building?');if(!inc.length)q.push('What exactly will we have at the end?');q.push('Which parts does the law require, and which are your advice?');
 H+='<p><strong>Ask before you agree</strong></p><ul>'+q.map(function(x){return '<li>'+x+'</li>'}).join('')+'</ul><p><a href="../do-it-or-pay/">Is it worth more than your own time?</a></p>';o.innerHTML=H;
 fix(o)};
 // The private preview needs file names in links; the live site does not.
 var fix=function(o){if(!/index\.html$/.test(location.pathname)&&!document.querySelector('header a[href$="index.html"]'))return;o.querySelectorAll('a[href^="../"]').forEach(function(a){var h=a.getAttribute('href');a.setAttribute('href',h==='../#check'?'../index.html#check':h+'index.html')})};
 qf.addEventListener('input',qs);qf.addEventListener('change',qs);qs()}
var h=$('head');
if(h){var hs=function(){var s=0,any=false,bad=false;h.querySelectorAll('input').forEach(function(i){if(i.value!==''){any=true;var x=+i.value;if(!(x>=0))bad=true;s+=x}});s=Math.round(s);var o=$('head-out');
 o.innerHTML=bad?'<h3>Check the numbers</h3><p>Use whole numbers of 0 or more.</p>':!any?'<h3>Your busiest moment</h3><p>Fill in the boxes to add it up.</p>':'<h3>'+s.toLocaleString('en-GB')+' people at once</h3><p>'+(s>=800?'That points to the enhanced tier.':s>=200?'That points to the standard tier.':'That is under the 200 threshold. If you have a busier day in the year, use that one.')+'</p><p class="hint">Keep a note of how you reached the figure. The regulator will ask for both.</p>'};
 h.addEventListener('input',hs);hs()}
var rg=$('reg');
if(rg){var L=[],H=['Site','Main use','Most people at once','How worked out','Likely tier','Responsible person','Progress'];
 var T={out:'Not covered',std:'Standard',enh:'Enhanced'};
 var draw=function(){var o=$('reg-out');o.textContent='';$('reg-dl').hidden=$('reg-cp').hidden=!L.length;if(!L.length)return;
  var c={};L.forEach(function(r){c[r[4]]=(c[r[4]]||0)+1});var h=document.createElement('h2');h.textContent=L.length+(L.length===1?' site: ':' sites: ')+Object.keys(c).map(function(k){return c[k]+' '+k.toLowerCase()}).join(', ');h.style.fontSize='22px';h.style.marginBottom='12px';
  var t=document.createElement('table');t.className='pr';var th=t.createTHead().insertRow();H.concat('').forEach(function(x){var e=document.createElement('th');e.textContent=x;th.appendChild(e)});var tb=t.createTBody();
  L.forEach(function(r,i){var w=tb.insertRow();r.forEach(function(x,j){var d=w.insertCell();d.textContent=x||'Not given';if(j)d.dataset.l=H[j];else d.style.fontWeight=650});var b=document.createElement('button');b.className='x np';b.textContent='Remove';b.setAttribute('aria-label','Remove '+r[0]);b.onclick=function(){L.splice(i,1);draw()};w.insertCell().appendChild(b)});o.append(h,t)};
 rg.addEventListener('submit',function(e){e.preventDefault();var u=$('r-use'),n=Math.floor(+$('r-num').value);var r=tier({use:u.value,building:'yes',num:n<200?'u':n<800?'s':'e',event:'no'});
  L.push([$('r-site').value.trim(),u.options[u.selectedIndex].text,String(n),$('r-how').value,T[r.k],$('r-who').value.trim(),$('r-st').value]);$('r-site').value='';$('r-num').value='';draw();$('r-site').focus()});
 // A leading = + - or @ would run as a formula in a spreadsheet, so it is quoted.
 var safe=function(x){return /^[=+\-@\t\r]/.test(x)?"'"+x:x};
 $('reg-dl').addEventListener('click',function(){var csv='\ufeff'+[H].concat(L).map(function(r){return r.map(function(x){return'"'+safe(x).replace(/"/g,'""')+'"'}).join(',')}).join('\r\n');var a=document.createElement('a');a.href=URL.createObjectURL(new Blob([csv],{type:'text/csv'}));a.download='martyns-law-site-register.csv';a.click();setTimeout(function(){URL.revokeObjectURL(a.href)},2000)});
 $('reg-cp').addEventListener('click',function(){var b=this;(navigator.clipboard?navigator.clipboard.writeText([H].concat(L).map(function(r){return r.map(safe).join('\t')}).join('\n')):Promise.reject()).then(function(){b.textContent='Copied'},function(){b.textContent='Copy failed. Use download'})})}
var s=$('sheetform');
if(s){var up=function(){s.querySelectorAll('[name]').forEach(function(i){var t=$('o-'+i.name);if(t)t.textContent=i.value.trim()||i.dataset.e})};s.addEventListener('input',up);up();$('print').addEventListener('click',function(){window.print()})}
var cp=$('copy');if(cp)cp.addEventListener('click',function(){var t=$('code').textContent;(navigator.clipboard?navigator.clipboard.writeText(t):Promise.reject()).then(function(){cp.textContent='Copied'},function(){cp.textContent='Select the code above and copy it'})});
})();
