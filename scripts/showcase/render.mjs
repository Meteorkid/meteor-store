// pnpm exec node scripts/showcase/render.mjs /唯一输出目录 [产品 ID ...]
// 仅生成示意场景。真实游戏、流体和骨骼旋转来自应用录制，另见 README。
import { chromium } from '@playwright/test';
import { spawn } from 'node:child_process';
import { once } from 'node:events';
import { mkdir, readFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import sharp from 'sharp';

const [dir, ...filter] = process.argv.slice(2);
if (!dir) throw new Error('请指定新的临时输出路径');
const frames = {
  xisland: 2.2, xnook: 2.4, statux: 4, omnicrawl: 3.2, tollow: 2.8, 'ex-memory': 3.8,
  'cursor-source-analyzer': 2, 'ui-design-system': 1.7, duocast: 2.1, maclike: 3.4,
  'selection-translator': 3.4, 'chakra-visualizer': 2.5, 'wechat-bridge': 2.3,
  'muse-wechat-bridge': 2.2, 'claude-phone-control': 2.1,
};
const steps = {
  'claude-phone-control': ['setup', 'phone', 'end'],
  'wechat-bridge': ['status', 'switch', 'return'],
  'muse-wechat-bridge': ['preflight', 'hook', 'queue'],
};
const logos = ['lantern-vale', 'meteor-kart-gp', 'wechat-bridge', 'muse-wechat-bridge'];
const browser = await chromium.launch({ channel: 'chrome', headless: true });
try {
  const page = await browser.newPage();
  const album = await readFile('public/products/xnook/cover-album.png');
  await page.setContent(`<!doctype html><canvas></canvas><img src="data:image/png;base64,${album.toString('base64')}">`);
  await page.addScriptTag({ path: 'scripts/showcase/scenes.js' });
  for (const id of filter.length ? filter : [...Object.keys(frames), ...logos.slice(0, 2)]) {
    if (!(Object.hasOwn(frames,id) || logos.includes(id))) throw new Error('未知 ID');
    const output = resolve(dir, id);
    await mkdir(output, { recursive:true });
    const draw = async (time, scene) => Buffer.from(await page.evaluate(
      args => window.renderProduct(...args), [id,time,scene]
    ), 'base64');
    const still = async (name, time, scene) => {
      const data = await draw(time,scene);
      await sharp(data).webp({ quality: 91 }).toFile(`${output}/${name}.webp`);
    };
    if (logos.includes(id)) await still('logo', 0, 'logo');
    if (!frames[id]) continue;
    await still('showcase', frames[id]);
    for (const [i, name] of (steps[id] ?? []).entries()) await still(`scene-${name}`, .7+1.5*i, i);
    if (process.env.POSTERS_ONLY) continue;
    const ffmpeg = spawn('ffmpeg', [
      '-nostdin', '-n', '-loglevel', 'error', '-f', 'image2pipe', '-vcodec', 'png', '-framerate', '24',
      '-i', 'pipe:0', '-an', '-c:v', 'libx264', '-threads', '4', '-crf', '20', '-pix_fmt', 'yuv420p',
      '-movflags', '+faststart', `${output}/showcase.mp4`,
    ], { stdio:['pipe','ignore','inherit'] });
    const done = once(ffmpeg, 'close');
    try {
      for (let i=0;i<108;i++) {
        if (!ffmpeg.stdin.write(await draw(i/24))) await once(ffmpeg.stdin, 'drain');
      }
    } finally {
      ffmpeg.stdin.end();
    }
    if ((await done)[0] !== 0) throw new Error(`编码失败 ${id}`);
    console.log('CHECK rendered',id);
  }
} finally {
  await browser.close();
}
