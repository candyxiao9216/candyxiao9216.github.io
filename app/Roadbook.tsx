"use client";

import { useState } from "react";
import type { Trip } from "./trips";

export default function Roadbook({ trip }: { trip: Trip }) {
  const [activeDay, setActiveDay] = useState(0);
  const day = trip.days[activeDay];

  return (
    <main className={`book ${trip.color}`}>
      <header className="book-nav">
        <a href="/">← 两个方案</a>
        <span>南洋双城 · FAMILY EDITION</span>
        <a href="#budget">预算总览 ↓</a>
      </header>

      <section className="book-hero" style={{ backgroundImage: `url(${trip.hero})` }}>
        <div className="book-hero-shade" />
        <div className="book-title">
          <p>5 DAYS · 4 NIGHTS · FAMILY ROADBOOK</p>
          <h1>{trip.city}</h1>
          <h2>{trip.subtitle}</h2>
          <div className="hero-pills">{trip.highlights.map((item) => <span key={item}>{item}</span>)}</div>
        </div>
        <aside className="editor-note"><b>编辑推荐</b><p>{trip.verdict}</p></aside>
      </section>

      <section className="travel-strip">
        <div><small>预计总预算</small><strong>{trip.price}</strong></div>
        <div><small>飞行距离</small><strong>{trip.flight}</strong></div>
        <div><small>去程</small><strong>{trip.flightOut}</strong></div>
        <div><small>返程</small><strong>{trip.flightBack}</strong></div>
      </section>

      <section className="stays">
        <div className="section-label"><span>01</span><p>WHERE TO STAY</p><h2>两段酒店，<em>两种节奏</em></h2></div>
        <div className="hotel-grid">
          {trip.hotels.map((hotel) => (
            <a className="hotel-card" href={hotel.url} target="_blank" rel="noreferrer" key={hotel.name}>
              <div className="hotel-image" style={{ backgroundImage: `url(${hotel.image})` }}><span>{hotel.nights}</span></div>
              <div className="hotel-copy"><p>{hotel.room}</p><h3>{hotel.name}</h3><p>{hotel.detail}</p><div><b>{hotel.price}</b><span>查看酒店 ↗</span></div></div>
            </a>
          ))}
        </div>
      </section>

      <section className="itinerary">
        <div className="section-label"><span>02</span><p>DAY BY DAY</p><h2>每天只留一个<em>重点</em></h2></div>
        <div className="day-tabs" role="tablist" aria-label="选择行程日期">
          {trip.days.map((item, index) => (
            <button className={activeDay === index ? "active" : ""} onClick={() => setActiveDay(index)} role="tab" aria-selected={activeDay === index} key={item.date}>
              <b>D{index + 1}</b><span>{item.date.split(" · ")[0]}</span>
            </button>
          ))}
        </div>

        <div className="day-paper" key={activeDay}>
          <div className="day-intro">
            <div><p>{day.date}</p><h2>{day.title}</h2></div>
            <div className="pace"><small>今日节奏</small><b>{day.pace}</b><p>{day.note}</p></div>
          </div>
          <div className="day-layout">
            <div className="full-timeline">
              {day.stops.map((stop) => (
                <article key={`${stop.time}-${stop.title}`}>
                  <time>{stop.time}</time><div><p>{stop.type}</p><h3>{stop.title}</h3><span>{stop.text}</span></div>
                </article>
              ))}
            </div>
            {day.feature ? (
              <aside className="feature-card">
                <div className="feature-photo" style={{ backgroundImage: `url(${day.feature.image})` }} />
                <p>{day.feature.kicker}</p><h3>{day.feature.name}</h3><span>{day.feature.text}</span>
                <div className="feature-badges">{day.feature.badges.map((badge) => <b key={badge}>{badge}</b>)}</div>
                <a href={day.feature.sourceUrl} target="_blank" rel="noreferrer">图片 / 资料：{day.feature.source} ↗</a>
              </aside>
            ) : <aside className="feature-card quiet"><p>HOMEWARD</p><h3>今天不必增加景点</h3><span>把余量留给行李、机场和宝宝的临时状况，一家人轻松回家就是最好的收尾。</span></aside>}
          </div>
        </div>
      </section>

      <section className="route-sketch" aria-label="行程节奏示意">
        <div className="section-label light"><span>03</span><p>THE RHYTHM</p><h2>路线少一点，<em>假期多一点</em></h2></div>
        <div className="route-line">
          {trip.hotels.map((hotel, index) => <div className="route-point" key={hotel.name}><i>{index + 1}</i><b>{hotel.name}</b><span>{hotel.nights}</span></div>)}
          <div className="route-point"><i>✈</i><b>回家</b><span>旅程完成</span></div>
        </div>
      </section>

      <section className="budget" id="budget">
        <div className="section-label"><span>04</span><p>BUDGET</p><h2>钱花在哪里，<em>一眼看清</em></h2></div>
        <div className="budget-layout">
          <div className="budget-total"><small>一家五口 · 两间房</small><strong>{trip.total}</strong><p>含机票、住宿、主要交通、门票、餐饮、保险和价格波动预留。</p></div>
          <div className="budget-bars">{trip.budget.map((item) => <div key={item.name}><p><span>{item.name}</span><b>{item.value}</b></p><i><span style={{ width: `${item.share}%` }} /></i><small>{item.share}%</small></div>)}</div>
        </div>
      </section>

      <section className="tips">
        <div className="section-label light"><span>05</span><p>BEFORE YOU GO</p><h2>带宝宝与爸妈，<em>这些最重要</em></h2></div>
        <ol>{trip.tips.map((tip, index) => <li key={tip}><b>0{index + 1}</b><span>{tip}</span></li>)}</ol>
      </section>

      <footer className="book-footer"><div><p>下一步</p><h2>选择一个目的地，<br />再把价格锁定。</h2></div><a href="/">返回比较新加坡与亚庇 →</a></footer>
    </main>
  );
}
