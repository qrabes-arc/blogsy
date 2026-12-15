"use client";
import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import LeftNav from "../components/LeftNav";
import Composer from "../components/Composer";
import PostCard from "../components/PostCard";
import RightRail from "../components/RightRail";
import { SEED_POSTS, ME } from "../lib/data";

const KEY = "blogsy-posts-v1";

export default function Home() {
  const [posts, setPosts] = useState(SEED_POSTS);
  const [tab, setTab] = useState("foryou");
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(KEY);
      if (saved) setPosts(JSON.parse(saved));
    } catch (e) {}
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    try { localStorage.setItem(KEY, JSON.stringify(posts)); } catch (e) {}
  }, [posts, ready]);

  const addPost = (p) =>
    setPosts((all) => [{ id: Date.now(), user: ME.name, avatar: ME.avatar, likes: 0, reblogs: 0, liked: false, following: true, ...p }, ...all]);

  const toggleLike = (id) =>
    setPosts((all) => all.map((p) => (p.id === id ? { ...p, liked: !p.liked, likes: p.likes + (p.liked ? -1 : 1) } : p)));

  const toggleFollow = (user) =>
    setPosts((all) => all.map((p) => (p.user === user ? { ...p, following: !p.following } : p)));

  const reblog = (post) =>
    setPosts((all) => [
      { ...post, id: Date.now(), user: ME.name, avatar: ME.avatar, from: post.user, likes: 0, reblogs: 0, liked: false, following: true },
      ...all.map((p) => (p.id === post.id ? { ...p, reblogs: p.reblogs + 1 } : p)),
    ]);

  const remove = (id) => setPosts((all) => all.filter((p) => p.id !== id));

  const shown = tab === "following" ? posts.filter((p) => p.following) : posts;

  return (
    <>
      <Navbar />
      <div className="layout">
        <LeftNav />
        <main className="feed">
          <Composer onPost={addPost} />
          <div className="tabs">
            <button className={tab === "foryou" ? "on" : ""} onClick={() => setTab("foryou")}>For you</button>
            <button className={tab === "following" ? "on" : ""} onClick={() => setTab("following")}>Following</button>
          </div>
          {shown.length === 0 && <p className="empty">Nothing here yet. Follow someone or write your first post.</p>}
          {shown.map((p) => (
            <PostCard key={p.id} post={p} onLike={toggleLike} onFollow={toggleFollow} onReblog={reblog} onDelete={remove} />
          ))}
        </main>
        <RightRail />
      </div>
    </>
  );
}
