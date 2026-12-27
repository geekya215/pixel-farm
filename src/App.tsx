import { useEffect, useMemo, useState } from "react";

type Season = "spring" | "summer" | "autumn" | "winter";
type Place = "home" | "garden" | "pond" | "woods";

const seasonInfo: Record<Season, { name: string; icon: string; greeting: string }> = {
  spring: { name: "春季", icon: "🌸", greeting: "新芽冒出来了，新的旅程开始啦。" },
  summer: { name: "夏季", icon: "☀️", greeting: "阳光正好，今天也要慢慢享受生活。" },
  autumn: { name: "秋季", icon: "🍂", greeting: "收获的季节，记得给自己一点奖励。" },
  winter: { name: "冬季", icon: "❄️", greeting: "外面有些冷，来小屋里坐坐吧。" }
};

const placeContent: Record<Place, { title: string; icon: string; description: string; details: string[] }> = {
  home: {
    title: "温馨小屋", icon: "🏡", description: "欢迎来到我的小屋！这里是农场最舒服的角落。",
    details: ["壁炉边有一张柔软的椅子。", "桌上放着一本还没读完的书。", "今天也适合放慢脚步。"]
  },
  garden: {
    title: "小小菜园", icon: "🌱", description: "认真照料的植物，每天都会给你一点惊喜。",
    details: ["胡萝卜：正在努力生长。", "向日葵：今天也朝着太阳。", "草莓：甜甜的，适合夏天。"]
  },
  pond: {
    title: "森林池塘", icon: "🎣", description: "水面泛着微光，偶尔能看见小鱼跃出水面。",
    details: ["水面很平静。", "芦苇随风轻轻摇摆。", "也许下次可以带上鱼竿。"]
  },
  woods: {
    title: "林间小径", icon: "🌳", description: "沿着树荫下的小路散散步吧。",
    details: ["树叶发出沙沙的声音。", "地上有几片漂亮的叶子。", "森林深处传来鸟叫声。"]
  }
};

function getSeason(date: Date): Season {
  const month = date.getMonth() + 1;
  if (month >= 3 && month <= 5) return "spring";
  if (month >= 6 && month <= 8) return "summer";
  if (month >= 9 && month <= 11) return "autumn";
  return "winter";
}

function getClock(date: Date) {
  return date.toLocaleTimeString("zh-CN", { hour: "2-digit", minute: "2-digit", hour12: false });
}

