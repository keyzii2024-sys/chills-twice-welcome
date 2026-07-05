import React, { useEffect, useMemo, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import {
  ArrowUpRight,
  AudioLines,
  GalleryHorizontalEnd,
  MousePointer2,
  Play,
  Sparkles,
  WandSparkles
} from 'lucide-react';
import './styles.css';

const members = [
  { name: 'Nayeon', signal: 'Opening brightness', note: '首屏的清亮钩子，像开场第一束暖光。' },
  { name: 'Jeongyeon', signal: 'Quiet structure', note: '给版面秩序感，克制、利落、耐看。' },
  { name: 'Momo', signal: 'Kinetic precision', note: '负责运动节奏，像镜头切点和舞步重拍。' },
  { name: 'Sana', signal: 'Soft sparkle', note: '柔和高光，给页面一点甜但不过量。' },
  { name: 'Jihyo', signal: 'Center gravity', note: '视觉重心稳定，承接叙事和情绪推进。' },
  { name: 'Mina', signal: 'Glass poise', note: '透明、安静、带一点冷蓝反射。' },
  { name: 'Dahyun', signal: 'Clean wit', note: '留白里的轻快转折，像突然亮起的小节拍。' },
  { name: 'Chaeyoung', signal: 'Editorial edge', note: '海报性、文字感、带一点创作机构的锋利。' },
  { name: 'Tzuyu', signal: 'Calm horizon', note: '结尾的舒展感，让视觉不漂浮。' }
];

const cases = [
  ['Welcome Film', '以演唱会开场影片为假想对象，建立鹅黄色暖雾和蓝色光轨的主视觉。'],
  ['Nine Profiles', '九位成员以抽象玻璃肖像呈现，避免直给照片墙，保留高级感。'],
  ['Poster System', '把专辑、舞台、幕后和观影内容拆成可延展的视觉海报系统。'],
  ['Interactive Room', '为首次访问者设计可触摸的文字、光斑和节奏反馈。']
];

const textEffects = [
  'Split Reveal',
  'Blur In',
  'Shiny Pass',
  'Decrypted',
  'Rotating Mood',
  'Glitch Soft',
  'Scroll Float',
  'Magnet Hover'
];

const gallery = Array.from({ length: 100 }, (_, index) => ({
  id: index + 1,
  src: `/assets/gallery/twice-study-${String(index + 1).padStart(3, '0')}.svg`,
  member: members[index % members.length].name,
  category: ['Profile', 'Stage', 'Poster', 'Cinema', 'Type', 'Texture'][index % 6]
}));

function SplitTitle({ children }) {
  return (
    <span className="split-title" aria-label={children}>
      {children.split('').map((char, index) => (
        <span key={`${char}-${index}`} style={{ '--delay': `${index * 34}ms` }}>
          {char === ' ' ? '\u00a0' : char}
        </span>
      ))}
    </span>
  );
}

function DecryptedText({ text }) {
  const [value, setValue] = useState(text);
  useEffect(() => {
    const glyphs = 'TWICELOV3GLASS*+';
    let tick = 0;
    const interval = window.setInterval(() => {
      tick += 1;
      setValue(
        text
          .split('')
          .map((char, index) => {
            if (char === ' ') return ' ';
            return index < tick / 2 ? char : glyphs[(index + tick) % glyphs.length];
          })
          .join('')
      );
      if (tick > text.length * 2 + 8) window.clearInterval(interval);
    }, 48);
    return () => window.clearInterval(interval);
  }, [text]);
  return <span className="decrypted">{value}</span>;
}

function RotatingMood() {
  const moods = ['dreamy', 'warm', 'precise', 'cinematic', 'glassy'];
  const [index, setIndex] = useState(0);
  useEffect(() => {
    const timer = window.setInterval(() => setIndex((current) => (current + 1) % moods.length), 1500);
    return () => window.clearInterval(timer);
  }, []);
  return <span className="rotating">{moods[index]}</span>;
}

function useMouseTilt() {
  const ref = useRef(null);
  useEffect(() => {
    const node = ref.current;
    if (!node) return undefined;
    const onMove = (event) => {
      const rect = node.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - 0.5;
      const y = (event.clientY - rect.top) / rect.height - 0.5;
      node.style.setProperty('--tilt-x', `${y * -9}deg`);
      node.style.setProperty('--tilt-y', `${x * 12}deg`);
      node.style.setProperty('--shine-x', `${event.clientX - rect.left}px`);
      node.style.setProperty('--shine-y', `${event.clientY - rect.top}px`);
    };
    const onLeave = () => {
      node.style.setProperty('--tilt-x', '0deg');
      node.style.setProperty('--tilt-y', '0deg');
    };
    node.addEventListener('mousemove', onMove);
    node.addEventListener('mouseleave', onLeave);
    return () => {
      node.removeEventListener('mousemove', onMove);
      node.removeEventListener('mouseleave', onLeave);
    };
  }, []);
  return ref;
}

function SpotlightCard({ children, className = '' }) {
  const ref = useMouseTilt();
  return (
    <article className={`spotlight-card ${className}`} ref={ref}>
      {children}
    </article>
  );
}

function App() {
  const featured = useMemo(() => gallery.filter((_, index) => index % 7 === 0).slice(0, 12), []);
  const posterWall = useMemo(() => gallery.slice(18, 50), []);

  return (
    <main>
      <nav className="nav-shell" aria-label="Primary">
        <a className="brand" href="#top">Chill‘s TWICE</a>
        <div className="nav-links">
          <a href="#profiles">Profiles</a>
          <a href="#works">Works</a>
          <a href="#posters">Posters</a>
          <a href="#interactive">Interact</a>
        </div>
      </nav>

      <section className="hero" id="top">
        <video className="hero-video" src="/assets/video/hero-dreamfield.mp4" autoPlay muted loop playsInline />
        <div className="hero-film" />
        <div className="hero-inner">
          <div className="eyebrow">
            <Sparkles size={16} />
            AI 视觉设计师 / Portfolio Experiment
          </div>
          <h1>
            <SplitTitle>Chill‘s TWICE</SplitTitle>
            <br />
            <SplitTitle>Welcome</SplitTitle>
          </h1>
          <p className="hero-copy">
            A warm glass portfolio for a first-time visitor: TWICE as rhythm, color, motion and nine quiet signals.
          </p>
          <div className="hero-actions">
            <a className="primary-action" href="#interactive">
              <Play size={18} />
              Enter the room
            </a>
            <a className="ghost-action" href="#posters">
              View posters
              <ArrowUpRight size={18} />
            </a>
          </div>
        </div>
        <div className="hero-meter">
          <span>glass</span>
          <span>warmth</span>
          <span>motion</span>
        </div>
      </section>

      <section className="section intro-grid" aria-label="Overview">
        <div>
          <p className="section-kicker">Design thesis</p>
          <h2>不像粉丝站，更像一个为舞台记忆做的创意机构首页。</h2>
        </div>
        <p>
          首版把小红书搜索意图、Pinterest 式画册排版和 ReactBits 式文字动效融合成一个可继续创作的框架。人物不直接堆照片，而是转译成光、玻璃、节拍和排版关系。
        </p>
      </section>

      <section className="section" id="profiles">
        <div className="section-head">
          <p className="section-kicker">Character introduction</p>
          <h2>Nine member signals</h2>
        </div>
        <div className="member-grid">
          {members.map((member, index) => (
            <SpotlightCard key={member.name} className="member-card">
              <img src={gallery[index].src} alt={`${member.name} abstract profile`} loading="lazy" />
              <div>
                <span>{String(index + 1).padStart(2, '0')}</span>
                <h3>{member.name}</h3>
                <p className="member-signal">{member.signal}</p>
                <p>{member.note}</p>
              </div>
            </SpotlightCard>
          ))}
        </div>
      </section>

      <section className="section works" id="works">
        <div className="section-head">
          <p className="section-kicker">Viewing content / Works / Cases</p>
          <h2>Film-like chapters for a restrained fan experience</h2>
        </div>
        <div className="case-grid">
          {cases.map(([title, body], index) => (
            <SpotlightCard key={title} className="case-card">
              <img src={featured[index * 2].src} alt={`${title} visual study`} loading="lazy" />
              <div className="case-content">
                <span>Case {String(index + 1).padStart(2, '0')}</span>
                <h3>{title}</h3>
                <p>{body}</p>
              </div>
            </SpotlightCard>
          ))}
        </div>
      </section>

      <section className="poster-section" id="posters">
        <div className="section poster-head">
          <div>
            <p className="section-kicker">Visual posters</p>
            <h2>Editorial wall, built from the 100-piece material library</h2>
          </div>
          <p>
            海报墙采用错落但克制的 Pinterest 画册节奏：大图作为记忆锚点，小图提供舞台切片、材质研究和文字实验。
          </p>
        </div>
        <div className="poster-marquee" aria-label="Poster gallery">
          {posterWall.map((item, index) => (
            <figure key={item.id} className={index % 5 === 0 ? 'wide' : ''}>
              <img src={item.src} alt={`${item.member} ${item.category} study`} loading="lazy" />
              <figcaption>{item.member} / {item.category}</figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section className="section interactive" id="interactive">
        <div className="section-head">
          <p className="section-kicker">Interactive experience</p>
          <h2>ReactBits-inspired motion room</h2>
        </div>
        <div className="experience-grid">
          <SpotlightCard className="experience-hero">
            <div className="orbital">
              <span />
              <span />
              <span />
            </div>
            <p className="section-kicker">Mood engine</p>
            <h3>
              TWICE feels <RotatingMood /> inside warm glass.
            </h3>
            <p><DecryptedText text="click, hover, scan, breathe" /></p>
          </SpotlightCard>
          <div className="effect-list">
            {textEffects.map((effect, index) => (
              <button key={effect} className={`effect-pill effect-${index}`}>
                {index % 3 === 0 && <WandSparkles size={16} />}
                {index % 3 === 1 && <AudioLines size={16} />}
                {index % 3 === 2 && <MousePointer2 size={16} />}
                <span>{effect}</span>
              </button>
            ))}
          </div>
          <SpotlightCard className="sound-card">
            <GalleryHorizontalEnd size={24} />
            <h3>Visitor discomfort audit</h3>
            <ul>
              <li>减少直给粉色，避免廉价甜腻。</li>
              <li>卡片密度分层，避免一眼全是图。</li>
              <li>动效保持轻，手机端降低复杂度。</li>
              <li>首屏 CTA 清楚，不让用户迷路。</li>
              <li>玻璃材质提高对比，保证文字可读。</li>
            </ul>
          </SpotlightCard>
        </div>
      </section>
    </main>
  );
}

createRoot(document.getElementById('root')).render(<App />);
