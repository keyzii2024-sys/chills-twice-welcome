import { mkdir, writeFile, rm } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import path from 'node:path';

const execFileAsync = promisify(execFile);
const root = process.cwd();
const galleryDir = path.join(root, 'public', 'assets', 'gallery');
const videoDir = path.join(root, 'public', 'assets', 'video');
const outputDir = path.join(root, 'outputs');

const members = [
  ['Nayeon', 'opening brightness'],
  ['Jeongyeon', 'quiet structure'],
  ['Momo', 'kinetic precision'],
  ['Sana', 'soft sparkle'],
  ['Jihyo', 'center gravity'],
  ['Mina', 'glass poise'],
  ['Dahyun', 'clean wit'],
  ['Chaeyoung', 'editorial edge'],
  ['Tzuyu', 'calm horizon']
];

const types = [
  'member-profile',
  'stage-frame',
  'visual-poster',
  'cinema-still',
  'typography-study',
  'interaction-texture'
];

const palettes = [
  ['#fff2a8', '#ffffff', '#95caff', '#f6bfd1'],
  ['#fff7cf', '#f8fbff', '#66a7ff', '#f7df76'],
  ['#ffe88c', '#ffffff', '#b9dcff', '#d5f1ff'],
  ['#fff4b8', '#fffefa', '#4d8df7', '#ffc8d8'],
  ['#fff0a4', '#f5fbff', '#8fb8ff', '#c6e7ff']
];

function esc(value) {
  return String(value).replace(/[&<>"]/g, (char) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;'
  })[char]);
}

