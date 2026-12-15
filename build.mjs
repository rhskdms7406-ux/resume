import fs from 'node:fs/promises';
import {profile, work, projects, portfolio, expertise, education, certificates} from './resume.mjs';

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
const ext = 'target="_blank" rel="noopener noreferrer"';
const arr = v => [].concat(v || []);

const part = p => `<div class="part">${p.sub ? `<h5 class="part-sub">${esc(p.sub)}</h5>` : ''}${arr(p.text).map(t => `<p>${br(t)}</p>`).join('')}${p.list ? `<ul class="dash">${p.list.map(t => `<li>${esc(t)}</li>`).join('')}</ul>` : ''}</div>`;
const block = b => `<div class="block"><h4 class="block-label">${esc(b.label)}</h4>${b.parts.map(part).join('')}</div>`;
const entry = e => `<article class="entry"><header class="entry-head"><h3 class="entry-title">${esc(e.title)}</h3><p class="entry-period">${esc(e.period)}${e.current ? ` <span class="current">${esc(e.current)}</span>` : ''}</p></header>${e.sub ? `<p class="entry-sub">${esc(e.sub)}</p>` : ''}${e.note ? `<p class="entry-note">${esc(e.note)}</p>` : ''}${arr(e.blocks).map(block).join('')}</article>`;
const section = (id, label, body) => `<section class="section" id="${id}" aria-labelledby="${id}-title"><h2 class="section-title" id="${id}-title">${esc(label)}</h2><div class="section-body">${body}</div></section>`;
const chips = g => `<div class="group"><h3 class="group-title">${esc(g.label)}</h3><ul class="chips">${g.items.map(t => `<li${t === g.primary ? ' class="is-primary"' : ''}>${esc(t)}</li>`).join('')}</ul></div>`;

const top = `<header class="profile"><div class="profile-text"><h1 class="name">${esc(profile.name)}</h1><p class="role">${esc(profile.role)}</p><hr class="short-rule"><p class="contact"><a href="mailto:${profile.email}">${esc(profile.email)}</a> · <a href="tel:${profile.phone.replace(/-/g, '')}">${esc(profile.phone)}</a></p></div><img class="photo" src="/${profile.photo}" alt="${esc(profile.name)} 프로필 사진" width="160" height="160" decoding="async"></header>
<section class="summary" aria-label="소개"><p class="headline">${br(profile.headline)}</p>${profile.intro.map(t => `<p>${br(t)}</p>`).join('')}</section>`;

const body = [
  section('work', '업무 경험', work.map(entry).join('')),
  section('projects', '프로젝트', projects.map(entry).join('')),
  section('portfolio', '포트폴리오', `<div class="group"><h3 class="group-title">${esc(portfolio.label)}</h3><a class="file-link" href="${portfolio.href}" ${ext}><svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true" focusable="false"><path d="M6.5 9.5l3-3M7 4.6l1.1-1.1a2.6 2.6 0 013.7 3.7L10.7 8.3M9 11.4l-1.1 1.1a2.6 2.6 0 01-3.7-3.7L5.3 7.7" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/></svg>${esc(portfolio.text)}</a></div>`),
  section('expertise', '전문 분야', expertise.map(chips).join('')),
  section('education', '학력', education.map(entry).join('')),
  section('certificates', '수료 및 자격증', certificates.map(entry).join(''))
].join('');

const title = `${profile.name} · ${profile.role} 이력서`;
const desc = profile.headline.replace(/\n/g, ' ');
const based = html => html.replace(/(\s(?:src|href)=")\/(?!\/)/g, `$1${BASE}`);
const page = main => based(`<!doctype html><html lang="ko"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="color-scheme" content="dark"><title>${esc(title)}</title><meta name="description" content="${esc(desc)}"><meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(desc)}"><meta property="og:type" content="profile"><meta name="theme-color" content="#0f0f0f"><link rel="icon" href="/favicon.svg" type="image/svg+xml"><link rel="preload" href="/assets/PretendardVariable.woff2" as="font" type="font/woff2" crossorigin><link rel="stylesheet" href="/resume.css"><script src="/resume.js" defer></script></head><body><a class="skip" href="#main">본문으로 바로가기</a><main id="main" class="resume">${main}</main></body></html>`);

await fs.writeFile(new URL('index.html', out), page(top + body));
await fs.writeFile(new URL('404.html', out), page(`<section class="not-found"><p class="block-label">404</p><h1>페이지를 찾을 수 없어요.</h1><a class="file-link" href="/">이력서로 돌아가기</a></section>`));
await fs.writeFile(new URL('robots.txt', out), 'User-agent: *\nAllow: /\n');
console.log(`Built resume: 업무 경험 ${work.length} · 프로젝트 ${projects.length} → dist/`);
