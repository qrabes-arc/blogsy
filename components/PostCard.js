import Icon from "./Icons";
import { ME } from "../lib/data";

export default function PostCard({ post: p, onLike, onFollow, onReblog, onDelete }) {
  const mine = p.user === ME.name;
  return (
    <article className="card post">
      <header className="post-head">
        <img className="avatar" src={p.avatar} alt="" />
        <div className="who">
          <b>{p.user}</b>
          {p.from && <small>reblogged from {p.from}</small>}
        </div>
        {!mine && (
          <button className="follow" onClick={() => onFollow(p.user)}>{p.following ? "Following" : "Follow"}</button>
        )}
      </header>

      {p.type === "photo" && p.image && <img className="post-img" src={p.image} alt="" loading="lazy" />}
      <div className="post-body">
        {p.type === "quote" ? (
          <blockquote>{p.text}{p.source && <footer>{p.source}</footer>}</blockquote>
        ) : (
          p.text && <p>{p.text}</p>
        )}
        {p.type === "link" && p.url && <a className="linkbox" href={p.url} target="_blank" rel="noreferrer">{p.url}</a>}
        {p.tags?.length > 0 && <div className="tags">{p.tags.map((t) => <span key={t}>#{t}</span>)}</div>}
      </div>

      <footer className="post-foot">
        <span className="notes">{(p.likes + p.reblogs).toLocaleString()} notes</span>
        <div className="actions">
          <button aria-label="Reply"><Icon name="comment" /></button>
          <button aria-label="Reblog" onClick={() => onReblog(p)}><Icon name="reblog" /></button>
          <button aria-label="Share"><Icon name="share" /></button>
          {mine && <button aria-label="Delete" onClick={() => onDelete(p.id)}><Icon name="trash" /></button>}
          <button className={p.liked ? "liked" : ""} aria-label="Like" onClick={() => onLike(p.id)}>
            <Icon name="heart" fill={p.liked} />
          </button>
        </div>
      </footer>
    </article>
  );
}
