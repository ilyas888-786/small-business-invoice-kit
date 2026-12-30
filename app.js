const $=id=>document.getElementById(id);let items=JSON.parse(localStorage.getItem('inv-items')||'[{"d":"Design service","q":1,"p":250},{"d":"Hosting (1 year)","q":1,"p":60}]');
function money(n){return $('cur').value+n.toFixed(2);}
function render(){$('rows').innerHTML=items.map((it,i)=>`<tr><td><input value="${it.d}" oninput="items[${i}].d=this.value"></td><td><input type="number" value="${it.q}" oninput="items[${i}].q=+this.value;calc()"></td><td><input type="number" value="${it.p}" oninput="items[${i}].p=+this.value;calc()"></td><td>${money(it.q*it.p)}</td><td><button class="ghost" onclick="items.splice(${i},1);render()">✕</button></td></tr>`).join('');calc();}
function calc(){const sub=items.reduce((s,it)=>s+it.q*it.p,0);const disc=sub*(+$('disc').value||0)/100;const tax=(sub-disc)*(+$('tax').value||0)/100;
 $('totals').innerHTML=`Subtotal: ${money(sub)}<br>Discount: −${money(disc)}<br>Tax: +${money(tax)}<br><span class="kpi">Total: ${money(sub-disc+tax)}</span>`;}
function addRow(){items.push({d:'',q:1,p:0});render();}
function saveInv(){localStorage.setItem('inv-items',JSON.stringify(items));alert('Saved in this browser.');}
['tax','disc','cur'].forEach(id=>$(id).addEventListener('input',render));render();
/* v0.2.0 Payment terms calculator */
(function(){var m=document.querySelector('main');if(!m)return;var c=document.createElement('div');c.className='card';
c.innerHTML='<h3>Payment terms calculator</h3><div class="grid"><div><label>Invoice amount</label><input id="v2amt" type="number" min="0" placeholder="e.g. 500"></div><div><label>Issue date</label><input id="v2date" type="date"></div><div><label>Terms (days)</label><select id="v2terms"><option value="7">Net 7</option><option value="14">Net 14</option><option value="30" selected>Net 30</option><option value="60">Net 60</option></select></div><div><label>Late fee % per month (optional)</label><input id="v2fee" type="number" min="0" step="0.1" placeholder="e.g. 1.5"></div></div><button id="v2calc">Calculate due date</button><div id="v2out"></div>';
m.appendChild(c);var d=c.querySelector('#v2date');d.value=new Date().toISOString().slice(0,10);
c.querySelector('#v2calc').onclick=function(){var amt=parseFloat(c.querySelector('#v2amt').value)||0,fee=parseFloat(c.querySelector('#v2fee').value)||0;
var start=d.value?new Date(d.value+'T00:00:00'):new Date();var due=new Date(start);due.setDate(due.getDate()+parseInt(c.querySelector('#v2terms').value,10));
var late=amt*fee/100;c.querySelector('#v2out').innerHTML='<div class="item">Payment due: <b>'+due.toLocaleDateString(undefined,{weekday:'long',year:'numeric',month:'long',day:'numeric'})+'</b>'+(fee>0&&amt>0?'<br>If paid one month late, late fee ≈ <b>'+late.toFixed(2)+'</b> (total '+(amt+late).toFixed(2)+')':'')+'<br><small>Suggested line for your invoice: "Payment due within '+c.querySelector('#v2terms').value+' days'+(fee>0?' — late payments incur '+fee+'% per month':'')+'."</small></div>';};})();
