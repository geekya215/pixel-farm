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
  home: { title: "红色谷仓", icon: "🏡", description: "农场里最醒目的建筑，工具和收获都整齐地收在这里。", details: ["木门边挂着旧旧的工具。", "屋顶被夕阳染成暖暖的颜色。", "忙完一天后，就回这里休息吧。"] },
  garden: { title: "南瓜菜园", icon: "🎃", description: "泥土里长出了饱满的南瓜，旁边的向日葵也开得正好。", details: ["南瓜已经快到收获的时候了。", "向日葵总是朝着太阳的方向。", "记得每天给作物浇水。"] },
  pond: { title: "金色麦田", icon: "🌾", description: "风吹过麦穗，整片田野像金色的海浪一样起伏。", details: ["麦穗已经成熟，等待收割。", "远处的山脉被夕阳照亮。", "沿着田边的小路慢慢走走吧。"] },
  woods: { title: "林间树荫", icon: "🌳", description: "树叶沙沙作响，是农场里最适合散步的地方。", details: ["阳光从树叶的缝隙间落下来。", "草丛里偶尔传来虫鸣。", "深呼吸，享受乡间的宁静。"] }
};

function getSeason(date: Date): Season {
  const month = date.getMonth() + 1;
  if (month >= 3 && month <= 5) return "spring";
  if (month >= 6 && month <= 8) return "summer";
  if (month >= 9 && month <= 11) return "autumn";
  return "winter";
}

export default function App() {
  const [now, setNow] = useState(() => new Date());
  const [selected, setSelected] = useState<Place | null>(null);
  const [showGuide, setShowGuide] = useState(false);
  useEffect(() => {
    const timer = window.setInterval(() => setNow(new Date()), 30_000);
    return () => window.clearInterval(timer);
  }, []);

  const season = useMemo(() => getSeason(now), [now]);
  const info = seasonInfo[season];
  const active = selected ? placeContent[selected] : null;
  const dateLabel = now.toLocaleDateString("zh-CN", { month: "long", day: "numeric", weekday: "long" });
  const clock = now.toLocaleTimeString("zh-CN", { hour: "2-digit", minute: "2-digit", hour12: false });

  return (
    <main className={`app season-${season}`}>
      <div className="page-shell">
        <header className="topbar">
          <a className="brand" href="#"><span className="brand-mark">✿</span> MY LITTLE FARM</a>
          <div className="top-meta"><span>{info.icon} {info.name}</span><span>{dateLabel}</span><span>{clock}</span></div>
        </header>

        <section className="farm-scene" aria-label="可互动的像素农场">
          <img className="scene-art" src="/farm-scene.webp" alt="夕阳下的像素农场，有红色谷仓、南瓜菜园、向日葵和金色麦田" />
          <div className="season-wash" />
          <div className="scene-heading"><span className="live-dot" /> A QUIET DAY ON THE FARM <button onClick={() => setShowGuide(true)}>农场指南 ?</button></div>
          <button className="scene-hotspot barn-hotspot" onClick={() => setSelected("home")} aria-label="探索红色谷仓"><span>红色谷仓</span></button>
          <button className="scene-hotspot garden-hotspot" onClick={() => setSelected("garden")} aria-label="探索南瓜菜园"><span>南瓜菜园</span></button>
          <button className="scene-hotspot field-hotspot" onClick={() => setSelected("pond")} aria-label="探索金色麦田"><span>金色麦田</span></button>
          <button className="scene-hotspot woods-hotspot" onClick={() => setSelected("woods")} aria-label="探索林间树荫"><span>林间树荫</span></button>
          <div className="scene-caption">{info.greeting}</div>
        </section>

        <footer><span>PIXEL FARM · SOMEWHERE IN THE COUNTRYSIDE</span><span>GROWN WITH ♡ AND PIXELS</span></footer>
      </div>

      {(active || showGuide) && <div className="modal-backdrop" onClick={() => { setSelected(null); setShowGuide(false); }}>
        <section className="dialog" role="dialog" aria-modal="true" aria-label={active?.title ?? "农场小指南"} onClick={e => e.stopPropagation()}>
          <button className="close-button" onClick={() => { setSelected(null); setShowGuide(false); }} aria-label="关闭">×</button>
          {active ? <><div className="dialog-icon">{active.icon}</div><p className="eyebrow">A LITTLE DISCOVERY</p><h2>{active.title}</h2><p className="dialog-copy">{active.description}</p><ul>{active.details.map(item => <li key={item}>{item}</li>)}</ul></> : <><div className="dialog-icon">🧭</div><p className="eyebrow">WELCOME, FARMER</p><h2>农场小指南</h2><p className="dialog-copy">点击场景中的地点，看看农场里正在发生什么。</p><ul><li>红色谷仓：农场主的小小基地。</li><li>南瓜菜园：看看今天的作物长势。</li><li>金色麦田：感受丰收季节的风。</li><li>林间树荫：在树下稍作休息。</li></ul></>}
          <button className="dialog-ok" onClick={() => { setSelected(null); setShowGuide(false); }}>知道啦！</button>
        </section>
      </div>}
    </main>
  );
}
