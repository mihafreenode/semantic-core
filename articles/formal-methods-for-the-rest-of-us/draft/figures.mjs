// The same functions supply the initial HTML, the print view and the live figures.
const yes = b => b ? 'Yes' : 'No'
const screen = sizes => Math.max(...sizes) <= 10 && sum(sizes) <= 20
const sum = xs => xs.reduce((a,b)=>a+b,0)
const shipments = [[5,6,6],[1,1,11],[5,5,6]]
function assignments(sizes) {
  return Array.from({length:2**sizes.length},(_,n)=>{
    const trucks=[[],[]]
    sizes.forEach((v,i)=>trucks[(n >> (sizes.length-i-1)) & 1].push(v))
    const loads=trucks.map(sum)
    return {trucks,loads,peak:Math.max(...loads)}
  })
}
function best(sizes) {
  return assignments(sizes).sort((a,b)=>a.peak-b.peak)[0]
}
function sweep(limit,guard) {
  let wrong=0
  for(let a=1;a<=limit;a++) for(let b=1;b<=limit;b++) for(let c=1;c<=limit;c++){
    const [x,y,z]=[a,b,c].sort((a,b)=>a-b)
    const claim=x+y<=10 && (!guard || z<=10)
    const possible=best([a,b,c]).peak<=10
    if(claim && !possible) wrong++
  }
  return wrong
}
function decision(sizes,split,released){
  const trucks = split ? [[],[]] : best(sizes).trucks
  if(split) for(const n of sizes){
    const take=Math.min(10-sum(trucks[0]),n)
    if(take) trucks[0].push(take)
    if(n>take) trucks[1].push(n-take)
  }
  const fits=trucks.every(t=>sum(t)<=10)
  return {trucks,fits,commit:fits && released}
}
const status = (v,ok) => '<strong class="'+(ok?'good':'bad')+'">'+v+'</strong>'
const equation = xs => xs.join(' + ') || '0'
function columns(pairs){
  return '<div class="readings">'+pairs.map(([label,value])=>'<div><div class="eyebrow">'+label+'</div>'+value+'</div>').join('')+'</div>'
}
function rack(id,sizes) {
  const cargo=sizes.flatMap(([label,n])=>Array(n).fill(label))
  const slots=Array.from({length:10},(_,i)=>cargo[i] ? '<i class="cargo '+cargo[i]+'">'+cargo[i]+'</i>' : '<i></i>').join('')
  const excess=cargo.length-10
  const overflow=excess>0 ? '<div class="excess">No space for '+cargo.slice(10).map(l=>'<i class="cargo '+l+'">'+l+'</i>').join('')+'</div>' : ''
  const label=excess>0 ? status(excess+' over',false) : excess===0 ? 'Full' : -excess+' free'
  return '<div class="truck"><div>Truck '+id+'<span>'+sizes.map(([l,n])=>l+' × '+n).join(' + ')+'</span><b>'+label+'</b></div><div class="bed" aria-hidden="true">'+slots+'</div>'+overflow+'</div>'
}
const sets=[
  [[2,8,5,5],[4,4,4,8]],
  [[1,2,4,6,6],[1,1,5,6,6]]
]
const demos={
  load:{
    groups:[['Order C · 6 pallets',['Waiting','Truck 1','Truck 2']]],
    caption:'Each truck has ten spaces. Each square holds one pallet. All six C pallets must fit on the same truck.',
    render([pos]){
      const t=[[['A',5]],[['B',6]]]
      if(pos)t[pos-1].push(['C',6])
      return rack(1,t[0])+rack(2,t[1])+'<div class="answer">'+
        (pos ? status('Truck '+pos+' needs '+(pos===1?'11':'12')+' spaces.',false)+' Truck '+(3-pos)+' still has '+(pos===1?'four':'five')+' free.' : 'Order C is waiting. Which truck has room for all six?')+'</div>'
    }
  },
  mutation:{
    groups:[['Put the eleven in position',['First','Second','Third']]],
    caption:'Both versions still count all thirteen pallets. Only the maximum changed.',
    render([idx]){
      const items=[1,1,1]; items[idx]=11
      const edited=Math.max(items[0],items[1])<=10 && sum(items)<=20
      return '<div class="orders">'+items.map((n,i)=>'<div><small>'+('abc'[i])+'</small>'+n+'</div>').join('')+'</div>'+
        columns([['Original',status(yes(screen(items)),true)],['Omit c from max',status(yes(edited),!edited)]])+
        '<div class="answer">'+(edited?'The edit lets an eleven-pallet order through. This test catches it.':'Both reject the load. The edit survives this test.')+'</div>'
    }
  },
  assignments:{
    groups:[['Whole orders',['5, 6, 6','5, 5, 6']]],
    caption:'Each row assigns all three orders. The letters identify orders even when their sizes match. Empty trucks are allowed.',
    render([idx]){
      const sizes=shipments[idx?2:0]
      const rows=assignments(sizes)
      return '<table class="choices"><thead><tr><th>Truck 1</th><th>Truck 2</th><th>Fits?</th></tr></thead><tbody>'+
        rows.map(({loads,peak},n)=>'<tr class="'+(peak<=10?'fits':'')+'">'+loads.map((v,k)=>{
          const ids=[...'ABC'].filter((_,i)=>((n>>(2-i))&1)===k).join('') || '–'
          return '<td><span>'+ids+'</span>'+status(v,v<=10)+'</td>'
        }).join('')+'<td>'+yes(peak<=10)+'</td></tr>').join('')+
        '</tbody></table><div class="answer" role="status" aria-atomic="true">'+rows.filter(row=>row.peak<=10).length+' of 8 assignments fit.</div>'
    }
  },
  grid:{
    groups:[['Generate each order',['1 to 10','1 to 11']],['Largest-order check',['Removed','Restored']]],
    caption:'Truck capacity stays at ten. The page compares each answer with all eight assignments. The two order limits apply independently to a, b and c.',
    render([i,j]){
      const bound=i+10, wrong=sweep(bound,j)
      return columns([['Inputs',(bound**3).toLocaleString('en-US')],['False acceptances',status(wrong,!wrong)]])+
        '<div class="answer">'+(wrong?'The two ones fit. The eleven doesn’t.':j?'Both checks agree with the loading search.':'Every generated order already fits on its own.')+'</div>'
    }
  },
  policy:{
    initial:[1,0,0],
    groups:[['Orders',['5, 6, 6','1, 1, 11','5, 5, 6']],['Loading',['Split allowed','Whole only']],['Release',['Granted','Withheld']]],
    caption:'Screen uses the original size and total checks. Can load follows your choice of whole or freely split orders. May commit also requires release.',
    render([idx,whole,held]){
      const sizes=shipments[idx], {trucks,fits,commit}=decision(sizes,!whole,!held)
      return columns([['Screen',yes(screen(sizes))],['Can load',yes(fits)],['May commit',yes(commit)]])+
        '<div class="answer">'+(fits?'Truck 1 · '+equation(trucks[0])+'&emsp; Truck 2 · '+equation(trucks[1])+(held?'<br>Loading available. Release withheld.':''): 'No whole-order loading fits. The lightest possible peak is '+best(sizes).peak+' pallets.')+'</div>'
    }
  },
  collision:{
    groups:[['Compare',['Four orders','Five orders']]],
    caption:'The planner sees the same summary for both shipments in each pair. The dashed line marks ten spaces. The bars show the best achievable loads. Each truck has ten spaces.',
    render([idx]){
      const pair=sets[idx], first=pair[0]
      return '<div class="slip">Planner receives &nbsp;·&nbsp; '+first.length+' orders &nbsp;·&nbsp; '+sum(first)+' pallets &nbsp;·&nbsp; largest '+Math.max(...first)+(idx?' &nbsp;·&nbsp; smallest '+Math.min(...first):'')+'</div>'+
        pair.map((orders,i)=>{
          const {trucks,peak}=best(orders)
          return '<div class="shipment"><div class="eyebrow">Shipment '+('AB'[i])+' &nbsp;·&nbsp; '+orders.join(', ')+'</div>'+
            trucks.map((t,j)=>'<div class="strip"><span>Truck '+(j+1)+'</span><div>'+t.map(n=>'<b style="flex:'+n+'">'+n+'</b>').join('')+
            (sum(t)<12?'<i style="flex:'+(12-sum(t))+'"></i>':'')+'</div>'+status(sum(t)+'/10',sum(t)<=10)+'</div>').join('')+
            '<div class="finding">'+(peak<=10?'Both trucks fit.':'Even the best loading is '+(peak-10)+' over on one truck.')+'</div></div>'
        }).join('')
    }
  },
  cancel:{
    groups:[['Dispatch after cancelling B',['Order ID','First matching size','Old plan']]],
    caption:'The original booking assigned A and C to truck 1, B to truck 2. Compare the order IDs with the cancellation before dispatch.',
    render([idx]){
      const active=[['A',6],['B',6],['C',4]]
      if(idx<2) active.splice(idx===0?1:0,1)
      return '<div class="slip">Cancellation received &nbsp;·&nbsp; B &nbsp;·&nbsp; 6 pallets</div>'+
        columns([['Dispatch',active.map(a=>a[0]).join(' + ')],['Pallets',sum(active.map(a=>a[1]))]])+
        '<div class="answer">'+[status('Correct.',true)+' A and C travel.',status('Wrong six.',false)+' B travels. A is left behind.',status('Stale plan.',false)+' B still travels with the other orders.'][idx]+'</div>'
    }
  }
}

