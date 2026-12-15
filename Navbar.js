import Icon from "./Icons";
import { ME } from "../lib/data";

export default function Navbar() {
  return (
    <header className="navbar">
      <div className="navbar-in">
        <span className="logo">b</span>
        <label className="search">
          <Icon name="search" size={18} />
          <input placeholder="Search Blogsy" aria-label="Search" />
        </label>
        <nav className="top-icons">
          <Icon name="home" /><Icon name="compass" /><Icon name="mail" />
          <img className="avatar sm" src={ME.avatar} alt="Your profile" />
        </nav>
      </div>
    </header>
  );
}
