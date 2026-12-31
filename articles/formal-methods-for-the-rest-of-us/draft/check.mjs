// Local draft checks. Run after build.mjs. Pass --browser to include offline Chrome.
import assert from "node:assert/strict"
import {readFileSync,existsSync} from "node:fs"
import {createRequire} from "node:module"
import {render} from "./build.mjs"
import {assignments,decision,sweep,sets,best,screen,shipments} from "./figures.mjs"
const preview=new URL("../draft.html",import.meta.url)
const html=readFileSync(preview,"utf8")
assert.equal(html,render())
assert.equal(html.match(/<section id=/g).length,8)
assert.equal(html.split('</main>')[0].match(/<figure/g).length,8)
for(const [,link] of html.matchAll(/href="([^"]+)"/g)){
  if(link.startsWith("#")) assert(html.includes('id="'+link.slice(1)+'"'))
  else assert(existsSync(new URL(link,preview)),link)
}
for (const [i,orders] of shipments.entries()) {
  assert.equal(assignments(orders).length,8)
  for(const split of [false,true])for(const released of [false,true]){
    const {trucks,fits,commit}=decision(orders,split,released)
    assert.equal(fits,split || i===2)
    assert.equal(commit,fits && released)
    assert.equal(screen(orders),i!==1)
    assert.equal(trucks.flat().reduce((a,b)=>a+b),orders.reduce((a,b)=>a+b))
  }
}
assert.deepEqual(sets.flat().map(x=>best(x).peak),[10,12,10,11])
assert.deepEqual([sweep(10,false),sweep(11,false),sweep(10,true),sweep(11,true)],[0,135,0,0])
let errors=0
for(let a=1;a<=10;a++)for(let b=1;b<=10;b++)for(let c=1;c<=10;c++){
  const [x,y,z]=[a,b,c].sort((a,b)=>a-b)
  const peak=best([a,b,c]).peak
  assert.equal(peak,Math.max(x+y,z))
  for(let q=1;q<=10;q++)if(z<=q && a+b+c<=2*q && peak>q)errors++
}
assert.equal(errors,200)
console.log("Draft matches source. Links, counts, loadings and sweeps passed.")
if(process.argv.includes("--browser")){
  const {chromium}=createRequire(import.meta.url)("playwright")
  const browser=await chromium.launch({executablePath:process.env.CHROMIUM,headless:true})
  const issues=[]
  try{
    for(const width of [1000,390,320]){
      const page=await browser.newPage({viewport:{width,height:960},offline:true})
      page.on("pageerror",e=>issues.push(e.message))
      page.on("request",r=>{if(/^https?:/.test(r.url()))issues.push(r.url())})
      await page.goto(preview.href)
      await page.evaluate(()=>document.fonts.ready)
      assert.equal(await page.locator("section").count(),8)
      const bounds=async()=>assert.deepEqual(await page.evaluate(()=>[...document.querySelectorAll("body,pre,figure,button,.case,table,header,.livecase")].filter(el=>el.scrollWidth>el.clientWidth+1).map(el=>el.id||el.tagName)),[])
      const click=async(id,label,part)=>{
        const panel=page.locator("#demo-"+id)
        const button=panel.getByRole("button",{name:label,exact:true})
        await button.click({timeout:3000})
        assert.equal(await button.getAttribute("aria-pressed"),"true")
        assert((await panel.locator(".livecase").innerText()).includes(part),id+" "+part)
        await bounds()
      }
      console.log(width,await page.evaluate(()=>({fonts:[...document.fonts].filter(f=>f.status==="loaded").map(f=>f.family),words:[...document.querySelectorAll("p,blockquote,.questions")].map(e=>e.innerText).join(" ").trim().split(/\s+/).length})))
      await bounds()
      if(process.env.SHOTS)await page.screenshot({path:process.env.SHOTS+"/top"+width+".png"})
      const readings=async(view,selector)=>view.locator("#demo-policy "+selector+" .readings>div").evaluateAll(
        cells=>cells.map(c=>c.lastChild.textContent))
      assert.deepEqual(await readings(page,".livecase"),["No","Yes","Yes"])
      for(const truck of [1,2]){
        await click("load","Truck "+truck,(10+truck)+" spaces")
        assert.equal(await page.locator("#demo-load .livecase .cargo.C").count(),6)
        assert.equal(await page.locator("#demo-load .livecase .excess .C").count(),truck)
      }
      await click("mutation","Third","catches it")
      await click("assignments","5, 5, 6","2 of 8")
      assert.equal(await page.locator("#demo-assignments .livecase [role=status]").innerText(),"2 of 8 assignments fit.")
      assert.equal(await page.locator("#demo-assignments :is([aria-live],[aria-atomic=true]) table").count(),0)
      await click("grid","1 to 11","135")
      await click("grid","Restored","Both checks")
      await click("policy","1, 1, 11","1 + 1 + 8")
      await click("policy","Whole only","No whole")
      await click("policy","5, 5, 6","5 + 5")
      await click("policy","Withheld","Release withheld")
      await click("collision","Five orders","1 over")
      await click("cancel","First matching size","left behind")
      await click("cancel","Old plan","Stale")
      if(process.env.SHOTS)await page.locator("#demo-collision").screenshot({path:process.env.SHOTS+"/pair"+width+".png"})
      assert.deepEqual(await page.locator(".results td").allTextContents(),["3 of 6","5 of 6","5 of 6","5 of 6","6 of 6","6 of 6"])
      // Derive expectations from the per-input failures, independently of the builder's totals.
      const pilot=page.locator("#pilot")
      const discard=pilot.locator("#discard")
      const held=pilot.locator("#held")
      const originals=["2+3+4","5+5+10","11+1+1","8+8+8","2+3+5"]
      const options=await discard.locator("option").evaluateAll(items=>items.map(o=>o.value))
      assert.equal(new Set(options).size,10)
      for(const keep of options){
        const kept=i=>keep.includes(String(i+1))
        await discard.selectOption(keep)
        assert.equal(await discard.locator("option:checked").textContent(),originals.filter((_,i)=>!kept(i)).join(" and "))
        assert.equal(await pilot.locator(".retained").innerText(),"Kept · "+originals.filter((_,i)=>kept(i)).join(" · "))
        for(const index of [0,1]){
          await held.selectOption({index})
          const caught=["","DH","C","","DH"].filter((_,i)=>kept(i)).join("")+"A"+(index?"BDGH":"BD")
          const totals=["","ABCH","ABCDGH"].map(extra=>new Set(caught+extra).size)
          assert.deepEqual(await pilot.locator("tbody td:last-child").allTextContents(),totals.map(n=>n+" of 6"))
          assert.equal(await pilot.locator(".answer").innerText(),"The revised tests catch "+totals[0]+" of 6. Design review adds "+(totals[1]-totals[0])+". Code review adds "+(totals[2]-totals[0])+".")
          await bounds()
        }
      }
      await discard.selectOption("235")
      if(process.env.SHOTS)await pilot.screenshot({path:process.env.SHOTS+"/pilot"+width+".png"})
      for(const spaced of [false,true]){
        const sheet=spaced && await page.addStyleTag({content:"*{letter-spacing:.12em!important;word-spacing:.16em!important;line-height:1.5!important}"})
        for(const mode of ["Four orders","Five orders"]){
          await page.locator("#demo-collision").getByRole("button",{name:mode}).click()
          const edges=await page.locator("#demo-collision .livecase .strip").evaluateAll(rows=>rows.map(row=>{
            const range=document.createRange()
            range.selectNodeContents(row.querySelector("span"))
            const bar=row.querySelector("div").getBoundingClientRect()
            return {left:bar.left,right:bar.right,gap:bar.left-range.getBoundingClientRect().right}
          }))
          assert.equal(edges.length,4)
          assert(edges.every(e=>e.gap>=4 && e.left===edges[0].left && e.right===edges[0].right))
        }
        if(sheet)await sheet.evaluate(el=>el.remove())
      }
      await page.emulateMedia({forcedColors:"active"})
      await click("policy","1, 1, 11","No whole")
      const split=page.getByRole("button",{name:"Split allowed"})
      await split.focus()
      await page.keyboard.press("Space")
      await page.locator("#demo-cancel button").first().focus()
      assert.deepEqual(await readings(page,".livecase"),["No","Yes","No"])
      assert(await page.locator(".controls").evaluateAll(groups=>groups.every(group=>
        group.querySelectorAll('[aria-pressed=true]').length===1 &&
        [...group.querySelectorAll("button")].every(b=>
          getComputedStyle(b).textDecorationLine.includes("underline")===(b.ariaPressed==="true")))))
      if(process.env.SHOTS)await page.locator("#demo-policy").screenshot({path:process.env.SHOTS+"/policy"+width+".png"})
      const outputs=await page.locator(".livecase").allTextContents()
      await page.emulateMedia({media:"print",forcedColors:"none"})
      assert.deepEqual(await page.locator(".staticcase:visible").allTextContents(),outputs)
      assert.deepEqual(await readings(page,".staticcase"),["No","Yes","No"])
      assert.equal(await page.locator("#demo-policy .printin").innerText(),"Orders · 1, 1, 11 / Loading · Split allowed / Release · Withheld")
      assert.equal(await page.locator("#demo-grid .printin").innerText(),"Generate each order · 1 to 11 / Largest-order check · Restored")
      assert.equal(await pilot.locator("select:visible").count(),0)
      assert.equal(await pilot.locator(".printin").innerText(),"Removed 2+3+4 and 8+8+8 · Held 3+4+7 at 7")
      assert.equal(await pilot.locator("tbody td").first().innerText(),"3 of 6")
      assert.equal(await pilot.locator("tbody td").nth(1).innerText(),"6 of 6")
      if(process.env.SHOTS && width===1000)await page.pdf({path:process.env.SHOTS+"/print.pdf",preferCSSPageSize:true,printBackground:true})
      assert.equal(await page.locator(".staticcase:visible").count(),7)
      assert.equal(await page.locator("button:visible").count(),0)
      await page.close()
    }
    const staticPage=await browser.newPage({javaScriptEnabled:false,offline:true})
    await staticPage.goto(preview.href)
    assert.equal(await staticPage.locator(".livecase:visible").count(),7)
    assert.equal(await staticPage.locator("button:visible").count(),0)
    assert.deepEqual(await staticPage.locator("#demo-policy .livecase .readings>div").evaluateAll(
      cells=>cells.map(c=>c.lastChild.textContent)),["No","Yes","Yes"])
    assert.equal(await staticPage.locator("#demo-policy .printin").innerText(),"Orders · 1, 1, 11 / Loading · Split allowed / Release · Granted")
    assert.equal(await staticPage.locator("select:visible").count(),0)
    assert.equal(await staticPage.locator("#pilot .printin").innerText(),"Removed 2+3+4 and 8+8+8 · Held 5+5+6 at 10")
    assert.equal(await staticPage.locator("#pilot tbody td").nth(1).innerText(),"5 of 6")
    await staticPage.locator("#summary a").first().click()
    assert.match(await staticPage.title(),/^Design for incrementality/)
    assert.equal(await staticPage.locator("nav a").getAttribute("href"),"draft.html#summary")
    assert.deepEqual(issues,[])
    console.log("Offline controls, width, print and no-script checks passed.")
  }finally{await browser.close()}
}
