const trips = [
  {
    slug: "singapore",
    eyebrow: "CITY IN NATURE",
    city: "新加坡",
    subtitle: "雨林、动物与花园城市",
    price: "约 ¥55,500",
    flight: "直飞 4h05m",
    tags: ["动物体验最丰富", "带娃最方便", "室内备选多"],
    image: "https://images.unsplash.com/photo-1555752197-1e2ec4b5f4e0?auto=format&fit=crop&w=1800&q=88",
    tone: "jade",
  },
  {
    slug: "kota-kinabalu",
    eyebrow: "BORNEO, SLOWLY",
    city: "亚庇",
    subtitle: "雨林、海滩与婆罗洲落日",
    price: "约 ¥43,400",
    flight: "直飞 3h10m",
    tags: ["度假感最强", "整体最轻松", "原生自然体验"],
    image: "https://static.esquire.de/2048x1536/focal_1500x1500%3A1501x1501/images/2024-01/kota-kinabalu-1436614603.jpg",
    tone: "sunset",
  },
];

export default function Home() {
  return (
    <main>
      <header className="masthead">
        <a className="brand" href="#top" aria-label="返回首页">南洋双城 <i>·</i> FAMILY EDITION</a>
        <div className="trip-meta"><span>2026.09.30 — 10.04</span><span>4 位大人 · 1 位宝宝</span><span>深圳出发</span></div>
      </header>

      <section className="hero" id="top">
        <div className="hero-intro">
          <p className="issue">ISSUE 01 · GOLDEN WEEK</p>
          <h1>一家五口的<br /><em>热带假期</em></h1>
          <p className="dek">两种南洋节奏，一份为宝宝与爸妈留足余地的旅行路书。</p>
          <div className="scroll-cue">选择目的地 ↓</div>
        </div>

        <div className="destinations" aria-label="旅行方案">
          {trips.map((trip, index) => (
            <a className={`destination ${trip.tone}`} href={`/trip/${trip.slug}`} key={trip.slug} style={{ backgroundImage: `url(${trip.image})` }}>
              <span className="destination-no">0{index + 1}</span>
              <div className="destination-copy">
                <p>{trip.eyebrow}</p><h2>{trip.city}</h2><h3>{trip.subtitle}</h3>
                <div className="quickfacts"><span>{trip.price}</span><span>{trip.flight}</span></div>
                <div className="tags">{trip.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
                <strong>打开完整路书 <b>↗</b></strong>
              </div>
            </a>
          ))}
        </div>
      </section>

    </main>
  );
}
