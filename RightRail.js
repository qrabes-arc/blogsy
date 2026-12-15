"use client";
import { useState } from "react";
import { SUGGESTED, TRENDING } from "../lib/data";

export default function RightRail() {
  const [followed, setFollowed] = useState({});
  return (
    <aside className="rail">
      <section className="card rail-card">
        <h3>Check out these blogs</h3>
        {SUGGESTED.map((s) => (
          <div className="sug" key={s.name}>
            <img className="avatar" src={s.avatar} alt="" />
            <div><b>{s.name}</b><small>{s.bio}</small></div>
            <button className="follow" onClick={() => setFollowed((f) => ({ ...f, [s.name]: !f[s.name] }))}>
              {followed[s.name] ? "Following" : "Follow"}
            </button>
          </div>
        ))}
      </section>
      <section className="card rail-card">
        <h3>Trending</h3>
        {TRENDING.map((t, i) => (
          <div className="trend" key={t}><b>#{t}</b><small>{(9 - i) * 12 + 40}k posts</small></div>
        ))}
      </section>
    </aside>
  );
}
