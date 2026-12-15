"use client";
import { useState } from "react";
import Icon from "./Icons";
import { ME } from "../lib/data";

const kinds = [["text", "Text"], ["photo", "Photo"], ["quote", "Quote"], ["link", "Link"]];

export default function Composer({ onPost }) {
  const [open, setOpen] = useState(false);
  const [type, setType] = useState("text");
  const [text, setText] = useState("");
  const [extra, setExtra] = useState("");
  const [tags, setTags] = useState("");

  const reset = () => { setOpen(false); setText(""); setExtra(""); setTags(""); setType("text"); };

  const submit = () => {
    if (!text.trim() && !extra.trim()) return;
    const post = { type, text: text.trim(), tags: tags.split(",").map((t) => t.trim().replace(/^#/, "")).filter(Boolean) };
    if (type === "photo") post.image = extra.trim();
    if (type === "quote") post.source = extra.trim();
    if (type === "link") post.url = extra.trim();
    onPost(post);
    reset();
  };

  if (!open)
    return (
      <section className="card composer-closed">
        <img className="avatar" src={ME.avatar} alt="" />
        <div className="kinds">
          {kinds.map(([k, label]) => (
            <button key={k} className="kind" onClick={() => { setType(k); setOpen(true); }}>
              <Icon name={k} size={22} /><span>{label}</span>
            </button>
          ))}
        </div>
      </section>
    );

  return (
    <section className="card composer">
      <div className="composer-head"><img className="avatar sm" src={ME.avatar} alt="" /><b>{ME.name}</b></div>
      <textarea autoFocus rows={type === "quote" ? 2 : 4} value={text} onChange={(e) => setText(e.target.value)}
        placeholder={type === "quote" ? "Type the quote" : type === "photo" ? "Add a caption" : "Go ahead, put something clever"} />
      {type !== "text" && (
        <input value={extra} onChange={(e) => setExtra(e.target.value)}
          placeholder={type === "photo" ? "Image URL (https://...)" : type === "quote" ? "Source" : "Link URL (https://...)"} />
      )}
      <input value={tags} onChange={(e) => setTags(e.target.value)} placeholder="#tags, separated by commas" />
      <div className="composer-foot">
        <button className="btn ghost" onClick={reset}>Close</button>
        <button className="btn" onClick={submit}>Post now</button>
      </div>
    </section>
  );
}
