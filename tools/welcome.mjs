// The landing page shares the article registry with the corpus navigation.
// Keep the illustrations local so a downloaded copy of the site works offline.
const repo = "https://github.com/mihafreenode/semantic-core";

export function welcomePage(articles, escape) {
  const notes = articles.map(({ href, label, title, introduction, illustration }, i) => {
    const number = String(i + 1).padStart(2, "0");
    const id = "note-" + number;
    return `<article>
  <a class="feature" href="${href}" aria-labelledby="${id}-label ${id} ${id}-read">
    <div class="heading">
      <p class="label" id="${id}-label">${number} &nbsp; / &nbsp; ${escape(label)}</p>
      <h2 id="${id}">${escape(title)}</h2>
    </div>
    <img src="${illustration.src}" width="${illustration.width}" height="${illustration.height}" alt="${escape(illustration.alt)}"${i ? ' loading="lazy"' : ""}>
    <div class="intro">
      <p>${escape(introduction)}</p>
      <span class="read" id="${id}-read">Read the article &nbsp; <span aria-hidden="true">→</span></span>
    </div>
  </a>
</article>`;
  }).join("\n");

  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Notes on software assurance · semantic-core</title>
<meta name="description" content="Articles and experiments by Miha Pirnat about how we find out whether software does what we think it does.">
<style>
*{box-sizing:border-box}
:root{--ink:#172e31;--green:#006554;--muted:#51615e;--accent:#a53e20;--line:#c8cec3}
body{margin:0 auto;padding:0 36px;max-width:1080px;background:#fcfaf4;color:var(--ink);font:19px/1.53 Georgia,serif}
header,footer,nav{display:flex;align-items:center;justify-content:space-between;gap:14px;flex-wrap:wrap}
header{min-height:82px;padding:15px 0;border-bottom:1px solid var(--ink)}
a{color:var(--green);text-decoration-thickness:1px;text-underline-offset:.24em}
a:hover{color:var(--accent)}
a:focus-visible{outline:3px solid var(--accent);outline-offset:5px}
.brand{font:600 19px ui-monospace,monospace;letter-spacing:-.05em}
.brand::before{content:"";display:inline-block;width:11px;height:11px;background:var(--green);margin-right:10px;transform:rotate(45deg)}
nav,footer,.label,.read,.about a{font:600 14px/1.5 system-ui,sans-serif}
nav{gap:26px}
nav a{text-decoration:none;padding-block:6px}
nav a:hover,.feature:hover h2{text-decoration:underline;text-decoration-thickness:1px;text-underline-offset:.15em}
h1,h2,p{margin:0}
h1{font-size:clamp(36px,5.6vw,60px);font-weight:400;line-height:1.04;letter-spacing:-.05em;margin:42px 0 11px;text-wrap:balance}
.by{font:15px/1.55 system-ui,sans-serif;color:var(--muted);margin-bottom:35px}
article{border-top:1px solid var(--line);padding:38px 0 42px}
.feature{display:grid;grid-template-columns:46% 50%;column-gap:4%;grid-template-areas:"heading art" "intro art";color:inherit;text-decoration:none}
.heading{grid-area:heading;align-self:end}
.label{font-size:12px;color:var(--accent);text-transform:uppercase;letter-spacing:.14em}
h2{font-size:clamp(34px,4vw,43px);line-height:1.05;letter-spacing:-.04em;margin:14px 0 15px;text-wrap:balance}
.feature img{grid-area:art;align-self:center;display:block;width:100%;height:auto;mix-blend-mode:multiply}
.intro{grid-area:intro}
.read{display:inline-block;margin-top:22px;border-bottom:1px solid;padding-bottom:3px;font-size:16px;color:var(--green)}
.feature:hover{color:inherit}
.feature:hover h2,.feature:hover .read{color:var(--accent)}
.about{display:grid;grid-template-columns:1fr 2.45fr;gap:4%;padding:31px 0 36px;border-top:1px solid var(--line)}
.about h2{font-size:25px;margin:4px 0}
.about p{font-size:18px}
.about a{display:inline-block;margin-top:12px}
footer{border-top:1px solid var(--line);padding:19px 0 32px;color:var(--muted);font-size:13px;font-weight:400}
@media(max-width:820px){
  body{padding:0 21px;font-size:18px}
  header{min-height:68px}
  nav{gap:16px}
  h1{margin-top:32px}
  .by{font-size:14px;margin-bottom:26px}
  article{padding:25px 0 28px}
  .feature{grid-template-columns:1fr;grid-template-areas:"heading" "art" "intro"}
  .feature img{margin:3px auto 18px;max-width:480px}
  .about{grid-template-columns:1fr;gap:6px;padding:22px 0 27px}
}
@media(max-width:420px){header{gap:8px}nav{gap:12px;font-size:13px}.brand{font-size:17px}}
</style>
</head>
<body>
<header>
  <span class="brand">semantic-core</span>
  <nav aria-label="Project"><a href="overview.html">Corpus</a><a href="${repo}">GitHub <span aria-hidden="true">↗</span></a></nav>
</header>
<main>
<h1>Notes on software assurance</h1>
<p class="by">Articles and experiments by Miha Pirnat</p>
${notes}
<section class="about" aria-labelledby="about">
  <h2 id="about">About semantic-core</h2>
  <div>
    <p>What does “approved” mean if nobody was asked? In semantic-core, people and coding agents turn questions like this into scenarios they can run. They can try out a design before building it, or compare what an existing system does with what its documentation promises.</p>
    <a href="${repo}">Explore the project on GitHub <span aria-hidden="true">↗</span></a>
  </div>
</section>
</main>
<footer><span>AI-generated, human-directed</span><a href="overview.html">Browse the project corpus <span aria-hidden="true">→</span></a></footer>
</body>
</html>
`;
}
