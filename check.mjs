// 빌드 결과 점검: 필수 파일, 깨진 내부 경로, 잘못된 포트폴리오 주소
import fs from 'node:fs/promises';
const dist = new URL('./dist/', import.meta.url);
const html = await fs.readFile(new URL('index.html', dist), 'utf8');
const errors = [];
const BASE = (process.env.BASE_PATH || '/').replace(/\/?$/, '/');
const local = ref => ref.startsWith(BASE) ? '/' + ref.slice(BASE.length) : null;
for (const f of ['index.html', '404.html', 'portfolio.css', 'resume.css', 'resume.js', 'favicon.svg']) {
  try { await fs.access(new URL(f, dist)); } catch { errors.push(`없는 파일: ${f}`); }
}
const css = (await fs.readFile(new URL('portfolio.css', dist), 'utf8')) + (await fs.readFile(new URL('resume.css', dist), 'utf8'));
for (const ref of new Set([...html.matchAll(/(?:src|href)="(\/[^"#?]+)"/g), ...css.matchAll(/url\('(\/[^')]+)'\)/g)].map(m => m[1]))) {
  const p = local(ref);
  if (p === null) { errors.push(`BASE_PATH(${BASE}) 밖의 경로: ${ref}`); continue; }
  if (p === '/') continue;
  try { await fs.access(new URL('.' + p, dist)); } catch { errors.push(`깨진 경로: ${ref}`); }
}
if (html.includes('naeun.vercel.app')) errors.push('naeun.vercel.app 은 다른 사람의 포트폴리오예요. naeun13.vercel.app 을 쓰세요.');
for (const id of ['about', 'career', 'education', 'ai', 'skills', 'links']) if (!html.includes(`id="${id}"`)) errors.push(`섹션 없음: ${id}`);
if (errors.length) { console.error(errors.join('\n')); process.exit(1); }
console.log('OK: 모든 점검 통과');