export default function App() {
  const [now, setNow] = useState(() => new Date());
  const [selected, setSelected] = useState<Place | null>(null);
  const [muted, setMuted] = useState(true);
  const [showGuide, setShowGuide] = useState(false);

  useEffect(() => {
    const timer = window.setInterval(() => setNow(new Date()), 30_000);
    return () => window.clearInterval(timer);
  }, []);

  const season = useMemo(() => getSeason(now), [now]);
  const info = seasonInfo[season];
  const dateLabel = now.toLocaleDateString("zh-CN", { month: "long", day: "numeric", weekday: "long" });
  const active = selected ? placeContent[selected] : null;

  return (
    <main className={`app season-${season}`}>
      <div className="page-shell">
        <header className="topbar">
          <a className="brand" href="#" aria-label="Pixel Farm 首页"><span className="brand-mark">✿</span> PIXEL FARM</a>
          <div className="top-meta">
            <span className="season-pill">{info.icon} {info.name}</span>
            <span className="date-pill">📅 {dateLabel}</span>
            <span className="time-pill">🕒 {getClock(now)}</span>
          </div>
        </header>

        <section className="intro">
          <div>
            <p className="eyebrow">A LITTLE PLACE TO SLOW DOWN</p>
            <h1>欢迎来到<br /><em>我的小农场</em></h1>
            <p className="intro-copy">{info.greeting}</p>
            <button className="guide-button" onClick={() => setShowGuide(true)}>✦ 农场小指南</button>
          </div>
          <div className="intro-sticker" aria-hidden="true"><span>TAKE IT<br />SLOW</span><b>☘</b></div>
        </section>

        <section className="farm-frame" aria-label="可互动的像素农场地图">
          <div className="scene-label"><span className="live-dot" /> MY LITTLE FARM <small>EST. TODAY</small></div>
          <div className="sky">
            <div className="sun" />
            <div className="cloud cloud-one" /><div className="cloud cloud-two" />
            <div className="hill hill-back" /><div className="hill hill-front" />
          </div>
          <div className="land">
            <div className="path path-main" />
            <div className="path path-side" />
            <div className="fence fence-top"><i /><i /><i /><i /><i /><i /><i /></div>
            <div className="tree tree-one"><span /><b /></div>
            <div className="tree tree-two"><span /><b /></div>
            <div className="tree tree-three"><span /><b /></div>
            <button className="hotspot house" onClick={() => setSelected("home")} aria-label="探索温馨小屋">
              <span className="roof">▲</span><span className="house-body"><i className="window" /><i className="door" /></span><span className="place-tag">我的小屋</span>
            </button>
            <button className="hotspot garden" onClick={() => setSelected("garden")} aria-label="探索小小菜园">
              <span className="crop-row"><i>🥕</i><i>🌻</i><i>🍓</i></span><span className="crop-row second"><i>🌱</i><i>🌷</i><i>🥬</i></span><span className="place-tag">小小菜园</span>
            </button>
            <button className="hotspot pond" onClick={() => setSelected("pond")} aria-label="探索森林池塘">
              <span className="pond-shine">✦　〰</span><span className="pond-reed">🌾</span><span className="place-tag">森林池塘</span>
            </button>
            <button className="hotspot woods" onClick={() => setSelected("woods")} aria-label="探索林间小径">
              <span className="woods-tree">🌳</span><span className="place-tag">林间小径</span>
            </button>
            <div className="flower flower-a">✿</div><div className="flower flower-b">✿</div><div className="flower flower-c">✿</div>
            <div className="sign">FARM<br /><small>↓</small></div>
          </div>
          <div className="scene-footer"><span>⌖ SOMEWHERE IN THE COUNTRYSIDE</span><span>点击场景中的地点进行探索 ↗</span></div>
        </section>

        <section className="bottom-grid">
          <div className="note-card">
            <span className="card-kicker">TODAY'S NOTE</span>
            <p>“{info.greeting}”</p>
            <span className="note-sign">— 农场日记</span>
          </div>
          <div className="weather-card">
            <span className="card-kicker">FARM WEATHER</span>
            <div className="weather-main"><span>{season === "winter" ? "❄️" : season === "autumn" ? "🍃" : season === "spring" ? "🌤️" : "☀️"}</span><strong>{season === "winter" ? "清冷" : season === "autumn" ? "微风" : season === "spring" ? "晴间多云" : "晴朗"}</strong></div>
            <small>愿今天也有好心情。</small>
          </div>
        </section>

        <footer><span>PIXEL FARM © 2026</span><span>GROWN WITH ♡ AND PIXELS</span><button onClick={() => setMuted(!muted)} aria-label="切换音乐状态">{muted ? "♫ 音乐已关闭" : "♫ 音乐已开启"}</button></footer>
      </div>

      {(active || showGuide) && <div className="modal-backdrop" onClick={() => { setSelected(null); setShowGuide(false); }}>
        <section className="dialog" role="dialog" aria-modal="true" aria-label={active?.title ?? "农场小指南"} onClick={e => e.stopPropagation()}>
          <button className="close-button" onClick={() => { setSelected(null); setShowGuide(false); }} aria-label="关闭">×</button>
          {active ? <>
            <div className="dialog-icon">{active.icon}</div><p className="eyebrow">A LITTLE DISCOVERY</p><h2>{active.title}</h2><p className="dialog-copy">{active.description}</p>
            <ul>{active.details.map(item => <li key={item}>{item}</li>)}</ul>
          </> : <>
            <div className="dialog-icon">🧭</div><p className="eyebrow">WELCOME, FARMER</p><h2>农场小指南</h2><p className="dialog-copy">这是一个可以随意逛逛的小小像素农场。</p>
            <ul><li>点击农舍，看看温馨的小屋。</li><li>点击菜园，发现正在生长的植物。</li><li>点击池塘或林间小径，享受片刻宁静。</li><li>季节会根据你设备上的日期自动变化。</li></ul>
          </>}
          <button className="dialog-ok" onClick={() => { setSelected(null); setShowGuide(false); }}>知道啦！</button>
        </section>
      </div>}
    </main>
  );
}