// Check visible choices against the B8 scorer transcript, without using data attributes.
import assert from "node:assert/strict"
import {readFileSync} from "node:fs"
import {createRequire} from "node:module"
const {chromium}=createRequire(import.meta.url)("playwright")
const local=name=>new URL(name,import.meta.url)
const lines=readFileSync(local("detections.txt"),"utf8").split(/\r?\n/).filter(s=>/^\d{3} /.test(s))
const originals=["2+3+4","5+5+10","11+1+1","8+8+8","2+3+5"]
assert.equal(lines.length,20)
const browser=await chromium.launch({executablePath:process.env.CHROMIUM,headless:true})
try {
  const page=await browser.newPage({offline:true,viewport:{width:320,height:900}})
  await page.goto(local("../../draft.html").href)
  const panel=page.locator("#pilot")
  const results=()=>panel.locator("tbody td").allInnerTexts()
  console.log("Chrome",browser.version(),"width 320 CSS px")
  for(const line of lines){
    const [positions,held,found,,,totals]=line.split(" | ")
    const kept=(_,i)=>positions.includes(String(i+1))
    const remove=originals.filter((s,i)=>!kept(s,i)).join(" and ")
    const addition=held==="(5, 5, 6)"?"5+5+6 at 10":"3+4+7 at 7"
    await panel.getByLabel("Remove two originals").selectOption({label:remove})
    await panel.getByLabel("Held shipment").selectOption({label:addition})
    const retained="Kept · "+originals.filter(kept).join(" · ")
    assert.equal(await panel.locator(".retained").innerText(),retained)
    const expected=totals.match(/\d/g).flatMap((n,i)=>[[3,5,6][i]+" of 6",n+" of 6"])
    assert.deepEqual(await results(),expected)
    await page.emulateMedia({media:"print"})
    assert(await panel.locator(".printin").isVisible())
    assert.equal(await panel.locator(".printin").innerText(),"Removed "+remove+" · Held "+addition)
    assert.equal(await panel.locator(".retained").innerText(),retained)
    assert.deepEqual(await results(),expected)
    await page.emulateMedia({media:"screen"})
    if(["124","134"].includes(positions) && held==="(5, 5, 6)"){
      console.log("Remove",remove,"| tests detect",found,"|",totals)
      console.log(await panel.getByRole("status").innerText())
    }
  }
  console.log("All 20 labelled selections matched on screen and in print emulation.")
  await page.getByRole("button",{name:"Five orders",exact:true}).click()
  await page.emulateMedia({media:"print"})
  const summary=await page.locator("#summary").innerText()
  console.log("Printed section 6 contains the five-order pair",summary.includes("1, 1, 5, 6, 6"))
  console.log("Printed section 6 lists the rejected four-order input",summary.includes("4, 4, 4, 8"))
  await page.emulateMedia({media:"screen",forcedColors:"active"})
  const truck=page.locator("#demo-collision .livecase .shipment").nth(1).locator(".strip").first()
  console.log("Forced colours, shipment B, first truck")
  console.log(await truck.ariaSnapshot())
  const cells=await truck.locator("b").evaluateAll(items=>items.map(el=>{
    const css=getComputedStyle(el)
    return [el.textContent,css.backgroundColor,css.boxShadow,css.borderRightStyle,css.outlineStyle].join(" | ")
  }))
  console.log("count | background | shadow | right border | outline")
  console.log(cells.join("\n"))
} finally { await browser.close() }