function svgFor(index) {
  const member = members[index % members.length];
  const type = types[index % types.length];
  const palette = palettes[index % palettes.length];
  const hue = (index * 37) % 360;
  const tilt = -8 + (index % 9) * 2;
  const orbit = 80 + (index % 7) * 28;
  const w = index % 3 === 0 ? 1200 : index % 3 === 1 ? 900 : 1080;
  const h = index % 3 === 0 ? 1600 : index % 3 === 1 ? 1200 : 1080;
  const title = `${member[0]} / ${type.replace('-', ' ')}`;
  const subtitle = `${member[1]} - study ${String(index + 1).padStart(3, '0')}`;

  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">
  <defs>
    <linearGradient id="bg" x1="0" x2="1" y1="0" y2="1">
      <stop offset="0%" stop-color="${palette[0]}"/>
      <stop offset="44%" stop-color="${palette[1]}"/>
      <stop offset="100%" stop-color="${palette[2]}"/>
    </linearGradient>
    <radialGradient id="halo" cx="44%" cy="36%" r="64%">
      <stop offset="0%" stop-color="${palette[3]}" stop-opacity=".72"/>
      <stop offset="52%" stop-color="#ffffff" stop-opacity=".28"/>
      <stop offset="100%" stop-color="#ffffff" stop-opacity="0"/>
    </radialGradient>
    <filter id="soft" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur stdDeviation="18"/>
    </filter>
    <filter id="glassShadow" x="-20%" y="-20%" width="140%" height="140%">
      <feDropShadow dx="0" dy="26" stdDeviation="28" flood-color="#4777a3" flood-opacity=".18"/>
    </filter>
  </defs>
  <rect width="${w}" height="${h}" rx="0" fill="url(#bg)"/>
  <rect width="${w}" height="${h}" fill="url(#halo)"/>
  <path d="M ${w * .05} ${h * .72} C ${w * .24} ${h * .55}, ${w * .36} ${h * .86}, ${w * .55} ${h * .67} S ${w * .83} ${h * .46}, ${w * .95} ${h * .58}" fill="none" stroke="#ffffff" stroke-opacity=".72" stroke-width="${10 + index % 8}"/>
  <ellipse cx="${w * .76}" cy="${h * .2}" rx="${orbit * 1.4}" ry="${orbit}" fill="#ffffff" opacity=".32" filter="url(#soft)"/>
  <ellipse cx="${w * .22}" cy="${h * .62}" rx="${orbit * 1.2}" ry="${orbit * .8}" fill="#5c9dff" opacity=".18" filter="url(#soft)"/>
  <g transform="translate(${w * .5} ${h * .46}) rotate(${tilt})" filter="url(#glassShadow)">
    <rect x="${-w * .31}" y="${-h * .28}" width="${w * .62}" height="${h * .56}" rx="44" fill="#ffffff" opacity=".36" stroke="#ffffff" stroke-opacity=".72"/>
    <circle cx="${-w * .1}" cy="${-h * .06}" r="${Math.min(w, h) * .13}" fill="hsl(${hue}, 90%, 76%)" opacity=".28"/>
    <path d="M ${-w * .2} ${h * .19} C ${-w * .08} ${h * .04}, ${w * .11} ${h * .04}, ${w * .24} ${h * .2}" fill="none" stroke="#2c6bc8" stroke-opacity=".28" stroke-width="18" stroke-linecap="round"/>
    <path d="M ${-w * .2} ${-h * .16} L ${w * .23} ${-h * .2}" stroke="#fff7b8" stroke-width="14" stroke-linecap="round" opacity=".84"/>
  </g>
  <g font-family="Inter, Arial, sans-serif" fill="#17345a">
    <text x="${w * .08}" y="${h * .11}" font-size="${Math.max(34, w * .045)}" font-weight="800" letter-spacing="0">${esc(member[0])}</text>
    <text x="${w * .08}" y="${h * .155}" font-size="${Math.max(18, w * .018)}" opacity=".62" letter-spacing="0">${esc(type.toUpperCase())}</text>
    <text x="${w * .08}" y="${h * .91}" font-size="${Math.max(22, w * .027)}" font-weight="700" letter-spacing="0">${esc(title)}</text>
    <text x="${w * .08}" y="${h * .945}" font-size="${Math.max(16, w * .016)}" opacity=".6" letter-spacing="0">${esc(subtitle)}</text>
  </g>
  <g opacity=".48">
    ${Array.from({ length: 18 }).map((_, dot) => {
      const x = (w * (.08 + ((dot * 37 + index * 11) % 84) / 100));
      const y = (h * (.18 + ((dot * 23 + index * 7) % 70) / 100));
      return `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${3 + (dot + index) % 5}" fill="#ffffff"/>`;
    }).join('')}
  </g>
</svg>`;
}

async function makeHeroVideo() {
  await mkdir(videoDir, { recursive: true });
  const out = path.join(videoDir, 'hero-dreamfield.mp4');
  const args = [
    '-y',
    '-f', 'lavfi',
    '-i', 'color=c=0xfff1a6:s=1280x720:d=12:r=24',
    '-vf',
    "drawbox=x='120+55*sin(t*.7)':y='90+35*cos(t*.6)':w=430:h=240:color=white@0.30:t=fill,drawbox=x='690+70*cos(t*.55)':y='250+42*sin(t*.8)':w=360:h=230:color=0x77b7ff@0.23:t=fill,drawbox=x='470+80*sin(t*.45)':y='500+22*cos(t*.5)':w=530:h=130:color=0xffffff@0.20:t=fill,drawbox=x='40+25*cos(t*.3)':y='430':w=250:h=80:color=0xf9bdd1@0.16:t=fill,boxblur=18:1,format=yuv420p",
    '-c:v', 'libx264',
    '-pix_fmt', 'yuv420p',
    '-movflags', '+faststart',
    out
  ];
  await execFileAsync('ffmpeg', args, { maxBuffer: 1024 * 1024 * 16 });
}

async function main() {
  if (existsSync(galleryDir)) await rm(galleryDir, { recursive: true, force: true });
  await mkdir(galleryDir, { recursive: true });
  await mkdir(outputDir, { recursive: true });

  const metadata = [];
  for (let i = 0; i < 100; i += 1) {
    const file = `twice-study-${String(i + 1).padStart(3, '0')}.svg`;
    const member = members[i % members.length];
    const type = types[i % types.length];
    await writeFile(path.join(galleryDir, file), svgFor(i), 'utf8');
    metadata.push({
      id: i + 1,
      file: `/assets/gallery/${file}`,
      member: member[0],
      role: member[1],
      category: type,
      rights: 'Original generated visual study for this project; no watermark removal.'
    });
  }

  await writeFile(path.join(galleryDir, 'metadata.json'), JSON.stringify(metadata, null, 2), 'utf8');
  await makeHeroVideo();

  const readme = `# Chill's TWICE Welcome material pack

This pack contains 100 original, watermark-free SVG visual studies generated for the website prototype.

Research note:
- Xiaohongshu search for "twice" was checked in browser, but results were behind a login wall.
- The pack therefore does not scrape, remove watermarks from, or redistribute Xiaohongshu images.
- Visual direction is informed by TWICE member/profile themes, Pinterest-style editorial grids, and ReactBits-style text/interaction motion.

Categories:
- member-profile
- stage-frame
- visual-poster
- cinema-still
- typography-study
- interaction-texture
`;
  await writeFile(path.join(outputDir, 'MATERIALS_README.md'), readme, 'utf8');
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
