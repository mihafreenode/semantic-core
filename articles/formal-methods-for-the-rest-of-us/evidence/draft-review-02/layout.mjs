// Offline observations for 830f99c. Record geometry rather than requiring overlap.
import {createRequire} from "node:module"
const {chromium}=createRequire(import.meta.url)("playwright")
const browser=await chromium.launch({executablePath:process.env.CHROMIUM,headless:true})
try {
  const page=await browser.newPage({offline:true,viewport:{width:320,height:900}})
  await page.goto(new URL("../../draft.html",import.meta.url).href)
  await page.evaluate(()=>document.fonts.ready)
  console.log("Chrome", browser.version(), "width 320 CSS px")
  const choose=(id,name)=>page.locator("#demo-"+id).getByRole("button",{name,exact:true}).click()
  for(const spaced of [false,true]){
    if(spaced)await page.addStyleTag({content:"*{letter-spacing:.12em!important;word-spacing:.16em!important;line-height:1.5!important}"})
    for(const mode of ["Four orders","Five orders"]){
      await choose("collision",mode)
      const geometry=await page.locator("#demo-collision .livecase .strip").evaluateAll(rows=>rows.map(row=>{
        const text=document.createRange()
        text.selectNodeContents(row.querySelector("span"))
        const bar=row.querySelector("div").getBoundingClientRect()
        return (bar.left-text.getBoundingClientRect().right).toFixed(1)
      }))
      console.log(spaced?"spaced":"default",mode,"gaps in px",geometry.join(", "))
    }
  }
  await page.reload()
  await choose("collision","Five orders")
  await choose("policy","Whole only")
  await choose("policy","5, 6, 6")
  await page.emulateMedia({media:"print"})
  for(const id of ["policy","collision"]){
    const figure=page.locator("#demo-"+id)
    console.log(await figure.locator(".printin").innerText())
    console.log(await figure.evaluate(f=>f.nextElementSibling.innerText))
  }
} finally { await browser.close() }
