import Icon from "./Icons";

const items = [["home", "Dashboard"], ["compass", "Explore"], ["mail", "Inbox"], ["heart", "Likes"], ["user", "Account"]];

export default function LeftNav() {
  return (
    <aside className="leftnav">
      {items.map(([icon, label], i) => (
        <a key={label} href="#" className={i === 0 ? "on" : ""}>
          <Icon name={icon} /> <span>{label}</span>
        </a>
      ))}
    </aside>
  );
}
