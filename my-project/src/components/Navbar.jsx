function Navbar() {
  return (
    <header className="topbar">
      <div>
        <p className="eyebrow">Campus Career Cell</p>
        <h2 className="brand-title">Placement Portal</h2>
      </div>

      <nav className="topnav" aria-label="Section navigation">
        <a href="#overview">Overview</a>
        <a href="#drives">Drives</a>
        <a href="#students">Students</a>
        <a href="#insights">Insights</a>
      </nav>
    </header>
  )
}

export default Navbar
