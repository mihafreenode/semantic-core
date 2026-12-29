

const buttons=[...document.querySelectorAll('button[data-id]')];
const examples=[...document.querySelectorAll('.livecase [data-yesterday]')];
function choose(id){
  buttons.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.id===id)));
  examples.forEach(example=>{
    const seen=new Set([example.dataset.yesterday]);
    const repeat=seen.has(id);
    seen.add(id);
    example.querySelector('.outcome span').textContent=String(12*seen.size);
    example.querySelector('.explain').textContent=id+(repeat?' was counted yesterday.':' is a new delivery.');
  });
}
buttons.forEach(b=>b.addEventListener('click',()=>choose(b.dataset.id)));
document.documentElement.classList.add('js');

const el = id => document.getElementById(id);
const gap = el('gap');
function showGap() {
  const complete = gap.dataset.complete === 'true';
  const p0 = ['R17','R42','R17','R89'];
  const p1 = ['R17','R17','R89'];
  const f = complete ? 4 : 1;
  const h = [...p0.slice(0,f), ...p1.slice(0,2)];
  gap.textContent = complete ? 'Reopen the gap' : 'Finish P0 offset 1';
  el('gapResult').textContent = 'f = ('+f+', 2) · '+[...new Set(h)].join(', ')+' · '+full(h)+' boxes';
  const img = document.querySelector('[data-key="frontier"] img');
  const caption = img.nextElementSibling;
  caption.dataset.original ??= caption.textContent;
  caption.textContent = complete ? 'The dark lines now mark (4, 2). R42 closed the gap. P0’s next three receipts are committed in order.' : caption.dataset.original;
  img.src=complete ? img.dataset.closed : img.dataset.open;
  img.alt=complete ? 'The first four records on P0 and the first two on P1 are included. Total 36 boxes.' : img.dataset.alt;
}
gap.addEventListener('click',()=>{
  gap.dataset.complete=String(gap.dataset.complete!=='true');
  showGap();
});
showGap();
function check() {
  const {count, rows}=explore(Number(el('depth').value));
  if (rows.some(row => row.wrongAtRestore)) throw Error('A restored balance disagrees with the reference');
  const names={all:'All IDs',last:'Last only',none:'No IDs'};
  const lines=rows.map(({mode,invalid,wrongAtEnd})=>
     names[mode]+' · '+invalid.toLocaleString('en-US')+' invalid at restart, '+wrongAtEnd.toLocaleString('en-US')+' wrong at end.');
  el('summary').textContent=[count.toLocaleString('en-US')+(count===1?' history, ':' histories, ')+rows[0].cases.toLocaleString('en-US')+(rows[0].cases===1?' run':' runs')+' per policy. All balances match at restart.',...lines,'The error equation matched every run.'].join('\n');
}
el('run').addEventListener('click',check);
el('depth').addEventListener('change',()=>{el('summary').textContent='';});
function calculate() {
  const rate=Number(el('arrival').value), margin=120-rate;
  let outcome;
  if (margin>0) outcome = 'Caught up in '+(6000/margin/60).toLocaleString('en-US',{maximumFractionDigits:2})+' min.';
  else if (margin===0) outcome = 'The backlog stays at 6,000 records.';
  else outcome='The backlog grows by '+(-margin)+(margin===-1?' record':' records')+' per second.';
  el('time').textContent=rate+' arriving per second. '+outcome+' After five minutes, '+Math.max(0,6000-300*margin).toLocaleString('en-US')+' waiting.';
}
el('arrival').addEventListener('input',calculate);
calculate();