function selection(d,state){
  return d.groups.map(([label,choices],i)=>label+' · '+choices[state[i]]).join(' / ')
}
function start(d){
  return d.initial?.slice() ?? d.groups.map(()=>0)
}
function figure(id) {
  const d=demos[id], initial=start(d)
  const controls=d.groups.map(([label,choices],i)=>'<div class="controls" role="group" aria-label="'+label+'"><span>'+label+'</span>'+
    choices.map((name,j)=>'<button type="button" data-group="'+i+'" data-choice="'+j+'" aria-pressed="'+(j===initial[i])+'">'+name+'</button>').join('')+'</div>').join('')
  const fixed=d.render(initial)
  return '<figure id="demo-'+id+'"><div class="case"><div class="printin">'+selection(d,initial)+'</div>'+controls+
    '<div class="livecase"'+(id==='assignments'?'':' aria-live="polite" aria-atomic="true"')+'>'+fixed+'</div>'+'<div class="staticcase">'+fixed+'</div></div><figcaption>'+d.caption+'</figcaption></figure>'
}
function pilotSummary([alone,design,code]){
  return 'The revised tests catch '+alone+' of 6. Design review adds '+(design-alone)+'. Code review adds '+(code-alone)+'.'
}
function activate(){
  for(const [id,d] of Object.entries(demos)){
    const panel=document.getElementById('demo-'+id)
    const state=start(d)
    const live=panel.querySelector('.livecase')
    const count=live.querySelector('[role=status]')
    for(const button of panel.querySelectorAll('button')){
      button.addEventListener('click',()=>{
        const i=Number(button.dataset.group)
        state[i]=Number(button.dataset.choice)
        for(const peer of panel.querySelectorAll('[data-group="'+i+'"]')) peer.setAttribute('aria-pressed',String(peer===button))
        const content=d.render(state)
        if(count){
          // Keep the status node mounted while the eight rows change.
          const next=document.createElement('template')
          next.innerHTML=content
          live.querySelector('table').replaceWith(next.content.querySelector('table'))
          count.textContent=next.content.querySelector('.answer').textContent
        }else live.innerHTML=content
        panel.querySelector('.printin').textContent=selection(d,state)
        panel.querySelector('.staticcase').innerHTML=content
      })
    }
  }
  const pilot=document.getElementById('pilot')
  const discard=pilot.querySelector('#discard')
  const held=pilot.querySelector('#held')
  function refresh(){
    const removed=discard.selectedOptions[0]
    const first=3*held.selectedIndex
    const values=removed.dataset.totals.split(',').slice(first,first+3).map(Number)
    pilot.querySelectorAll('tbody td:last-child').forEach((cell,i)=>{
      cell.querySelector('span').textContent=values[i]+' of 6'
      cell.querySelector('i').style.setProperty('--n',values[i])
    })
    pilot.querySelector('.printin').textContent='Removed '+removed.text+' · Held '+held.selectedOptions[0].text
    pilot.querySelector('.retained').textContent='Kept · '+removed.dataset.retained
    pilot.querySelector('[role=status]').textContent=pilotSummary(values)
  }
  pilot.addEventListener('change',refresh)
  window.addEventListener('pageshow',refresh)
  refresh()
  document.documentElement.classList.add('js')
}
// Module exports
export {figure,pilotSummary,screen,shipments,sets,assignments,best,sweep,decision,demos}
