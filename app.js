const $=id=>document.getElementById(id);let items=JSON.parse(localStorage.getItem('inv-items')||'[{"d":"Design service","q":1,"p":250},{"d":"Hosting (1 year)","q":1,"p":60}]');
function money(n){return $('cur').value+n.toFixed(2);}
function render(){$('rows').innerHTML=items.map((it,i)=>`<tr><td><input value="${it.d}" oninput="items[${i}].d=this.value"></td><td><input type="number" value="${it.q}" oninput="items[${i}].q=+this.value;calc()"></td><td><input type="number" value="${it.p}" oninput="items[${i}].p=+this.value;calc()"></td><td>${money(it.q*it.p)}</td><td><button class="ghost" onclick="items.splice(${i},1);render()">✕</button></td></tr>`).join('');calc();}
function calc(){const sub=items.reduce((s,it)=>s+it.q*it.p,0);const disc=sub*(+$('disc').value||0)/100;const tax=(sub-disc)*(+$('tax').value||0)/100;
 $('totals').innerHTML=`Subtotal: ${money(sub)}<br>Discount: −${money(disc)}<br>Tax: +${money(tax)}<br><span class="kpi">Total: ${money(sub-disc+tax)}</span>`;}
function addRow(){items.push({d:'',q:1,p:0});render();}
function saveInv(){localStorage.setItem('inv-items',JSON.stringify(items));alert('Saved in this browser.');}
['tax','disc','cur'].forEach(id=>$(id).addEventListener('input',render));render();
