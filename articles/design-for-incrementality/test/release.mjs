import assert from "node:assert/strict";
import {execFileSync} from "node:child_process";
import {createRequire} from "node:module";
import {readdirSync,readFileSync} from "node:fs";
import {dirname,join,resolve} from "node:path";
import {createHash} from "node:crypto";
import {checkLean} from "./lean.mjs";
import {pathToFileURL} from "node:url";
import {root,render} from "../build.mjs";
import {machines,prefixes} from "../witnesses.mjs";
import {articles} from "../../index.mjs";


const site = resolve(root,"../../site");
const href = "articles/design-for-incrementality/index.html";
const file = join(site,href);

// A successful test glob can mean zero tests. Keep the required suites
// explicit and verify the bytes actually staged for every registered page.
for (const suite of ["publication","experiments","witnesses","lean"]) {
  assert(readFileSync(join(root,suite+".test.mjs"),"utf8").trim(), "Empty test suite "+suite);
}
for (const article of articles) {
  const dir = resolve(root,"../..",dirname(article.href));
  assert(readdirSync(dir,{withFileTypes:true}).some(f=>f.isFile() && f.name.endsWith(".test.mjs")),
    "No tests for "+article.href);
  const bytes = readFileSync(join(site,article.href));
  assert.equal(createHash("sha256").update(bytes).digest("hex"),
    readFileSync(join(dir,"evidence/page.sha256"),"utf8").trim(), article.href+" digest changed");
}
const {chromium} = createRequire(import.meta.url)("playwright");
function run(command,args) {
  return execFileSync(command,args,{cwd:root,windowsHide:true,encoding:"utf8",timeout:120000});
}
const lean = process.env.LEAN || "lean";
const python = process.env.PYTHON || "python";
console.log(run(lean,["--version"]).trim());
const output = checkLean("Warehouse");
assert.equal(output.trim(),"");
console.log("Lean checked Warehouse.lean");
// Compare every enabled prefix, including all controls and shorter runs.
// The proof uses one-based inclusive tickets, the page zero-based offsets.
const expected = [];
for (const {name,actions,state} of prefixes()) {
  const values = [state.f, state.boxes, state.ids.includes("R17"), state.ids.includes("R42"),
    state.calls, state.journal==="B", state.ack, state.covered, machines[name].fails(state)];
  if(name==="live") values.push(state.nextRead,state.halted,2-state.f);
  expected.push([name,...actions].join("/")+" "+JSON.stringify(values.map(Number)));
}
const rows = checkLean("Tickets").trim().split(/\r?\n/);
assert.deepEqual(rows.map(row=>row.replaceAll(", ",",")).sort(),expected.sort());
console.log("Lean and JavaScript agree on",rows.length,"prefixes, state fields and failure predicates");
console.log(run(python,["-B","proofs/check.py"]).trim());
const controls = JSON.parse(run(python,["-B","test/negative.py"]));
assert.equal(controls.counterexamples,22);
console.log(controls.counterexamples,"solver mutations detected");
const figures = JSON.parse(run(python,["-B","artwork/rebuild.py"]));
assert.deepEqual([figures.equations, figures.drawings, figures.mismatches],[11,6,[]]);
console.log("All 17 SVGs rebuilt byte for byte");

const files = readdirSync(join(site,"articles"),{recursive:true,withFileTypes:true});
assert.deepEqual(files.filter(f=>!f.isDirectory()).map(f=>join(f.parentPath,f.name)).sort(),
  articles.map(a=>join(site,a.href)).sort());
assert(readFileSync(file).equals(Buffer.from(render())));
for (const [page,up] of [["index.html",""],["catalog/index.html","../"]]) {
  assert(readFileSync(join(site,page),"utf8").includes('href="'+up+href+'"'));
}

