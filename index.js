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
  <meta name="theme-color" content="#101512" />
  <meta name="description" content="A Node.js and Express application built and packaged with Docker using GitHub Actions." />
  <title>ShipIt — CI/CD Demo</title>
  <style>
    :root {
      color-scheme: dark;
      --bg: #101512;
      --panel: #171f1a;
      --panel-2: #1d2821;
      --text: #f2f5ef;
      --muted: #a2afa5;
      --line: rgba(220, 237, 222, .12);
      --green: #a6e3b5;
      --green-dark: #1c3826;
    }
    * { box-sizing: border-box; }
    html { scroll-behavior: smooth; }
    body {
      margin: 0;
      min-height: 100vh;
      background:
        radial-gradient(ellipse at 80% 0%, rgba(85, 143, 99, .16), transparent 36rem),
        var(--bg);
      color: var(--text);
      font-family: Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
      line-height: 1.6;
    }
    a { color: inherit; text-decoration: none; }
    .wrap { width: min(1080px, calc(100% - 40px)); margin: 0 auto; }
    header { height: 76px; display: flex; align-items: center; justify-content: space-between; border-bottom: 1px solid var(--line); }
    .brand { display: flex; align-items: center; gap: 11px; font-weight: 700; letter-spacing: -.03em; }
    .brand-mark { width: 34px; height: 34px; display: grid; place-items: center; border-radius: 10px; background: var(--green); color: #102016; font-size: 19px; font-weight: 900; }
    .nav { display: flex; align-items: center; gap: 22px; color: var(--muted); font-size: 13px; }
    .nav a:hover, .text-link:hover { color: var(--green); }
    .hero { padding: 88px 0 68px; display: grid; grid-template-columns: 1.15fr .85fr; gap: 52px; align-items: center; }
    .eyebrow { display: inline-flex; gap: 9px; align-items: center; color: var(--green); font-size: 11px; font-weight: 700; letter-spacing: .14em; text-transform: uppercase; }
    .eyebrow:before { content: ""; width: 22px; height: 1px; background: var(--green); }
    h1 { margin: 19px 0 18px; max-width: 620px; font-size: clamp(42px, 6vw, 68px); line-height: 1.04; letter-spacing: -.065em; }
    h1 span { color: var(--green); }
    .lead { max-width: 530px; margin: 0; color: var(--muted); font-size: 16px; }
    .actions { display: flex; gap: 12px; flex-wrap: wrap; margin-top: 30px; }
    .btn { display: inline-flex; align-items: center; justify-content: center; gap: 9px; min-height: 44px; padding: 0 17px; border: 1px solid var(--line); border-radius: 8px; font-size: 13px; font-weight: 650; transition: transform .2s, border-color .2s; }
    .btn:hover { transform: translateY(-2px); border-color: rgba(166, 227, 181, .6); }
    .btn.primary { background: var(--green); color: #102016; border-color: var(--green); }
    .terminal { overflow: hidden; border: 1px solid var(--line); border-radius: 14px; background: rgba(23, 31, 26, .88); box-shadow: 0 24px 70px rgba(0,0,0,.24); }
    .terminal-top { height: 45px; padding: 0 15px; display: flex; align-items: center; gap: 7px; border-bottom: 1px solid var(--line); color: var(--muted); font-size: 11px; }
    .dot { width: 8px; height: 8px; border-radius: 50%; background: #6c7b70; }
    .terminal-title { margin-left: 7px; }
    .terminal-body { padding: 22px; font: 12px/2.1 ui-monospace, SFMono-Regular, Menlo, monospace; color: #c5d2c8; }
    .prompt { color: var(--green); }
    .comment { color: #78877c; }
    .status-card { display: flex; align-items: center; justify-content: space-between; gap: 16px; margin-top: 17px; padding: 17px 19px; background: var(--green-dark); border: 1px solid rgba(166, 227, 181, .2); border-radius: 10px; }
    .status-left { display: flex; align-items: center; gap: 12px; }
    .status-icon { width: 34px; height: 34px; display: grid; place-items: center; border-radius: 50%; background: rgba(166, 227, 181, .15); color: var(--green); }
    .status-label { font-size: 13px; font-weight: 700; }
    .status-sub { color: #a8c3ad; font-size: 11px; }
    .status-pill { color: var(--green); font-size: 11px; font-weight: 700; white-space: nowrap; }
    .section { padding: 30px 0 76px; }
    .section-head { display: flex; justify-content: space-between; align-items: end; gap: 20px; margin-bottom: 22px; }
    .kicker { color: var(--green); font-size: 10px; font-weight: 700; letter-spacing: .15em; text-transform: uppercase; }
    h2 { margin: 6px 0 0; font-size: 25px; letter-spacing: -.04em; }
    .section-note { color: var(--muted); font-size: 12px; }
    .grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 14px; }
    .card { min-height: 155px; padding: 21px; background: var(--panel); border: 1px solid var(--line); border-radius: 11px; }
    .card-number { color: var(--green); font: 12px ui-monospace, monospace; }
    .card h3 { margin: 15px 0 6px; font-size: 15px; }
    .card p { margin: 0; color: var(--muted); font-size: 12px; }
    .stack { display: flex; flex-wrap: wrap; gap: 9px; margin-top: 18px; }
    .tag { padding: 7px 11px; color: #c9d5cc; background: var(--panel-2); border: 1px solid var(--line); border-radius: 6px; font-size: 11px; }
    footer { padding: 22px 0 30px; display: flex; justify-content: space-between; gap: 18px; border-top: 1px solid var(--line); color: var(--muted); font-size: 11px; }
    .text-link { color: var(--text); }
    @media (max-width: 760px) {
      .hero { grid-template-columns: 1fr; gap: 34px; padding: 64px 0 50px; }
      .grid { grid-template-columns: 1fr; }
      .section-head { align-items: start; flex-direction: column; }
    }
    @media (max-width: 480px) {
      .wrap { width: min(100% - 30px, 1080px); }
      header { height: 65px; }
      .nav { gap: 13px; font-size: 11px; }
      .nav a:last-child { display: none; }
      h1 { font-size: 44px; }
      .status-card { align-items: flex-start; flex-direction: column; }
      footer { flex-direction: column; }
    }
  </style>
</head>
<body>
  <div class="wrap">
    <header>
      <a class="brand" href="/" aria-label="ShipIt home">
        <span class="brand-mark">S</span>
        <span>shipit<span style="color:var(--green)">.</span></span>
      </a>
      <nav class="nav" aria-label="Main navigation">
        <a href="#pipeline">Pipeline</a>
        <a href="#stack">Tech stack</a>
        <a href="https://github.com/gargikathait/Automating-CI-CD-with-GitHub-Actions-and-Docker-for-a-Node.js-Express-App" target="_blank" rel="noreferrer">GitHub ↗</a>
      </nav>
    </header>

    <main>
      <section class="hero">
        <div>
          <div class="eyebrow">A simple CI/CD project</div>
          <h1>From code<br />to <span>container.</span></h1>
          <p class="lead">A Node.js and Express application with an automated workflow that builds the project and publishes a Docker image using GitHub Actions.</p>
          <div class="actions">
            <a class="btn primary" href="https://github.com/gargikathait/Automating-CI-CD-with-GitHub-Actions-and-Docker-for-a-Node.js-Express-App" target="_blank" rel="noreferrer">View source code <span>↗</span></a>
            <a class="btn" href="https://hub.docker.com/r/gargikathait/cicd-test1" target="_blank" rel="noreferrer">Docker image <span>↗</span></a>
          </div>
        </div>

        <div>
          <div class="terminal" aria-label="Example CI/CD workflow">
            <div class="terminal-top"><span class="dot"></span><span class="dot"></span><span class="dot"></span><span class="terminal-title">workflow.yml</span></div>
            <div class="terminal-body">
              <div><span class="comment"># Automated build &amp; image publishing</span></div>
              <div><span class="prompt">$</span> git push origin master</div>
              <div><span class="prompt">✓</span> Checkout repository</div>
              <div><span class="prompt">✓</span> Set up Node.js</div>
              <div><span class="prompt">✓</span> Install &amp; build</div>
              <div><span class="prompt">✓</span> Build Docker image</div>
              <div><span class="prompt">✓</span> Push image to Docker Hub</div>
              <div style="margin-top:8px;color:var(--green)">Workflow steps configured ✓</div>
            </div>
          </div>
          <div class="status-card">
            <div class="status-left">
              <div class="status-icon" id="health-icon">↗</div>
              <div><div class="status-label" id="health-title">Checking application…</div><div class="status-sub" id="health-detail">Requesting /health</div></div>
            </div>
            <div class="status-pill" id="health-pill">CHECKING</div>
          </div>
        </div>
      </section>

      <section class="section" id="pipeline">
        <div class="section-head">
          <div><div class="kicker">How it works</div><h2>One push. A repeatable workflow.</h2></div>
          <div class="section-note">Automated with GitHub Actions</div>
        </div>
        <div class="grid">
          <article class="card"><div class="card-number">01 / SOURCE</div><h3>Push to GitHub</h3><p>A push to the master branch starts the configured workflow.</p></article>
          <article class="card"><div class="card-number">02 / BUILD</div><h3>Build the application</h3><p>GitHub Actions checks out the code, sets up Node.js, installs dependencies and runs the build.</p></article>
          <article class="card"><div class="card-number">03 / PACKAGE</div><h3>Publish Docker image</h3><p>Docker Buildx builds the container image and publishes it to Docker Hub.</p></article>
        </div>
      </section>

      <section class="section" id="stack" style="padding-top:0">
        <div class="kicker">Built with</div>
        <h2>The tools behind the workflow.</h2>
        <div class="stack">
          <span class="tag">Node.js</span><span class="tag">Express.js</span><span class="tag">Docker</span><span class="tag">Docker Hub</span><span class="tag">GitHub Actions</span><span class="tag">Docker Buildx</span>
        </div>
      </section>
    </main>

    <footer>
      <span>ShipIt · CI/CD demonstration project</span>
      <span>Built with Node.js &amp; Express · <a class="text-link" href="https://github.com/gargikathait" target="_blank" rel="noreferrer">GitHub profile ↗</a></span>
    </footer>
  </div>
  <script>
    async function checkHealth() {
      const title = document.getElementById('health-title')
      const detail = document.getElementById('health-detail')
      const pill = document.getElementById('health-pill')
      const icon = document.getElementById('health-icon')
      try {
        const response = await fetch('/health', { cache: 'no-store' })
        if (!response.ok) throw new Error('Health check returned ' + response.status)
        const data = await response.json()
        title.textContent = 'Application is online'
        detail.textContent = 'Health endpoint responded successfully'
        pill.textContent = 'OPERATIONAL'
        icon.textContent = '✓'
      } catch (error) {
        title.textContent = 'Health check unavailable'
        detail.textContent = 'The application did not return a healthy response'
        pill.textContent = 'CHECK FAILED'
        icon.textContent = '!'
      }
    }
    checkHealth()
  </script>
</body>
</html>`)
})

app.listen(port, () => {
  console.log(`Application listening on port ${port}`)
})
