import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import http from 'node:http';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { Marked } from 'marked';
import GithubSlugger from 'github-slugger';
import markedKatex from 'marked-katex-extension';

const tools = path.dirname(fileURLToPath(import.meta.url));
const wiki = await fs.realpath(process.argv[2] ?? '.');
const exporting = process.argv[3] === '--zip';
const port = Number(process.argv[3] ?? 8765);
const version = () => execFileSync('git', ['-C', wiki, 'branch', '--show-current'], { encoding: 'utf8' }).trim();
const escape = text => text.replace(/[&<>"']/g, char => (
  { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[char]
));
const slug = name => name.replaceAll(' ', '-');
const label = name => name.replaceAll('-', ' ');

function markdown(source) {
  const headings = new GithubSlugger();
  const renderer = new Marked({ gfm: true });
  renderer.use(markedKatex({ throwOnError: false, strict: 'ignore' }));
  renderer.use({
    renderer: {
      heading({ tokens, depth, text }) {
        const id = escape(headings.slug(text.replace(/<[^>]*>/g, '')));
        return `<h${depth} id="${id}">${this.parser.parseInline(tokens)}</h${depth}>\n`;
      },
    },
  });
  return renderer.parse(source);
}

async function files() {
  return (await fs.readdir(wiki, { withFileTypes: true }))
    .filter(entry => entry.isFile() && entry.name.endsWith('.md'))
    .map(entry => entry.name);
}

async function revision() {
  const images = await fs.readdir(path.join(wiki, 'images'), { recursive: true, withFileTypes: true });
  const names = [...(await files()).map(name => path.join(wiki, name)),
    ...images.filter(entry => entry.isFile()).map(entry => path.join(entry.parentPath, entry.name))];
  const entries = await Promise.all(names.sort().map(async file => {
    const stats = await fs.stat(file).catch(() => null);
    return [file, stats?.mtimeMs, stats?.size];
  }));
  return createHash('sha256').update(JSON.stringify(entries)).digest('hex');
}

const styles = `
  :root { color-scheme: light; }
  * { box-sizing: border-box; }
  body { margin: 0; background: #f6f8fa; color: #1f2328; font-family: system-ui, sans-serif; }
  header { background: #172a37; color: #fff; }
  .header-inner { max-width: 1296px; margin: auto; padding: 17px 28px; display: flex;
    align-items: baseline; justify-content: space-between; gap: 16px; }
  header a { color: inherit; text-decoration: none; font-weight: 660; font-size: 19px; }
  header a:hover { text-decoration: underline; }
  .preview { color: #c8dce9; font-size: 13px; }
  .preview code { font: inherit; }
  .shell { max-width: 1296px; margin: auto; padding: 28px; display: grid;
    grid-template-columns: minmax(0, 1fr) minmax(205px, 260px); gap: 24px; align-items: start; }
  main { min-width: 0; }
  article, aside, .footer { border: 1px solid #d1d9e0; border-radius: 8px; background: #fff; }
  .markdown-body { padding: clamp(18px, 4vw, 38px); overflow-wrap: break-word; }
  article > .page-title { margin-top: 0; }
  aside .markdown-body { padding: 16px; font-size: 14px; }
  .nav-title { font-size: 14px; margin: 0; padding: 13px 16px; border-bottom: 1px solid #d1d9e0; }
  .footer { margin-top: 18px; padding: 16px 22px; }
  .katex-display { overflow-x: auto; overflow-y: hidden; }
  .markdown-body input[type=checkbox] { margin-right: 6px; }
  .copy-block { position: relative; }
  .markdown-body .copy-block pre { padding-right: 42px; }
  .markdown-body .copy-command {
    background: #f6f8fa; border-radius: 6px; padding: 5px 31px 5px 6px;
  }
  .markdown-body .copy-command code { padding: 0; background: transparent; white-space: normal; overflow-wrap: anywhere; }
  .copy-block button {
    position: absolute; top: 4px; right: 4px; width: 27px; height: 27px;
    display: grid; place-items: center; border: 1px solid transparent;
    border-radius: 5px; color: #57606a; background: #f6f8fa; cursor: pointer;
    opacity: .75;
  }
  .copy-block:hover button, .copy-block button:focus-visible { opacity: 1; border-color: #d1d9e0; }
  .copy-icon { position: relative; width: 14px; height: 14px; }
  .copy-icon::before, .copy-icon::after {
    content: ''; position: absolute; width: 8px; height: 9px;
    border: 1px solid currentColor; border-radius: 1px;
  }
  .copy-icon::before { top: 0; left: 0; }
  .copy-icon::after { top: 3px; left: 3px; background: #f6f8fa; }
  .copy-state { position: absolute; right: 0; bottom: 100%; padding: 2px 6px;
    color: white; background: #24292f; border-radius: 4px; white-space: nowrap; }
  .copy-state:empty { display: none; }
  [id] { scroll-margin-top: 20px; }
  @media (max-width: 760px) {
    .shell { padding: 14px; grid-template-columns: minmax(0, 1fr); gap: 14px; }
    .header-inner { padding: 14px 18px; }
    aside { grid-row: 1; }
  }
`;
const liveClient = `
  {
    const commands = /\\/Python-Script-Examples(?:\\.html)?$/i.test(location.pathname)
      ? [...document.querySelectorAll('article td > code')].filter(code => code.textContent.startsWith('python '))
      : [];
    for (const code of [...document.querySelectorAll('article pre > code'), ...commands]) {
      const content = code.parentElement.tagName === 'PRE' ? code.parentElement : code;
      const block = document.createElement('div');
      block.className = content === code ? 'copy-block copy-command' : 'copy-block';
      content.replaceWith(block);
      const button = document.createElement('button');
      button.type = 'button';
      button.title = 'Copy code';
      button.setAttribute('aria-label', 'Copy code');
      const icon = document.createElement('span');
      icon.className = 'copy-icon';
      icon.setAttribute('aria-hidden', 'true');
      const state = document.createElement('span');
      state.className = 'copy-state';
      state.setAttribute('role', 'status');
      button.append(icon, state);
      let reset;
      button.addEventListener('click', async () => {
        clearTimeout(reset);
        try {
          if (navigator.clipboard) {
            await navigator.clipboard.writeText(code.textContent);
          } else {
            throw new Error('Clipboard API unavailable');
          }
          state.textContent = 'Copied';
        } catch {
          const field = document.createElement('textarea');
          field.value = code.textContent;
          field.style.position = 'fixed';
          field.style.opacity = '0';
          document.body.append(field);
          field.select();
          try {
            state.textContent = document.execCommand('copy') ? 'Copied' : 'Copy failed';
          } finally {
            field.remove();
            button.focus();
          }
        }
        reset = setTimeout(() => { state.textContent = ''; }, 1500);
      });
      block.append(content, button);
    }
  }
`;
const reloadClient = `
  const initial = document.documentElement.dataset.revision;
  setInterval(async () => {
    try {
      const response = await fetch('/__preview/revision', { cache: 'no-store' });
      if (response.ok && (await response.text()) !== initial) window.location.reload();
    } catch {}
  }, 1100);
`;

const mime = {
  '.png': 'image/png', '.gif': 'image/gif', '.svg': 'image/svg+xml',
  '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.webp': 'image/webp',
  '.csv': 'text/csv; charset=utf-8', '.json': 'application/json; charset=utf-8',
  '.yaml': 'text/plain; charset=utf-8', '.woff2': 'font/woff2', '.woff': 'font/woff',
  '.ttf': 'font/ttf',
};

const markdownCss = path.join(tools, 'node_modules/github-markdown-css/github-markdown-light.css');
const katexDir = path.join(tools, 'node_modules/katex/dist');

function respond(res, status, contentType, body) {
  res.writeHead(status, {
    'Content-Type': contentType,
    'Cache-Control': 'no-store',
    'X-Content-Type-Options': 'nosniff',
    'Content-Security-Policy': "default-src 'self'; img-src 'self' data: https:; style-src 'self' 'unsafe-inline'; object-src 'none'; base-uri 'none'; form-action 'none'",
  });
  res.end(body);
}

async function asset(res, base, requested) {
  const candidate = await fs.realpath(path.resolve(base, requested)).catch(() => null);
  if (!candidate?.startsWith(base + path.sep)) return respond(res, 404, 'text/plain', 'File not found');
  const type = mime[path.extname(candidate).toLowerCase()];
  const bytes = type ? await fs.readFile(candidate).catch(() => null) : null;
  if (!bytes) return respond(res, 404, 'text/plain', 'File not found');
  return respond(res, 200, type, bytes);
}

async function readPage(name) {
  return fs.readFile(path.join(wiki, name), 'utf8');
}

async function page(res, requestName) {
  const pages = await files();
  const lookup = requestName.replace(/\.md$/i, '').toLowerCase() || 'home';
  const file = pages.find(name => !name.startsWith('_') && slug(name.slice(0, -3)).toLowerCase() === lookup.replaceAll(' ', '-'));
  if (!file) return respond(res, 404, 'text/html; charset=utf-8', '<h1>Wiki page not found</h1><p><a href="/">Wiki home</a></p>');

  const title = escape(label(file.slice(0, -3)));
  const [content, sidebar, footer, fingerprint] = await Promise.all([
    readPage(file),
    pages.includes('_Sidebar.md') ? readPage('_Sidebar.md') : '',
    pages.includes('_Footer.md') ? readPage('_Footer.md') : '',
    exporting ? '' : revision(),
  ]);
  const branch = escape(version());
  const heading = /^(?:\s*<!--.*?-->)*\s*#\s+/s.test(content)
    ? '' : `<h1 class="page-title">${title}</h1>`;
  const renderedSidebar = sidebar ? markdown(sidebar) : '';
  const checklist = pages.includes('v0.3.0-Wiki-Update-Checklist.md')
    ? '<p><a href="/v0.3.0-Wiki-Update-Checklist">Release checklist</a></p>' : '';
  return respond(res, 200, 'text/html; charset=utf-8', `<!doctype html>
<html lang="en" data-revision="${fingerprint}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${title} | QUEL-QAL Wiki preview</title>
  <link rel="icon" href="/images/footer_images/QUEL_logo.png">
  <link rel="stylesheet" href="/__preview/markdown.css">
  <link rel="stylesheet" href="/__preview/katex.css">
  <link rel="stylesheet" href="/__preview/layout.css">
  <script src="/__preview/reload.js" defer></script>
</head>
<body>
  <header><div class="header-inner">
    <a href="/">QUEL-QAL Wiki</a><span class="preview">${exporting ? 'Offline snapshot' : 'Live preview'} · <code>${branch}</code></span>
  </div></header>
  <div class="shell">
    <main id="content">
      <article class="markdown-body">${heading}${markdown(content)}</article>
      ${footer ? `<footer class="markdown-body footer">${markdown(footer)}</footer>` : ''}
    </main>
    <aside aria-label="Wiki pages">
      <h2 class="nav-title">Wiki pages</h2>
      <nav class="markdown-body">${renderedSidebar}${checklist}</nav>
    </aside>
  </div>
</body>
</html>`);
}

const server = http.createServer(async (req, res) => {
  try {
    if (req.method !== 'GET') return respond(res, 405, 'text/plain', 'Method not allowed');
    const pathname = decodeURIComponent(new URL(req.url, 'http://127.0.0.1').pathname);
    switch (pathname) {
      case '/__preview/revision': return respond(res, 200, 'text/plain', await revision());
      case '/__preview/layout.css': return respond(res, 200, 'text/css', styles);
      case '/__preview/markdown.css': return respond(res, 200, 'text/css', await fs.readFile(markdownCss));
      case '/__preview/katex.css': return respond(res, 200, 'text/css', await fs.readFile(path.join(katexDir, 'katex.min.css')));
      case '/__preview/reload.js': return respond(res, 200, 'text/javascript', liveClient + reloadClient);
      default:
        if (pathname.startsWith('/__preview/fonts/')) return await asset(res, path.join(katexDir, 'fonts'), pathname.slice('/__preview/fonts/'.length));
        if (pathname.startsWith('/images/')) return await asset(res, path.join(wiki, 'images'), pathname.slice('/images/'.length));
        if (/^\/[^/]*$/.test(pathname)) return await page(res, pathname.slice(1));
        return respond(res, 404, 'text/plain', 'Page not found');
    }
  } catch (error) {
    console.error(error);
    return respond(res, 500, 'text/plain', 'The preview could not render this page. See the server log.');
  }
});

async function exportZip() {
  const pages = (await files()).filter(name => !name.startsWith('_'));
  const routes = new Map(pages.map(name => {
    const route = slug(name.slice(0, -3));
    return [route.toLowerCase(), route.toLowerCase() === 'home' ? 'index.html' : route + '.html'];
  }));
  const commit = execFileSync('git', ['-C', wiki, 'rev-parse', '--short', 'HEAD'], { encoding: 'utf8' }).trim();
  const output = path.resolve(process.argv[4] ?? path.join(os.tmpdir(), `quel-qal-wiki-${commit}.zip`));
  const temp = await fs.mkdtemp(path.join(os.tmpdir(), 'quel-qal-export-'));
  try {
    const assets = path.join(temp, '__preview');
    await fs.mkdir(assets);
    await Promise.all([
      fs.copyFile(markdownCss, path.join(assets, 'markdown.css')),
      fs.copyFile(path.join(katexDir, 'katex.min.css'), path.join(assets, 'katex.css')),
      fs.cp(path.join(katexDir, 'fonts'), path.join(assets, 'fonts'), { recursive: true }),
      fs.cp(path.join(wiki, 'images'), path.join(temp, 'images'), { recursive: true,
        filter: file => !path.basename(file).startsWith('.') }),
      fs.writeFile(path.join(assets, 'layout.css'), styles),
      fs.writeFile(path.join(assets, 'reload.js'), liveClient),
    ]);
    for (const name of pages) {
      const route = slug(name.slice(0, -3));
      let html;
      await page({ writeHead() {}, end(body) { html = body; } }, route);
      html = html.replace(/(\b(?:href|src)=")([^"]*)"/g, (original, attr, value) => {
        if (/^(?:[a-z][a-z0-9+.-]*:|\/\/|#)/i.test(value)) return original;
        const [url, fragment] = value.split('#');
        const local = decodeURIComponent(url).replace(/^\.?\//, '');
        let target = local;
        if (!local) target = 'index.html';
        else if (!local.includes('/')) {
          const key = slug(local.replace(/\.md$/i, '')).toLowerCase();
          target = routes.get(key);
          if (!target) throw new Error(`Unknown wiki page in ${name}: ${value}`);
        }
        return attr + target + (fragment === undefined ? '' : '#' + fragment) + '"';
      });
      await fs.writeFile(path.join(temp, routes.get(route.toLowerCase())), html);
    }
    const archive = path.join(temp, 'snapshot.zip');
    execFileSync('zip', ['-q', '-r', archive, '.'], { cwd: temp, stdio: 'inherit' });
    await fs.copyFile(archive, output);
    console.log(output);
  } finally {
    await fs.rm(temp, { recursive: true, force: true });
  }
}

if (exporting) await exportZip();
else server.listen(port, '127.0.0.1', () => {
  console.log(`QUEL-QAL wiki preview (${version()}): http://127.0.0.1:${port}/`);
});