const browser = await chromium.launch({executablePath:process.env.CHROMIUM || undefined});
try {
  const errors = [];
  for (const width of [320,390,1200]) {
    const page = await browser.newPage({offline:true,viewport:{width,height:900}});
    page.setDefaultTimeout(10000);
    page.on("pageerror", e=>errors.push(String(e)));
    page.on("request", r=>{if (/^https?:/.test(r.url())) errors.push(r.url())});
    await page.goto(pathToFileURL(file).href);
    await page.evaluate(async () => {
      await document.fonts.ready;
      await Promise.all([...document.images].map(img=>img.decode()));
    });
    // Check both the narrow and wide layouts after the real fonts load.
    assert.equal(await page.locator(".route:visible").count(),6);
    assert.deepEqual(await page.locator(".route:visible").evaluateAll(graphs => {
      const bad = [];
      for (const graph of graphs) {
        const {width,height} = graph.viewBox.baseVal;
        const labels = [...graph.querySelectorAll("text")];
        for (const item of graph.querySelectorAll("path,text,rect")) {
          const style=getComputedStyle(item);
          if (style.display==="none" || style.visibility!=="visible" || Number(style.opacity)===0)
            bad.push("hidden "+item.tagName);
        }
        for (const label of labels) {
          const b = label.getBBox();
          if (b.x < 0 || b.x+b.width > width || b.y < 0 || b.y+b.height > height+3)
            bad.push(label.textContent);
          const rect = label.classList.contains("detail") ?
            label.previousElementSibling.previousElementSibling : label.previousElementSibling;
          if (rect.tagName==="rect" && (b.x < rect.x.baseVal.value+2 ||
              b.x+b.width > rect.x.baseVal.value+rect.width.baseVal.value-2))
            bad.push(label.textContent);
        }
      }
      return bad;
    }),[]);
    const text = id=>page.locator("#"+id).textContent();
    for (const [id,pair] of [["R42",["24","12"]],["R89",["24","24"]],["R17",["12","24"]]]) {
      await page.click('[data-id="'+id+'"]');
      assert.deepEqual(await page.locator(".livecase .outcome span").allTextContents(),pair);
    }
    for (const [state,amount] of [["closed",36],["open",12]]) {
      await page.click("#gap");
      assert((await text("gapResult")).endsWith(amount+" boxes"));
      const caption = await page.locator('[data-key="frontier"] figcaption').textContent();
      assert(caption.includes(state==="closed"?"(4, 2)":"(1, 2)"));
      assert(await page.locator('[data-key="frontier"] img').evaluate(async (img,key)=>{
        await img.decode();
        return img.src===img.dataset[key];
      },state));
    }
    for (const [depth,cuts] of [["0","1 run per policy"],["6","7,108 runs"],["8","83,653 runs"]]) {
      await page.selectOption("#depth",depth);
      await page.click("#run");
      assert((await text("summary")).includes(cuts));
      if(depth==="6") assert.match(await text("summary"),/4,386 invalid at restart, 2,208 wrong at end/);
    }
    await page.locator("#arrival").fill("121");
    assert((await text("time")).includes("1 record per second"));
    // Each equation should fit in full without scrolling, clipping or upscaling.
    const equations = page.locator(".eq > img");
    assert.equal(await equations.count(),11);
    assert.deepEqual(await equations.evaluateAll(images=>images.filter(img=>{
      const box = img.parentElement.getBoundingClientRect();
      const bounds = img.getBoundingClientRect();
      const expected = Math.min(parseFloat(img.style.width),box.width);
      return bounds.left < box.left-1 || bounds.right > box.right+1 ||
        Math.abs(bounds.width-expected)>1 || bounds.height===0;
    }).map(img=>img.alt)),[], "Equation sizing at "+width+"px");
    assert.equal(await page.locator(".diagram .pan").count(),1);
    assert(await page.locator(".pan").evaluateAll(nodes=>nodes.every(x=>{
      x.scrollLeft=x.scrollWidth;
      const ok=x.scrollLeft+x.clientWidth>=x.scrollWidth-1;
      x.scrollLeft=0;
      return ok;
    })));
    for (const [rate,lag] of [[100,0],[120,6000],[130,9000]]) {
      await page.locator("#arrival").fill(String(rate));
      assert((await text("time")).includes(lag.toLocaleString("en-US")+" waiting."));
    }
    assert.deepEqual(await page.evaluate(()=>[...document.querySelectorAll("body,main,section,figure,table,.eq,output,button")]
      .filter(el=>el.getBoundingClientRect().right>innerWidth+1 || el.getBoundingClientRect().left < -1 ||
        el.scrollWidth>el.clientWidth+2).map(el=>el.tagName+"."+el.className)),[]);
    if (process.env.PREVIEW_DIR) {
      await page.evaluate(()=>window.scrollTo(0,0));
      await page.screenshot({path:join(process.env.PREVIEW_DIR,width+".png")});
    }
    await page.click('.disclosure a[href="#authorship"]');
    assert.equal(new URL(page.url()).hash,"#authorship");
    assert(await page.locator("#authorship").evaluate(el =>
      el.getBoundingClientRect().top < innerHeight && el.getBoundingClientRect().bottom > 0));
    await page.close();
  }
  const staticPage = await browser.newPage({javaScriptEnabled:false,offline:true});
  await staticPage.goto(pathToFileURL(file).href);
  assert.equal(await staticPage.locator(".route:visible").count(),6);
  assert(await staticPage.locator(".printin").isVisible());
  assert.deepEqual(await staticPage.locator(".livecase .outcome span").allTextContents(), ["12","24"]);
  assert.equal(await staticPage.locator(".controls:visible").count(),0);
  assert.equal(await staticPage.locator(".webonly:visible").count(),0);
  assert.deepEqual(errors,[]);
  console.log("Offline Chromium",browser.version(),"passed at 320, 390 and 1200 px and without JavaScript");
} finally {
  await browser.close();
}
