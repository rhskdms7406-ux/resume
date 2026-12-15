import fs from 'node:fs/promises';
import {PORTFOLIO, profile, career, education, ai, skills} from './resume.mjs';

// 배포 위치: GitHub Pages는 /resume/ 아래에서 열려요 (BASE_PATH=/resume/). 기본값은 /
const BASE = (process.env.BASE_PATH || '/').replace(/\/?$/, '/');
const out = new URL('./dist/', import.meta.url);
await fs.rm(out, {recursive: true, force: true});
await fs.mkdir(out, {recursive: true});
await fs.cp(new URL('./assets/', import.meta.url), new URL('./assets/', out), {recursive: true});
for (const name of ['resume.js', 'favicon.svg']) await fs.copyFile(new URL(name, import.meta.url), new URL(name, out));
for (const name of ['portfolio.css', 'resume.css']) {
  const css = await fs.readFile(new URL(name, import.meta.url), 'utf8');
  await fs.writeFile(new URL(name, out), css.replace(/url\((['"]?)\/(?!\/)/g, `url($1${BASE}`));
}
const based = html => html.replace(/(\s(?:src|href)=")\/(?!\/)/g, `$1${BASE}`);

const esc = s => String(s).replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));
const br = s => esc(s).replace(/\n/g, '<br>');

// 경력 기간: 시작 월 포함, 빌드 시점(한국 시간) 기준
const now = new Date(Date.now() + 9 * 3600e3);
const months = (start, end) => {
  const [sy, sm] = start.split('-').map(Number);
  const [ey, em] = end ? end.split('-').map(Number) : [now.getUTCFullYear(), now.getUTCMonth() + 1];
  return (ey - sy) * 12 + (em - sm) + 1;
};
const span = m => [Math.floor(m / 12) && `${Math.floor(m / 12)}년`, m % 12 && `${m % 12}개월`].filter(Boolean).join(' ');
const ym = s => s.replace('-', '.');
const totalMonths = career.reduce((a, c) => a + months(c.start, c.end), 0);

const work = id => `${PORTFOLIO}/work/${id}`;
const ext = 'target="_blank" rel="noopener noreferrer"';
const arrow = '<svg class="ext-icon" viewBox="0 0 16 16" width="12" height="12" aria-hidden="true" focusable="false"><path d="M5 11l6-6M6 5h5v5" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>';

const header = `<a class="skip" href="#main">본문으로 바로가기</a><header class="site-header"><div class="header-inner"><a class="resume-mark" href="#top" aria-label="맨 위로">${esc(profile.name)}<span>Resume</span></a><nav aria-label="주 메뉴" class="site-nav"><a href="#about" data-section="about">소개</a><a href="#career" data-section="career">경력</a><a href="#education" data-section="education">학력</a><a href="${PORTFOLIO}" ${ext}>포트폴리오</a></nav><button type="button" class="print-button" data-print>PDF 저장</button></div></header>`;

const hero = `<section class="hero resume-hero" aria-labelledby="hero-title"><div class="cover-art" aria-hidden="true"><img class="hero-flower" src="/assets/hero-orchid.webp" alt="" width="755" height="1599" decoding="async"><div class="cover-layer layer-one"></div><div class="cover-layer layer-two"></div><img class="hero-wordmark" src="/assets/thebetter.svg" alt="" width="966" height="219"></div><div class="wrap hero-inner"><h1 id="hero-title" class="sr-only">UI 디자이너 고나은 이력서</h1><dl class="hero-facts"><div><dt>Role</dt><dd><strong>UI<br>Designer</strong><span>${esc(profile.company)}</span></dd></div><div><dt>Since</dt><dd><strong>${profile.careerStart.slice(0, 4)}</strong><span>경력 ${span(totalMonths)}</span></dd></div><div><dt>Next</dt><dd><strong>${br(profile.next)}</strong></dd></div></dl></div></section>`;

const section = (id, label, side, body) => `<section class="story-section resume-section wrap reveal" id="${id}" aria-labelledby="${id}-title"><div class="story-side"><h2 id="${id}-title" class="story-label">${label}</h2>${side || ''}</div><div class="story-body about-essay resume-body">${body}</div></section>`;

const about = section('about', 'About me',
  `<p class="story-name">${esc(profile.name)}</p><p class="resume-en">${esc(profile.englishName)} · ${esc(profile.role)}</p>`,
  `<article class="essay-item"><p class="essay-no">Intro</p><h3 class="essay-title">${esc(profile.intro)}</h3><p class="resume-lede">${esc(profile.statement)}</p><p class="resume-sub">아래 분야의 경험이 있어요.</p><ul class="skills about-skills resume-chips">${profile.experienceAreas.map(s => `<li>${esc(s)}</li>`).join('')}</ul></article>`);

const project = (p, i) => `<article class="resume-project${p.findings ? ' is-featured' : ''}"><div class="rp-main"><div class="rp-head"><p class="essay-no">${String(i + 1).padStart(2, '0')} · ${esc(p.name)}</p><span class="rp-date">${esc(p.duration)}</span></div><h4 class="rp-title">${esc(p.title)}<span class="gal-badge">${esc(p.metric)}</span></h4>${p.summary ? p.summary.map(t => `<p class="rp-text">${esc(t)}</p>`).join('') : ''}${p.findings ? `<ul class="rp-list">${p.findings.map(t => `<li>${esc(t)}</li>`).join('')}</ul>` : ''}${p.results ? `<dl class="rp-results">${p.results.map(([n, l]) => `<div><dt>${esc(l)}</dt><dd>${esc(n)}</dd></div>`).join('')}</dl>` : ''}${p.skills ? `<p class="rp-skills"><span>관련기술</span>${p.skills.map(esc).join(', ')}</p>` : ''}<a class="rp-link" href="${work(p.id)}" ${ext}>포트폴리오에서 자세히 보기${arrow}</a></div><a class="rp-thumb" href="${work(p.id)}" ${ext} tabindex="-1" aria-hidden="true"><img src="/assets/thumbs/${p.id}.webp" alt="" width="1200" height="1200" loading="lazy" decoding="async"></a></article>`;

const careerHtml = section('career', 'Experience',
  `<p class="story-name">경력 ${span(totalMonths)}</p>`,
  career.map(c => `<article class="essay-item company"><p class="essay-no">${ym(c.start)} – ${c.end ? ym(c.end) : '재직중'} · ${span(months(c.start, c.end))}</p><h3 class="essay-title">${esc(c.company)}<span>${esc(c.type)} · ${esc(c.title)} · ${esc(c.grade)}</span></h3><div class="resume-projects">${c.projects.map(project).join('')}</div></article>`).join(''));

const educationHtml = section('education', 'Education', '',
  education.map(e => `<article class="resume-row"><div><h3>${esc(e.school)}</h3><p>${esc([e.major, e.degree].filter(Boolean).join(' · '))}</p></div><div class="resume-row-meta"><span class="gal-badge is-quiet">${esc(e.status)}</span><span>${esc(e.level)}</span></div></article>`).join(''));

const aiHtml = section('ai', 'AI 활용 경험', '',
  ai.map(a => `<article class="resume-row"><div><h3>${esc(a.text)}</h3></div><div class="resume-row-meta"><a class="rp-link" href="${work(a.id)}" ${ext}>보기${arrow}</a></div></article>`).join(''));

const skillsHtml = section('skills', 'Skills', '',
  `<ul class="skills about-skills resume-chips resume-chips-lg">${skills.map(s => `<li>${esc(s)}</li>`).join('')}</ul>`);

const linksHtml = section('links', 'Links', '',
  `<article class="resume-row"><div><h3>portfolio</h3><p>${esc(profile.name)}</p></div><div class="resume-row-meta"><a class="rp-link" href="${PORTFOLIO}" ${ext}>${PORTFOLIO.replace('https://', '')}${arrow}</a></div></article>`);

const footer = `<footer id="contact" class="contact"><div class="wrap"><div class="contact-grid"><div class="contact-main"><p class="eyebrow">LET’S MAKE THINGS BETTER</p><h2>더 나은 경험을 만드는 일,<br>함께 이야기해요.</h2><div class="contact-bottom"><a class="email-link" href="mailto:${profile.email}">${profile.email}</a><button class="copy-email text-button" data-email="${profile.email}">이메일 복사</button></div><a class="phone-link" href="tel:${profile.phone.replace(/-/g, '')}">${profile.phone}</a></div></div><div class="footer-meta"><span>© ${now.getUTCFullYear()} ${profile.name}</span><a href="${PORTFOLIO}" ${ext}>Portfolio</a></div></div></footer>`;

const title = `${profile.name} · 이력서`;
const desc = `${profile.intro} ${profile.statement}.`;
const html = `<!doctype html><html lang="ko" data-theme="dark"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="color-scheme" content="dark"><title>${esc(title)}</title><meta name="description" content="${esc(desc)}"><meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(desc)}"><meta property="og:type" content="profile"><meta name="theme-color" content="#0f0f0f"><link rel="icon" href="/favicon.svg" type="image/svg+xml"><link rel="preload" href="/assets/PretendardVariable.woff2" as="font" type="font/woff2" crossorigin><link rel="stylesheet" href="/portfolio.css"><link rel="stylesheet" href="/resume.css"><script src="/resume.js" defer></script></head><body id="top">${header}<main id="main" class="home resume">${hero}${about}${careerHtml}${educationHtml}${aiHtml}${skillsHtml}${linksHtml}</main>${footer}<div id="status" role="status" class="status" hidden></div></body></html>`;

await fs.writeFile(new URL('index.html', out), based(html));
await fs.writeFile(new URL('404.html', out), based(html).replace(/<main[\s\S]*<\/main>/, `<main class="wrap not-found" id="main"><p class="eyebrow">404</p><h1>길을 조금 벗어났네요.</h1><p>이력서는 홈에서 볼 수 있어요.</p><a class="button primary" href="${BASE}">홈으로 돌아가기</a></main>`));
await fs.writeFile(new URL('robots.txt', out), 'User-agent: *\nAllow: /\n');
console.log(`Built resume (경력 ${span(totalMonths)}) in dist/`);
