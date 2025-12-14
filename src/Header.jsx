
// Header component with logo and navigation menu
export default function Header() {
  return (
    <header>
      <div className="main-logo">BLOG</div>
      <label htmlFor="menu-toggle" className="menu-icon">☰</label>
      <input type="checkbox" id="menu-toggle" />

      <nav className="header-nav">
        <a href="#">Home</a>
        <a href="#">Add New Blog</a>
      </nav>
    </header>
  );
}
