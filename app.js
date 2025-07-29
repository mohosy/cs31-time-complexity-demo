const ui=document.getElementById('ui');const out=document.getElementById('out');
ui.innerHTML='<input id="n" type="number" value="64" /><button id="calc">Compare Ops</button>';
function run(){const n=Math.max(1,Number(document.getElementById('n').value||1));const O1=1,Olog=Math.log2(n),On=n,Onlog=n*Math.log2(n),On2=n*n;out.textContent=`n = ${n}\nO(1): ${O1.toFixed(2)}\nO(log n): ${Olog.toFixed(2)}\nO(n): ${On.toFixed(2)}\nO(n log n): ${Onlog.toFixed(2)}\nO(n^2): ${On2.toFixed(2)}`;}
ui.onclick=e=>{if(e.target.id==='calc')run()};run();
