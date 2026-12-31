// Review-only observations for 500858f. No writes or application imports.
import {createRequire} from "node:module"
import assert from "node:assert/strict"
const {chromium}=createRequire(import.meta.url)("playwright")
const url=new URL("../../draft.html",import.meta.url).href
const browser=await chromium.launch({executablePath:process.env.CHROMIUM,headless:true})
const failures=[]
const yn=x=>x?"Yes":"No"
function verify(id,indices,text){
  const [a,b,c]=indices
  const contains=s=>assert(text.includes(s),id+" "+indices+" "+s+" in "+text)
  if(id==="load") contains(["waiting","needs 11 spaces","needs 12 spaces"][a])
  if(id==="mutation") contains(a===2?"catches it":"survives")
  if(id==="assignments") contains((a?2:0)+" of 8 assignments fit.")
  if(id==="grid") contains("FALSE ACCEPTANCES "+(a&&!b?135:0))
  if(id==="policy"){
    const feasible=!b||a===2
    contains("SCREEN "+yn(a!==1)+" CAN LOAD "+yn(feasible)+" MAY COMMIT "+yn(feasible&&!c))
    if(!feasible)contains("peak is 11 pallets")
  }
  if(id==="collision"){
    contains("Both trucks fit.")
    contains((a?11:12)+"/10")
  }
  if(id==="cancel"){
    contains("DISPATCH "+["A + C","B + C","A + B + C"][a])
    contains("PALLETS "+(a===2?16:10))
  }
}

try{
  console.log("Chrome", browser.version())
  for(const width of [320,390,1000]){
    const page=await browser.newPage({offline:true,viewport:{width,height:900}})
    page.on("pageerror",e=>failures.push(e.message))
    await page.goto(url)
    await page.evaluate(()=>document.fonts.ready)
    const seen=await page.evaluate(()=>{
      const views=[]
      for(const f of document.querySelectorAll('figure[id^="demo-"]')){
        const groups=[...f.querySelectorAll(".controls")]
        const walk=(i,path)=>{
          if(i<groups.length){
            const buttons=[...groups[i].querySelectorAll('button')]
            buttons.forEach((b,j)=>{b.click();walk(i+1,[...path,j])})
            return
          }
          const pressed=groups.map(g=>[...g.querySelectorAll('button[aria-pressed=true]')].map(b=>+b.dataset.choice))
          const overflow=[f,...f.querySelectorAll("*")].filter(el=>el.clientWidth>0&&el.scrollWidth>el.clientWidth+1).map(el=>el.tagName+"."+el.className)
          const live=f.querySelector(".livecase")
          views.push({id:f.id.slice(5),path,pressed,overflow,text:live.innerText.replace(/\s+/g," ")})
        }
        walk(0,[])
      }
      return views
    })
    assert.equal(seen.length,29)
    for(const v of seen){
      assert.deepEqual(v.pressed,v.path.map(n=>[n]))
      verify(v.id,v.path,v.text)
    }
    console.log(width,"px",seen.length,"states checked, overflow",JSON.stringify([...new Set(seen.flatMap(v=>v.overflow))]))
    const load=page.locator("#demo-load")
    console.log("Truck 2 selection: visible C cells",await load.locator(".livecase .cargo.C").count(),"of 6")
    const policy=page.locator("#demo-policy")
    await policy.getByRole("button",{name:"1, 1, 11"}).click()
    await policy.getByRole("button",{name:"Split allowed"}).click()
    const readings = async cls => (await policy.locator(cls+" .readings>div").allInnerTexts()).map(s=>s.trim().split("\n").pop()).join("/")
    console.log("11, split, withheld:",await readings(".livecase"))
    await page.emulateMedia({media:"print"})
    console.log("Printed policy:",await readings(".staticcase"))
    const printText=await page.locator("#demo-grid").innerText()
    console.log("Print after choosing 11 and restored:", printText.trim().split("\n")[0])
    await page.emulateMedia({media:"screen",forcedColors:"active"})
    await page.locator("#demo-cancel button").first().focus()
    const buttons=await policy.locator("button").evaluateAll(bs=>bs.map(b=>{
      const s=getComputedStyle(b)
      return [s.color,s.backgroundColor,s.border,s.fontWeight,s.textDecorationLine,getComputedStyle(b,"::before").content].join("|")
    }))
    console.log("Forced colors: distinct button styles",new Set(buttons).size,"of",buttons.length)
    console.log("Rows in atomic live region",await page.locator('#demo-assignments [aria-atomic=true] tbody tr').count())
    await page.close()
  }
  const page=await browser.newPage({javaScriptEnabled:false,offline:true})
  await page.goto(url)
  console.log("No-script controls",await page.locator("button:visible").count(),
    "policy shown", (await page.locator("#demo-policy").innerText()).trim().split("\n")[0])
  console.log("Series link",await page.locator('#summary a').first().getAttribute("href"))
  assert.deepEqual(failures,[])
}finally{await browser.close()}
