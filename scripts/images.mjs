/* Gera as versões menores das imagens (miniaturas e foto), só quando o original muda.
   Original em public/img/projects/x.webp (1440×900) → x-sm.webp (720×450), usado nas miniaturas e no srcset.
   Foto public/img/leticia.webp (640) → leticia-320.webp, usada no topo. */
import { readdir, stat } from 'node:fs/promises';
import sharp from 'sharp';

const jobs = [{ src: 'public/img/leticia.webp', out: 'public/img/leticia-320.webp', w: 320, h: 320 }];
const dir = 'public/img/projects/';
for (const f of await readdir(dir)) {
  if (f.endsWith('.webp') && !f.endsWith('-sm.webp')) jobs.push({ src: dir + f, out: dir + f.replace(/\.webp$/, '-sm.webp'), w: 720, h: 450 });
}

const mtime = (p) => stat(p).then((s) => s.mtimeMs, () => 0);
let made = 0;
for (const j of jobs) {
  if ((await mtime(j.out)) >= (await mtime(j.src))) continue;
  await sharp(j.src).resize(j.w, j.h, { fit: 'cover' }).webp({ quality: 80, effort: 6 }).toFile(j.out);
  made++;
}
console.log(`Imagens menores: ${made} gerada(s), ${jobs.length - made} já em dia.`);
