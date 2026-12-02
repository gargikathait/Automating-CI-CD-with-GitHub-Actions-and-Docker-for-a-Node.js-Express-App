const express = require('express')
const app = express()
const port = process.env.PORT || 3000

app.get('/health', (req, res) => {
  res.status(200).json({
    status: 'ok',
    message: 'Application is running',
    timestamp: new Date().toISOString()
  })
})

app.get('/', (req, res) => {
  res.send(`<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <meta name="theme-color" content="#080808" />
  <meta name="description" content="DevFlow — a Node.js CI/CD project powered by GitHub Actions and Docker." />
  <title>DevFlow — Code in motion</title>
  <style>
    :root {
      color-scheme: dark;
      --black: #080808;
      --white: #f1f1ef;
      --grey: #a3a3a0;
      --line: rgba(255,255,255,.2);
      --pixel-cursor: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='28' height='34' viewBox='0 0 28 34' shape-rendering='crispEdges'%3E%3Cpath fill='%23f4f4f0' stroke='%23080808' stroke-width='1.5' d='M10 31V14c0-2 3-2 3 0V5c0-3 4-3 4 0v8-3c0-2 4-2 4 0v4-2c0-2 4-2 4 0v10c0 7-4 10-10 10z'/%3E%3C/svg%3E") 12 4, auto;
    }
    * { box-sizing: border-box; }
    html { scroll-behavior: smooth; scroll-padding-top: 24px; cursor: var(--pixel-cursor); }
    body {
      margin: 0; min-height: 100vh; background: var(--black); color: var(--white);
      font-family: Arial, Helvetica, sans-serif; line-height: 1.45; overflow-x: hidden;
    }
    a, button { cursor: var(--pixel-cursor); color: inherit; text-decoration: none; }
    .shell { width: min(1280px, calc(100% - 64px)); margin: auto; }
    header { height: 86px; display:flex; align-items:center; justify-content:space-between; border-bottom:1px solid var(--line); }
    .brand { display:flex; align-items:center; gap:10px; font-size:15px; font-weight:800; letter-spacing:-.06em; }
    .brand-icon { width:27px; height:27px; border:1px solid var(--white); display:grid; place-items:center; font-size:14px; }
    .brand span:last-child { font-size:17px; }
    nav { display:flex; gap:32px; align-items:center; font-size:10px; text-transform:uppercase; letter-spacing:.08em; }
    nav a { opacity:.7; transition:opacity .2s; } nav a:hover { opacity:1; }
    .nav-cta { border:1px solid var(--white); padding:10px 14px; opacity:1; }
    .hero { min-height:760px; display:flex; flex-direction:column; justify-content:space-between; padding:72px 0 34px; position:relative; isolation:isolate; }
    .hero-top { display:flex; justify-content:space-between; align-items:flex-start; position:relative; z-index:2; min-height:235px; }
    .eyebrow { font:10px/1.5 monospace; letter-spacing:.12em; text-transform:uppercase; color:#aaa; }
    h1 { margin:24px 0 0; font-size:clamp(58px,9.5vw,132px); line-height:.82; letter-spacing:-.095em; font-weight:500; }
    h1 span { display:block; }
    .hero-copy { width:220px; margin-top:16px; font-size:11px; color:#aaa; }
    .hero-copy strong { color:white; font-weight:500; }
    .pixel-field { position:absolute; z-index:0; inset:285px -4vw 76px; overflow:hidden; display:grid; grid-template-columns:repeat(64,1fr); grid-auto-rows:clamp(7px,1.1vw,13px); gap:2px; opacity:.95; mask-image:linear-gradient(to bottom,transparent 0%,black 17%,black 86%,transparent 100%); }
    .pixel { background:#f0f0ee; opacity:0; transition:opacity .22s, transform .22s; }
    .pixel.on { opacity:1; }
    .pixel-field:hover .pixel.on { transform:scale(.88); }
    .hero-bottom { position:relative; z-index:2; display:flex; justify-content:space-between; align-items:end; font:10px monospace; text-transform:uppercase; letter-spacing:.06em; }
    .scroll-hint { display:flex; align-items:center; gap:12px; color:#aaa; }
    .scroll-hint:before { content:""; width:32px; height:1px; background:#aaa; }
    .hero-meta { color:#aaa; }
    .section { border-top:1px solid var(--line); padding:88px 0; scroll-margin-top:24px; }
    .section-head { display:flex; justify-content:space-between; align-items:flex-start; gap:30px; margin-bottom:46px; }
    .section-label { font:10px monospace; color:#aaa; text-transform:uppercase; letter-spacing:.12em; }
    h2 { font-size:clamp(32px,5vw,62px); font-weight:500; letter-spacing:-.075em; line-height:.95; margin:14px 0 0; }
    .section-intro { width:230px; color:#999; font-size:11px; }
    .folder-stage { min-height:440px; display:grid; place-items:center; position:relative; border:1px solid var(--line); overflow:hidden; background:#0c0c0c; }
    .folder-stage:before,.folder-stage:after { content:""; position:absolute; width:1px; height:160%; background:#333; transform:rotate(28deg); }
    .folder-stage:before { left:18%; } .folder-stage:after { right:18%; }
    .folder-svg { width:min(760px,94%); position:relative; z-index:1; filter:drop-shadow(0 22px 35px #000); }
    .folder-caption { position:absolute; bottom:20px; left:22px; z-index:2; color:#aaa; font:10px monospace; letter-spacing:.08em; text-transform:uppercase; }
    .file-list { display:grid; grid-template-columns:repeat(4,1fr); border-top:1px solid var(--line); margin-top:24px; }
    .file { padding:18px 12px 18px 0; border-bottom:1px solid var(--line); display:flex; justify-content:space-between; gap:10px; font:11px monospace; color:#ddd; }
    .file small { color:#777; }
    .pipeline { display:grid; grid-template-columns:repeat(3,1fr); border:1px solid var(--line); }
    .step { min-height:190px; padding:22px; border-right:1px solid var(--line); }
    .step:last-child { border:0; }
    .step-no { color:#888; font:10px monospace; }
    .step h3 { margin:46px 0 8px; font-size:18px; font-weight:500; letter-spacing:-.04em; }
    .step p { margin:0; color:#999; font-size:11px; max-width:240px; }
    .stack { display:flex; flex-wrap:wrap; gap:8px; margin-top:24px; }
    .tag { border:1px solid #444; padding:8px 12px; color:#ccc; font:10px monospace; }
    .live { display:flex; align-items:center; gap:10px; font:10px monospace; text-transform:uppercase; }
    .live-dot { width:7px; height:7px; border-radius:50%; background:#eee; box-shadow:0 0 12px #fff; }
    footer { border-top:1px solid var(--line); padding:24px 0 34px; display:flex; justify-content:space-between; color:#888; font:10px monospace; }

    /* Reference-inspired ivory canvas and dark pixel field */
    .hero {
      width:100vw; margin-left:calc(50% - 50vw); margin-right:calc(50% - 50vw);
      padding-left:max(32px,calc((100vw - 1280px)/2)); padding-right:max(32px,calc((100vw - 1280px)/2));
      background:#e9e9e6; color:#090909; min-height:650px;
    }
    .hero h1 { color:#090909; position:relative; z-index:2; }
    .hero .eyebrow,.hero .hero-copy,.hero .hero-meta,.hero .scroll-hint { color:#222; }
    .hero .scroll-hint:before { background:#222; }
    .hero .pixel-field { background:transparent; pointer-events:none; }
    .hero .pixel { background:#080808; }
    .hero .hero-bottom { color:#111; }
    .hero .hero-copy strong { color:#080808; }
    @media(max-width:700px) {
      .shell { width:calc(100% - 32px); }
      header { height:70px; } nav { gap:14px; } nav a:not(.nav-cta) { display:none; }
      .hero { min-height:700px; padding-top:60px; } .hero-top { display:block; min-height:260px; }
      .hero-copy { width:190px; margin-left:auto; margin-top:30px; }
      .pixel-field { inset:325px -7vw 82px; grid-template-columns:repeat(38,1fr); }
      .section { padding:64px 0; } .section-head { display:block; margin-bottom:30px; }
      .section-intro { margin-top:20px; width:auto; }
      .folder-stage { min-height:300px; }
      .file-list { grid-template-columns:repeat(2,1fr); }
      .pipeline { grid-template-columns:1fr; } .step { min-height:150px; border-right:0; border-bottom:1px solid var(--line); }
      .step h3 { margin-top:28px; }
      footer { gap:16px; flex-direction:column; }
    }
    .reveal { opacity:0; transform:translateY(22px); transition:opacity .7s ease, transform .7s cubic-bezier(.2,.7,.2,1); }
    .reveal.is-visible { opacity:1; transform:translateY(0); }
    @media(prefers-reduced-motion:reduce) {
      *,*::before,*::after { scroll-behavior:auto!important; transition:none!important; animation:none!important; }
      .reveal { opacity:1; transform:none; }
    }
  </style>
</head>
<body>
  <div class="shell">
    <header>
      <a class="brand" href="/" aria-label="DevFlow home"><span class="brand-icon">D</span><span>DEVFLOW</span></a>
      <nav aria-label="Main navigation">
        <a href="#project">Project files</a><a href="#pipeline">Pipeline</a><a href="#stack">Stack</a>
        <a class="nav-cta" href="https://github.com/gargikathait/Automating-CI-CD-with-GitHub-Actions-and-Docker-for-a-Node.js-Express-App" target="_blank" rel="noreferrer">View repository ↗</a>
      </nav>
    </header>

    <main>
      <section class="hero">
        <div class="hero-top">
          <div>
            <div class="eyebrow">A small project. A complete workflow. / 2026</div>
            <h1><span>Code in</span><span>motion<span style="color:#888">.</span></span></h1>
          </div>
          <p class="hero-copy"><strong>DevFlow</strong> takes a simple Node.js application from source code to a published Docker image — automatically.</p>
        </div>
        <div class="pixel-field" id="pixel-field" aria-hidden="true"></div>
        <div class="hero-bottom"><span class="scroll-hint">Scroll to explore</span><span class="hero-meta">Node.js / Express / Docker / GitHub Actions</span></div>
      </section>

      <section class="section" id="project">
        <div class="section-head">
          <div><div class="section-label">01 — Inside the project</div><h2>Everything in<br>one place.</h2></div>
          <p class="section-intro">The folder represents the files that make this project work — from the Express server to the workflow that builds and publishes its container.</p>
        </div>
        <div class="folder-stage">
          <svg class="folder-svg" viewBox="0 0 760 440" role="img" aria-label="A stack of project files inside a folder">
            <g fill="none" stroke="#eee" stroke-width="1.4">
              <path d="M85 110h190l22-28h105l24 28h250a12 12 0 0 1 12 12v205H73V122a12 12 0 0 1 12-12z"/>
              <path d="M73 145h500a12 12 0 0 1 12 12v12H73z"/>
              <path d="M73 185h500a12 12 0 0 1 12 12v12H73z"/>
              <path d="M73 225h500a12 12 0 0 1 12 12v12H73z"/>
              <path d="M73 265h500a12 12 0 0 1 12 12v12H73z"/>
              <path d="M73 305h500a12 12 0 0 1 12 12v12H73z"/>
              <path d="M50 340h660l-28 73H78z" fill="#080808"/>
              <path d="M50 340h660l-5 18H55z" fill="#171717"/>
            </g>
            <g fill="#f0f0ee" font-family="Arial, sans-serif" font-size="12" font-weight="600">
              <path d="M102 132h104l12 13H91z"/><text x="110" y="141" fill="#080808">index.js</text>
              <path d="M254 172h118l12 13H243z"/><text x="263" y="181" fill="#080808">package.json</text>
              <path d="M410 212h96l12 13H399z"/><text x="420" y="221" fill="#080808">Dockerfile</text>
              <path d="M157 252h110l12 13H146z"/><text x="166" y="261" fill="#080808">workflow.yml</text>
              <path d="M322 292h105l12 13H311z"/><text x="331" y="301" fill="#080808">README.md</text>
            </g>
            <g fill="#eee" font-family="monospace" font-size="10" opacity=".8">
              <text x="310" y="382" text-anchor="middle">DEVFLOW / PROJECT FILES</text>
              <text x="310" y="397" text-anchor="middle" opacity=".55">SOURCE  ·  BUILD  ·  CONTAINER</text>
            </g>
          </svg>
          <div class="folder-caption">Project archive / 05 core files</div>
        </div>
        <div class="file-list">
          <div class="file"><span>index.js</span><small>SERVER</small></div>
          <div class="file"><span>package.json</span><small>DEPENDENCIES</small></div>
          <div class="file"><span>Dockerfile</span><small>CONTAINER</small></div>
          <div class="file"><span>workflow.yml</span><small>AUTOMATION</small></div>
          <div class="file"><span>package-lock.json</span><small>LOCKFILE</small></div>
          <div class="file"><span>webpack.config.js</span><small>BUILD</small></div>
          <div class="file"><span>.dockerignore</span><small>DOCKER</small></div>
          <div class="file"><span>README.md</span><small>DOCS</small></div>
        </div>
      </section>

      <section class="section" id="pipeline">
        <div class="section-head">
          <div><div class="section-label">02 — The pipeline</div><h2>Push once.<br>Let it flow.</h2></div>
          <div class="live"><span class="live-dot"></span><span id="health-label">Checking live server</span></div>
        </div>
        <div class="pipeline">
          <article class="step"><div class="step-no">01 / SOURCE</div><h3>Push to GitHub</h3><p>A push to the master branch starts the configured GitHub Actions workflow.</p></article>
          <article class="step"><div class="step-no">02 / BUILD</div><h3>Build the app</h3><p>The workflow checks out the code, installs dependencies and builds the Docker image.</p></article>
          <article class="step"><div class="step-no">03 / PUBLISH</div><h3>Ship the image</h3><p>The resulting container image is published to Docker Hub for deployment.</p></article>
        </div>
      </section>

      <section class="section" id="stack">
        <div class="section-label">03 — The toolkit</div><h2>Simple tools.<br>Connected workflow.</h2>
        <div class="stack"><span class="tag">NODE.JS</span><span class="tag">EXPRESS</span><span class="tag">DOCKER</span><span class="tag">DOCKER HUB</span><span class="tag">GITHUB ACTIONS</span><span class="tag">DOCKER BUILDX</span></div>
      </section>
    </main>
    <footer><span>DEVFLOW © 2026</span><span>BUILT WITH NODE.JS & EXPRESS</span><a href="https://github.com/gargikathait/Automating-CI-CD-with-GitHub-Actions-and-Docker-for-a-Node.js-Express-App" target="_blank" rel="noreferrer">SOURCE CODE ↗</a></footer>
  </div>
  <script>
    // Reveal page sections gently as they enter the viewport.
    const revealItems = document.querySelectorAll('.section-head, .folder-stage, .file-list, .pipeline, #stack > h2, #stack > .stack')
    revealItems.forEach(item => item.classList.add('reveal'))
    if ('IntersectionObserver' in window) {
      const revealObserver = new IntersectionObserver(entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            revealObserver.unobserve(entry.target)
          }
        })
      }, { threshold: 0.12, rootMargin: '0px 0px -35px 0px' })
      revealItems.forEach(item => revealObserver.observe(item))
    } else {
      revealItems.forEach(item => item.classList.add('is-visible'))
    }

    const field = document.getElementById('pixel-field')
    const cols = window.matchMedia('(max-width:700px)').matches ? 38 : 64
    const rows = 22
    for (let y = 0; y < rows; y++) {
      for (let x = 0; x < cols; x++) {
        const wave = Math.sin(x * .22) * 4 + Math.cos(x * .075) * 2
        const center = rows / 2 + wave
        const distance = Math.abs(y - center)
        const edgeNoise = Math.sin(x * 1.7 + y * .9)
        const pixel = document.createElement('span')
        pixel.className = 'pixel' + (distance < 3.4 + edgeNoise * 1.3 ? ' on' : '')
        field.appendChild(pixel)
      }
    }
    async function checkHealth() {
      const label = document.getElementById('health-label')
      try {
        const response = await fetch('/health', { cache: 'no-store' })
        if (!response.ok) throw new Error('not healthy')
        label.textContent = 'Server operational'
      } catch (error) {
        label.textContent = 'Server status unavailable'
      }
    }
    checkHealth()
  </script>
</body>
</html>`)
})

app.listen(port, () => {
  console.log(`DevFlow listening on port \${port}`)
})
