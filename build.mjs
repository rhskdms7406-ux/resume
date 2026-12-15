import fs from 'node:fs/promises';
import {profile, tools, career, skills, certificates, education} from './resume.mjs';

// 배포 위치: GitHub Pages는 /resume/ 아래에서 열려요 (BASE_PATH=/resume/). 기본값은 /
const BASE = (process.env.BASE_PATH || '/').replace(/\/?$/, '/');
const out = new URL('./dist/', import.meta.url);
await fs.rm(out, {recursive: true, force: true});
await fs.mkdir(out, {recursive: true});
await fs.cp(new URL('./assets/', import.meta.url), new URL('./assets/', out), {recursive: true});
for (const name of ['resume.js', 'favicon.svg']) await fs.copyFile(new URL(name, import.meta.url), new URL(name, out));
{
  const css = await fs.readFile(new URL('resume.css', import.meta.url), 'utf8');
  await fs.writeFile(new URL('resume.css', out), css.replace(/url\((['"]?)\/(?!\/)/g, `url($1${BASE}`));
}

const esc = s => String(s).replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));
const br = s => esc(s).replace(/\n/g, '<br>');
const arr = v => [].concat(v || []);

const head = (title, period, tag = 'h3', cls = '') => `<header class="row-head${cls}"><${tag} class="row-title">${esc(title)}</${tag}>${period ? `<p class="row-period">${esc(period)}</p>` : ''}</header>`;
const bullets = list => `<ul class="bullets">${list.map(t => `<li>${br(t)}</li>`).join('')}</ul>`;
const item = (it, i, numbered) => `<div class="item"><h5 class="item-title">${numbered ? `<span class="num" aria-hidden="true">${i + 1}</span>` : ''}${esc(it.title)}</h5>${bullets(it.bullets)}</div>`;
const project = p => `<article class="project"><p class="eyebrow">프로젝트</p>${head(p.title, p.period, 'h4')}${p.desc ? `<p class="row-sub">${esc(p.desc)}</p>` : ''}<div class="items">${p.items.map((it, i) => item(it, i, p.numbered)).join('')}</div></article>`;
const company = c => `<article class="company">${head(c.company, c.period)}<p class="row-sub">${esc(c.sub)}</p>${c.projects.map(project).join('')}</article>`;
const simple = e => `<article class="simple">${head(e.title, e.period)}${e.sub ? `<p class="row-sub">${esc(e.sub)}</p>` : ''}</article>`;
const skill = s => `<article class="simple">${head(s.title)}<p class="row-sub">${esc(s.desc)}</p>${bullets(s.bullets)}</article>`;
const section = (id, label, body) => `<section class="section" id="${id}" aria-labelledby="${id}-title"><h2 class="section-title" id="${id}-title">${esc(label)}</h2><div class="section-body">${body}</div></section>`;

const top = `<header class="profile"><h1 class="name">${esc(profile.name)}</h1><p class="contact"><a href="mailto:${profile.email}">${esc(profile.email)}</a></p><ul class="tags">${profile.tags.map(t => `<li>${esc(t)}</li>`).join('')}</ul><p class="intro">${br(profile.intro)}</p></header>`;

const body = [
  section('tools', '기술', tools.map(t => `<article class="simple">${head(t.title)}<p class="row-sub">${esc(t.text)}</p></article>`).join('')),
  section('career', '경력', career.map(company).join('')),
  section('skills', '스킬', skills.map(skill).join('')),
  section('certificates', '자격', certificates.map(simple).join('')),
  section('education', '학력', education.map(simple).join(''))
].join('');

const title = `${profile.name} · 이력서`;
const desc = profile.intro;
const based = html => html.replace(/(\s(?:src|href)=")\/(?!\/)/g, `$1${BASE}`);
const page = main => based(`<!doctype html><html lang="ko"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="color-scheme" content="dark"><title>${esc(title)}</title><meta name="description" content="${esc(desc)}"><meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(desc)}"><meta property="og:type" content="profile"><meta name="theme-color" content="#0f0f0f"><link rel="icon" href="/favicon.svg" type="image/svg+xml"><link rel="preload" href="/assets/PretendardVariable.woff2" as="font" type="font/woff2" crossorigin><link rel="stylesheet" href="/resume.css"><script src="/resume.js" defer></script></head><body><a class="skip" href="#main">본문으로 바로가기</a><main id="main" class="resume">${main}</main></body></html>`);

await fs.writeFile(new URL('index.html', out), page(top + body));
await fs.writeFile(new URL('404.html', out), page(`<section class="not-found"><p class="eyebrow">404</p><h1>페이지를 찾을 수 없어요.</h1><a class="text-link" href="/">이력서로 돌아가기</a></section>`));
await fs.writeFile(new URL('robots.txt', out), 'User-agent: *\nAllow: /\n');
console.log(`Built resume: 경력 ${career.length} · 스킬 ${skills.length} → dist/`);
